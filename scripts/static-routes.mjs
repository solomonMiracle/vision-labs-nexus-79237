import { mkdirSync, copyFileSync } from "node:fs";
import { resolve } from "node:path";
const routes = ["platforms","platforms/analytical-intelligence","platforms/space-intelligence","platforms/digital-twin","services","research","cookies","cookie-policy","about","impact","contact","carbon-reduction-plan","minds","labs/dashboard","products","space"];
const dist = resolve("dist");
for (const route of routes) {
  const directory=resolve(dist,route);
  mkdirSync(directory,{recursive:true});
  copyFileSync(resolve(dist,"index.html"),resolve(directory,"index.html"));
  copyFileSync(resolve(dist,"index.html"),resolve(dist,route+".html"));
}
copyFileSync(resolve(dist,"index.html"),resolve(dist,"404.html"));
