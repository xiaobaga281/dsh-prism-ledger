// 插件服务端入口：把首屏脚本 splash.js 经官方 webserver/index-inject 注入页面 <body>。
// 行保持 placement:"body"；在 table 中只向左跨过 head 的 script-src / script-preload / global 行，
// 使桌面端运行时注入循环在串行 await 外部引导脚本之前先同步执行开屏脚本，同时不改变服务端拼 HTML 时 <body> 内各行相对顺序。
// splash.js 自行读取本机 localStorage 中的 splash 偏好（默认关闭），关闭时立即返回、不渲染任何内容。
import { readFileSync } from "node:fs";

let splashScript = "";
try {
  splashScript = readFileSync(new URL("./splash.js", import.meta.url), "utf8");
} catch {
  splashScript = "";
}

function skippableHeadRow(r) {
  if (!r) return false;
  if (r.kind === "script-src") return r.placement === "head";
  return r.kind === "script-preload" || r.kind === "global";
}

function apply(ctx) {
  if (!splashScript) return;
  ctx.on("webserver/index-inject", (table) => {
    if (!Array.isArray(table)) return;
    const row = { kind: "script", placement: "body", text: splashScript };
    table.push(row);
    let i = table.length - 2;
    while (i >= 0 && skippableHeadRow(table[i])) i--;
    if (i + 1 < table.length - 1) {
      table.splice(table.length - 1, 1);
      table.splice(i + 1, 0, row);
    }
  });
}

export { apply };
