declare const process: { argv: string[] };
declare const console: { log: (...args: unknown[]) => void };

const VERSION: string = "1.0.0";
const NAME: string = "lang-typescript";

function fib(n: number): number[] {
  const count = Math.max(0, Math.min(Number.isFinite(n) ? Math.trunc(n) : 10, 50));
  const out: number[] = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < count; i++) {
    out.push(a);
    [a, b] = [b, a + b];
  }
  return out;
}

function primes(rawLimit: number): number[] {
  const limit = Math.max(2, Math.min(Number.isFinite(rawLimit) ? Math.trunc(rawLimit) : 30, 200));
  const sieve: boolean[] = new Array(limit + 1).fill(true);
  sieve[0] = false;
  sieve[1] = false;
  for (let p = 2; p * p <= limit; p++) {
    if (!sieve[p]) continue;
    for (let m = p * p; m <= limit; m += p) sieve[m] = false;
  }
  const out: number[] = [];
  for (let i = 2; i <= limit; i++) if (sieve[i]) out.push(i);
  return out;
}

function parseIntOr(value: string, fallback: number): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function usage(): string {
  return [
    "Sunset Polyglot - TypeScript CLI v" + VERSION,
    "Usage: node dist/main.js <command> [arg]",
    "Commands:",
    "  hello [name]    Greet someone",
    "  fib [n]         First n Fibonacci numbers (default 10)",
    "  primes [limit]  Primes up to limit (default 30)",
    "  version         Show CLI version",
  ].join("\n");
}

const args: string[] = process.argv.slice(2);
const cmd: string = args[0] ?? "help";
const arg: string = args[1] ?? "";

if (cmd === "hello") {
  console.log("Hello, " + (arg || "world") + "! Welcome to TypeScript x Sunset Polyglot.");
} else if (cmd === "fib") {
  console.log(fib(parseIntOr(arg, 10)).join(" "));
} else if (cmd === "primes") {
  console.log(primes(parseIntOr(arg, 30)).join(" "));
} else if (cmd === "version") {
  console.log(NAME + " v" + VERSION + " - sunsetcomp");
} else {
  console.log(usage());
}
