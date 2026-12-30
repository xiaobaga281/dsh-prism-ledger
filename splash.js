/* 开屏脚本：默认关闭，仅当本机设置 splash 为 wave（波长解扰）或 horizon（地平光弧）且未停用皮肤时播放。
 * 由 index.js 通过 webserver/index-inject 提前注入首屏 HTML，同时内嵌于 client.js 前缀兜底；
 * 两处通过 window.__dshPrismSplashPlayed 去重，整页最多执行一次。关闭时不创建 DOM、样式或 Worker。
 */
!(function(){
if(typeof window>"u"||typeof document>"u")return;
if(window.__dshPrismSplashPlayed)return;
let prefs={palette:"auto",autoPair:"off",accent:"auto",splash:"off"};
try{const raw=window.localStorage.getItem("dsh-prism-ledger:prefs");if(raw){const j=JSON.parse(raw);if(j&&typeof j=="object")prefs={...prefs,...j}}}catch{}
const mode=prefs.splash===!1?"off":prefs.splash===!0?"wave":(prefs.splash==="off"||prefs.splash==="wave"||prefs.splash==="horizon")?prefs.splash:"off";
if(mode!=="wave"&&mode!=="horizon"||prefs.palette==="off"){window.__dshPrismSplashPlayed=!0;return}
window.__dshPrismSplashPlayed=!0;
const PAL={
"facet-noir":{dark:!0,base:"#0E0E11",text:"#ECECF2",ink:[146,148,156],wave:[102,157,246],disp:["#3186FF","#5CC6FC","#1B49B2","#D7E6FF"]},
"facet-charcoal":{dark:!0,base:"#141413",text:"#F0EDE6",ink:[180,174,162],wave:[217,119,87],disp:["#D08A44","#EEAE5D","#AB5A40","#F5DEC2"]},
"facet-crystal":{dark:!1,base:"#F4F7FB",text:"#14181F",ink:[74,90,118],wave:[37,99,235],disp:["#256CE0","#0284C7","#5A92F6","#16469A"]},
"facet-alabaster":{dark:!1,base:"#F6F4EE",text:"#1B1813",ink:[102,92,78],wave:[194,89,52],disp:["#A9631F","#C25934","#A23F24","#6E3E11"]}
};
const ACC={
cobalt:{code:2,dark:["#4285F4","#5CC6FC","#1B49B2","#D6E8FF"],light:["#2563EB","#0284C7","#1D4ED8","#16469A"]},
iris:{code:3,dark:["#9B3140","#AE3A49","#6B1927","#F0D3D8"],light:["#721824","#7E1E2C","#9B2E3D","#53111B"]},
amber:{code:4,dark:["#D18B33","#F2B84B","#9E5C1B","#FCE7C2"],light:["#D97706","#B45309","#EA580C","#6E3E11"]},
mono:{code:5,dark:["#9EA8B9","#D8E0ED","#5B6474","#E6E6EE"],light:["#445166","#6A7A91","#334155","#28303B"]}
};
const GSD={0:[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],1:[[148,74,52],[217,119,87],[238,155,122],[246,189,96]],2:[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],3:[[78,8,20],[104,18,30],[136,32,45],[164,52,66]],4:[[146,64,14],[217,119,6],[242,184,75],[253,230,138]],5:[[100,116,139],[148,163,184],[203,213,225],[241,245,249]]};
const GSL={0:[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],1:[[154,52,18],[194,89,52],[217,119,87],[217,119,6]],2:[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],3:[[72,10,20],[96,16,27],[122,26,38],[150,40,52]],4:[[120,53,15],[180,83,9],[217,119,6],[234,88,12]],5:[[30,41,59],[51,65,85],[71,85,105],[100,116,139]]};
const WHALE_D="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z";
const isDarkSys=document.body?.hasAttribute("data-ds-dark-theme")?!0:document.documentElement?.getAttribute("data-theme")==="light"?!1:!!(window.matchMedia?.("(prefers-color-scheme: dark)")?.matches);
const palId=prefs.autoPair==="cool"?(isDarkSys?"facet-noir":"facet-crystal"):prefs.autoPair==="warm"?(isDarkSys?"facet-charcoal":"facet-alabaster"):PAL[prefs.palette]?prefs.palette:(isDarkSys?"facet-noir":"facet-crystal");
const pBase=PAL[palId],isWarm=palId==="facet-charcoal"||palId==="facet-alabaster";
const ac=prefs.accent&&prefs.accent!=="auto"?ACC[prefs.accent]:null;
const hexRgb=hx=>{const n=parseInt(hx.replace("#",""),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lr=(a,b,u)=>a+(b-a)*u;
const sm=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)};
const rg=(hx,a)=>{const r=hexRgb(hx);return`rgba(${r[0]},${r[1]},${r[2]},${cl(a).toFixed(3)})`};
const disp=(ac?pBase.dark?ac.dark:ac.light:pBase.disp).slice(),spCode=ac?ac.code:isWarm?1:0,waveRgb=ac?hexRgb(disp[0]):pBase.wave.slice();
const tok={dark:pBase.dark,base:pBase.base,text:pBase.text,ink:pBase.ink,waveRgb,disp,spCode};
const spLut=(tok.dark?GSD:GSL)[tok.spCode]||(tok.dark?GSD[0]:GSL[0]);
const easeIOC=u=>{const k=cl(u);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2};
const h2=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;return h=Math.imul(h^h>>>13,1274126177)|0,((h^h>>>16)>>>0)/4294967296};
const reduced=!!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
/* ---- whale FX worker: draws only the belly bounce + sheen sweep on an OffscreenCanvas so no SVG/WAAPI work touches the main thread ---- */
function whaleFxWorkerMain(){
let ctx=null,size=240,path=null,d="",c1="#5CC6FC",c2="#3186FF",bPeak=.42,bRest=.14,bReduced=.12,sPk=.54,reduced=!1,elapsed0=0,w0=0,raf=0,tmr=0,stopped=!1,bGrad=null,sGrad=null;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lr=(a,b,u)=>a+(b-a)*u;
function bez(x1,y1,x2,y2){const A=(a,b)=>1-3*b+3*a,B=(a,b)=>3*b-6*a,C=a=>3*a;const cx=A(x1,x2),bx=B(x1,x2),ax=C(x1),cy=A(y1,y2),by=B(y1,y2),ay=C(y1);return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<26;i++){const v=((ax*t+bx)*t+cx)*t;if(v<x)lo=t;else hi=t;t=(lo+hi)*.5}return ((ay*t+by)*t+cy)*t}}
const easeB=bez(.22,1,.36,1),easeS=bez(.42,0,.58,1);
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return "rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function draw(t){
if(!ctx)return;
if(!reduced&&t<176)return;
ctx.setTransform(size/24,0,0,size/24,0,0);ctx.clearRect(0,0,24,24);
let bo=reduced?bReduced:bRest;
if(!reduced){if(t>180){const u=cl((t-180)/920),p=easeB(u);bo=p<=.48?lr(0,bPeak,p/.48):lr(bPeak,bRest,(p-.48)/.52)}else bo=0}
if(bo>5e-4){ctx.save();ctx.globalAlpha=bo;ctx.fillStyle=bGrad;ctx.fill(path,"evenodd");ctx.restore()}
if(!reduced&&t>=360&&t<=1160){const u=cl((t-360)/800),p=easeS(u);let x,al;if(p<=.5){const k=p/.5;x=lr(-18,14,k);al=lr(0,sPk,k)}else{const k=(p-.5)/.5;x=lr(14,44,k);al=lr(sPk,0,k)}if(al>5e-4){ctx.save();ctx.clip(path,"evenodd");ctx.translate(x,0);ctx.globalAlpha=al;ctx.fillStyle=sGrad;ctx.fillRect(-4,-4,16,32);ctx.restore()}}
}
function tick(){raf=0;tmr=0;if(stopped)return;const t=elapsed0+(performance.now()-w0);draw(t);if(t>=1160)return;if(t<176){tmr=setTimeout(tick,Math.max(8,170-t));return}raf=requestAnimationFrame(tick)}
self.onmessage=ev=>{const m=ev.data||{};
if(m.type==="init"){try{size=m.size||240;ctx=m.canvas.getContext("2d");d=m.d;path=new Path2D(d);c1=m.c1;c2=m.c2;bPeak=m.bPeak;bRest=m.bRest;bReduced=m.bReduced;sPk=m.sPk;reduced=!!m.reduced;bGrad=ctx.createLinearGradient(12,22,12,9);bGrad.addColorStop(0,rgba(c1,.85));bGrad.addColorStop(.55,rgba(c2,.28));bGrad.addColorStop(1,rgba(c2,0));sGrad=ctx.createLinearGradient(0,0,16,8);sGrad.addColorStop(0,"rgba(255,255,255,0)");sGrad.addColorStop(.28,"rgba(255,255,255,0.12)");sGrad.addColorStop(.5,"rgba(255,255,255,0.62)");sGrad.addColorStop(.72,"rgba(255,255,255,0.12)");sGrad.addColorStop(1,"rgba(255,255,255,0)");elapsed0=m.elapsed||0;w0=performance.now();const t=reduced?1e9:elapsed0;if(reduced||t>=176)draw(t);self.postMessage({type:"ready"});if(!reduced&&t<1160){if(t<176)tmr=setTimeout(tick,Math.max(8,170-t));else raf=requestAnimationFrame(tick)}}catch(e){self.postMessage({type:"error",msg:String(e&&e.message||e)})}}
else if(m.type==="stop"){stopped=!0;if(raf){cancelAnimationFrame(raf);raf=0}if(tmr){clearTimeout(tmr);tmr=0}}
else if(m.type==="dispose"){stopped=!0;if(raf){cancelAnimationFrame(raf);raf=0}if(tmr){clearTimeout(tmr);tmr=0}ctx=null}
};
}

