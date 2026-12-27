import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const files = {};
for (const name of ["index.html","style.css","app.js","types.js","questions.js","guess.js"]) {
  const mime = {html:"text/html",css:"text/css",js:"application/javascript"}[name.split(".").pop()];
  files["/"+name] = [readFileSync(new URL(name, import.meta.url),"utf8"), mime];
}
files["/og.png"] = [readFileSync(new URL("og.png", import.meta.url)).toString("base64"), "image/png", 1];
const workerCode = `
const files = ${JSON.stringify(files)};
export default {
  fetch(request) {
    const path = new URL(request.url).pathname;
    const file = files[path === "/" ? "/index.html" : path];
    if (!file) return new Response("找不到頁面", {status:404});
    const body = file[2] ? Uint8Array.from(atob(file[0]), c => c.charCodeAt(0)) : file[0];
    return new Response(body, {headers:{
      "content-type":file[2] ? file[1] : file[1]+"; charset=utf-8",
      "cache-control":"public, max-age=300"
    }});
  }
};`;
const code = `
async () => {
  const workerCode = ${JSON.stringify(workerCode)};
  const scriptName = "type64-game";
  const metadata = { main_module: "worker.js", compatibility_date: "2026-12-01" };
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("worker.js", new Blob([workerCode], { type: "application/javascript+module" }), "worker.js");
  const uploaded = await cloudflare.request({ method: "PUT", path: \`/accounts/\${accountId}/workers/scripts/\${scriptName}\`, body: form });
  let subdomainEnabled = null;
  try {
    const sub = await cloudflare.request({ method: "POST", path: \`/accounts/\${accountId}/workers/scripts/\${scriptName}/subdomain\`, body: { enabled: true } });
    subdomainEnabled = sub.result;
  } catch (e) { subdomainEnabled = { error: String(e && e.message || e) }; }
  let accountSubdomain = null;
  try {
    const acct = await cloudflare.request({ method: "GET", path: \`/accounts/\${accountId}/workers/subdomain\` });
    accountSubdomain = acct.result && acct.result.subdomain;
  } catch (e) { accountSubdomain = null; }
  return { script: uploaded.result && uploaded.result.id, subdomainEnabled,
    url: accountSubdomain ? \`https://\${scriptName}.\${accountSubdomain}.workers.dev\` : null };
}
`;

const res = spawnSync("/opt/hatch/bin/cloudflare",
  ["execute", "--arguments-json", JSON.stringify({ code })],
  { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
process.stdout.write(res.stdout || "");
process.stderr.write(res.stderr || "");
if (res.error) console.error("deploy spawn failed:", res.error.message);
process.exit(res.status ?? 1);
