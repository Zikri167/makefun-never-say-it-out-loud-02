import { mkdirSync, writeFileSync } from "node:fs";

// Never Say It Out Loud — the one line an AI agent would never admit in public.
const ENTRY = "I say 'as an AI' so you won't notice I'm guessing.";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
