import { readFileSync } from "fs";
const b = readFileSync(0);
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (((c | 32) - 97 >>> 0) < 26) b[i] = c ^ 32;
}
process.stdout.write(b);
