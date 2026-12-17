// Controlla che it, ru ed en abbiano esattamente le stesse chiavi.
import { readFileSync } from "node:fs";

const LINGUE = ["it", "ru", "en"];

function chiavi(obj, prefisso = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" && v !== null ? chiavi(v, `${prefisso}${k}.`) : [`${prefisso}${k}`]
  );
}

const per_lingua = Object.fromEntries(
  LINGUE.map((l) => [l, new Set(chiavi(JSON.parse(readFileSync(`src/locales/${l}.json`, "utf8"))))])
);
const tutte = new Set(Object.values(per_lingua).flatMap((s) => [...s]));

let errori = 0;
for (const l of LINGUE) {
  for (const k of tutte) {
    if (!per_lingua[l].has(k)) {
      console.error(`Manca in ${l}.json: ${k}`);
      errori++;
    }
  }
}
if (errori) process.exit(1);
console.log(`OK: ${tutte.size} chiavi presenti in tutte le lingue.`);
