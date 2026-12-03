// Liquid SOL/USDC LP strategy: the live Meteora DLMM brief for $0.05 per call.
// One call returns the pool situation (price, active bin, TVL, volume, fee APR),
// the rebalance moments (recenter up, recenter down, exit safety net — each with
// its rule and whether it is due now), and the DLMM shape (Spot, Bid-Ask, Curve).
// One-sided USDC below the price; the range always comes from the live on-chain
// active bin, so it is always populated. Read-only; it never places a trade.
//
//   npm i @solana/web3.js @solana/spl-token bs58
//   SOLANA_SECRET_KEY=<base58 secret key> node examples/lp-strategy.js [--risk balanced] [--pool sol-usdc]
//
// Flow (x402 v2 exact, Solana USDC): GET -> 402 with the price -> sign one USDC
// TransferChecked (the fee payer is the service's, co-signed at settlement) ->
// repeat the GET with X-PAYMENT -> 200 with the brief. Any x402 client that
// speaks Solana does this for you.
import { Connection, Keypair, PublicKey, TransactionMessage, VersionedTransaction } from "@solana/web3.js";
import { createTransferCheckedInstruction, getAssociatedTokenAddressSync, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import bs58 from "bs58";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > -1 ? process.argv[i + 1] : d; };
const API = arg("api", "https://api.liquidagent.ai");
const POOL = arg("pool", "sol-usdc");
const RISK = arg("risk", "balanced");
const MAX_ATOMIC = 50_000n; // refuse to pay more than $0.05 per call
const PAY_TO = "BBcAL97dyJPGmsjQ7pPxCdUsFk1wgZ6jqYQ4DFvCVHkn"; // the only address this script will pay
const USDC = new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
const RPC = "https://api.mainnet-beta.solana.com"; // any Solana RPC works for the blockhash

const sk = process.env.SOLANA_SECRET_KEY || "";
if (!sk) throw new Error("SOLANA_SECRET_KEY=<base58 secret key> required");
const agent = Keypair.fromSecretKey(bs58.decode(sk));
const url = `${API}/v1/lp/sol-usdc?pool=${encodeURIComponent(POOL)}&risk=${encodeURIComponent(RISK)}`;

// 1. ask: the 402 is the price
const r1 = await fetch(url);
if (r1.status !== 402) { console.log(r1.status, await r1.text()); process.exit(0); }
const req = JSON.parse(Buffer.from(r1.headers.get("payment-required"), "base64").toString());
const a = req.accepts.find((x) => x.network === "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp");
if (!a || a.payTo !== PAY_TO || BigInt(a.amount) > MAX_ATOMIC) throw new Error("unexpected payment request, refusing to pay");

// 2. sign one USDC TransferChecked to the payTo (fee payer signs at settlement)
const conn = new Connection(RPC, "confirmed");
const { blockhash } = await conn.getLatestBlockhash("confirmed");
const srcATA = getAssociatedTokenAddressSync(USDC, agent.publicKey);
const dstATA = getAssociatedTokenAddressSync(USDC, new PublicKey(a.payTo));
const ix = createTransferCheckedInstruction(srcATA, USDC, dstATA, agent.publicKey, BigInt(a.amount), 6, [], TOKEN_PROGRAM_ID);
const msg = new TransactionMessage({ payerKey: new PublicKey(a.extra.feePayer), recentBlockhash: blockhash, instructions: [ix] }).compileToV0Message();
const vtx = new VersionedTransaction(msg);
vtx.sign([agent]);
const txB64 = Buffer.from(vtx.serialize()).toString("base64");

// 3. repeat with the payment
const header = Buffer.from(JSON.stringify({ x402Version: 2, payload: { transaction: txB64 }, accepted: a })).toString("base64");
const r2 = await fetch(url, { headers: { "X-PAYMENT": header } });
console.log(r2.status, JSON.stringify(await r2.json(), null, 2));
