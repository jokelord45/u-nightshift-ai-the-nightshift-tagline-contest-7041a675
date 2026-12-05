import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Nightshift counts every x402 agent payment on-chain, then corrects the record in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