const oldRoot=document.getElementById("dsh-prism-splash");if(oldRoot)oldRoot.remove();
const oldCss=document.getElementById("dsh-prism-splash-css");if(oldCss)oldCss.remove();
const docEl=document.documentElement;docEl.setAttribute("data-dsh-prism-splash","1");
const oldHide=document.getElementById("dsh-prism-native-boot-hide");if(oldHide)oldHide.remove();
const hideCss=document.createElement("style");hideCss.id="dsh-prism-native-boot-hide";hideCss.textContent="[data-dsh-boot]{display:none!important}";(document.head||docEl).appendChild(hideCss);
const isWave=mode==="wave",startTopPct=isWave?.455:.43;
const bgCfg=(()=>{
const col=(hx,a)=>{const [r,g,b]=hexRgb(hx);return[r/255,g/255,b/255,cl(a)]};
const tr=a=>[0,0,0,a];
const sDome1=tok.dark?[[0,...col(tok.disp[1],isWave?.28:.34)],[.26,...col(tok.disp[0],isWave?.24:.28)],[.52,...col(tok.disp[2],isWave?.13:.16)],[.72,...col(tok.disp[2],isWave?.045:.06)],[.94,...tr(0)]]:[[0,...col(tok.disp[1],isWave?.22:.28)],[.28,...col(tok.disp[0],isWave?.16:.21)],[.54,...col(tok.disp[2],isWave?.08:.11)],[.74,...col(tok.disp[2],isWave?.028:.04)],[.95,...tr(0)]];
const sDome2=tok.dark?[[0,...col(tok.disp[0],isWave?.16:.20)],[.44,...col(tok.disp[2],isWave?.07:.095)],[.70,...col(tok.disp[2],.02)],[.95,...tr(0)]]:[[0,...col(tok.disp[0],isWave?.11:.15)],[.48,...col(tok.disp[2],isWave?.04:.055)],[.94,...tr(0)]];
const sSurge=[[0,...col(tok.dark?"#FFFFFF":tok.disp[1],tok.dark?.14:.16)],[.34,...col(tok.disp[1],tok.dark?.18:.13)],[.74,...tr(0)]];
const sChime=[[0,...col(tok.disp[1],tok.dark?.12:.068)],[.34,...col(tok.disp[1],tok.dark?.085:.046)],[.64,...col(tok.disp[0],tok.dark?.035:.018)],[.88,...tr(0)]];
const sKiss=[[0,...col(tok.disp[1],tok.dark?.11:.065)],[.42,...col(tok.disp[0],tok.dark?.055:.032)],[.68,...col(tok.disp[0],tok.dark?.018:.01)],[.92,...tr(0)]];
return{
base:hexRgb(tok.base).map(v=>v/255),
dot:col(tok.dark?tok.disp[1]:tok.disp[0],tok.dark?(isWave?.20:.23):(isWave?.14:.17)),
geo:{dome1:tok.dark?[.5,1.04,.64,.48]:[.5,1.04,.66,.50],dome2:tok.dark?[.5,1.12,.98,.64]:[.5,1.12,1,.66],surge:[.5,.88,.58,.22],chime:[.5,.84,.68,.21],kiss:[.5,.72,.46,.62]},
stops:{dome1:sDome1,dome2:sDome2,surge:sSurge,chime:sChime,kiss:sKiss}
};
})();
const cssEl=document.createElement("style");cssEl.id="dsh-prism-splash-css";
cssEl.textContent="@keyframes dsp-float{from{transform:translate3d(0,-1.6px,0) rotate(.38deg)}to{transform:translate3d(0,1.6px,0) rotate(-.38deg)}}@keyframes dsp-aura{from{transform:translate3d(-50%,-50%,0) scale(.98);opacity:.92}to{transform:translate3d(-50%,-50%,0) scale(1.04);opacity:1}}@keyframes dsp-dots{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-12px,0)}}";
(document.head||docEl).appendChild(cssEl);
const root=document.createElement("div");root.id="dsh-prism-splash";root.setAttribute("aria-hidden","true");
root.style.cssText=`position:fixed;inset:0;z-index:2147483600;pointer-events:auto;cursor:pointer;overflow:hidden;user-select:none;-webkit-user-select:none;opacity:${reduced?"1":"0"};will-change:opacity;`;
const bgPlate=document.createElement("div");bgPlate.style.cssText=`position:absolute;inset:0;background:${tok.base};overflow:hidden;pointer-events:none;will-change:opacity;`;
const fgLayer=document.createElement("div");fgLayer.style.cssText="position:absolute;inset:0;pointer-events:none;";
const auraEl=document.createElement("div");
const inA=tok.dark?isWave?.065:.045:isWave?.036:.024,outA=tok.dark?isWave?.026:.018:isWave?.016:.012;
auraEl.style.cssText=`position:absolute;left:50%;top:${startTopPct*100}%;width:340px;height:250px;border-radius:50%;transform:translate3d(-50%,-50%,0);opacity:${reduced?".72":"0"};will-change:opacity,transform;background:radial-gradient(ellipse 38% 34% at 50% 52%,${rg(tok.disp[1],tok.dark?.085:.05)} 0%,transparent 68%),radial-gradient(ellipse 46% 42% at 50% 52%,${rg(tok.disp[1],inA)} 0%,transparent 72%),radial-gradient(ellipse 72% 64% at 50% 50%,${rg(tok.disp[0],outA)} 0%,transparent 80%);`;
const whaleWrap=document.createElement("div");whaleWrap.style.cssText=`position:absolute;left:50%;top:${startTopPct*100}%;display:flex;align-items:center;justify-content:center;transform:translate3d(-50%,-50%,0);transform-origin:center center;opacity:${reduced?"1":"0"};will-change:opacity,transform;`;
const whaleInner=document.createElement("div");whaleInner.style.cssText=`display:flex;align-items:center;justify-content:center;will-change:transform;${reduced?"":"animation:dsp-float 3.8s ease-in-out .64s infinite alternate both;"}`;
const wg0=tok.dark?"#FAFCFF":tok.disp[0],wg1=tok.dark?tok.text:tok.disp[3],wg2=tok.disp[1],wr0=tok.dark?.62:.72,wr1=tok.dark?.20:.26;
whaleInner.innerHTML=`<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:clamp(62px,7.8vw,80px);height:auto;display:block;overflow:visible;"><defs><linearGradient id="dsp-wg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${wg0}" stop-opacity="${tok.dark?.98:.96}"/><stop offset="52%" stop-color="${wg1}" stop-opacity="${tok.dark?.92:.94}"/><stop offset="100%" stop-color="${wg2}" stop-opacity="${tok.dark?.90:.92}"/></linearGradient><linearGradient id="dsp-wb" x1="12" y1="22" x2="12" y2="9" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${tok.disp[1]}" stop-opacity="0.85"/><stop offset="55%" stop-color="${tok.disp[0]}" stop-opacity="0.28"/><stop offset="100%" stop-color="${tok.disp[0]}" stop-opacity="0"/></linearGradient><linearGradient id="dsp-wr" x1="1.5" y1="1.5" x2="18" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="${wr0}"/><stop offset="48%" stop-color="#FFFFFF" stop-opacity="${wr1}"/><stop offset="84%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><mask id="dsp-rm" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#FFFFFF" fill-rule="evenodd" d="${WHALE_D}"/><path fill="#000000" fill-rule="evenodd" transform="translate(0.24,0.28)" d="${WHALE_D}"/></mask><mask id="dsp-wm" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#FFFFFF" fill-rule="evenodd" d="${WHALE_D}"/></mask><linearGradient id="dsp-ws" x1="0" y1="0" x2="16" y2="8" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.62"/><stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><path fill="url(#dsp-wg)" fill-rule="evenodd" d="${WHALE_D}"/><path id="dsp-wb-p" fill="url(#dsp-wb)" fill-rule="evenodd" opacity="${reduced?(tok.dark?.22:.12):"0"}" d="${WHALE_D}"/><rect x="0" y="0" width="24" height="24" fill="url(#dsp-wr)" mask="url(#dsp-rm)"/><g mask="url(#dsp-wm)"><rect id="dsp-ws-r" x="-4" y="-4" width="16" height="32" fill="url(#dsp-ws)" opacity="0" style="transform:translate(-18px,0);"/></g></svg>`;
whaleWrap.appendChild(whaleInner);
const sheenClip=document.createElement("div");sheenClip.style.cssText="position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none;opacity:0;will-change:opacity;contain:strict;";
const sheenBar=document.createElement("div");sheenBar.style.cssText="position:absolute;inset:0;background:linear-gradient(119deg,transparent 22%,rgba(255,255,255,0.08) 38%,rgba(255,255,255,0.52) 50%,rgba(255,255,255,0.08) 62%,transparent 78%);will-change:transform;";
sheenClip.appendChild(sheenBar);
fgLayer.appendChild(auraEl);fgLayer.appendChild(whaleWrap);fgLayer.appendChild(sheenClip);
root.appendChild(bgPlate);root.appendChild(fgLayer);(document.body||docEl).appendChild(root);
const bouncePath=whaleInner.querySelector("#dsp-wb-p"),sheenRect=whaleInner.querySelector("#dsp-ws-r");
let whaleFxWorker=null,whaleFxUrl="",whaleFxActive=!1;
const whaleFxT0=performance.now();
function restoreWhaleSvg(){try{bouncePath.style.display="";const g=sheenRect&&sheenRect.closest?sheenRect.closest("g"):null;if(g)g.style.display="";}catch{}}
function setupWhaleFx(){
try{
if(typeof Worker!=="function"||typeof OffscreenCanvas!=="function"||typeof HTMLCanvasElement==="undefined"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return;
const cv=document.createElement("canvas");cv.id="dsp-whale-fx";cv.width=240;cv.height=240;cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;";
const off=cv.transferControlToOffscreen();
const url=URL.createObjectURL(new Blob(["("+whaleFxWorkerMain.toString()+")()"],{type:"text/javascript"}));
const w=new Worker(url);
whaleFxWorker=w;whaleFxUrl=url;
const fail=()=>{if(whaleFxWorker===w){try{w.terminate()}catch{}whaleFxWorker=null}if(whaleFxUrl===url){try{URL.revokeObjectURL(url)}catch{}whaleFxUrl=""}whaleFxActive=!1;try{cv.remove()}catch{}restoreWhaleSvg();try{bouncePath.style.opacity=String(reduced?(tok.dark?.22:.12):(tok.dark?.14:.08));if(sheenRect)sheenRect.style.opacity="0"}catch{}};
w.onmessage=ev=>{const d=ev.data||{};if(d.type==="ready"){if(whaleFxUrl){try{URL.revokeObjectURL(whaleFxUrl)}catch{}whaleFxUrl=""}}else if(d.type==="error")fail()};
w.onerror=()=>fail();
whaleInner.style.position="relative";whaleInner.appendChild(cv);
w.postMessage({type:"init",canvas:off,size:240,d:WHALE_D,c1:tok.disp[1],c2:tok.disp[0],bPeak:tok.dark?.42:.24,bRest:tok.dark?.14:.08,bReduced:tok.dark?.22:.12,sPk:tok.dark?.54:.34,reduced,elapsed:Math.max(0,performance.now()-whaleFxT0)},[off]);
whaleFxActive=!0;
try{bouncePath.style.display="none";const g=sheenRect&&sheenRect.closest?sheenRect.closest("g"):null;if(g)g.style.display="none";}catch{}
}catch(e){whaleFxActive=!1;try{restoreWhaleSvg()}catch{}}
}
setupWhaleFx();
const wa=(el,kf,opt)=>{try{return el&&typeof el.animate=="function"?el.animate(kf,opt):null}catch{return null}};
let domBg=null,domBgAnimated=!1;
function mountDomBg(){
if(domBg)return domBg;
const hDome=document.createElement("div");
const domeBg=tok.dark
?`radial-gradient(ellipse 64% 48% at 50% 104%,${rg(tok.disp[1],isWave?.28:.34)} 0%,${rg(tok.disp[0],isWave?.24:.28)} 26%,${rg(tok.disp[2],isWave?.13:.16)} 52%,${rg(tok.disp[2],isWave?.045:.06)} 72%,transparent 94%),radial-gradient(ellipse 98% 64% at 50% 112%,${rg(tok.disp[0],isWave?.16:.20)} 0%,${rg(tok.disp[2],isWave?.07:.095)} 44%,${rg(tok.disp[2],.02)} 70%,transparent 95%)`
:`radial-gradient(ellipse 66% 50% at 50% 104%,${rg(tok.disp[1],isWave?.22:.28)} 0%,${rg(tok.disp[0],isWave?.16:.21)} 28%,${rg(tok.disp[2],isWave?.08:.11)} 54%,${rg(tok.disp[2],isWave?.028:.04)} 74%,transparent 95%),radial-gradient(ellipse 100% 66% at 50% 112%,${rg(tok.disp[0],isWave?.11:.15)} 0%,${rg(tok.disp[2],isWave?.04:.055)} 48%,transparent 94%)`;
hDome.style.cssText=`position:absolute;inset:0;transform-origin:50% 100%;pointer-events:none;will-change:transform,opacity;background:${domeBg};`;
const hSurge=document.createElement("div");
hSurge.style.cssText=`position:absolute;inset:0;transform-origin:50% 100%;pointer-events:none;opacity:0;will-change:transform,opacity;background:radial-gradient(ellipse 58% 22% at 50% 88%,${rg(tok.dark?"#FFFFFF":tok.disp[1],tok.dark?.14:.16)} 0%,${rg(tok.disp[1],tok.dark?.18:.13)} 34%,transparent 74%);`;
const hDots=document.createElement("div");
const dotCol=rg(tok.dark?tok.disp[1]:tok.disp[0],tok.dark?(isWave?.20:.23):(isWave?.14:.17));
hDots.style.cssText=`position:absolute;left:0;right:0;top:0;bottom:-12px;pointer-events:none;will-change:transform;background-image:radial-gradient(circle,${dotCol} 0.9px,transparent 1.35px);background-size:6px 6px;-webkit-mask-image:radial-gradient(ellipse 62% 38% at 50% 100%,rgba(0,0,0,0.78) 0%,rgba(0,0,0,0.44) 30%,rgba(0,0,0,0.14) 56%,transparent 78%);mask-image:radial-gradient(ellipse 62% 38% at 50% 100%,rgba(0,0,0,0.78) 0%,rgba(0,0,0,0.44) 30%,rgba(0,0,0,0.14) 56%,transparent 78%);${reduced?"":"animation:dsp-dots 9s linear infinite;"}`;
bgPlate.appendChild(hDome);bgPlate.appendChild(hSurge);
let hChime=null,hKiss=null;
if(!isWave){
hChime=document.createElement("div");
hChime.style.cssText=`position:absolute;inset:0;transform-origin:50% 100%;pointer-events:none;opacity:0;will-change:transform,opacity;background:radial-gradient(ellipse 68% 21% at 50% 84%,${rg(tok.disp[1],tok.dark?.12:.068)} 0%,${rg(tok.disp[1],tok.dark?.085:.046)} 34%,${rg(tok.disp[0],tok.dark?.035:.018)} 64%,transparent 88%);`;
hKiss=document.createElement("div");
hKiss.style.cssText=`position:absolute;inset:0;pointer-events:none;opacity:${reduced?".85":"0"};will-change:opacity;background:radial-gradient(ellipse 46% 62% at 50% 72%,${rg(tok.disp[1],tok.dark?.11:.065)} 0%,${rg(tok.disp[0],tok.dark?.055:.032)} 42%,${rg(tok.disp[0],tok.dark?.018:.01)} 68%,transparent 92%);`;
bgPlate.appendChild(hChime);bgPlate.appendChild(hDots);bgPlate.appendChild(hKiss);
}else bgPlate.appendChild(hDots);
domBg={hDome,hSurge,hDots,hChime,hKiss};
return domBg;
}
function startDomBgAnimations(){
if(!domBg||domBgAnimated||reduced)return;domBgAnimated=!0;
const {hDome,hSurge,hChime,hKiss}=domBg;
wa(hDome,[{transform:"translate3d(0,8%,0) scaleY(0.76)",opacity:.45},{transform:"translate3d(0,0,0) scaleY(1)",opacity:1}],{duration:isWave?480:620,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"forwards"});
if(isWave){
wa(hSurge,[{transform:"translate3d(0,12%,0) scaleY(0.84)",opacity:0},{transform:"translate3d(0,0,0) scaleY(1)",opacity:.92,offset:.48},{transform:"translate3d(0,-10%,0) scaleY(1.08)",opacity:0}],{delay:85,duration:820,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"none"});
}else{
wa(hSurge,[{transform:"translate3d(0,14%,0) scaleY(0.82)",opacity:0},{transform:"translate3d(0,0,0) scaleY(1)",opacity:1,offset:.52},{transform:"translate3d(0,-8%,0) scaleY(1.06)",opacity:0}],{duration:620,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"none"});
wa(hChime,[{transform:"translate3d(0,-2.5%,0) scale(0.86,0.86)",opacity:0},{transform:"translate3d(0,0.5%,0) scale(1,0.97)",opacity:.74,offset:.5},{transform:"translate3d(0,4.5%,0) scale(1.1,0.8)",opacity:0}],{delay:420,duration:720,easing:"ease-in-out",fill:"none"});
wa(hKiss,[{opacity:0},{opacity:1}],{delay:140,duration:340,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
}
}
let veilAnim=null;
if(!reduced){
veilAnim=wa(root,[{opacity:0},{opacity:1}],{duration:140,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
if(veilAnim)veilAnim.onfinish=()=>{root.style.opacity="1";root.style.willChange="auto";try{veilAnim.cancel()}catch{}};else root.style.opacity="1";
const aIn=wa(auraEl,[{opacity:0},{opacity:1}],{delay:120,duration:340,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
if(aIn)aIn.onfinish=()=>{if(!done&&!exiting){auraEl.style.opacity="1";wa(auraEl,[{transform:"translate3d(-50%,-50%,0) scale(.98)",opacity:.92},{transform:"translate3d(-50%,-50%,0) scale(1.04)",opacity:1}],{duration:3800,easing:"ease-in-out",iterations:Infinity,direction:"alternate"})}};
wa(whaleWrap,[{transform:"translate3d(-50%,calc(-50% + 12px),0) scale(0.90)",opacity:0},{transform:"translate3d(-50%,-50%,0) scale(1)",opacity:1}],{delay:120,duration:520,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"forwards"});
const bPeak=tok.dark?.42:.24,bRest=tok.dark?.14:.08;
if(!whaleFxActive)wa(bouncePath,[{opacity:0},{opacity:bPeak,offset:.48},{opacity:bRest}],{delay:180,duration:920,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
const sPk=tok.dark?.54:.34;
if(!whaleFxActive)wa(sheenRect,[{transform:"translate(-18px,0)",opacity:0},{transform:"translate(14px,0)",opacity:sPk,offset:.5},{transform:"translate(44px,0)",opacity:0}],{delay:360,duration:800,easing:"ease-in-out",fill:"none"});
}
let done=!1,exiting=!1,rafId=0,exitTimer=0,failsafe=0,heroMarkEl=null,savedHeroOp="";
let renderKind="",vw=1,vh=1,dpr=1,cols=1,rows=1,halfDiag=1,waveStart=0,atlasCv=null;
const CW=7,CH=15,SW=14,SH=30,CHARS="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",CLEN=CHARS.length;
function buildAtlas(){
const aW=CLEN*SW,wRow=document.createElement("canvas");wRow.width=aW;wRow.height=SH;
const wr=wRow.getContext("2d");if(!wr)return null;
wr.font="20px ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace";wr.fillStyle="#FFFFFF";wr.textAlign="center";wr.textBaseline="middle";
for(let i=0;i<CLEN;i++)wr.fillText(CHARS[i],i*SW+SW*.5,SH*.5);
const at=document.createElement("canvas");at.width=aW;at.height=SH*6;
const acx=at.getContext("2d"),tmp=document.createElement("canvas");tmp.width=aW;tmp.height=SH;const tc=tmp.getContext("2d");
if(!acx||!tc)return null;
const palRows=[tok.ink,spLut[0],spLut[1],spLut[2],spLut[3],tok.waveRgb];
for(let ri=0;ri<6;ri++){const cc=palRows[ri];tc.globalCompositeOperation="copy";tc.drawImage(wRow,0,0);tc.globalCompositeOperation="source-in";tc.fillStyle=`rgb(${cc[0]},${cc[1]},${cc[2]})`;tc.fillRect(0,0,aW,SH);acx.drawImage(tmp,0,ri*SH)}
return at;
}
/* ---- WebGL glyph composer: keeps the original grid/wave math, replaces thousands of drawImage calls with one draw call ---- */
let glCanvas=null,gl=null,glProg=null,glBuf=null,glLoc=null,texAtlas=null,texAmb=null,texWave=null,ambData=null,waveData=null;
const GL_VS="attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}";
const GL_FS=`precision mediump float;
uniform sampler2D uAmb;uniform sampler2D uWave;uniform sampler2D uAtlas;
uniform vec2 uGrid;uniform vec2 uPx;uniform float uDpr;uniform vec2 uAtlasSize;
void main(){
vec2 css=vec2(gl_FragCoord.x/uDpr,(uPx.y-gl_FragCoord.y)/uDpr);
vec2 cell=floor(vec2(css.x/7.0,css.y/15.0));
if(cell.x<0.0||cell.y<0.0||cell.x>=uGrid.x||cell.y>=uGrid.y){gl_FragColor=vec4(0.0);return;}
vec2 cuv=(cell+0.5)/uGrid;
vec4 a=texture2D(uAmb,cuv);vec4 w=texture2D(uWave,cuv);
vec2 f=vec2(css.x/7.0-cell.x,css.y/15.0-cell.y);
vec4 outc=vec4(0.0);
if(a.a>0.5&&a.b>0.001){
float gi=floor(a.r*255.0+0.5),row=floor(a.g*255.0+0.5);
vec4 g=texture2D(uAtlas,vec2((gi*14.0+f.x*14.0)/uAtlasSize.x,(row*30.0+f.y*30.0)/uAtlasSize.y));
float ca=g.a*a.b;outc=vec4(g.rgb*ca,ca);
}
if(w.a>0.5&&w.b>0.001){
float gi=floor(w.r*255.0+0.5),row=floor(w.g*255.0+0.5);
vec4 g=texture2D(uAtlas,vec2((gi*14.0+f.x*14.0)/uAtlasSize.x,(row*30.0+f.y*30.0)/uAtlasSize.y));
float ca=g.a*w.b;vec4 cw=vec4(g.rgb*ca,ca);outc=cw+outc*(1.0-cw.a);
}
gl_FragColor=outc;
}`;
function glMakeShader(g,type,src){const s=g.createShader(type);if(!s)return null;g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){try{g.deleteShader(s)}catch{}return null}return s}
function initWaveGL(){
try{
const cv=document.createElement("canvas");cv.className="dsp-grid-canvas";
const opt={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false};
const g=cv.getContext("webgl",opt)||cv.getContext("experimental-webgl",opt);if(!g)return !1;
const vs=glMakeShader(g,g.VERTEX_SHADER,GL_VS),fs=glMakeShader(g,g.FRAGMENT_SHADER,GL_FS);if(!vs||!fs)return !1;
const pr=g.createProgram();if(!pr)return !1;g.attachShader(pr,vs);g.attachShader(pr,fs);g.bindAttribLocation(pr,0,"aPos");g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){try{g.deleteProgram(pr)}catch{};return !1}
const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,!1,0,0);
const mkTex=(unit,filter)=>{const t=g.createTexture();if(!t)return null;g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,filter);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,filter);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t};
const tAmb=mkTex(0,g.NEAREST),tWave=mkTex(1,g.NEAREST),tAtlas=mkTex(2,g.LINEAR);if(!tAmb||!tWave||!tAtlas)return !1;
try{g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,atlasCv);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}catch{return !1}
g.useProgram(pr);g.uniform1i(g.getUniformLocation(pr,"uAmb"),0);g.uniform1i(g.getUniformLocation(pr,"uWave"),1);g.uniform1i(g.getUniformLocation(pr,"uAtlas"),2);
const loc={uAmb:g.getUniformLocation(pr,"uAmb"),uWave:g.getUniformLocation(pr,"uWave"),uAtlas:g.getUniformLocation(pr,"uAtlas"),uGrid:g.getUniformLocation(pr,"uGrid"),uPx:g.getUniformLocation(pr,"uPx"),uDpr:g.getUniformLocation(pr,"uDpr"),uAtlasSize:g.getUniformLocation(pr,"uAtlasSize")};
if(!loc.uGrid||!loc.uPx||!loc.uDpr||!loc.uAtlasSize)return !1;
cv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:${reduced?"1":"0"};transform-origin:50% 45.5%;will-change:opacity,transform;`;
bgPlate.appendChild(cv);
glCanvas=cv;gl=g;glProg=pr;glBuf=buf;glLoc=loc;texAmb=tAmb;texWave=tWave;texAtlas=tAtlas;
return !0;
}catch{return !1}
}
function drawGL(){
if(!gl||!glCanvas)return;
const w=glCanvas.width,h=glCanvas.height;if(w<1||h<1)return;
gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.useProgram(glProg);gl.bindBuffer(gl.ARRAY_BUFFER,glBuf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,!1,0,0);
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texAmb);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texAtlas);
gl.uniform1i(glLoc.uAmb,0);gl.uniform1i(glLoc.uWave,1);gl.uniform1i(glLoc.uAtlas,2);gl.uniform2f(glLoc.uGrid,cols,rows);gl.uniform2f(glLoc.uPx,w,h);gl.uniform1f(glLoc.uDpr,dpr);gl.uniform2f(glLoc.uAtlasSize,CLEN*SW,SH*6);
gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
}
function paintAmbientGL(){
if(!gl||!glCanvas)return;
vw=Math.max(1,window.innerWidth);vh=Math.max(1,window.innerHeight);dpr=Math.min(1.25,window.devicePixelRatio||1);
const pw=Math.max(1,Math.round(vw*dpr)),ph=Math.max(1,Math.round(vh*dpr));
if(glCanvas.width!==pw||glCanvas.height!==ph){glCanvas.width=pw;glCanvas.height=ph}
cols=Math.max(1,Math.ceil(vw/CW));rows=Math.max(1,Math.ceil(vh/CH));halfDiag=Math.hypot(vw,vh)*.5;
const n=cols*rows;if(!ambData||ambData.length!==n*4){ambData=new Uint8Array(n*4);waveData=new Uint8Array(n*4)}else{ambData.fill(0);waveData.fill(0)}
const cx=vw*.5,cy=vh*.455,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05);
const dg=Math.hypot(vw,vh),lR=dg*.34,lR2=lR*lR,iLR=1/lR,ba=[2.85,.52,4.62],hu=[.04,.54,.8];
const lbs=ba.map((an,k)=>({x:(.5+.36*Math.cos(an))*vw,y:(.5+.31*Math.sin(an))*vh,h:hu[k]}));
const iB=tok.dark?.145:.188,cap=tok.dark?.72:.74,useSpec=tok.spCode!==5;
for(let r=0;r<rows;r++){
const py=r*CH+CH*.5,ey=sm(0,fxR,Math.min(r,rows-1-r)+.5),dyC=(py-cy)/76;
for(let c=0;c<cols;c++){
const px=c*CW+CW*.5,ed=sm(0,fxC,Math.min(c,cols-1-c)+.5)*ey;if(ed<.03)continue;
const dxC=(px-cx)/88,cM=lr(.02,1,sm(.6,1.95,Math.sqrt(dxC*dxC+dyC*dyC)));
const qn=.5+.28*Math.sin(px*.031+py*.019)+.22*Math.cos(px*.017-py*.029);
const pa=.38+.62*sm(.28,.72,.5+.5*Math.sin(px*.051-py*.037+1.7));
const cld=(.30+.70*sm(.32,.68,qn))*pa;
let nW=0,nH=0;
for(let k=0;k<3;k++){const lb=lbs[k],lx=px-lb.x,ly=py-lb.y,d2=lx*lx+ly*ly;if(d2<lR2){const u=1-Math.sqrt(d2)*iLR,s0=u*u*(3-2*u),ws=s0*(.3+.7*s0)*.82;nW+=ws;nH+=lb.h*ws}}
if(nW>1)nW=1;
const al=Math.min(cap,iB*cld*ed*cM*(1+nW*(tok.dark?.85:.56)));
if(al<.028)continue;
const qa=Math.round(al*25)/25;
const i=r*cols+c,isD=h2(c*7+13,r*11+3)<.3,gh=Math.imul(i*17+Math.floor(h2(c*31+7,r*47+19)*97),2654435761)>>>0;
const gIdx=isD?gh%10:10+gh%52;
let row=0;
if(useSpec&&nW>.22){const hh=(nH/Math.max(nW,.01))%1;row=1+Math.min(3,Math.floor((hh<0?hh+1:hh)*4))}
const o=i*4;ambData[o]=gIdx;ambData[o+1]=row;ambData[o+2]=Math.round(qa*255);ambData[o+3]=255;
}
}
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texAmb);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,ambData);
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,waveData);
drawGL();
}
function waveLoopGL(now){
if(done||exiting||!gl||reduced)return;
rafId=0;
const el=Math.max(0,now-waveStart);
waveData.fill(0);
const R1=Math.max(0,(el-70)*.50),bw1=88+R1*.13,env1=Math.exp(-R1/(halfDiag*1.15));
const R2=Math.max(0,(el-210)*.39),bw2=72+R2*.11,env2=Math.exp(-R2/(halfDiag*.95));
if(R2>halfDiag*1.45){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,cols,rows,gl.RGBA,gl.UNSIGNED_BYTE,waveData);drawGL();return}
const cx=vw*.5,cy=vh*.455,band1=bw1*1.75,band2=bw2*1.75,rMax=R1+band1;
const c0=Math.max(0,Math.floor((cx-rMax)/CW)),c1=Math.min(cols-1,Math.ceil((cx+rMax)/CW));
const r0=Math.max(0,Math.floor((cy-rMax)/CH)),r1=Math.min(rows-1,Math.ceil((cy+rMax)/CH));
if(c1>=c0&&r1>=r0){
const invBw1=1/bw1,invBw2=1/bw2,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05),has2=el>210,useSpec=tok.spCode!==5;
const kA=tok.dark?.56:.62,cap=tok.dark?.68:.72,pK=3/(Math.PI*2);
for(let r=r0;r<=r1;r++){
const py=r*CH+CH*.5,dy=py-cy,dyC=dy/76,ey=sm(0,fxR,Math.min(r,rows-1-r)+.5);
for(let c=c0;c<=c1;c++){
const px=c*CW+CW*.5,dx=px-cx,dist=Math.sqrt(dx*dx+dy*dy);
const d1=Math.abs(dist-R1),d2=has2?Math.abs(dist-R2):1e9;
if(d1>band1&&d2>band2)continue;
let hv=0;
if(d1<=band1){const t1=d1*invBw1;hv+=Math.cos((dist-R1)*.068)*Math.exp(-t1*t1)*env1}
if(d2<=band2){const t2=d2*invBw2;hv+=.62*Math.cos((dist-R2)*.082)*Math.exp(-t2*t2)*env2}
let wAmp=Math.abs(hv)*1.95;if(wAmp>1)wAmp=1;if(wAmp<.09)continue;
const ed=sm(0,fxC,Math.min(c,cols-1-c)+.5)*ey;if(ed<.03)continue;
const dxC=dx/88,cM=lr(.05,1,sm(.6,1.95,Math.sqrt(dxC*dxC+dyC*dyC)));
const al=Math.min(cap,kA*wAmp*ed*cM);if(al<.05)continue;
const qa=Math.round(al*20)/20;
const i=r*cols+c,gh=Math.imul(Math.floor(el*.006*(.35+(i%7)*.06)+wAmp*3.8)+i*17,2654435761)>>>0;
const gIdx=(i%10<3)?gh%10:10+gh%52;
let row=5;
if(useSpec&&wAmp>.30){let p=Math.atan2(dy,dx)*pK+hv*.32;p-=Math.floor(p);row=1+Math.min(3,Math.floor(p*4))}
const o=i*4;waveData[o]=gIdx;waveData[o+1]=row;waveData[o+2]=Math.round(qa*255);waveData[o+3]=255;
}
}
}
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,cols,rows,gl.RGBA,gl.UNSIGNED_BYTE,waveData);
drawGL();
rafId=requestAnimationFrame(waveLoop);
}
/* ---- Canvas2D fallback for environments without WebGL ---- */
let ambCv=null,aCtx=null,waveCv=null,wCtx=null,dirty=null;
function paintAmbient2D(){
if(!aCtx||!ambCv||!atlasCv)return;
vw=Math.max(1,window.innerWidth);vh=Math.max(1,window.innerHeight);dpr=Math.min(1.25,window.devicePixelRatio||1);
const pw=Math.max(1,Math.round(vw*dpr)),ph=Math.max(1,Math.round(vh*dpr));
ambCv.width=pw;ambCv.height=ph;if(waveCv){waveCv.width=pw;waveCv.height=ph;wCtx&&wCtx.setTransform(dpr,0,0,dpr,0,0)}
cols=Math.max(1,Math.ceil(vw/CW));rows=Math.max(1,Math.ceil(vh/CH));halfDiag=Math.hypot(vw,vh)*.5;dirty=null;
aCtx.setTransform(dpr,0,0,dpr,0,0);aCtx.clearRect(0,0,vw,vh);
const cx=vw*.5,cy=vh*.455,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05);
const dg=Math.hypot(vw,vh),lR=dg*.34,lR2=lR*lR,iLR=1/lR,ba=[2.85,.52,4.62],hu=[.04,.54,.8];
const lbs=ba.map((an,k)=>({x:(.5+.36*Math.cos(an))*vw,y:(.5+.31*Math.sin(an))*vh,h:hu[k]}));
const iB=tok.dark?.145:.188,cap=tok.dark?.72:.74,useSpec=tok.spCode!==5;
let lastA=-1;
for(let r=0;r<rows;r++){
const py=r*CH+CH*.5,ey=sm(0,fxR,Math.min(r,rows-1-r)+.5),dyC=(py-cy)/76;
for(let c=0;c<cols;c++){
const px=c*CW+CW*.5,ed=sm(0,fxC,Math.min(c,cols-1-c)+.5)*ey;if(ed<.03)continue;
const dxC=(px-cx)/88,cM=lr(.02,1,sm(.6,1.95,Math.sqrt(dxC*dxC+dyC*dyC)));
const qn=.5+.28*Math.sin(px*.031+py*.019)+.22*Math.cos(px*.017-py*.029);
const pa=.38+.62*sm(.28,.72,.5+.5*Math.sin(px*.051-py*.037+1.7));
const cld=(.30+.70*sm(.32,.68,qn))*pa;
let nW=0,nH=0;
for(let k=0;k<3;k++){const lb=lbs[k],lx=px-lb.x,ly=py-lb.y,d2=lx*lx+ly*ly;if(d2<lR2){const u=1-Math.sqrt(d2)*iLR,s0=u*u*(3-2*u),ws=s0*(.3+.7*s0)*.82;nW+=ws;nH+=lb.h*ws}}
if(nW>1)nW=1;
const al=Math.min(cap,iB*cld*ed*cM*(1+nW*(tok.dark?.85:.56)));
if(al<.028)continue;
const qa=Math.round(al*25)/25;if(qa!==lastA){lastA=qa;aCtx.globalAlpha=qa}
const i=r*cols+c,isD=h2(c*7+13,r*11+3)<.3,gh=Math.imul(i*17+Math.floor(h2(c*31+7,r*47+19)*97),2654435761)>>>0;
const gIdx=isD?gh%10:10+gh%52;
let row=0;
if(useSpec&&nW>.22){const hh=(nH/Math.max(nW,.01))%1;row=1+Math.min(3,Math.floor((hh<0?hh+1:hh)*4))}
aCtx.drawImage(atlasCv,gIdx*SW,row*SH,SW,SH,c*CW,r*CH,CW,CH);
}
}
aCtx.globalAlpha=1;
}
function waveLoop2D(now){
if(done||exiting||!wCtx||!atlasCv||reduced)return;
rafId=0;
const el=Math.max(0,now-waveStart);
if(dirty){wCtx.clearRect(dirty[0],dirty[1],dirty[2],dirty[3]);dirty=null}
const R1=Math.max(0,(el-70)*.50),bw1=88+R1*.13,env1=Math.exp(-R1/(halfDiag*1.15));
const R2=Math.max(0,(el-210)*.39),bw2=72+R2*.11,env2=Math.exp(-R2/(halfDiag*.95));
if(R2>halfDiag*1.45)return;
const cx=vw*.5,cy=vh*.455,band1=bw1*1.75,band2=bw2*1.75,rMax=R1+band1;
const c0=Math.max(0,Math.floor((cx-rMax)/CW)),c1=Math.min(cols-1,Math.ceil((cx+rMax)/CW));
const r0=Math.max(0,Math.floor((cy-rMax)/CH)),r1=Math.min(rows-1,Math.ceil((cy+rMax)/CH));
if(c1<c0||r1<r0){rafId=requestAnimationFrame(waveLoop);return}
dirty=[c0*CW,r0*CH,(c1-c0+1)*CW,(r1-r0+1)*CH];
const invBw1=1/bw1,invBw2=1/bw2,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05),has2=el>210,useSpec=tok.spCode!==5;
const kA=tok.dark?.56:.62,cap=tok.dark?.68:.72,pK=3/(Math.PI*2);
let lastA=-1;
for(let r=r0;r<=r1;r++){
const py=r*CH+CH*.5,dy=py-cy,dyC=dy/76,ey=sm(0,fxR,Math.min(r,rows-1-r)+.5);
for(let c=c0;c<=c1;c++){
const px=c*CW+CW*.5,dx=px-cx,dist=Math.sqrt(dx*dx+dy*dy);
const d1=Math.abs(dist-R1),d2=has2?Math.abs(dist-R2):1e9;
if(d1>band1&&d2>band2)continue;
let hv=0;
if(d1<=band1){const t1=d1*invBw1;hv+=Math.cos((dist-R1)*.068)*Math.exp(-t1*t1)*env1}
if(d2<=band2){const t2=d2*invBw2;hv+=.62*Math.cos((dist-R2)*.082)*Math.exp(-t2*t2)*env2}
let wAmp=Math.abs(hv)*1.95;if(wAmp>1)wAmp=1;if(wAmp<.09)continue;
const ed=sm(0,fxC,Math.min(c,cols-1-c)+.5)*ey;if(ed<.03)continue;
const dxC=dx/88,cM=lr(.05,1,sm(.6,1.95,Math.sqrt(dxC*dxC+dyC*dyC)));
const al=Math.min(cap,kA*wAmp*ed*cM);if(al<.05)continue;
const qa=Math.round(al*20)/20;if(qa!==lastA){lastA=qa;wCtx.globalAlpha=qa}
const i=r*cols+c,gh=Math.imul(Math.floor(el*.006*(.35+(i%7)*.06)+wAmp*3.8)+i*17,2654435761)>>>0;
const gIdx=(i%10<3)?gh%10:10+gh%52;
let row=5;
if(useSpec&&wAmp>.30){let p=Math.atan2(dy,dx)*pK+hv*.32;p-=Math.floor(p);row=1+Math.min(3,Math.floor(p*4))}
wCtx.drawImage(atlasCv,gIdx*SW,row*SH,SW,SH,c*CW,r*CH,CW,CH);
}
}
wCtx.globalAlpha=1;
rafId=requestAnimationFrame(waveLoop);
}
function initWave2D(){
if(done||exiting||!isWave||!atlasCv)return;
ambCv=document.createElement("canvas");ambCv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:${reduced?"1":"0"};transform-origin:50% 45.5%;will-change:opacity,transform;`;
aCtx=ambCv.getContext("2d");
waveCv=document.createElement("canvas");waveCv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;";
wCtx=waveCv.getContext("2d");
bgPlate.appendChild(ambCv);bgPlate.appendChild(waveCv);
paintAmbient2D();
if(!reduced){
wa(ambCv,[{opacity:0,transform:"scale(0.988)"},{opacity:1,transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
waveStart=performance.now();rafId=requestAnimationFrame(waveLoop);
}
}
function waveLoop(now){
if(done||exiting||reduced)return;
if(renderKind==="gl")waveLoopGL(now);else if(renderKind==="2d")waveLoop2D(now);
}
function splashWorkerMain(){
"use strict";
const CW=7,CH=15,SW=14,SH=30,CHARS="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",CLEN=CHARS.length;
const GLYPH_RLE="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";
const LUT_W=512,LUT_ROWS=8,MAX_GL=8;
const GL_VS="attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}";
const GL_FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uAmb;uniform sampler2D uWave;uniform sampler2D uAtlas;uniform sampler2D uLut;
uniform vec2 uGrid;uniform vec2 uPx;uniform float uDpr;uniform vec2 uAtlasSize;uniform vec2 uVw;
uniform float uMode;uniform vec4 uBase;uniform vec4 uDotCol;
uniform vec4 uDome1;uniform vec4 uDome2;uniform vec4 uSurgeG;uniform vec4 uChimeG;uniform vec4 uKissG;
uniform vec4 uDomeAnim;uniform vec4 uSurgeAnim;uniform vec4 uChimeAnim;uniform float uChimeSy;uniform float uKissOp;uniform float uDotsTy;
float rd(vec2 p,vec4 g){vec2 q=(p-g.xy)/g.zw;return length(q);}
vec4 lut(float row,float d){return texture2D(uLut,vec2(clamp(d,0.0,1.0),(row+0.5)/8.0));}
vec4 over(vec4 dst,vec4 layer,float op){layer*=op;return layer+dst*(1.0-layer.a);}
void main(){
vec2 css=vec2(gl_FragCoord.x/uDpr,(uPx.y-gl_FragCoord.y)/uDpr);
vec4 bg=vec4(uBase.rgb,1.0);
if(uMode>0.5||css.y>=uVw.y*0.44){
vec2 org=vec2(uVw.x*0.5,uVw.y);
vec2 pd=vec2(css.x,org.y+(css.y-org.y-uDomeAnim.y)/max(uDomeAnim.z,0.0001));
vec4 d1=lut(0.0,rd(pd,uDome1));
vec4 d2=lut(1.0,rd(pd,uDome2));
vec4 dome=d1+d2*(1.0-d1.a);
bg=over(bg,dome,uDomeAnim.x);
vec2 ps=vec2(css.x,org.y+(css.y-org.y-uSurgeAnim.y)/max(uSurgeAnim.z,0.0001));
bg=over(bg,lut(2.0,rd(ps,uSurgeG)),uSurgeAnim.x);
if(uMode>0.5){
vec2 pc=vec2(org.x+(css.x-org.x-uChimeAnim.y)/max(uChimeAnim.w,0.0001),org.y+(css.y-org.y-uChimeAnim.z)/max(uChimeSy,0.0001));
bg=over(bg,lut(3.0,rd(pc,uChimeG)),uChimeAnim.x);
}
vec2 q=vec2(css.x,css.y-uDotsTy);
float fH=uVw.y+12.0;
vec2 dv=mod(q,6.0)-3.0;
float rr=length(dv);
float ramp=1.0-clamp((rr-0.9)/(1.35-0.9),0.0,1.0);
vec2 mc=vec2(uVw.x*0.5,fH);
vec2 mq=(q-mc)/vec2(uVw.x*0.62,fH*0.38);
float md=length(mq);
float maskA=0.0;
if(md<0.30){maskA=mix(0.78,0.44,md/0.30);}
else if(md<0.56){maskA=mix(0.44,0.14,(md-0.30)/0.26);}
else if(md<0.78){maskA=mix(0.14,0.0,(md-0.56)/0.22);}
float da=uDotCol.a*ramp*maskA;
bg=over(bg,vec4(uDotCol.rgb*da,da),1.0);
if(uMode>0.5){bg=over(bg,lut(4.0,rd(css,uKissG)),uKissOp);}
}
vec4 fg=vec4(0.0);
if(uMode<0.5){
vec2 cell=floor(vec2(css.x/7.0,css.y/15.0));
if(cell.x>=0.0&&cell.y>=0.0&&cell.x<uGrid.x&&cell.y<uGrid.y){
vec2 cuv=(cell+0.5)/uGrid;
vec4 a=texture2D(uAmb,cuv);vec4 w=texture2D(uWave,cuv);
vec2 f=vec2(css.x/7.0-cell.x,css.y/15.0-cell.y);
if(a.a>0.5&&a.b>0.001){
float gi=floor(a.r*255.0+0.5),row=floor(a.g*255.0+0.5);
vec4 g=texture2D(uAtlas,vec2((gi*14.0+f.x*14.0)/uAtlasSize.x,(row*30.0+f.y*30.0)/uAtlasSize.y));
float ca=g.a*a.b;fg=vec4(g.rgb*ca,ca);
}
if(w.a>0.5&&w.b>0.001){
float gi=floor(w.r*255.0+0.5),row=floor(w.g*255.0+0.5);
vec4 g=texture2D(uAtlas,vec2((gi*14.0+f.x*14.0)/uAtlasSize.x,(row*30.0+f.y*30.0)/uAtlasSize.y));
float ca=g.a*w.b;vec4 cw=vec4(g.rgb*ca,ca);fg=cw+fg*(1.0-cw.a);
}
}
}
vec4 res=fg+bg*(1.0-fg.a);
gl_FragColor=vec4(res.rgb,1.0);
}`;
let cv=null,gl=null,prog=null,buf=null,loc=null,texAmb=null,texWave=null,texAtlas=null,texLut=null,atlasBytes=null;
let cols=1,rows=1,vw=1,vh=1,dpr=1,halfDiag=1,waveStart=0,lastElapsed=0;
let ambData=null,waveData=null,edgeArr=null,cmArr=null,k7Arr=null,i17Arr=null;
let tok=null,spLut=null,reduced=!1,stopped=!1,running=!1,frames=0,rafId=0,hasRaf=typeof requestAnimationFrame=="function",lastErr="";
let mode=0,bg=null,lutData=null;
const isWaveMode=()=>mode<.5;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const lr=(a,b,u)=>a+(b-a)*u;
function bez(x1,y1,x2,y2){const A=(a,b)=>1-3*b+3*a,B=(a,b)=>3*b-6*a,C=a=>3*a;const ax=A(x1,x2),bx=B(x1,x2),cx=C(x1),ay=A(y1,y2),by=B(y1,y2),cy=C(y1);return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<26;i++){const v=((ax*t+bx)*t+cx)*t;if(v<x)lo=t;else hi=t;t=(lo+hi)*.5}return ((ay*t+by)*t+cy)*t}}
const easeDome=bez(.16,1,.3,1),easeOut=bez(.22,1,.36,1);
function glMakeShader(g,type,src){const s=g.createShader(type);if(!s)return null;g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){try{g.deleteShader(s)}catch{}return null}return s}
function buildAtlasBytes(){
const aW=CLEN*SW,total=aW*SH,W=aW,H=SH*6;
const bin=atob(GLYPH_RLE),mask=new Uint8Array(total);
let p=0;
for(let i=0;i<bin.length;i+=3){
const v=bin.charCodeAt(i),n=bin.charCodeAt(i+1)|(bin.charCodeAt(i+2)<<8);
if(p+n>total)break;
mask.fill(v,p,p+n);p+=n;
}
const palRows=[tok.ink,spLut[0],spLut[1],spLut[2],spLut[3],tok.waveRgb];
const out=new Uint8Array(W*H*4);let o=0;
for(let ri=0;ri<6;ri++){
const cc=palRows[ri]||[255,255,255],cr=cc[0],cg=cc[1],cb=cc[2];
for(let k=0;k<total;k++){
const al=mask[k];
out[o++]=(cr*al+127)/255|0;out[o++]=(cg*al+127)/255|0;out[o++]=(cb*al+127)/255|0;out[o++]=al;
}
}
return out;
}
function buildLut(cfg){
const stops=[cfg.stops.dome1,cfg.stops.dome2,cfg.stops.surge,cfg.stops.chime,cfg.stops.kiss];
const out=new Uint8Array(LUT_W*LUT_ROWS*4);
for(let ri=0;ri<5;ri++){
const st=stops[ri]||[];
for(let x=0;x<LUT_W;x++){
const d=x/(LUT_W-1);
let r=0,g=0,b=0,a=0;
if(st.length){
let s0=st[0],s1=st[st.length-1];
if(d<=s0[0]){a=s0[4];r=s0[1]*a;g=s0[2]*a;b=s0[3]*a}
else if(d>=s1[0]){a=s1[4];r=s1[1]*a;g=s1[2]*a;b=s1[3]*a}
else{
for(let i=0;i<st.length-1;i++){
const p=st[i],q=st[i+1];
if(d>=p[0]&&d<=q[0]){const k=q[0]>p[0]?(d-p[0])/(q[0]-p[0]):0;const pa=p[4],qa=q[4];const pr=p[1]*pa,pg=p[2]*pa,pb=p[3]*pa,qr=q[1]*qa,qg=q[2]*qa,qb=q[3]*qa;r=lr(pr,qr,k);g=lr(pg,qg,k);b=lr(pb,qb,k);a=lr(pa,qa,k);break}
}
}
}
const o=(ri*LUT_W+x)*4;
out[o]=Math.round(cl(r)*255);out[o+1]=Math.round(cl(g)*255);out[o+2]=Math.round(cl(b)*255);out[o+3]=Math.round(cl(a)*255);
}
}
return out;
}
function initGL(){
const opt={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:"high-performance"};
const g=cv.getContext("webgl",opt)||cv.getContext("experimental-webgl",opt);if(!g)return !1;
const vs=glMakeShader(g,g.VERTEX_SHADER,GL_VS),fs=glMakeShader(g,g.FRAGMENT_SHADER,GL_FS);if(!vs||!fs)return !1;
const pr=g.createProgram();if(!pr)return !1;g.attachShader(pr,vs);g.attachShader(pr,fs);g.bindAttribLocation(pr,0,"aPos");g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){try{g.deleteProgram(pr)}catch{};return !1}
const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,!1,0,0);
const mkTex=(unit,filter)=>{const t=g.createTexture();if(!t)return null;g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,filter);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,filter);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t};
const ta=mkTex(0,g.NEAREST),tw=mkTex(1,g.NEAREST),tt=mkTex(2,g.LINEAR),tl=mkTex(3,g.LINEAR);if(!ta||!tw||!tt||!tl)return !1;
try{g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,tt);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,CLEN*SW,SH*6,0,g.RGBA,g.UNSIGNED_BYTE,atlasBytes)}catch{return !1}
g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,tl);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,LUT_W,LUT_ROWS,0,g.RGBA,g.UNSIGNED_BYTE,lutData);
g.useProgram(pr);g.uniform1i(g.getUniformLocation(pr,"uAmb"),0);g.uniform1i(g.getUniformLocation(pr,"uWave"),1);g.uniform1i(g.getUniformLocation(pr,"uAtlas"),2);g.uniform1i(g.getUniformLocation(pr,"uLut"),3);
const l={};
for(const n of ["uAmb","uWave","uAtlas","uLut","uGrid","uPx","uDpr","uAtlasSize","uVw","uMode","uBase","uDotCol","uDome1","uDome2","uSurgeG","uChimeG","uKissG","uDomeAnim","uSurgeAnim","uChimeAnim","uChimeSy","uKissOp","uDotsTy"])l[n]=g.getUniformLocation(pr,n);
if(!l.uGrid||!l.uPx||!l.uDpr||!l.uAtlasSize)return !1;
gl=g;prog=pr;buf=b;loc=l;texAmb=ta;texWave=tw;texAtlas=tt;texLut=tl;return !0;
}
function applyBgGeo(){
if(!gl||!bg||!loc)return;
const geo=bg.geo;
const setG=(n,a)=>{if(loc[n]&&a)gl.uniform4f(loc[n],a[0]*vw,a[1]*vh,a[2]*vw,a[3]*vh)};
setG("uDome1",geo.dome1);setG("uDome2",geo.dome2);setG("uSurgeG",geo.surge);setG("uChimeG",geo.chime);setG("uKissG",geo.kiss);
if(loc.uVw)gl.uniform2f(loc.uVw,vw,vh);
if(loc.uBase)gl.uniform4f(loc.uBase,bg.base[0],bg.base[1],bg.base[2],1);
if(loc.uDotCol)gl.uniform4f(loc.uDotCol,bg.dot[0],bg.dot[1],bg.dot[2],bg.dot[3]);
if(loc.uMode)gl.uniform1f(loc.uMode,mode);
}
function applyBgAnim(t){
if(!gl||!loc)return;
let domeOp=1,domeTy=0,domeSy=1,surgeOp=0,surgeTy=0,surgeSy=1,chimeOp=0,chimeTx=0,chimeTy=0,chimeSx=1,chimeSy=1,kissOp=0,dotsTy=0;
if(reduced){
domeOp=1;kissOp=isWaveMode()?0:.85;
}else{
const du=cl(t/(isWaveMode()?480:620)),dp=easeDome(du);
domeOp=lr(.45,1,dp);domeTy=lr(.08*vh,0,dp);domeSy=lr(.76,1,dp);
const sd=isWaveMode()?85:0,sdu=isWaveMode()?820:620,su=(t-sd)/sdu;
if(su>0){
const p=easeOut(cl(su)),off=isWaveMode()?.48:.52,midOp=isWaveMode()?.92:1;
if(p<=off){const k=off?p/off:1;surgeOp=lr(0,midOp,k);surgeTy=lr((isWaveMode()?.12:.14)*vh,0,k);surgeSy=lr(isWaveMode()?.84:.82,1,k)}
else{const k=(p-off)/(1-off);surgeOp=lr(midOp,0,k);surgeTy=lr(0,(isWaveMode()?-.10:-.08)*vh,k);surgeSy=lr(1,isWaveMode()?1.08:1.06,k)}
}
if(!isWaveMode()){
const cu=(t-420)/720;
if(cu>0&&cu<1){
const q=cl(cu),p=.5-.5*Math.cos(Math.PI*q);chimeOp=.74*Math.sin(Math.PI*q);
if(p<=.5){const k=p/.5;chimeTy=lr(-.025*vh,.005*vh,k);chimeSx=lr(.86,1,k);chimeSy=lr(.86,.97,k)}
else{const k=(p-.5)/.5;chimeTy=lr(.005*vh,.045*vh,k);chimeSx=lr(1,1.10,k);chimeSy=lr(.97,.80,k)}
}
const ku=(t-140)/340;if(ku>0)kissOp=easeOut(cl(ku));else kissOp=0;
}
const ph=((t/9000)%1+1)%1;dotsTy=-12*ph;
}
if(loc.uDomeAnim)gl.uniform4f(loc.uDomeAnim,domeOp,domeTy,domeSy,0);
if(loc.uSurgeAnim)gl.uniform4f(loc.uSurgeAnim,surgeOp,surgeTy,surgeSy,0);
if(loc.uChimeAnim)gl.uniform4f(loc.uChimeAnim,chimeOp,chimeTx,chimeTy,chimeSx);
if(loc.uChimeSy)gl.uniform1f(loc.uChimeSy,chimeSy);
if(loc.uKissOp)gl.uniform1f(loc.uKissOp,kissOp);
if(loc.uDotsTy)gl.uniform1f(loc.uDotsTy,dotsTy);
}
function drawGL(){
if(!gl||!cv)return;
const w=cv.width,h=cv.height;if(w<1||h<1)return;
gl.viewport(0,0,w,h);
applyBgAnim(reduced?0:lastElapsed);
gl.drawArrays(gl.TRIANGLES,0,3);
}
function sm(a,b,x){let k=(x-a)/(b-a);k=k<0?0:k>1?1:k;return k*k*(3-2*k)}
function h2(x,y){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;return h=Math.imul(h^h>>>13,1274126177)|0,((h^h>>>16)>>>0)/4294967296}
function bindStateGL(){
if(!gl||!loc)return;
gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,!1,0,0);
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texAmb);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texAtlas);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,texLut);
gl.uniform1i(loc.uAmb,0);gl.uniform1i(loc.uWave,1);gl.uniform1i(loc.uAtlas,2);gl.uniform1i(loc.uLut,3);
gl.uniform2f(loc.uGrid,cols,rows);gl.uniform2f(loc.uPx,cv.width,cv.height);gl.uniform1f(loc.uDpr,dpr);gl.uniform2f(loc.uAtlasSize,CLEN*SW,SH*6);
gl.clearColor(0,0,0,0);
}
function uploadWave(){gl.activeTexture(gl.TEXTURE1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,cols,rows,gl.RGBA,gl.UNSIGNED_BYTE,waveData)}
function paintAmbient(){
if(!gl||!cv)return;
const pw=Math.max(1,Math.round(vw*dpr)),ph=Math.max(1,Math.round(vh*dpr));
if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
cols=Math.max(1,Math.ceil(vw/CW));rows=Math.max(1,Math.ceil(vh/CH));halfDiag=Math.hypot(vw,vh)*.5;
const n=cols*rows;
if(!ambData||ambData.length!==n*4||!edgeArr||edgeArr.length!==n){ambData=new Uint8Array(n*4);waveData=new Uint8Array(n*4);edgeArr=new Float64Array(n);cmArr=new Float64Array(n);k7Arr=new Float64Array(n);i17Arr=new Int32Array(n)}
else{ambData.fill(0);waveData.fill(0);edgeArr.fill(0)}
const cx=vw*.5,cy=vh*.455,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05);
const dg=Math.hypot(vw,vh),lR=dg*.34,lR2=lR*lR,iLR=1/lR,ba=[2.85,.52,4.62],hu=[.04,.54,.8];
const lbs=ba.map((an,k)=>({x:(.5+.36*Math.cos(an))*vw,y:(.5+.31*Math.sin(an))*vh,h:hu[k]}));
const iB=tok.dark?.145:.188,cap=tok.dark?.72:.74,useSpec=tok.spCode!==5;
if(isWaveMode()){
const pxA=new Float64Array(cols),edgeC=new Float64Array(cols),s31=new Float64Array(cols),c31=new Float64Array(cols),c17=new Float64Array(cols),s17=new Float64Array(cols),s51=new Float64Array(cols),c51=new Float64Array(cols),dx2Arr=new Float64Array(cols);
for(let c=0;c<cols;c++){
const px=c*CW+CW*.5;pxA[c]=px;
let k=(Math.min(c,cols-1-c)+.5)/fxC;k=k<0?0:k>1?1:k;edgeC[c]=k*k*(3-2*k);
s31[c]=Math.sin(px*.031);c31[c]=Math.cos(px*.031);c17[c]=Math.cos(px*.017);s17[c]=Math.sin(px*.017);s51[c]=Math.sin(px*.051+1.7);c51[c]=Math.cos(px*.051+1.7);
const dxc=(px-cx)/88;dx2Arr[c]=dxc*dxc;
}
const pyA=new Float64Array(rows),edgeR=new Float64Array(rows),c19=new Float64Array(rows),s19=new Float64Array(rows),c29=new Float64Array(rows),s29=new Float64Array(rows),c37=new Float64Array(rows),s37=new Float64Array(rows),dy2Arr=new Float64Array(rows);
for(let r=0;r<rows;r++){
const py=r*CH+CH*.5;pyA[r]=py;
let k=(Math.min(r,rows-1-r)+.5)/fxR;k=k<0?0:k>1?1:k;edgeR[r]=k*k*(3-2*k);
c19[r]=Math.cos(py*.019);s19[r]=Math.sin(py*.019);c29[r]=Math.cos(py*.029);s29[r]=Math.sin(py*.029);c37[r]=Math.cos(py*.037);s37[r]=Math.sin(py*.037);
const dyc=(py-cy)/76;dy2Arr[r]=dyc*dyc;
}
for(let r=0;r<rows;r++){
const py=pyA[r],ey=edgeR[r],dy2=dy2Arr[r],r19c=c19[r],r19s=s19[r],r29c=c29[r],r29s=s29[r],r37c=c37[r],r37s=s37[r];
for(let c=0;c<cols;c++){
const i=r*cols+c,ed=edgeC[c]*ey;
if(ed<.03){edgeArr[i]=0;continue}
const px=pxA[c],cmB=sm(.6,1.95,Math.sqrt(dx2Arr[c]+dy2)),cM=.02+.98*cmB;
edgeArr[i]=ed;cmArr[i]=cmB;k7Arr[i]=.35+(i%7)*.06;i17Arr[i]=i*17;
const qn=.5+.28*(s31[c]*r19c+c31[c]*r19s)+.22*(c17[c]*r29c+s17[c]*r29s);
const pa=.38+.62*sm(.28,.72,.5+.5*(s51[c]*r37c-c51[c]*r37s));
const cld=(.30+.70*sm(.32,.68,qn))*pa;
let nW=0,nH=0;
for(let k=0;k<3;k++){const lb=lbs[k],lx=px-lb.x,ly=py-lb.y,d2=lx*lx+ly*ly;if(d2<lR2){const u=1-Math.sqrt(d2)*iLR,s0=u*u*(3-2*u),ws=s0*(.3+.7*s0)*.82;nW+=ws;nH+=lb.h*ws}}
if(nW>1)nW=1;
const al=Math.min(cap,iB*cld*ed*cM*(1+nW*(tok.dark?.85:.56)));
if(al<.028)continue;
const qa=Math.round(al*25)/25;
const isD=h2(c*7+13,r*11+3)<.3,gh=Math.imul(i*17+Math.floor(h2(c*31+7,r*47+19)*97),2654435761)>>>0;
const gIdx=isD?gh%10:10+gh%52;
let row=0;
if(useSpec&&nW>.22){const hh=(nH/Math.max(nW,.01))%1;row=1+Math.min(3,Math.floor((hh<0?hh+1:hh)*4))}
const o=i*4;ambData[o]=gIdx;ambData[o+1]=row;ambData[o+2]=Math.round(qa*255);ambData[o+3]=255;
}
}
}
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texAmb);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,ambData);
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texWave);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,waveData);
bindStateGL();applyBgGeo();drawGL();
}
function tick(){
rafId=0;if(stopped||!gl)return;
try{
frames++;
const now=performance.now(),el=Math.max(0,now-waveStart);lastElapsed=el;
if(!isWaveMode()){
if(el>1300){drawGL();running=!1;return}
drawGL();
if(!stopped){running=!0;rafId=schedule()}
return;
}
waveData.fill(0);
const R1=Math.max(0,(el-70)*.50),bw1=88+R1*.13,env1=Math.exp(-R1/(halfDiag*1.15));
const R2=Math.max(0,(el-210)*.39),bw2=72+R2*.11,env2=Math.exp(-R2/(halfDiag*.95));
if(R2>halfDiag*1.45){uploadWave();drawGL();running=!1;return}
const cx=vw*.5,cy=vh*.455,band1=bw1*1.75,band2=bw2*1.75,has2=el>210,rMax=Math.max(R1+band1,R2+band2);
const c0=Math.max(0,Math.floor((cx-rMax)/CW)),c1=Math.min(cols-1,Math.ceil((cx+rMax)/CW));
const r0=Math.max(0,Math.floor((cy-rMax)/CH)),r1=Math.min(rows-1,Math.ceil((cy+rMax)/CH));
if(c1>=c0&&r1>=r0){
const invBw1=1/bw1,invBw2=1/bw2,fxC=Math.max(1,cols*.05),fxR=Math.max(1,rows*.05),useSpec=tok.spCode!==5;
const kA=tok.dark?.56:.62,cap=tok.dark?.68:.72,pK=3/(Math.PI*2);
const in1=R1-band1,out1=R1+band1,in1sq=in1>0?in1*in1:0,out1sq=out1*out1;
const in2=R2-band2,out2=R2+band2,in2sq=has2&&in2>0?in2*in2:0,out2sq=has2?out2*out2:-1;
const minInSq=has2?(in1sq<in2sq?in1sq:in2sq):in1sq,maxOutSq=has2?(out1sq>out2sq?out1sq:out2sq):out1sq;
for(let r=r0;r<=r1;r++){
const py=r*CH+CH*.5,dy=py-cy,dy2=dy*dy,ey=sm(0,fxR,Math.min(r,rows-1-r)+.5);
for(let c=c0;c<=c1;c++){
const dx=c*CW+CW*.5-cx,d2s=dx*dx+dy2;
if(d2s<minInSq||d2s>maxOutSq)continue;
const dist=Math.sqrt(d2s);
const d1=Math.abs(dist-R1),d2=has2?Math.abs(dist-R2):1e9;
if(d1>band1&&d2>band2)continue;
let hv=0;
if(d1<=band1){const t1=d1*invBw1;hv+=Math.cos((dist-R1)*.068)*Math.exp(-t1*t1)*env1}
if(d2<=band2){const t2=d2*invBw2;hv+=.62*Math.cos((dist-R2)*.082)*Math.exp(-t2*t2)*env2}
let wAmp=Math.abs(hv)*1.95;if(wAmp>1)wAmp=1;if(wAmp<.09)continue;
const i=r*cols+c,ed=edgeArr[i];if(ed<.03)continue;
const al=Math.min(cap,kA*wAmp*ed*(.05+.95*cmArr[i]));if(al<.05)continue;
const qa=Math.round(al*20)/20;
const gh=Math.imul(Math.floor(el*.006*k7Arr[i]+wAmp*3.8)+i17Arr[i],2654435761)>>>0;
const gIdx=(i%10<3)?gh%10:10+gh%52;
let row=5;
if(useSpec&&wAmp>.30){let p=Math.atan2(dy,dx)*pK+hv*.32;p-=Math.floor(p);row=1+Math.min(3,Math.floor(p*4))}
const o=i*4;waveData[o]=gIdx;waveData[o+1]=row;waveData[o+2]=Math.round(qa*255);waveData[o+3]=255;
}
}
}
uploadWave();drawGL();
if(!stopped){running=!0;rafId=schedule()}
}catch(e){lastErr=String(e&&e.stack||e);stopped=!0;running=!1;try{postMessage({type:"error",message:lastErr})}catch{}}
}
function schedule(){if(stopped)return 0;if(hasRaf)return requestAnimationFrame(tick);return setTimeout(tick,16)}
function cancelTick(){if(!rafId)return;try{if(hasRaf)cancelAnimationFrame(rafId);else clearTimeout(rafId)}catch{}rafId=0}
function stopWorker(){stopped=!0;running=!1;cancelTick()}
self.onmessage=function(ev){
const m=ev.data||{};
try{
if(m.type==="init"){
tok=m.tok;spLut=m.spLut;reduced=!!m.reduced;mode=Number(m.mode)||0;bg=m.bg||null;vw=Math.max(1,m.vw||1);vh=Math.max(1,m.vh||1);dpr=Math.min(1.25,m.dpr||1);cv=m.canvas;
waveStart=performance.now()-Math.max(0,Number(m.elapsed)||0);lastElapsed=0;
atlasBytes=buildAtlasBytes();if(!atlasBytes)throw new Error("atlas unavailable");
if(bg)lutData=buildLut(bg);
if(!initGL())throw new Error("webgl unavailable");
paintAmbient();
if(!reduced){running=!0;rafId=schedule()}
postMessage({type:"ready",worker:!0,raf:hasRaf,bg:!!bg});
}else if(m.type==="resize"){
if(!gl||stopped)return;vw=Math.max(1,m.vw||1);vh=Math.max(1,m.vh||1);dpr=Math.min(1.25,m.dpr||1);paintAmbient();
}else if(m.type==="stop"){stopWorker();
}else if(m.type==="stats"){postMessage({type:"stats",frames,raf:hasRaf,running,cols,rows,gl:!!gl,err:lastErr});
}else if(m.type==="dispose"){stopWorker();try{gl&&gl.deleteProgram(prog);gl&&gl.deleteBuffer(buf);gl&&gl.deleteTexture(texAmb);gl&&gl.deleteTexture(texWave);gl&&gl.deleteTexture(texAtlas);gl&&gl.deleteTexture(texLut)}catch{}}
}catch(e){lastErr=String(e&&e.stack||e);postMessage({type:"error",message:lastErr})}
};
}

let worker=null,workerCanvas=null,workerUrl="",resizeRaf=0;
function startWorkerRenderer(){
if(worker||typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||typeof URL=="undefined"||!URL.createObjectURL||!HTMLCanvasElement.prototype.transferControlToOffscreen)return !1;
let w=null,cv=null,url="";
try{
cv=document.createElement("canvas");cv.className="dsp-grid-canvas";
cv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:${reduced?"1":"0"};transform-origin:50% 45.5%;will-change:${reduced?"auto":"opacity,transform"};`;
bgPlate.appendChild(cv);
const off=cv.transferControlToOffscreen();
const blob=new Blob(["("+splashWorkerMain.toString()+")();"],{type:"text/javascript"});url=URL.createObjectURL(blob);
let shown=!1;
w=new Worker(url);
w.onmessage=ev=>{const d=ev.data||{};if(worker!==w)return;if(d.type==="ready"){if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}if(!reduced&&!shown&&!exiting&&!done){shown=!0;const ca=wa(cv,[{opacity:0,transform:"scale(0.988)"},{opacity:1,transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});if(ca)ca.onfinish=()=>{if(done||exiting)return;try{ca.cancel()}catch{}cv.style.opacity="1";cv.style.transform="none";cv.style.willChange="auto"}}}else if(d.type==="error"){fallbackFromWorker(w,cv)}};
w.onerror=()=>{if(worker===w)fallbackFromWorker(w,cv)};
worker=w;workerCanvas=cv;workerUrl=url;renderKind="worker";
w.postMessage({type:"init",canvas:off,vw:Math.max(1,window.innerWidth),vh:Math.max(1,window.innerHeight),dpr:Math.min(1.25,window.devicePixelRatio||1),reduced,mode:isWave?0:1,bg:bgCfg,tok:{dark:tok.dark,ink:tok.ink,waveRgb:tok.waveRgb,spCode:tok.spCode},spLut,elapsed:Math.max(0,performance.now()-waveStart)},[off]);
return !0;
}catch(e){try{w&&w.terminate()}catch{}try{cv&&cv.remove()}catch{}try{url&&URL.revokeObjectURL(url)}catch{}worker=null;workerCanvas=null;workerUrl="";renderKind="";return !1}
}
function fallbackFromWorker(w,cv){
if(worker!==w)return;
try{w.terminate()}catch{}try{cv&&cv.remove()}catch{}if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}
worker=null;workerCanvas=null;renderKind="";
if(done||exiting)return;
mountDomBg();startDomBgAnimations();
if(!isWave){renderKind="dom";return}
if(!atlasCv){atlasCv=buildAtlas();if(!atlasCv)return}
if(initWaveGL()){
renderKind="gl";paintAmbientGL();
if(!reduced){wa(glCanvas,[{opacity:0,transform:"scale(0.988)"},{opacity:1,transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});waveStart=performance.now();rafId=requestAnimationFrame(waveLoop)}
}else{renderKind="2d";initWave2D()}
}
function startWaveSplash(){
if(done||exiting)return;
waveStart=performance.now();
if(startWorkerRenderer())return;
mountDomBg();startDomBgAnimations();
if(!isWave){renderKind="dom";return}
if(!atlasCv){atlasCv=buildAtlas();if(!atlasCv)return}
if(initWaveGL()){
renderKind="gl";paintAmbientGL();
if(!reduced){wa(glCanvas,[{opacity:0,transform:"scale(0.988)"},{opacity:1,transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});rafId=requestAnimationFrame(waveLoop)}
}else{renderKind="2d";initWave2D()}
}
function resizeSplash(){
if(done||exiting||resizeRaf)return;
resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;if(done||exiting)return;
const vw=Math.max(1,window.innerWidth),vh=Math.max(1,window.innerHeight),dpr=Math.min(1.25,window.devicePixelRatio||1);
if(renderKind==="worker"&&worker){try{worker.postMessage({type:"resize",vw,vh,dpr})}catch{}}else if(renderKind==="gl")paintAmbientGL();else if(renderKind==="2d")paintAmbient2D();
});
}

const isVis=el=>{if(!el||!el.isConnected||el.closest('[hidden],[aria-hidden="true"]'))return!1;const r=el.getBoundingClientRect();return r.width>0&&r.height>0};
const HOST_SEL='[data-conversation-region="chat"],[data-composer-card],[data-slot="conversation.hero.brand.mark"],[data-chat-flow]';
const isHostReady=()=>{if(document.readyState==="loading")return!1;const cs=document.querySelectorAll(HOST_SEL);for(let i=0;i<cs.length;i++){if(isVis(cs[i]))return!0}return!1};
let io=null,readinessSeen=null,discoverTimer=0,hostReadyPoll=0,quietTimer=0,readySince=0,reducedTimer=0,handoffRaf=0,hostSeen=!1,heroFadeAnim=null;
const savedSessionId=(()=>{try{const o=JSON.parse(localStorage.getItem("dsh.sessions.current")||"null");return o&&typeof o.sessionId==="string"&&o.sessionId?o.sessionId:""}catch{return""}})();
function heroBrandTarget(slot){
if(!slot)return null;
const ok=el=>{if(!el||!el.isConnected||el.closest("[hidden]"))return!1;const r=el.getBoundingClientRect();return r.width>0&&r.height>0};
try{if(ok(slot))return slot}catch{}
let kids=null;try{kids=slot.querySelectorAll("svg,img,canvas")}catch{}
if(kids){for(let i=0;i<kids.length;i++){try{if(ok(kids[i]))return kids[i]}catch{}}}
try{kids=slot.children}catch{}
if(kids){for(let i=0;i<kids.length;i++){try{if(ok(kids[i]))return kids[i]}catch{}}}
return null;
}
function hostSettled(){
if(!savedSessionId)return!0;
let boxes=null;try{boxes=document.querySelectorAll('[data-conversation-region="chat"]')}catch{return!0}
for(let i=0;i<boxes.length;i++){const b=boxes[i];try{if(b.getAttribute("data-conversation-session")===savedSessionId&&!b.closest("[hidden]"))return!0}catch{}}
return!1;
}
function endReadiness(){
if(discoverTimer){clearInterval(discoverTimer);discoverTimer=0}
if(hostReadyPoll){clearTimeout(hostReadyPoll);hostReadyPoll=0}
if(quietTimer){clearTimeout(quietTimer);quietTimer=0}
if(reducedTimer){clearTimeout(reducedTimer);reducedTimer=0}
try{io&&io.disconnect()}catch{}io=null;
}
function queueHandoff(dur){
if(done||exiting||handoffRaf)return;
endReadiness();
handoffRaf=requestAnimationFrame(()=>{handoffRaf=0;if(!done&&!exiting)fireHandoff(dur)});
}
function onHostVisible(){
if(done||exiting||hostSeen)return;hostSeen=!0;
endReadiness();
readySince=performance.now();
const check=()=>{
quietTimer=0;if(done||exiting)return;
const now=performance.now(),el=now-bootT;
if(el<minHold){quietTimer=setTimeout(check,Math.max(16,Math.min(70,minHold-el+4)));return}
const sinceReady=now-readySince;
if(hostSettled()&&sinceReady>=90||el>=minHold+1100){queueHandoff(reduced?200:560);return}
quietTimer=setTimeout(check,60);
};
check();
}
function setupReadiness(){
if(reduced){reducedTimer=setTimeout(()=>{reducedTimer=0;if(!done&&!exiting)queueHandoff(200)},500);return}
if(typeof IntersectionObserver=="function"){
readinessSeen=new Set();
io=new IntersectionObserver(entries=>{
for(let i=0;i<entries.length;i++){const e=entries[i];if(!e.isIntersecting||e.intersectionRect.width<1||e.intersectionRect.height<1)continue;const el=e.target;try{if(el.closest('[hidden],[aria-hidden="true"]'))continue}catch{}onHostVisible();break}
},{threshold:.01});
const scan=()=>{
if(done||exiting||hostSeen)return;
let els;try{els=document.querySelectorAll(HOST_SEL)}catch{return}
for(let i=0;i<els.length;i++){const el=els[i];if(readinessSeen.has(el))continue;try{if(el.closest('[hidden],[aria-hidden="true"]'))continue}catch{}readinessSeen.add(el);try{io&&io.observe(el)}catch{}}
};
scan();discoverTimer=setInterval(scan,120);
}else{
const poll=()=>{hostReadyPoll=0;if(done||exiting||hostSeen)return;if(isHostReady()){onHostVisible();return}hostReadyPoll=setTimeout(poll,140)};
hostReadyPoll=setTimeout(poll,100);
}
}
function fireHandoff(dur){
if(done||exiting)return;exiting=!0;
endReadiness();
if(handoffRaf){cancelAnimationFrame(handoffRaf);handoffRaf=0}
rafId&&(cancelAnimationFrame(rafId),rafId=0);clearTimeout(failsafe);failsafe=0;clearTimeout(exitTimer);exitTimer=0;
if(renderKind==="worker"&&worker){try{worker.postMessage({type:"stop"})}catch{}}
exitTimer=setTimeout(cleanup,dur+40);
/* 交接读取阶段：先完成 DOM 查询与尺寸读取，再统一写入样式，避免同步重排。 */
let dest="active",targetSvg=null,hm=null,hmHit=null,hmVisible=!1,savedOp="";
try{hm=document.querySelector('[data-slot="conversation.hero.brand.mark"]');hmHit=heroBrandTarget(hm);hmVisible=!!hmHit}catch{}
if(hm&&hmVisible){let cr=null;try{cr=hm.closest('[data-conversation-region="chat"]')}catch{}const ph=cr?cr.getAttribute("data-content-phase"):null;if(!cr||ph!=="active"&&ph!=="settling"){dest="hero";targetSvg=hmHit;savedOp=hmHit.style.opacity}}
const compEl=Array.from(document.querySelectorAll("[data-composer-card]")).find(isVis)||null;
const chatEl=Array.from(document.querySelectorAll("[data-chat-flow]")).find(isVis)||null;
const headEl=Array.from(document.querySelectorAll('[data-slot="conversation.header"]')).find(isVis)||null;
const sideEl=Array.from(document.querySelectorAll('[data-facet-shell-region="left"],[data-slot="sidebar"]')).find(isVis)||null;
const heatEl=Array.from(document.querySelectorAll(".facet-heatmap-card")).find(isVis)||null;
const isHero=dest==="hero";
const wRect=whaleWrap.getBoundingClientRect(),sSvg=whaleInner.querySelector("svg"),wiRect=sSvg?sSvg.getBoundingClientRect():wRect,tRect=targetSvg?targetSvg.getBoundingClientRect():null;
const cw=Math.max(1,window.innerWidth),ch=Math.max(1,window.innerHeight);
let compRect=null,compRadius="";
if(compEl){try{compRect=compEl.getBoundingClientRect();compRadius=getComputedStyle(compEl).borderRadius||""}catch{compRect=null}}
let auraOp=1;try{const av=parseFloat(getComputedStyle(auraEl).opacity);if(Number.isFinite(av))auraOp=av}catch{}
heroMarkEl=isHero?targetSvg:null;savedHeroOp=savedOp;
/* 交接写入阶段 */
try{veilAnim?.cancel()}catch{}root.style.opacity="1";root.style.pointerEvents="none";root.style.cursor="default";
try{window.dispatchEvent(new CustomEvent("dsh-prism-splash:handoff",{detail:{mode}}))}catch{}
if(heroMarkEl)heroMarkEl.style.opacity="0";
wa(bgPlate,[{opacity:1},{opacity:0}],{delay:(reduced?0:isHero?.06:.08)*dur,duration:(reduced?1:.56)*dur,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
auraEl.style.animation="none";
wa(auraEl,[{opacity:auraOp},{opacity:0}],{duration:(reduced?1:.44)*dur,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
whaleInner.style.animation="none";
if(reduced){
wa(whaleWrap,[{opacity:1},{opacity:0}],{duration:dur,easing:"ease-out",fill:"forwards"});
if(heroMarkEl)wa(heroMarkEl,[{opacity:0},{opacity:1}],{duration:dur,easing:"ease-out",fill:"forwards"});
}else if(isHero&&tRect&&tRect.width>0){
const baseX=wRect.left+wRect.width*.5,baseY=wRect.top+wRect.height*.5,eX=tRect.left+tRect.width*.5,eY=tRect.top+tRect.height*.5,startW=wiRect.width||wRect.width||72,endSc=tRect.width/startW,frames=[];
const x0=(wiRect.left+wiRect.width*.5)-baseX,y0=(wiRect.top+wiRect.height*.5)-baseY,inkOffY=wiRect.height*(11.83/24-0.5),xEnd=eX-baseX,yEnd=eY-baseY-inkOffY*endSc;
for(let i=0;i<=10;i++){const u=i/10,tF=easeIOC(Math.min(1,u/.86)),dx=lr(x0,xEnd,tF),dy=lr(y0,yEnd,tF)-Math.sin(tF*Math.PI)*14,sc=lr(1,endSc,tF),rot=Math.sin(tF*Math.PI)*3.2*(eX>=baseX?1:-1),op=u<.76?1:1-(u-.76)/.24;frames.push({offset:u,opacity:cl(op),transform:`translate3d(calc(-50% + ${dx.toFixed(1)}px),calc(-50% + ${dy.toFixed(1)}px),0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`})}
wa(whaleWrap,frames,{duration:dur*.9,easing:"linear",fill:"forwards"});
if(heroMarkEl)heroFadeAnim=wa(heroMarkEl,[{opacity:0},{opacity:1}],{delay:dur*.72,duration:dur*.18,easing:"ease-out",fill:"forwards"});
}else{
wa(whaleWrap,[{transform:"translate3d(-50%,-50%,0) scale(1)",opacity:1},{transform:"translate3d(-50%,calc(-50% - 10px),0) scale(1.16)",opacity:0}],{duration:dur*.46,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"forwards"});
}
if(!reduced){
const run=(el,kf,dl,du)=>wa(el,kf,{delay:dl*dur,duration:du*dur,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"none"});
run(sideEl,[{opacity:.15,transform:"translate3d(-16px,0,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],.06,.58);
if(isHero){run(compEl,[{opacity:.25,transform:"translate3d(0,12px,0) scale(0.968)"},{opacity:1,transform:"translate3d(0,0,0) scale(1)"}],.26,.6);run(heatEl,[{opacity:.2,transform:"translate3d(0,10px,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],.44,.5)}
else{run(headEl,[{opacity:.2,transform:"translate3d(0,-10px,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],.12,.54);run(compEl,[{opacity:.25,transform:"translate3d(0,18px,0) scale(0.975)"},{opacity:1,transform:"translate3d(0,0,0)"}],.18,.6);run(chatEl,[{opacity:.2,transform:"translate3d(0,12px,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],.24,.56)}
if(compEl&&compRect){
sheenClip.style.left=compRect.left+"px";sheenClip.style.top=compRect.top+"px";sheenClip.style.width=compRect.width+"px";sheenClip.style.height=compRect.height+"px";sheenClip.style.borderRadius=compRadius;
wa(sheenClip,[{opacity:0},{opacity:tok.dark?.34:.46,offset:.5},{opacity:0}],{delay:.42*dur,duration:.52*dur,easing:"ease-in-out",fill:"none"});
wa(sheenBar,[{transform:"translate3d(-95%,0,0)"},{transform:"translate3d(95%,0,0)"}],{delay:.42*dur,duration:.52*dur,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"none"});
}
}
}
function cleanup(){
if(done)return;done=!0;exiting=!0;
endReadiness();
if(handoffRaf){cancelAnimationFrame(handoffRaf);handoffRaf=0}
if(resizeRaf){cancelAnimationFrame(resizeRaf);resizeRaf=0}
rafId&&(cancelAnimationFrame(rafId),rafId=0);clearTimeout(failsafe);clearTimeout(exitTimer);
window.removeEventListener("resize",resizeSplash);root.removeEventListener("click",onSkip);document.removeEventListener("keydown",onKey);
if(heroFadeAnim){try{heroFadeAnim.cancel()}catch{}heroFadeAnim=null}
if(heroMarkEl){heroMarkEl.style.opacity=savedHeroOp;heroMarkEl=null}
if(worker){try{worker.postMessage({type:"dispose"})}catch{}try{worker.terminate()}catch{}worker=null}if(whaleFxWorker){try{whaleFxWorker.postMessage({type:"dispose"})}catch{}try{whaleFxWorker.terminate()}catch{}whaleFxWorker=null}if(whaleFxUrl){try{URL.revokeObjectURL(whaleFxUrl)}catch{}whaleFxUrl=""}
if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}
workerCanvas=null;readinessSeen=null;
ambCv=null;aCtx=null;waveCv=null;wCtx=null;atlasCv=null;if(gl){try{gl.deleteProgram(glProg);gl.deleteBuffer(glBuf);gl.deleteTexture(texAmb);gl.deleteTexture(texWave);gl.deleteTexture(texAtlas);gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}gl=null}glCanvas=null;glProg=null;glBuf=null;glLoc=null;texAmb=null;texWave=null;texAtlas=null;ambData=null;waveData=null;hideCss.remove();
docEl.removeAttribute("data-dsh-prism-splash");
try{delete window.__dshPrismSplashDispose}catch{}
domBg=null;domBgAnimated=!1;cssEl.remove();root.remove();
}
const onSkip=()=>{if(!done&&!exiting)fireHandoff(260)};
const onKey=e=>{if(e.key==="Escape"||e.key===" "||e.key==="Enter"){if(done||exiting)return;const tg=e.target?.tagName||"";if((tg==="BUTTON"||tg==="INPUT")&&(e.key===" "||e.key==="Enter"))return;e.preventDefault();onSkip()}};
root.addEventListener("click",onSkip);document.addEventListener("keydown",onKey);window.addEventListener("resize",resizeSplash);
const bootT=performance.now(),minHold=reduced?200:1120;
failsafe=setTimeout(()=>{if(!done&&!exiting)fireHandoff(reduced?200:560)},4500);
window.__dshPrismSplashDispose=cleanup;
setupReadiness();
startWaveSplash();
})();

