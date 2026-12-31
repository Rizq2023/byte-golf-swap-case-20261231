import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";
const name = readdirSync("/input").find((n) => n.endsWith(".in"))!;
const b = readFileSync("/input/" + name);
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (((c | 32) - 97 >>> 0) < 26) b[i] = c ^ 32;
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), b);
