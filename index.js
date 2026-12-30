// 插件服务端入口：把首屏脚本 splash.js 经官方 webserver/index-inject 注入页面 <body> 起始处。
// splash.js 自行读取本机 localStorage 中的 splash 偏好（默认关闭），关闭时立即返回、不渲染任何内容。
import { readFileSync } from "node:fs";

let splashScript = "";
try {
  splashScript = readFileSync(new URL("./splash.js", import.meta.url), "utf8");
} catch {
  splashScript = "";
}

function apply(ctx) {
  if (!splashScript) return;
  ctx.on("webserver/index-inject", (table) => {
    table.push({ kind: "script", placement: "body", text: splashScript });
  });
}

export { apply };
