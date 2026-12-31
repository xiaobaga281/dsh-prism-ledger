/* 开屏脚本：默认关闭，仅当本机设置 splash 为 wave（波长解扰）或 horizon（地平光弧）且未停用皮肤时播放。
 * 由 index.js 通过 webserver/index-inject 注入（桌面端经桌面桥接下发的 injections 运行），同时内嵌于 client.js 前缀兜底；
 * 两处通过 window.__dshPrismSplashPlayed 去重，整页最多执行一次。关闭时不创建 DOM、样式或 Worker。
 */
!(function(){
if(typeof window>"u"||typeof document>"u")return;
if(window.__dshPrismSplashPlayed)return;
const prefs={palette:"auto",autoPair:"off",accent:"auto",splash:"off",brightness:"default"};
try{const raw=window.localStorage.getItem("dsh-prism-ledger:prefs");if(raw){const j=JSON.parse(raw);if(j&&typeof j==="object"&&!Array.isArray(j)){for(const k of ["palette","autoPair","accent","brightness","splash"])if(Object.hasOwn(j,k)&&typeof j[k]==="string")prefs[k]=j[k];if(Object.hasOwn(j,"splash")&&typeof j.splash==="boolean")prefs.splash=j.splash}}}catch{}
const mode=prefs.splash===!1?"off":prefs.splash===!0?"wave":(prefs.splash==="off"||prefs.splash==="wave"||prefs.splash==="horizon")?prefs.splash:"off";
if(mode!=="wave"&&mode!=="horizon"||prefs.palette==="off"){window.__dshPrismSplashPlayed=!0;return}
window.__dshPrismSplashPlayed=!0;
const PAL={
"facet-noir":{dark:!0,base:"#0E0E11",text:"#ECECF2",disp:["#3186FF","#5CC6FC","#1B49B2","#D7E6FF"]},
"facet-charcoal":{dark:!0,base:"#141413",text:"#F0EDE6",disp:["#D08A44","#EEAE5D","#AB5A40","#F5DEC2"]},
"facet-crystal":{dark:!1,base:"#F4F7FB",text:"#14181F",disp:["#256CE0","#0284C7","#5A92F6","#16469A"]},
"facet-alabaster":{dark:!1,base:"#F6F4EE",text:"#1B1813",disp:["#A9631F","#C25934","#A23F24","#6E3E11"]}
};
const ACC={
cobalt:{brandDark:"#4C9BFF",brandLight:"#1F6FEB",dark:["#4285F4","#5CC6FC","#1B49B2","#D6E8FF"],light:["#2563EB","#0284C7","#1D4ED8","#16469A"]},
iris:{brandDark:"#AE3A49",brandLight:"#7D1E2C",dark:["#9B3140","#AE3A49","#6B1927","#F0D3D8"],light:["#721824","#7E1E2C","#9B2E3D","#53111B"]},
amber:{brandDark:"#E3A63F",brandLight:"#A9631F",dark:["#D18B33","#F2B84B","#9E5C1B","#FCE7C2"],light:["#D97706","#B45309","#EA580C","#6E3E11"]},
mono:{brandDark:"#C4C4CE",brandLight:"#4A5462",dark:["#9EA8B9","#D8E0ED","#5B6474","#E6E6EE"],light:["#445166","#6A7A91","#334155","#28303B"]}
};


const WHALE_D="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z";
// Use the host's boot-time theme preference, not the OS when the user chose a
// fixed theme. On older hosts fall back to the actual DOM scheme before the OS.
function isHostDark(){
 const root=document.documentElement,source=root?.getAttribute("data-ds-theme-source");
 if(source==="dark"||source==="light")return source==="dark";
 function systemDark(){try{const result=window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;return typeof result==="boolean"?result:null}catch{return null}}
 if(source==="system"){const d=systemDark();if(d!==null)return d}
 if(document.body?.hasAttribute("data-ds-dark-theme"))return true;
 try{const scheme=window.getComputedStyle?.(root)?.colorScheme?.trim();if(scheme==="dark"||scheme==="only dark")return true;if(scheme==="light"||scheme==="only light")return false}catch{}
 const legacy=root?.getAttribute("data-theme");if(legacy==="dark"||legacy==="light")return legacy==="dark";
 return systemDark()===true;
}
const isDarkSys=isHostDark();
if(typeof prefs.palette!=="string"||!Object.hasOwn(PAL,prefs.palette))prefs.palette="auto";
if(prefs.autoPair!=="cool"&&prefs.autoPair!=="warm")prefs.autoPair="off";
if(typeof prefs.accent!=="string"||!Object.hasOwn(ACC,prefs.accent))prefs.accent="auto";
if(prefs.brightness!=="bright"&&prefs.brightness!=="high")prefs.brightness="default";
const palId=prefs.autoPair==="cool"?(isDarkSys?"facet-noir":"facet-crystal"):prefs.autoPair==="warm"?(isDarkSys?"facet-charcoal":"facet-alabaster"):prefs.palette!=="auto"?prefs.palette:(isDarkSys?"facet-noir":"facet-crystal");
const pBase=PAL[palId];
const ac=prefs.accent!=="auto"?ACC[prefs.accent]:null;
const hexRgb=hx=>{const n=parseInt(hx.replace("#",""),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lr=(a,b,u)=>a+(b-a)*u;
const sm=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)};
const rg=(hx,a)=>{const r=hexRgb(hx);return`rgba(${r[0]},${r[1]},${r[2]},${cl(a).toFixed(3)})`};
const disp=(ac?pBase.dark?ac.dark:ac.light:pBase.disp).slice();
const tok={dark:pBase.dark,base:pBase.base,text:pBase.text,disp,brand:ac?(pBase.dark?ac.brandDark:ac.brandLight):pBase.disp[0]};
const waveBrightness=prefs.brightness==="bright"?"brightness(1.16)":prefs.brightness==="high"?"brightness(1.32)":"";


const reduced=!!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
/* ---- whale FX worker: draws only the belly bounce + sheen sweep on an OffscreenCanvas without changing the main-thread SVG fallback ---- */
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

const oldBridge=document.getElementById("dsh-prism-splash-bridge");if(oldBridge)oldBridge.remove();
const oldRoot=document.getElementById("dsh-prism-splash");if(oldRoot)oldRoot.remove();
const oldCss=document.getElementById("dsh-prism-splash-css");if(oldCss)oldCss.remove();
const docEl=document.documentElement;docEl.setAttribute("data-dsh-prism-splash","1");
const oldHide=document.getElementById("dsh-prism-native-boot-hide");if(oldHide)oldHide.remove();
const hideCss=document.createElement("style");hideCss.id="dsh-prism-native-boot-hide";hideCss.textContent="[data-dsh-boot]{display:none!important}";if(document.readyState==="loading"||document.querySelector("[data-dsh-boot]"))(document.head||docEl).appendChild(hideCss);
const isWave=mode==="wave",startTopPct=isWave?.5:.43;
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

const root=document.createElement("div");root.id="dsh-prism-splash";root.setAttribute("aria-hidden","true");
root.style.cssText=`position:fixed;inset:0;z-index:2147483600;pointer-events:auto;cursor:pointer;overflow:hidden;user-select:none;-webkit-user-select:none;opacity:${reduced?"1":"0"};will-change:opacity;`;
const bgPlate=document.createElement("div");bgPlate.style.cssText=`position:absolute;inset:0;background:${tok.base};overflow:hidden;pointer-events:none;will-change:opacity;`;
const fgLayer=document.createElement("div");fgLayer.style.cssText="position:absolute;inset:0;pointer-events:none;";
const auraEl=document.createElement("div");
const inA=tok.dark?isWave?.065:.045:isWave?.036:.024,outA=tok.dark?isWave?.026:.018:isWave?.016:.012;
auraEl.style.cssText=`position:absolute;left:50%;top:${startTopPct*100}%;width:340px;height:250px;border-radius:50%;transform:translate3d(-50%,-50%,0);opacity:${reduced?".72":"0"};will-change:opacity,transform;background:radial-gradient(ellipse 38% 34% at 50% 52%,${rg(tok.disp[1],tok.dark?.085:.05)} 0%,transparent 68%),radial-gradient(ellipse 46% 42% at 50% 52%,${rg(tok.disp[1],inA)} 0%,transparent 72%),radial-gradient(ellipse 72% 64% at 50% 50%,${rg(tok.disp[0],outA)} 0%,transparent 80%);`;
const whaleWrap=document.createElement("div");whaleWrap.style.cssText=`position:absolute;left:50%;top:${startTopPct*100}%;display:flex;align-items:center;justify-content:center;transform:translate3d(-50%,-50%,0);transform-origin:center center;opacity:${reduced?"1":"0"};will-change:opacity,transform;`;
const whaleInner=document.createElement("div");whaleInner.style.cssText=`display:flex;align-items:center;justify-content:center;will-change:transform;`;
const wg0=tok.dark?"#FAFCFF":tok.brand,wg1=tok.dark?tok.text:tok.disp[3],wg2=tok.disp[1],wr0=tok.dark?.62:.72,wr1=tok.dark?.20:.26;
whaleInner.innerHTML=isWave?`<svg style="width:min(7vw,13vh);height:auto;display:block;overflow:visible" viewBox="0 0 24 24"><defs><linearGradient id="dsp-rise-tone" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="${tok.dark?"#fafcff":tok.brand}"/><stop offset=".62" stop-color="${tok.dark?tok.text:tok.disp[3]}"/><stop offset="1" stop-color="${tok.dark?tok.disp[3]:tok.brand}"/></linearGradient></defs><path fill="url(#dsp-rise-tone)" fill-rule="evenodd" d="${WHALE_D}"/></svg>`:`<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:clamp(62px,7.8vw,80px);height:auto;display:block;overflow:visible;"><defs><linearGradient id="dsp-wg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${wg0}" stop-opacity="${tok.dark?.98:.96}"/><stop offset="52%" stop-color="${wg1}" stop-opacity="${tok.dark?.92:.94}"/><stop offset="100%" stop-color="${wg2}" stop-opacity="${tok.dark?.90:.92}"/></linearGradient><linearGradient id="dsp-wb" x1="12" y1="22" x2="12" y2="9" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${tok.disp[1]}" stop-opacity="0.85"/><stop offset="55%" stop-color="${tok.brand}" stop-opacity="0.28"/><stop offset="100%" stop-color="${tok.brand}" stop-opacity="0"/></linearGradient><linearGradient id="dsp-wr" x1="1.5" y1="1.5" x2="18" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="${wr0}"/><stop offset="48%" stop-color="#FFFFFF" stop-opacity="${wr1}"/><stop offset="84%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><mask id="dsp-rm" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#FFFFFF" fill-rule="evenodd" d="${WHALE_D}"/><path fill="#000000" fill-rule="evenodd" transform="translate(0.24,0.28)" d="${WHALE_D}"/></mask><mask id="dsp-wm" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#FFFFFF" fill-rule="evenodd" d="${WHALE_D}"/></mask><linearGradient id="dsp-ws" x1="0" y1="0" x2="16" y2="8" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.62"/><stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><path fill="url(#dsp-wg)" fill-rule="evenodd" d="${WHALE_D}"/><path id="dsp-wb-p" fill="url(#dsp-wb)" fill-rule="evenodd" opacity="${reduced?(tok.dark?.22:.12):"0"}" d="${WHALE_D}"/><rect x="0" y="0" width="24" height="24" fill="url(#dsp-wr)" mask="url(#dsp-rm)"/><g mask="url(#dsp-wm)"><rect id="dsp-ws-r" x="-4" y="-4" width="16" height="32" fill="url(#dsp-ws)" opacity="0" style="transform:translate(-18px,0);"/></g></svg>`;
if(isWave){root.style.opacity="1";root.style.willChange="auto";auraEl.style.display="none";whaleWrap.style.opacity=reduced?"1":".12";whaleWrap.style.transform="translate3d(-50%,calc(-50% - 3.4vh),0) scale(.89)"}
whaleWrap.appendChild(whaleInner);
fgLayer.appendChild(auraEl);fgLayer.appendChild(whaleWrap);
root.appendChild(bgPlate);root.appendChild(fgLayer);
/* 入场桥接底板：与 bgPlate 同底色、首帧即不透明，只在 veilAnim 淡入期间垫在 root 底下防止透出 body 底色；自身无动画，内部元素时序不变 */
const bgBridge=reduced||isWave?null:document.createElement("div");
if(bgBridge){bgBridge.id="dsh-prism-splash-bridge";bgBridge.setAttribute("aria-hidden","true");bgBridge.style.cssText=`position:fixed;inset:0;z-index:2147483599;background:${tok.base};pointer-events:none;opacity:1;`;(document.body||docEl).appendChild(bgBridge)}
(document.body||docEl).appendChild(root);
const bouncePath=whaleInner.querySelector("#dsp-wb-p"),sheenRect=whaleInner.querySelector("#dsp-ws-r");
let whaleFxWorker=null,whaleFxUrl="",whaleFxActive=!1;
const whaleFxT0=performance.now();
function restoreWhaleSvg(){try{bouncePath.style.display="";const g=sheenRect&&sheenRect.closest?sheenRect.closest("g"):null;if(g)g.style.display="";}catch{}}
function setupWhaleFx(){
 let cv=null,w=null,url="",savedPosition=whaleInner.style.position;
 function release(){
  if(w){if(whaleFxWorker===w)whaleFxWorker=null;try{w.terminate()}catch{}w=null}
  if(url){if(whaleFxUrl===url)whaleFxUrl="";try{URL.revokeObjectURL(url)}catch{}url=""}
  if(cv){try{cv.remove()}catch{}cv=null}
  whaleInner.style.position=savedPosition;whaleFxActive=!1;restoreWhaleSvg();
 }
 function fail(){if(!w||whaleFxWorker!==w)return;release();try{bouncePath.style.opacity=String(reduced?(tok.dark?.22:.12):(tok.dark?.14:.08));if(sheenRect)sheenRect.style.opacity="0"}catch{}}
 try{
  if(typeof Worker!=="function"||typeof OffscreenCanvas!=="function"||typeof HTMLCanvasElement==="undefined"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return;
  cv=document.createElement("canvas");cv.id="dsp-whale-fx";cv.width=240;cv.height=240;cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;";
  const off=cv.transferControlToOffscreen();url=URL.createObjectURL(new Blob(["("+whaleFxWorkerMain.toString()+")()"],{type:"text/javascript"}));
  w=new Worker(url);whaleFxWorker=w;whaleFxUrl=url;
  w.onmessage=ev=>{if(!w||whaleFxWorker!==w)return;const d=ev.data||{};if(d.type==="ready"){if(url){if(whaleFxUrl===url)whaleFxUrl="";try{URL.revokeObjectURL(url)}catch{}url=""}}else if(d.type==="error")fail()};
  w.onerror=fail;
  whaleInner.style.position="relative";whaleInner.appendChild(cv);
  w.postMessage({type:"init",canvas:off,size:240,d:WHALE_D,c1:tok.disp[1],c2:tok.brand,bPeak:tok.dark?.42:.24,bRest:tok.dark?.14:.08,bReduced:tok.dark?.22:.12,sPk:tok.dark?.54:.34,reduced,elapsed:Math.max(0,performance.now()-whaleFxT0)},[off]);
  whaleFxActive=!0;
  try{bouncePath.style.display="none";const g=sheenRect&&sheenRect.closest?sheenRect.closest("g"):null;if(g)g.style.display="none";}catch{}
 }catch{release()}
}
if(!isWave)setupWhaleFx();
const wa=(el,kf,opt)=>{try{return el&&typeof el.animate=="function"?el.animate(kf,opt):null}catch{return null}};
function cancelOverlayAnimations(el){
 if(!el)return;let list=[];
 try{list=el.getAnimations?.({subtree:true})||[]}catch{try{list=el.getAnimations?.()||[]}catch{}}
 for(const a of list)try{a.onfinish=null;a.cancel()}catch{}
}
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
hDots.style.cssText=`position:absolute;left:0;right:0;top:0;bottom:-12px;pointer-events:none;will-change:transform;background-image:radial-gradient(circle,${dotCol} 0.9px,transparent 1.35px);background-size:6px 6px;-webkit-mask-image:radial-gradient(ellipse 62% 38% at 50% 100%,rgba(0,0,0,0.78) 0%,rgba(0,0,0,0.44) 30%,rgba(0,0,0,0.14) 56%,transparent 78%);mask-image:radial-gradient(ellipse 62% 38% at 50% 100%,rgba(0,0,0,0.78) 0%,rgba(0,0,0,0.44) 30%,rgba(0,0,0,0.14) 56%,transparent 78%);`;
if(isWave&&waveBrightness)for(const el of [hDome,hSurge,hDots])el.style.filter=waveBrightness;
if(!reduced)wa(hDots,[{transform:"translate3d(0,0,0)"},{transform:"translate3d(0,-12px,0)"}],{duration:9000,iterations:Infinity});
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
wa(hChime,[{transform:"translate3d(-26%,-2.5%,0) scale(0.86,0.86)",opacity:0},{transform:"translate3d(0,0.5%,0) scale(1,0.97)",opacity:.91,offset:.5},{transform:"translate3d(26%,4.5%,0) scale(1.1,0.8)",opacity:0}],{delay:120,duration:1190,easing:"ease-in-out",fill:"none"});
wa(hKiss,[{opacity:0,transform:"translateY(18%)"},{opacity:1,transform:"translateY(0)"}],{delay:65,duration:890,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
}
}
const floatAnim=reduced||isWave?null:wa(whaleInner,[{transform:"translate3d(0,-1.6px,0) rotate(.38deg)"},{transform:"translate3d(0,1.6px,0) rotate(-.38deg)"}],{duration:3800,delay:640,easing:"ease-in-out",iterations:Infinity,direction:"alternate",fill:"both"});
let veilAnim=null;
if(!reduced&&!isWave){
veilAnim=wa(root,[{opacity:0},{opacity:1}],{duration:140,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
const settleVeil=()=>{root.style.opacity="1";if(bgBridge)bgBridge.style.visibility="hidden"};
if(veilAnim)veilAnim.onfinish=()=>{settleVeil();root.style.willChange="auto";try{veilAnim.cancel()}catch{}};else settleVeil();
const aIn=wa(auraEl,[{opacity:0},{opacity:1}],{delay:120,duration:340,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
if(aIn)aIn.onfinish=()=>{if(!done&&!exiting){auraEl.style.opacity="1";wa(auraEl,[{transform:"translate3d(-50%,-50%,0) scale(.98)",opacity:.92},{transform:"translate3d(-50%,-50%,0) scale(1.04)",opacity:1}],{duration:3800,easing:"ease-in-out",iterations:Infinity,direction:"alternate"})}};
wa(whaleWrap,[{transform:"translate3d(-50%,calc(-50% + 12px),0) scale(0.90)",opacity:0},{transform:"translate3d(-50%,-50%,0) scale(1)",opacity:1}],{delay:isWave?0:120,duration:isWave?345:520,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"forwards"});
const bPeak=tok.dark?.42:.24,bRest=tok.dark?.14:.08;
if(!whaleFxActive)wa(bouncePath,[{opacity:0},{opacity:bPeak,offset:.48},{opacity:bRest}],{delay:180,duration:920,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
const sPk=tok.dark?.54:.34;
if(!whaleFxActive)wa(sheenRect,[{transform:"translate(-18px,0)",opacity:0},{transform:"translate(14px,0)",opacity:sPk,offset:.5},{transform:"translate(44px,0)",opacity:0}],{delay:360,duration:800,easing:"ease-in-out",fill:"none"});
}
let done=!1,exiting=!1,exitTimer=0,failsafe=0,heroMarkEl=null,savedHeroOp="";
let renderKind="",waveStart=0,tide=null;
// 首页 ripple-core 的独立启动副本，页面注入时模块加载器尚未就绪。
// 保留原始色谱与求解器，仅将初始波的传播距离适配到窗口高度。
function splashRippleCore(){const t=Math,l={fontSize:10,cellWidth:7,cellHeight:15,changeRate:2,digitRatio:.3,cloudScale:100,cloudCoverage:1,cloudSoftness:.1,cloudDrift:8,idleAlphaLight:.172,idleAlphaDark:.13,speedNear:1100,speedFar:80,speedFalloff:240,damping:1,borderCells:6,turbulence:.45,turbulenceScale:180,sourceFrequency:6,sourceRadius:36,sourceAmplitude:1.4,waveGain:3.5,glowDecay:1.2,glowAlpha:.3,waveAlpha:.85,patchScale:60,patchFloor:.3,edgeFeather:.05,breathPeriod:10.5,breathDepth:.24,breathScale:280,calmAlpha:.45,calmFeather:36,lightAlphaScale:.72,lightInkCool:[74,90,118],lightWaveCool:[37,99,235],lightCoolMix:.68,waveAlphaCap:.7,injectSoftness:.8,injectLoadDecay:.9,heightKnee:.9,heightCap:1.6,auraTint:.48,auraLift:.78,prismTint:.68,prismCap:.74,prismBands:3,prismSlopeScale:60,prismThreshold:.2,nebulaTint:.58,nebulaLift:1.08,nebulaFrameMs:0,nebulaPeriods:[8.4,10.8,12.8]},m=1/600,k=.05,S=.003,O="0123456789",oe="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",ce=O+oe,se=.39,G=.01,Q=t.PI*2,$=[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],ie=[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],M=7,Se=32,mt=new Float32Array(513);for(let d=0;d<513;d++)mt[d]=t.tanh(d*.01);const me=d=>{const w=d<0?-d:d,R=w>=5.12?1:mt[w*100+.5|0];return d<0?-R:R};function J(d,w){let R=d*374761393+w*668265263|0;return R=t.imul(R^R>>>13,1274126177)|0,((R^R>>>16)>>>0)/4294967296}function de(d,w){const R=t.floor(d),u=t.floor(w),ee=d-R,P=w-u,j=ee*ee*(3-2*ee),re=P*P*(3-2*P),Ee=J(R,u)+(J(R+1,u)-J(R,u))*j,Fe=J(R,u+1)+(J(R+1,u+1)-J(R,u+1))*j;return Ee+(Fe-Ee)*re}function Ce(d,w){return(de(d,w)*4+de(d*2.1+7,w*2.1+3)*2+de(d*4.3+13,w*4.3+11))/7}function he(d,w,R){const u=J(d*7+R*13,w*11+R*3)<l.digitRatio,ee=J(d*131+R,w*197+R*7);return u?t.floor(ee*O.length):O.length+t.floor(ee*oe.length)}function be(d){const w=t.max(0,t.min(1,d));return w*w*(3-2*w)}function lt(d,w){const R=Ce(d/l.cloudScale,w/l.cloudScale),u=.5+(l.cloudCoverage-.5)*se;return .22+.78*be((R-u+l.cloudSoftness)/(2*l.cloudSoftness))}function Je(d,w){const R=Ce(d/l.patchScale+31,w/l.patchScale+17);return l.patchFloor+(1-l.patchFloor)*be((R-.35)/.3)}const we={0:$,1:[[148,74,52],[217,119,87],[238,155,122],[246,189,96]],2:[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],3:[[78,8,20],[104,18,30],[136,32,45],[164,52,66]],4:[[146,64,14],[217,119,6],[242,184,75],[253,230,138]],5:[[100,116,139],[148,163,184],[203,213,225],[241,245,249]]},Ze={0:ie,1:[[154,52,18],[194,89,52],[217,119,87],[217,119,6]],2:[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],3:[[72,10,20],[96,16,27],[122,26,38],[150,40,52]],4:[[120,53,15],[180,83,9],[217,119,6],[234,88,12]],5:[[30,41,59],[51,65,85],[71,85,105],[100,116,139]]};function Ye(d,w,R=!0,u=0){const ee=(R===!1?Ze:we)[u]||(R===!1?ie:$);let P=(d-t.floor(d))*4;const j=t.min(3,t.floor(P));P-=j;const re=ee[j],Ee=ee[j+1&3];return w[0]=re[0]+(Ee[0]-re[0])*P,w[1]=re[1]+(Ee[1]-re[1])*P,w[2]=re[2]+(Ee[2]-re[2])*P,w}const Pt=new Map;function jt(d,w){const R=`${d?1:0}:${w}`;let u=Pt.get(R);if(!u){u=new Float32Array(512*3);const ee=[0,0,0];for(let P=0;P<512;P++)Ye(P/512,ee,d,w),u[P*3]=ee[0],u[P*3+1]=ee[1],u[P*3+2]=ee[2];Pt.set(R,u)}return u}const Ht=[[15,23,58],[49,134,255],[92,198,252],[187,226,255]],qa=[.35,2.45,4.55],Xa=[2.85,.52,4.62],Da=[.04,.54,.8];function ja(d,w,R,u,ee){const P=u?2.4:d,j=t.max(1,w),re=t.max(1,R),Ee=t.sqrt(j*j+re*re),Fe=l.nebulaPeriods||[8.4,10.8,12.8];for(let n=0;n<3;n++){const g=t.max(1,Number(Fe[n])||10),p=.5+.5*t.sin(Q*P/g+qa[n]),h=p*p*(3-2*p),D=u?.28:.04+.96*t.pow(h,1.3),B=n===1?-1:1,I=Xa[n]+.52*t.sin(P*(.13+n*.023)+n*1.7)+B*P*(.045+n*.006),A=.34+.045*t.cos(P*(.11+n*.019)+n*1.1),E=ee[n];E.x=(.5+A*1.06*t.cos(I))*j,E.y=(.5+A*.92*t.sin(I))*re,E.radius=Ee*(.29+.06*D),E.strength=D;const z=Da[n]+.14*t.sin(P*.09+n*2.1);E.hue=z-t.floor(z)}return ee}function la(d){return d>0&&Number.isFinite(d)?t.floor(d):0}function ae(d,w,R=t.random){d=la(d),w=la(w);const u=d*w,ee=new Float32Array(u),P=new Float32Array(u),j=new Float32Array(u),re=new Float32Array(u),Ee=new Float32Array(u),Fe=R()*1e3,{cellWidth:n,cellHeight:g}=l,p=n*n,h=g*g,D=1/p,B=1/h,I=t.exp(-m/l.injectLoadDecay),A=t.exp(-m/.2),E=l.heightKnee,z=t.max(.01,l.heightCap-l.heightKnee),_=[];let Y=!1,ue=0,ne=0,Z=0,q=!1,ye=d,te=-1,$e=w,Te=-1,N=new Float64Array(32),ve=new Float64Array(64);const tt=(H,xe,Ae,Le)=>{re[H]=t.min(1.4,t.max(.3,1+l.turbulence*(Le-.5)*3.2));const st=t.min(xe,Ae,d-1-xe,w-1-Ae),nt=t.max(0,1-st/l.borderCells);Ee[H]=l.damping+nt*nt*12};if(d>=32&&w>=16){const H=t.ceil(d/2)+1,xe=t.ceil(w/2)+1,Ae=new Float32Array(H*xe);for(let Le=0;Le<xe;Le++){const st=t.min(w-1,Le*2)*g/l.turbulenceScale+Fe;for(let nt=0;nt<H;nt++){const Ut=t.min(d-1,nt*2);Ae[Le*H+nt]=Ce(Ut*n/l.turbulenceScale+Fe,st)}}for(let Le=0;Le<w;Le++){const st=Le>>1,nt=(Le&1)*.5,Ut=st*H,gt=t.min(xe-1,st+1)*H;for(let pt=0;pt<d;pt++){const yt=pt>>1,vt=t.min(H-1,yt+1),Ie=(pt&1)*.5,ea=Ae[Ut+yt]+(Ae[Ut+vt]-Ae[Ut+yt])*Ie,Qe=Ae[gt+yt]+(Ae[gt+vt]-Ae[gt+yt])*Ie;tt(Le*d+pt,pt,Le,ea+(Qe-ea)*nt)}}}else for(let H=0;H<w;H++)for(let xe=0;xe<d;xe++)tt(H*d+xe,xe,H,Ce(xe*n/l.turbulenceScale+Fe,H*g/l.turbulenceScale+Fe));function dt(){if(q)return;const H=l.speedFar;for(let xe=0;xe<u;xe++){const Ae=H*re[xe],Le=Ae*Ae;Le>j[xe]&&(j[xe]=Le)}q=!0}function Re(H,xe,Ae,Le,st){dt();const nt=Ae*Ae,Ut=t.ceil(Ae/n),gt=t.ceil(Ae/g),pt=t.max(0,xe-gt),yt=t.min(w-1,xe+gt),vt=t.max(0,H-Ut),Ie=t.min(d-1,H+Ut);for(let ea=pt;ea<=yt;ea++){const Qe=(ea-xe)*g,Yt=Qe*Qe,ta=ea*d;for(let Ea=vt;Ea<=Ie;Ea++){const bt=(Ea-H)*n,Xt=bt*bt+Yt;if(Xt>nt)continue;const fa=ta+Ea,er=(l.speedFar+Le*t.exp(-t.sqrt(Xt)/st))*re[fa],Pa=er*er;Pa>j[fa]&&(j[fa]=Pa)}}}const Bt=(H,xe)=>Re(H,xe,Math.max(l.speedFalloff,w*g*1.04)*4.6,l.speedNear-l.speedFar,Math.max(l.speedFalloff,w*g*1.04)),va=(H,xe,Ae)=>Re(H,xe,l.speedFalloff*.65,(l.speedNear-l.speedFar)*(.14+.14*Ae),l.speedFalloff*.55),Ra=(H,xe)=>{const Ae=1+xe;return t.tanh(H*Ae)/(t.tanh(H)*Ae)},Qa=()=>Ra(l.injectSoftness,ne),$r=()=>Ra(.85,Z);function Ya(){let H=0;for(let xe=0;xe<_.length;xe++){const Ae=_[xe];if(Ae.delay>0){Ae.delay-=m,_[H++]=Ae;continue}const Le=Ae.frequency||l.sourceFrequency,st=t.sin(t.PI*Ae.time/Ae.duration),nt=t.cos(Q*Le*Ae.time)*Q*l.sourceFrequency,Ut=l.sourceRadius*Ae.radiusScale,gt=1/(2*Ut*Ut),pt=l.sourceAmplitude*Ae.amplitudeScale*st*nt*m,yt=t.ceil(Ut*3/n),vt=t.ceil(Ut*3/g),Ie=t.max(0,Ae.row-vt),ea=t.min(w-1,Ae.row+vt),Qe=t.max(0,Ae.column-yt),Yt=t.min(d-1,Ae.column+yt);Ie<$e&&($e=Ie),ea>Te&&(Te=ea),Qe<ye&&(ye=Qe),Yt>te&&(te=Yt);const ta=ea-Ie+1,Ea=Yt-Qe+1;ta>N.length&&(N=new Float64Array(ta)),Ea>ve.length&&(ve=new Float64Array(Ea));for(let bt=Ie;bt<=ea;bt++){const Xt=(bt-Ae.row)*g;N[bt-Ie]=t.exp(-(Xt*Xt)*gt)}for(let bt=Qe;bt<=Yt;bt++){const Xt=(bt-Ae.column)*n;ve[bt-Qe]=t.exp(-(Xt*Xt)*gt)}for(let bt=Ie;bt<=ea;bt++){const Xt=pt*N[bt-Ie],fa=bt*d;for(let er=Qe;er<=Yt;er++){const Pa=fa+er;let cr=ee[Pa]+Xt*ve[er-Qe],De=cr<0?-cr:cr;De>E&&(cr=(cr<0?-1:1)*(E+z*me((De-E)/z))),ee[Pa]=cr}}Ae.time+=m,Ae.time<Ae.duration&&(_[H++]=Ae)}_.length=H}function Ve(){let H=0;if(ye<=te&&$e<=Te){const xe=t.max(0,$e-1),Ae=t.min(w-1,Te+1),Le=t.max(0,ye-1),st=t.min(d-1,te+1),nt=1-.35*m;for(let vt=xe;vt<=Ae;vt++){const Ie=vt*d,ea=vt>0,Qe=vt<w-1;for(let Yt=Le;Yt<=st;Yt++){const ta=Ie+Yt,Ea=ee[ta],bt=Yt>0?ee[ta-1]:Ea,Xt=Yt<d-1?ee[ta+1]:Ea,fa=ea?ee[ta-d]:Ea,er=Qe?ee[ta+d]:Ea,Pa=(bt+Xt-2*Ea)*D+(fa+er-2*Ea)*B;P[ta]+=(j[ta]*Pa-Ee[ta]*P[ta])*m}}let Ut=d,gt=-1,pt=w,yt=-1;for(let vt=xe;vt<=Ae;vt++){const Ie=vt*d;for(let ea=Le;ea<=st;ea++){const Qe=Ie+ea,Yt=P[Qe];let ta=(ee[Qe]+Yt*m)*nt;const Ea=ta<0?-ta:ta,bt=Yt<0?-Yt:Yt;Ea>H&&(H=Ea),Ea>1e-5||bt>5e-5?(ee[Qe]=ta,ea<Ut&&(Ut=ea),ea>gt&&(gt=ea),vt<pt&&(pt=vt),vt>yt&&(yt=vt)):(ta!==0||Yt!==0)&&(ee[Qe]=0,P[Qe]=0)}}ye=Ut,te=gt,$e=pt,Te=yt}if(Ya(),H===0&&ye<=te)for(let xe=$e;xe<=Te;xe++){const Ae=xe*d;for(let Le=ye;Le<=te;Le++){const st=t.abs(ee[Ae+Le]);st>H&&(H=st)}}if(ne*=I,Z*=A,Y=_.length>0||H>S,!Y){if(ye<=te&&$e<=Te)for(let xe=$e;xe<=Te;xe++){const Ae=xe*d+ye,Le=xe*d+te+1;ee.fill(0,Ae,Le),P.fill(0,Ae,Le)}else ee.fill(0),P.fill(0);j.fill(0),ne=0,Z=0,q=!1,ye=d,te=-1,$e=w,Te=-1}}return{height:ee,active:()=>Y,disturb(H,xe,Ae){if(d<=0||w<=0||!Number.isFinite(H)||!Number.isFinite(xe))return;const Le=t.max(0,t.min(d-1,t.floor(H))),st=t.max(0,t.min(w-1,t.floor(xe))),nt=Ae&&typeof Ae=="object"?Ae:null;nt?.wake?va(Le,st,Number.isFinite(nt.speedNorm)?t.max(0,t.min(1,nt.speedNorm)):.5):Bt(Le,st);const Ut=(Yt,ta)=>Number.isFinite(Yt)&&Yt>0?Yt:ta,gt=(Yt,ta)=>Number.isFinite(Yt)?t.max(0,Yt):ta,pt=Ut(nt?.duration,(2+t.floor(R()*2))/l.sourceFrequency),yt=Ut(nt?.radiusScale,.78+R()*.92),vt=gt(nt?.amplitudeScale,.78+R()*.72),Ie=Ut(nt?.frequency,l.sourceFrequency),ea=gt(nt?.loadWeight,1),Qe=Ut(nt?.delay,0);_.push({column:Le,row:st,time:0,delay:Qe,duration:pt,radiusScale:yt,amplitudeScale:vt*Qa(),frequency:Ie,skimmer:!1}),ne+=ea,Y=!0},skimmer(H,xe,Ae=.5){if(d<=0||w<=0||!Number.isFinite(H)||!Number.isFinite(xe))return;const Le=t.max(0,t.min(d-1,t.floor(H))),st=t.max(0,t.min(w-1,t.floor(xe))),nt=Number.isFinite(Number(Ae))?t.max(0,t.min(1,Number(Ae))):.5;va(Le,st,nt);const Ut=(.048+.088*nt)*$r(),gt=_.length>0?_[_.length-1]:null;if(gt&&gt.skimmer&&t.abs(gt.column-Le)<=2&&t.abs(gt.row-st)<=2&&gt.time<.036){gt.column=Le,gt.row=st,gt.amplitudeScale=t.min(.145,t.max(gt.amplitudeScale,Ut)),Y=!0;return}if(_.length>=24){const yt=_.findIndex(vt=>vt.skimmer);yt>=0&&_.splice(yt,1)}const pt=.105;_.push({column:Le,row:st,time:0,duration:pt,radiusScale:.52,amplitudeScale:Ut,frequency:1.5/pt,skimmer:!0}),Z=t.min(2.4,Z+.28),Y=!0},advance(H,xe=0){if(!Y&&_.length===0&&ye>te){ue=0;return}const Ae=t.min(H,k);ue=xe>0?t.min(ue+Ae,k*2):ue+Ae;let Le=0;for(;ue>=m&&(!(xe>0)||Le<xe);)Ve(),ue-=m,Le+=1}}}function At(d){const w=String(d||"").trim();if(!w)return null;if(w[0]==="#"){const u=w.slice(1);if(u.length===3)return[parseInt(u[0]+u[0],16),parseInt(u[1]+u[1],16),parseInt(u[2]+u[2],16)];if(u.length>=6)return[parseInt(u.slice(0,2),16),parseInt(u.slice(2,4),16),parseInt(u.slice(4,6),16)]}const R=/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(w);return R?[t.round(Number(R[1])),t.round(Number(R[2])),t.round(Number(R[3]))]:null}const Be=`#version 300 es
void main() {
vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,et=`#version 300 es
precision highp float;
uniform sampler2D cells;
uniform sampler2D tint;
uniform sampler2D atlas;
uniform highp vec2 size;
uniform vec2 grid;
uniform highp vec2 cellPixels;
uniform highp vec2 atlasCell;
uniform float glyphCount;
uniform float uCalm;
uniform sampler2D glyphMap;
uniform sampler2D phaseMap;
uniform sampler2D blockMap;
uniform highp vec4 uBreath;
uniform float uMaxA;
out vec4 color;
vec4 calmCellTint(ivec2 c, ivec2 maxCell) {
  c = clamp(c, ivec2(0), maxCell);
  highp vec4 phase = texelFetch(phaseMap, c, 0);
  highp float breath = 1.0 - uBreath.x * (1.0 + uBreath.z * phase.y + uBreath.w * phase.z);
  highp float alpha = uBreath.y * phase.x * breath;
  if (alpha < 0.01) return vec4(0.0);
  highp vec4 blk = texelFetch(blockMap, c >> 1, 0);
  highp float a2 = alpha * (1.0 + blk.a);
  if (a2 > uMaxA) a2 = uMaxA;
  if (a2 <= 0.01) return vec4(0.0);
  highp float a8 = a2 >= 1.0 ? 255.0 : floor(a2 * 255.0 + 0.5);
  highp vec3 pm = min(vec3(a8), floor(blk.rgb * a2 + 0.5));
  return vec4(pm / 255.0, a8 / 255.0);
}
void main() {
highp vec2 position = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
highp vec2 cell = min(floor(position / cellPixels), grid - 1.0);
highp vec2 local = position - cell * cellPixels;
if (uCalm > 0.5) {
  ivec2 centerCell = ivec2(cell);
  highp float glyph = floor(texelFetch(glyphMap, centerCell, 0).r * 255.0 + 0.5);
  highp vec2 inAtlas = vec2(glyph * atlasCell.x + clamp(local.x * atlasCell.x / cellPixels.x, 0.5, atlasCell.x - 0.5), clamp(local.y * atlasCell.y / cellPixels.y, 0.5, atlasCell.y - 0.5));
  float coverage = textureLod(atlas, inAtlas / vec2(glyphCount * atlasCell.x, atlasCell.y), 0.0).a;
  if (coverage <= 0.001) { color = vec4(0.0); return; }
  highp vec4 cPhase = texelFetch(phaseMap, centerCell, 0);
  highp float cBreath = 1.0 - uBreath.x * (1.0 + uBreath.z * cPhase.y + uBreath.w * cPhase.z);
  if (uBreath.y * cPhase.x * cBreath < 0.01) { color = vec4(0.0); return; }
  highp vec2 tc = position / size * grid - 0.5;
  highp vec2 base = floor(tc), f = tc - base;
  ivec2 maxCell = ivec2(grid) - ivec2(1);
  ivec2 i0 = ivec2(base);
  vec4 t00 = calmCellTint(i0, maxCell), t10 = calmCellTint(i0 + ivec2(1, 0), maxCell);
  vec4 t01 = calmCellTint(i0 + ivec2(0, 1), maxCell), t11 = calmCellTint(i0 + ivec2(1, 1), maxCell);
  vec4 tinted = mix(mix(t00, t10, f.x), mix(t01, t11, f.x), f.y);
  tinted = floor(tinted * 255.0 + 0.5) / 255.0;
  if (tinted.a <= 0.0005) { color = vec4(0.0); return; }
  color = tinted * coverage;
  return;
}
vec4 data = texelFetch(cells, ivec2(cell), 0);
if (data.g <= 0.0) { color = vec4(0.0); return; }
float glyph = floor(data.r * 255.0 + 0.5);
highp vec2 inAtlas = vec2(glyph * atlasCell.x + clamp(local.x * atlasCell.x / cellPixels.x, 0.5, atlasCell.x - 0.5), clamp(local.y * atlasCell.y / cellPixels.y, 0.5, atlasCell.y - 0.5));
float coverage = textureLod(atlas, inAtlas / vec2(glyphCount * atlasCell.x, atlasCell.y), 0.0).a;
if (coverage <= 0.001) { color = vec4(0.0); return; }
vec4 tinted = texture(tint, position / size);
if (tinted.a <= 0.0005) { color = vec4(0.0); return; }
color = tinted * coverage;
}`;function ca(d,w){return(d===!1?Ze:we)[w]||(d===!1?ie:$)}function zt(d){const w=d.aura&&d.aura.active?d.aura:null;return{x:w?Number(w.x||0):0,y:w?Number(w.y||0):0,radius:w?t.max(1,Number(w.radius||230)):230,strength:w?t.max(0,t.min(1,Number(w.strength??1))):0}}function lr(d,w){const R=St(d.ambientIntensity,1,0,1),u=Number(d.spectrumCode??0),ee=ca(d.dark,u),P=d.aura?.active?d.aura:null,j=d.nebula,re=d.nebulaLiftScale??1,Ee=n=>n?[n.x*w,n.y*w,n.radius*w,n.strength*R]:[0,0,1,0],Fe=n=>[n[0]/255,n[1]/255,n[2]/255];return{font:d.fontFamily||"monospace",dpr:w,lightMode:d.dark===!1?1:0,ink:Fe(d.ink),wave:Fe(d.wave),aura:P?[Number(P.x||0)*w,Number(P.y||0)*w,t.max(1,Number(P.radius||230))*w,St(P.strength,1,0,1)*R]:[0,0,230*w,0],optics:[l.auraTint*(u===5?.55:1),l.prismTint*(u===5?.45:1),l.prismCap,d.prismStrength],auraLift:l.auraLift*R*(d.auraLiftScale??1),auraPhase:d.auraPhase||0,sp0:Fe(ee[0]),sp1:Fe(ee[1]),sp2:Fe(ee[2]),sp3:Fe(ee[3]),n0:Ee(j?.[0]),n1:Ee(j?.[1]),n2:Ee(j?.[2]),nOpt:[j?.[0]?.hue||0,j?.[1]?.hue||0,j?.[2]?.hue||0,l.nebulaTint*R*(u===5?.45:1)*(.35+.65*re)],nLift:l.nebulaLift*R*re}}function Ot(d,w,R,u){const ee=(Fe,n)=>{const g=d.createShader(Fe);if(d.shaderSource(g,n),d.compileShader(g),!d.getShaderParameter(g,d.COMPILE_STATUS)){const p=d.getShaderInfoLog(g)||"shader err";throw d.deleteShader?.(g),new Error(p)}return g},P=ee(d.VERTEX_SHADER,w),j=ee(d.FRAGMENT_SHADER,R),re=d.createProgram();if(d.attachShader(re,P),d.attachShader(re,j),d.linkProgram(re),d.deleteShader?.(P),d.deleteShader?.(j),!d.getProgramParameter(re,d.LINK_STATUS))throw new Error(d.getProgramInfoLog(re)||"link err");d.useProgram(re);const Ee={};for(const Fe of u)Ee[Fe]=d.getUniformLocation(re,Fe);return{prog:re,u:Ee}}function ze(d,w,R){const u=d.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!u||u.isContextLost?.())return null;const ee=d.ownerDocument.createElement("canvas"),P=ee.getContext("2d");if(!P)return null;let j=w,re=R,Ee=new Uint8Array(j*re*4),Fe=new Uint8Array(j*re*4),n,g,p,h,D,B,I,A,E="",_w=-1,_h=-1,_gw=-1,_gh=-1,_cw=-1,_ch=-1,_cm=-1,_up=!1;const z=(q,ye)=>{const te=u.createTexture();return u.activeTexture(u.TEXTURE0+q),u.bindTexture(u.TEXTURE_2D,te),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,ye),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,ye),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),te},_=()=>{g&&u.deleteTexture(g),g=z(0,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA8,j,re),p&&u.deleteTexture(p),p=z(2,u.LINEAR),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA8,j,re),D&&u.deleteTexture(D),D=z(3,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.R8,j,re),B&&u.deleteTexture(B),B=z(4,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA16F,j,re),I&&u.deleteTexture(I),I=z(5,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA16F,j+1>>1,re+1>>1)},Y=()=>{n&&u.deleteProgram(n),g&&u.deleteTexture(g),p&&u.deleteTexture(p),h&&u.deleteTexture(h),D&&u.deleteTexture(D),B&&u.deleteTexture(B),I&&u.deleteTexture(I),n=g=p=h=D=B=I=null,_w=_h=_gw=_gh=_cw=_ch=_cm=-1,_up=!1};function ue(){Y();const q=Ot(u,Be,et,"cells,tint,atlas,size,grid,cellPixels,atlasCell,glyphCount,uCalm,glyphMap,phaseMap,blockMap,uBreath,uMaxA".split(","));n=q.prog,A=q.u,_(),h=z(1,u.LINEAR),u.uniform1i(A.cells,0),u.uniform1i(A.atlas,1),u.uniform1i(A.tint,2),u.uniform1i(A.glyphMap,3),u.uniform1i(A.phaseMap,4),u.uniform1i(A.blockMap,5),E="",_up=!0}function ne(q,ye){const te=q+"|"+ye;if(te===E)return;const $e=t.ceil(l.cellWidth*ye),Te=t.ceil(l.cellHeight*ye);ee.width=$e*ce.length,ee.height=Te,P.setTransform($e/l.cellWidth,0,0,Te/l.cellHeight,0,0),P.clearRect(0,0,l.cellWidth*ce.length,l.cellHeight),P.font=`${l.fontSize}px ${q}`,P.textBaseline="middle",P.textAlign="center",P.fillStyle="#fff";for(let N=0;N<ce.length;N++)P.fillText(ce[N],N*l.cellWidth+l.cellWidth/2,l.cellHeight/2);u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,h),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,ee),u.uniform2f(A.atlasCell,$e,Te),u.uniform1f(A.glyphCount,ce.length),E=te}const _st=(q,ye,te)=>{_up||(u.useProgram(n),_up=!0),ne(q.fontFamily||"monospace",ye);const $e=d.width,Te=d.height;($e!==_w||Te!==_h)&&(_w=$e,_h=Te,u.viewport(0,0,$e,Te),u.uniform2f(A.size,$e,Te)),(j!==_gw||re!==_gh)&&(_gw=j,_gh=re,u.uniform2f(A.grid,j,re));const N=l.cellWidth*ye,ve=l.cellHeight*ye;(N!==_cw||ve!==_ch)&&(_cw=N,_ch=ve,u.uniform2f(A.cellPixels,N,ve)),te!==_cm&&(_cm=te,u.uniform1f(A.uCalm,te))};try{ue()}catch{try{Y()}catch{}return null}const Z={mode:"webgl2",data:Ee,tintData:Fe,build:ue,resize(q,ye){return!n||u.isContextLost?.()||q<=0||ye<=0?!1:(j=q,re=ye,Ee=new Uint8Array(j*re*4),Fe=new Uint8Array(j*re*4),Z.data=Ee,Z.tintData=Fe,_(),_gw=_gh=-1,!0)},isContextLost:()=>!!u.isContextLost?.(),draw(q,ye,te=!0){!n||u.isContextLost?.()||(_st(q,ye,0),te!==!1&&(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,g),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.UNSIGNED_BYTE,Ee),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,p),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.UNSIGNED_BYTE,Fe)),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.drawArrays(u.TRIANGLES,0,3))},drawCalm(q,ye,te){if(!n||u.isContextLost?.()||!te)return;_st(q,ye,1),u.uniform4f(A.uBreath,te.breathHalf,te.idleThemeScale,te.bs,te.bc),u.uniform1f(A.uMaxA,te.maxA),te.glyph&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,D),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RED,u.UNSIGNED_BYTE,te.glyph)),te.phase&&(u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,B),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.FLOAT,te.phase)),te.block?(u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,I),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j+1>>1,re+1>>1,u.RGBA,u.FLOAT,te.block)):te.blockSub&&(u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,I),u.texSubImage2D(u.TEXTURE_2D,0,te.blockSub.x,te.blockSub.y,te.blockSub.w,te.blockSub.h,u.RGBA,u.FLOAT,te.blockSub.data)),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.drawArrays(u.TRIANGLES,0,3)},dispose(q){if(Y(),!q)try{u.getExtension?.("WEBGL_lose_context")?.loseContext?.()}catch{}}};return Z}const it=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function Sa(d,w,R){const u=d.getContext("2d");if(!u)return null;const ee=d.ownerDocument,P=ee&&ee.createElement?ee.createElement("canvas"):null,j=P?P.getContext("2d",{willReadFrequently:!0}):null;if(!j)return null;let re=w,Ee=R,Fe=new Uint8Array(re*Ee*4);const n=[0,0,0],g=[0,0,0],p=[0,0,0],h=[{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0}];let D=null,B="",I=1,A=1,E=null,z=null;function _(ne,Z){const q=ne+"|"+Z;if(q===B&&D)return;const{cellWidth:ye,cellHeight:te}=l;I=t.max(1,t.ceil(ye*Z)),A=t.max(1,t.ceil(te*Z)),P.width=I*ce.length,P.height=A,j.setTransform(I/ye,0,0,A/te,0,0),j.clearRect(0,0,ye*ce.length,te),j.font=`${l.fontSize}px ${ne}`,j.textBaseline="middle",j.textAlign="center",j.fillStyle="#fff";for(let N=0;N<ce.length;N++)j.fillText(ce[N],N*ye+ye/2,te/2);const $e=j.getImageData(0,0,P.width,A).data,Te=P.width;D=new Uint8Array(ce.length*I*A);for(let N=0;N<ce.length;N++)for(let ve=0;ve<A;ve++)for(let tt=0;tt<I;tt++)D[(N*A+ve)*I+tt]=$e[(ve*Te+N*I+tt)*4+3];B=q}function Y(){(!E||E.width!==d.width||E.height!==d.height)&&(E=u.createImageData(t.max(1,d.width),t.max(1,d.height)),z=new Uint32Array(E.data.buffer))}const ue={mode:"2d",data:Fe,build(){B=""},resize(ne,Z){return ne<=0||Z<=0?!1:(re=ne,Ee=Z,Fe=new Uint8Array(re*Ee*4),ue.data=Fe,!0)},draw(ne,Z){_(ne.fontFamily,Z),Y(),z.fill(0);const q=E.width,ye=E.height,te=ne.ink,$e=ne.wave,Te=ne.dark===!1,N=Number.isFinite(Number(ne.ambientIntensity))?t.max(0,t.min(1,Number(ne.ambientIntensity))):1,ve=Number(ne.spectrumCode??0),tt=zt(ne),dt=tt.strength*N,Re=dt>.001,Bt=ne.auraPhase||0,va=tt.x*Z,Ra=tt.y*Z,Qa=tt.radius*Z,$r=Qa*Qa,Ya=N>.001?ne.nebula:null;let Ve=0;for(let yt=0;yt<3;yt++){const vt=Ya&&Ya[yt],Ie=h[yt];vt&&vt.strength*N>.001?(Ie.x=vt.x*Z,Ie.y=vt.y*Z,Ie.r=t.max(1,vt.radius*Z),Ie.r2=Ie.r*Ie.r,Ie.s=vt.strength*N,Ie.hue=vt.hue,Ve++):Ie.s=0}const H=l.auraTint*(ve===5?.55:1),xe=l.auraLift*(ne.auraLiftScale??1),Ae=ne.nebulaLiftScale??1,Le=l.nebulaTint*N*(ve===5?.45:1)*(.35+.65*Ae),st=l.nebulaLift*N*Ae,nt=l.prismTint*ne.prismStrength*(ve===5?.45:1),Ut=l.cellWidth*Z,gt=l.cellHeight*Z,pt=I*A;for(let yt=0;yt<Ee;yt++){const vt=t.round(yt*gt);if(vt>=ye)break;const Ie=t.min(A,ye-vt),ea=yt*gt+gt/2,Qe=ea-Ra,Yt=Qe*Qe,ta=ea-h[0].y,Ea=ea-h[1].y,bt=ea-h[2].y,Xt=ta*ta,fa=Ea*Ea,er=bt*bt;for(let Pa=0;Pa<re;Pa++){const cr=(yt*re+Pa)*4;let De=Fe[cr+1]/255;if(De<=0)continue;const fn=Fe[cr+2]/255;let jn=te[0]+($e[0]-te[0])*fn,qr=te[1]+($e[1]-te[1])*fn,Nn=te[2]+($e[2]-te[2])*fn;const mn=Fe[cr+3],at=Pa*Ut+Ut/2;let Tt=0,xt=0,ga=0;if(Re){const Ar=at-va,Tr=Ar*Ar+Yt;if(Tr<$r){const Rt=t.sqrt(Tr)/Qa,gn=1-Rt,Zt=gn*gn*(3-2*gn);Tt=Zt*(.35+.65*Zt),xt=Tt*H*dt,ga=t.atan2(Qe,Ar+1e-5)/Q+.5-Rt*.45+Bt}}let Me=0,rt=0,aa=0,xa=0;if(Ve>0)for(let Ar=0;Ar<3;Ar++){const Tr=h[Ar];if(Tr.s<=0)continue;const Rt=at-Tr.x,gn=Ar===0?ta:Ar===1?Ea:bt,Zt=Rt*Rt+(Ar===0?Xt:Ar===1?fa:er);if(Zt<Tr.r2){const dr=t.sqrt(Zt)/Tr.r,Ja=1-dr,Ha=Ja*Ja*(3-2*Ja),Vr=Ha*(.3+.7*Ha)*Tr.s,Yn=t.atan2(gn,Rt+1e-5)/Q;Ye(Tr.hue+Yn*.22-dr*.26,p,!Te,ve),Me+=Vr,rt+=p[0]*Vr,aa+=p[1]*Vr,xa+=p[2]*Vr}}const Ga=Me>1?1:Me,ba=Ga*Le,Za=mn>31?(mn>>5)/M*nt*(.88+.12*Tt):0;Te?De=t.min(.88,De*(1+(xe+.72)*Tt*dt+Za*.62+st*.66*Ga)):(Tt>0||Ga>0)&&(De=t.min(1,De*(1+xe*Tt*dt+st*Ga)));const mr=xt+Za+ba;if(mr>1e-4){const Ar=t.min(l.prismCap,mr),Tr=Te?t.min(.96,Ar*1.36):Ar;xt>0&&Ye(ga,n,!Te,ve),Za>0&&Ye((mn&31)/Se,g,!Te,ve);const Rt=Me>1e-4?rt/Me:0,gn=Me>1e-4?aa/Me:0,Zt=Me>1e-4?xa/Me:0,dr=(n[0]*xt+g[0]*Za+Rt*ba)/mr,Ja=(n[1]*xt+g[1]*Za+gn*ba)/mr,Ha=(n[2]*xt+g[2]*Za+Zt*ba)/mr;jn+=(dr-jn)*Tr,qr+=(Ja-qr)*Tr,Nn+=(Ha-Nn)*Tr}const kt=t.round(De*256),Fr=t.round(jn)&255,Va=t.round(qr)&255,ur=t.round(Nn)&255,En=it?ur<<16|Va<<8|Fr:Fr<<24|Va<<16|ur<<8,An=t.round(Pa*Ut);if(An>=q)continue;const Er=t.min(I,q-An),hn=Fe[cr]%ce.length*pt;let Un=vt*q+An;for(let Ar=0,Tr=hn;Ar<Ie;Ar++,Tr+=I,Un+=q)for(let Rt=0;Rt<Er;Rt++){const gn=D[Tr+Rt];if(gn===0)continue;const Zt=gn*kt>>8;z[Un+Rt]=it?(Zt<<24|En)>>>0:(En|Zt)>>>0}}}u.putImageData(E,0,0)},dispose(){}};return ue}function Ua(d){if(!Array.isArray(d))return[];const w=[];for(const R of d){if(!R)continue;const u=Number(R.x),ee=Number(R.y),P=Number(R.w??R.width),j=Number(R.h??R.height);![u,ee,P,j].every(Number.isFinite)||P<=0||j<=0||w.push({x:u,y:ee,w:P,h:j,alpha:Number.isFinite(Number(R.alpha))?t.max(0,t.min(1,Number(R.alpha))):l.calmAlpha,feather:Number.isFinite(Number(R.feather))?t.max(1,Number(R.feather)):l.calmFeather})}return w}function Ba(d){let w="";for(const R of d)w+=`${Math.round(R.x)},${Math.round(R.y)},${Math.round(R.w)},${Math.round(R.h)},${R.alpha},${R.feather};`;return w}function St(d,w,R,u){const ee=Number(d);return Number.isFinite(ee)?t.max(R,t.min(u,ee)):w}function U(d){const w=d&&d.ownerDocument;return w&&typeof w.hidden=="boolean"?w.hidden:typeof document<"u"&&!!(document&&document.hidden===!0)}const pe=d=>{if(typeof d=="string")return d.trim().toLowerCase();const w=d?.documentElement||d?.ownerDocument?.documentElement||(typeof document<"u"?document.documentElement:null);return String(w?.dataset?.agCsPerfMode||w?.getAttribute?.("data-ag-cs-perf-mode")||"").trim().toLowerCase()},Oe=(d,w,R,u)=>{if(w?.externalRenderer)return w.externalRenderer;const ee=!!w?.force2D||typeof globalThis<"u"&&globalThis.__agRippleForce2D===!0,P=pe(d);return(ee||w?.prefer2D?null:R())||(!ee&&(w?.no2DFallback||P==="performance"||P==="eco")?null:u())};function Ft(d,w,R,u,ee){w=la(w),R=la(R);const P=w>0&&R>0?Oe(d,ee,()=>ze(d,w,R),()=>Sa(d,w,R)):null;let j=0,re,Ee,Fe,n,g,p,h,D,B=null,I=null,nb=null,A=!0,E=!0,z=!0,_=null,Y=0,ue=0,ne=-1,Z=!0,q=0,ye=!1,te=!0,$e=!1,Te=NaN,N=NaN,ve=NaN,tt=NaN,dt=NaN,Re=NaN,Bt=null,va=null,Ra=NaN,Qa=NaN,$r=NaN,Ya=NaN,Ve=null,H=-1,nbQ=-1,laX=NaN,laY=NaN,laS=NaN,laP=NaN,laR=NaN,laBox=null,subBuf=null,xe={glyph:null,phase:null,block:null,blockSub:null,breathHalf:0,idleThemeScale:0,bs:0,bc:0,maxA:1};const Ae=[{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0}],Le=new Map,st=[{x:0,y:0,radius:1,strength:0,hue:0},{x:0,y:0,radius:1,strength:0,hue:0},{x:0,y:0,radius:1,strength:0,hue:0}],{cellWidth:nt,cellHeight:Ut}=l,gt={dark:!0,ink:[0,0,0],wave:[0,0,0],fontFamily:"monospace",aura:null,nebula:st,prismStrength:1,auraPhase:0,ambientIntensity:1,spectrumCode:0,alphaScale:1,nebulaLiftScale:1,auraLiftScale:1};let pt=!0,yt=Ua(ee&&ee.calmZones),vt=Ba(yt),Ie=null,ea=null,Qe=[],Yt=-1,ta=-1/0,Ea=!1,bt=0,Xt=!0;function fa(at,Tt){w=la(at),R=la(Tt),j=w*R,re=new Float32Array(j),Ee=new Float32Array(j),Fe=new Uint8Array(j),n=new Float32Array(j),g=new Float32Array(j),p=new Float32Array(j),h=new Float32Array(j),D=new Float32Array(j),ne=-1,Z=!0,Y=w+1>>1,ue=R+1>>1,_=new Float32Array(Y*ue*12),nb=new Float32Array(Y*ue*5),B=new Float32Array(j*4),I=new Float32Array(Y*ue*4),A=!0,E=!0,z=!0,q=0,ye=!1,te=!0,$e=!1,Te=NaN,N=NaN,ve=NaN,tt=NaN,dt=NaN,Re=NaN,Bt=null,va=null,Ra=NaN,Qa=NaN,$r=NaN,Ya=NaN,Ve=null,H=-1,nbQ=-1,laX=NaN,laY=NaN,laS=NaN,laP=NaN,laR=NaN,laBox=null,subBuf=null,Le.clear(),Ie=null,Yt=-1,Ea=!1,Xt=!0;const xt=t.max(1,w*l.edgeFeather),ga=t.max(1,R*l.edgeFeather);for(let Me=0;Me<R;Me++){const rt=Me*Ut+Ut/2,aa=be((t.min(Me,R-1-Me)+.5)/ga),xa=Me*w;for(let Ga=0;Ga<w;Ga++){const ba=xa+Ga,Za=Ga*nt+nt/2;Ee[ba]=Je(Za,rt);const mr=be((t.min(Ga,w-1-Ga)+.5)/xt);n[ba]=g[ba]=mr*aa;const kt=Ce(Za/l.breathScale+53,rt/l.breathScale+71)*Q*1.7;p[ba]=t.sin(kt),h[ba]=t.cos(kt)}}}fa(w,R);function er(at){const Tt=Ba(at);if(Tt!==Ie){Ie=Tt;for(let xt=0;xt<R;xt++){const ga=xt*Ut+Ut/2;for(let Me=0;Me<w;Me++){const rt=xt*w+Me,aa=Me*nt+nt/2;let xa=1;for(let Ga=0;Ga<at.length;Ga++){const ba=at[Ga],Za=t.max(ba.x-aa,0,aa-(ba.x+ba.w)),mr=t.max(ba.y-ga,0,ga-(ba.y+ba.h)),kt=Za>0||mr>0?t.sqrt(Za*Za+mr*mr):-t.min(aa-ba.x,ba.x+ba.w-aa,ga-ba.y,ba.y+ba.h-ga);if(kt>=ba.feather)continue;const Fr=ba.feather*.35,Va=be((kt+Fr)/(ba.feather+Fr)),ur=ba.alpha+(1-ba.alpha)*Va;ur<xa&&(xa=ur)}g[rt]=n[rt]*xa}}Z=!0,Xt=!0}}function Pa(at){const Tt=at&&Array.isArray(at.calmZones)?at.calmZones:null;return Tt?(Tt!==ea&&(ea=Tt,Qe=Ua(Tt)),Qe):yt}const cr=at=>{at?.preventDefault?.();try{ee?.onContextLost?.(at)}catch{}},De=()=>{try{P?.build?.()}catch{}A=!0,E=!0,z=!0,Xt=!0},fn=at=>{d?.[at]&&(d[at]("webglcontextlost",cr),d[at]("webglcontextrestored",De))};fn("addEventListener");function jn(at,Tt){return Tt?0:t.floor(at/1e3*l.changeRate)}function qr(at){let Tt=Le.get(at);if(!Tt){Tt=new Float32Array(R);for(let xt=0;xt<R;xt++)Tt[xt]=lt(at*nt+nt/2,xt*Ut+Ut/2);Le.set(at,Tt)}return Tt}function Nn(at,Tt,xt){const ga=at.dark!==!1,Me=at.spectrum??at.accentTone??at.accent,rt=Me!=null?ka(Me):Wa(d,ga),aa=(Va,ur)=>Va!==void 0?St(Va,1,0,1):ur,xa=aa(at.ambientIntensity,1),Ga=at.ink||[146,148,156],ba=at.wave||[214,218,228],Za=!ga&&(rt===0||rt===2)?l.lightCoolMix:0;for(let Va=0;Va<3;Va++)gt.ink[Va]=t.round(Ga[Va]+(l.lightInkCool[Va]-Ga[Va])*Za),gt.wave[Va]=t.round(ba[Va]+(l.lightWaveCool[Va]-ba[Va])*Za*.65);const mr=at.conv===!0;gt.dark=ga,gt.fontFamily=at.fontFamily||"monospace",gt.aura=xa<=.001?null:at.aura||null,gt.ambientIntensity=xa,gt.spectrumCode=rt,gt.alphaScale=aa(at.alphaScale,mr?xa<=.001?0:.85:1),gt.nebulaLiftScale=aa(at.nebulaLiftScale,mr?.75:1),gt.auraLiftScale=aa(at.auraLiftScale,mr?.75:1),at.nebula===!1||xa<=.001?(gt.nebula=null,pt=!1):(gt.nebula=ja(Tt,w*nt,R*Ut,!!xt,st),pt=!0);const kt=Number(at.prismStrength??(at.aura&&at.aura.active?at.aura.strength:1));gt.prismStrength=(Number.isFinite(kt)?t.max(0,t.min(1,kt)):1)*xa;const Fr=Number.isFinite(Number(at.auraPhase))?Number(at.auraPhase):Tt*.12;return gt.auraPhase=Fr-t.floor(Fr),gt}function mn(){return!!(u&&u.active())||Ea||bt>0}return{mode:P?P.mode:"none",isContextLost:()=>!!(P&&P.isContextLost&&P.isContextLost()),getBufferSize:()=>P&&P.getBufferSize?P.getBufferSize():{width:d?.width||0,height:d?.height||0},releaseBackingStore(){P?.releaseBackingStore?.()},invalidate(){Xt=!0},resize(at,Tt,xt,ga){xt&&(u=xt);const Me=la(at),rt=la(Tt);return!P||typeof P.resize!="function"||Me<=0||rt<=0?!1:Me===w&&rt===R?(P.mode==="worker-webgl2"&&ga&&P.resize(Me,rt,ga),Xt=!0,!0):P.resize(Me,rt,ga)?(fa(Me,rt),!0):!1},setCalmZones(at){const Tt=Ua(at),xt=Ba(Tt);xt!==vt&&(yt=Tt,vt=xt,Xt=!0)},busy:mn,isSettled:()=>!mn(),triggerLiftoffBurst(at=.5,Tt=.62){if(!u||typeof u.disturb!="function"||w<=0||R<=0)return!1;const xt=St(at,.5,0,1),ga=St(Tt,.62,0,1),Me=t.max(0,t.min(w-1,t.round(xt*(w-1)))),rt=t.max(0,t.min(R-1,t.round(ga*(R-1))));return u.disturb(Me,rt,{amplitudeScale:1.55,radiusScale:1.45,duration:.42,frequency:6.4,loadWeight:.22}),u.disturb(Me,t.max(0,rt-1),{amplitudeScale:1.28,radiusScale:2.35,duration:.56,frequency:4.5,delay:.035,loadWeight:.22}),bt=1,Xt=!0,!0},triggerTideSwell(){if(!u||typeof u.disturb!="function"||w<=0||R<=0)return!1;const at=t.max(0,R-1-t.min(2,t.floor(R*.06)));for(const[Tt,xt,ga,Me,rt,aa]of[[.5,0,.78,1.32,.62,3.2],[.22,.07,.66,1.18,.6,3.1],[.78,.14,.66,1.18,.6,3.1]])u.disturb(t.max(0,t.min(w-1,t.round(Tt*(w-1)))),at,{amplitudeScale:ga,radiusScale:Me,duration:rt,frequency:aa,delay:xt,loadWeight:.16});return Xt=!0,!0},needsDraw(at,Tt){return U(d)?!1:Xt||mn()||jn(at,Tt)!==Yt?!0:Tt||!pt?!1:t.abs(at-ta)>=l.nebulaFrameMs},draw(at,Tt,xt){if(w<=0||R<=0||U(d))return;const ga=ta>-1/0?t.max(0,(at-ta)/1e3):0;if(!P){u.active()?bt>0&&(bt=xt?0:bt*t.exp(-t.max(.016,ga)/.38),bt<.015&&(bt=0)):(Ea=!1,bt=0),ta=at,Xt=!1;return}er(Pa(Tt||{}));const Me=xt?0:at/1e3,rt=Nn(Tt||{},Me,xt),aa=bt;aa>0&&(rt.prismStrength=t.min(1.35,t.max(rt.prismStrength,.96)+.34*aa));const xa=jn(at,xt),Ga=u.active(),ba=Q/l.breathPeriod*Me,Za=t.sin(ba),mr=t.cos(ba),kt=P.mode==="worker-webgl2"?P.getBufferSize?.().dpr||1:d.width/(w*nt);if(xa!==Yt){for(let wa=0;wa<R;wa++)for(let Vt=0;Vt<w;Vt++)Fe[wa*w+Vt]=he(Vt,wa,xa);A=!0}const Fr=t.floor(Me*l.cloudDrift/nt);if(Fr!==H){H=Fr;for(const wa of Le.keys())wa<Fr&&Le.delete(wa)}const Va=xt?0:ga>0?t.exp(-ga/l.glowDecay):Ga?1:.88,ur=rt.dark?l.idleAlphaDark:l.idleAlphaLight,En=(rt.dark?1:l.lightAlphaScale)*rt.alphaScale,An=l.breathDepth*.5,Er=l.waveAlphaCap,hn=l.prismSlopeScale*l.prismSlopeScale,Un=t.min(.95,t.max(0,l.prismThreshold*(1-.38*aa))),Ar=Un*Un,Tr=.78+.34*aa,Rt=l.prismBands/Q,gn=1/Er,Zt=1/(2*nt),dr=1/(2*Ut),Ja=1/t.max(1e-4,1-Un),Ha=ur*En,Vr=u.height,{data:Yn}=P,Ma=P.tintData||null;if(Z||ne!==Fr){for(let wa=0;wa<w;wa++){const Vt=qr(wa+Fr),Or=wa;for(let Vn=0;Vn<R;Vn++){const Jn=Vn*w+Or;D[Jn]=Vt[Vn]*g[Jn]}}ne=Fr,Z=!1,E=!0}const gs=rt.ink[0],Rr=rt.ink[1],bs=rt.ink[2],is=rt.wave[0],Hi=rt.wave[1],Gn=rt.wave[2],mi=is-gs,Uo=Hi-Rr,Kr=Gn-bs,Zn=!rt.dark,Cn=rt.spectrumCode,ws=rt.ambientIntensity,hi=rt.aura,Ki=hi?t.max(0,t.min(1,Number(hi.strength)||0))*ws:0,ys=!!Ma&&Ki>.001,ji=ys?(Number(hi.x)||0)*kt:0,fo=ys?(Number(hi.y)||0)*kt:0,os=ys?Math.max(1,Number(hi.radius)||230)*kt:1,mo=os*os,Ss=rt.auraPhase||0,_o=l.auraTint*(Cn===5?.55:1),Oi=l.auraLift*ws*rt.auraLiftScale,zo=l.prismTint*rt.prismStrength*(Cn===5?.45:1),Cl=l.nebulaTint*ws*(Cn===5?.45:1)*(.35+.65*rt.nebulaLiftScale),ti=l.nebulaLift*ws*rt.nebulaLiftScale,vs=Ma?jt(Zn,Cn):null;let tr=0;const Bs=ws>.001?rt.nebula:null;for(let wa=0;wa<3;wa++){const Vt=Bs&&Bs[wa],Or=Ae[wa];Vt&&(Number(Vt.strength)||0)*ws>.001?(Or.x=(Number(Vt.x)||0)*kt,Or.y=(Number(Vt.y)||0)*kt,Or.r=Math.max(1,(Number(Vt.radius)||1)*kt),Or.r2=Or.r*Or.r,Or.s=(Number(Vt.strength)||0)*ws,Or.hue=Number(Vt.hue)||0,tr++):Or.s=0}const qo=gs!==Te||Rr!==N||bs!==ve||is!==tt||Hi!==dt||Gn!==Re||Zn!==Bt||Cn!==va||ws!==Ra||rt.prismStrength!==Qa||rt.auraLiftScale!==$r||rt.nebulaLiftScale!==Ya||!!Bs!==Ve;Te=gs,N=Rr,ve=bs,tt=is,dt=Hi,Re=Gn,Bt=Zn,va=Cn,Ra=ws,Qa=rt.prismStrength,$r=rt.auraLiftScale,Ya=rt.nebulaLiftScale,Ve=!!Bs;const Dn=!!Ma&&!Ga&&!Ea&&aa<=0,ai=Dn&&typeof P.drawCalm=="function";let blkSub=null;if(Ma){const wa=nt*kt,Vt=Ut*kt,Or=tr>0||ys,nbInt=Ga||aa>0?6:16,needNb=tr>0&&(qo||xt||!ye||te||nbQ<0||q-nbQ>=nbInt),clrNb=tr===0&&(ye&&nbQ>=0||qo||te),auraCh=ys!==$e||ys&&(t.abs(ji-laX)>.75||t.abs(fo-laY)>.75||t.abs(Ki-laS)>.006||t.abs(Ss-laP)>.008||t.abs(os-laR)>.5),needFull=qo||xt||!ye||te||needNb||clrNb,cmb=(x0,y0,x1,y1)=>{for(let Jr=y0;Jr<=y1;Jr++){const hr=Jr<<1,Ur=t.min(R-1,hr+1),jr=(hr+Ur+1)*.5*Vt,row=Jr*Y;for(let Ln=x0;Ln<=x1;Ln++){const Cr=Ln<<1,Xr=t.min(w-1,Cr+1),bn=(Cr+Xr+1)*.5*wa,idx=row+Ln,ni5=idx*5,ua=idx*12;let Ts=nb[ni5],Dr=nb[ni5+1],ri=nb[ni5+2],Qr=nb[ni5+3],Rs=0,xs=nb[ni5+4],$a=0;if(ys){const wn=bn-ji,cs=jr-fo,qs=wn*wn+cs*cs;if(qs<mo){const nn=Math.sqrt(qs)/os,gr=1-nn,yr=gr*gr*(3-2*gr);Rs=yr*(.35+.65*yr);const cn=t.atan2(cs,wn+1e-5)/Q+.5-nn*.45+Ss,Mn=((cn-t.floor(cn))*512|0)&511,yn=Rs*_o*Ki;Ts+=vs[Mn*3]*yn,Dr+=vs[Mn*3+1]*yn,ri+=vs[Mn*3+2]*yn,Qr+=yn,$a=Rs*Ki}}let Qn=0,ls=0,_n=0;if(Qr>1e-4){const wn=1/Qr;Qn=Ts*wn,ls=Dr*wn,_n=ri*wn}_[ua]=Qn,_[ua+1]=ls,_[ua+2]=_n,_[ua+3]=Qr,_[ua+4]=Rs,_[ua+5]=xs,_[ua+6]=$a;const Sn=Zn?(Oi+.72)*$a+ti*.66*xs:Oi*$a+ti*xs,ni=Qr<l.prismCap?Qr:l.prismCap,rn=Zn?t.min(.96,ni*1.36):ni;_[ua+7]=Sn,_[ua+8]=gs+(Qn-gs)*rn,_[ua+9]=Rr+(ls-Rr)*rn,_[ua+10]=bs+(_n-bs)*rn}}};if(Or){if(needNb){for(let Jr=0;Jr<ue;Jr++){const hr=Jr<<1,Ur=t.min(R-1,hr+1),jr=(hr+Ur+1)*.5*Vt,row=Jr*Y;for(let Ln=0;Ln<Y;Ln++){const Cr=Ln<<1,Xr=t.min(w-1,Cr+1),bn=(Cr+Xr+1)*.5*wa,ni5=(row+Ln)*5;let Ts=0,Dr=0,ri=0,Qr=0,xs=0,wn=0,cs=0,qs=0,nn=0;for(let gr=0;gr<3;gr++){const yr=Ae[gr];if(yr.s<=0)continue;const cn=bn-yr.x,Mn=jr-yr.y,yn=cn*cn+Mn*Mn;if(yn>=yr.r2)continue;const vn=Math.sqrt(yn)/yr.r,zn=1-vn,si=zn*zn*(3-2*zn),Xs=si*(.3+.7*si)*yr.s,gi=t.atan2(Mn,cn+1e-5)/Q,Ui=yr.hue+gi*.22-vn*.26,ks=((Ui-t.floor(Ui))*512|0)&511;wn+=Xs,cs+=vs[ks*3]*Xs,qs+=vs[ks*3+1]*Xs,nn+=vs[ks*3+2]*Xs}if(wn>0){xs=wn>1?1:wn;const gr=xs*Cl;if(gr>1e-4){const yr=1/wn;Ts=cs*yr*gr,Dr=qs*yr*gr,ri=nn*yr*gr,Qr=gr}}nb[ni5]=Ts,nb[ni5+1]=Dr,nb[ni5+2]=ri,nb[ni5+3]=Qr,nb[ni5+4]=xs}}nbQ=q}else clrNb&&(nb.fill(0),nbQ=-1);let curBox=null;if(ys){const s2w=2*wa,s2h=2*Vt;curBox=[t.max(0,t.floor((ji-os)/s2w)-1),t.max(0,t.floor((fo-os)/s2h)-1),t.min(Y-1,t.ceil((ji+os)/s2w)+1),t.min(ue-1,t.ceil((fo+os)/s2h)+1)]}if(needFull)cmb(0,0,Y-1,ue-1),ye=!0,te=!1,z=!0;else if(auraCh){let x0=0,y0=0,x1=-1,y1=-1;if(laBox&&curBox)x0=t.min(laBox[0],curBox[0]),y0=t.min(laBox[1],curBox[1]),x1=t.max(laBox[2],curBox[2]),y1=t.max(laBox[3],curBox[3]);else if(curBox)[x0,y0,x1,y1]=curBox;else if(laBox)[x0,y0,x1,y1]=laBox;if(x0<=x1&&y0<=y1){if(cmb(x0,y0,x1,y1),ai&&!z){const sw=x1-x0+1,sh=y1-y0+1,needLen=sw*sh*4;(!subBuf||subBuf.length<needLen)&&(subBuf=new Float32Array(needLen));let di=0;for(let Jr=y0;Jr<=y1;Jr++){const row=Jr*Y;for(let Ln=x0;Ln<=x1;Ln++){const ua=(row+Ln)*12,iv=(row+Ln)*4;I[iv]=subBuf[di++]=_[ua+8],I[iv+1]=subBuf[di++]=_[ua+9],I[iv+2]=subBuf[di++]=_[ua+10],I[iv+3]=subBuf[di++]=_[ua+7]}}blkSub={x:x0,y:y0,w:sw,h:sh,data:subBuf.subarray(0,needLen)}}else z=!0}}laBox=curBox,ys?(laX=ji,laY=fo,laS=Ki,laP=Ss,laR=os):(laX=laY=laS=laP=laR=NaN)}else if(!te||_[8]!==gs||_[9]!==Rr||_[10]!==bs){nb.fill(0),nbQ=-1,_.fill(0);for(let Jr=0;Jr<_.length;Jr+=12)_[Jr+8]=gs,_[Jr+9]=Rr,_[Jr+10]=bs;te=!0,ye=!1,z=!0,laBox=null,laX=laY=laS=laP=laR=NaN}$e=ys}q++;let Yi=0;if(Dn&&!ai){const wa=Zn?.88:1;for(let Vt=0;Vt<R;Vt++){const Or=Vt*w,Vn=(Vt>>1)*Y;for(let Jn=0;Jn<w;Jn++){const Jr=Or+Jn,hr=Jr<<2,Ur=1-An*(1+Za*h[Jr]+mr*p[Jr]),jr=Ha*D[Jr]*Ur,Ln=jr<G?0:jr>=1?255:jr*255+.5|0;if(Yn[hr]=Fe[Jr],Yn[hr+1]=Ln,Yn[hr+2]=0,Yn[hr+3]=0,Ln===0){Ma[hr]=0,Ma[hr+1]=0,Ma[hr+2]=0,Ma[hr+3]=0;continue}const Cr=(Vn+(Jn>>1))*12;let Xr=jr*(1+_[Cr+7]);if(Xr>wa&&(Xr=wa),Xr<=G){Ma[hr]=0,Ma[hr+1]=0,Ma[hr+2]=0,Ma[hr+3]=0;continue}const bn=Xr>=1?255:Xr*255+.5|0;Ma[hr]=t.min(bn,_[Cr+8]*Xr+.5|0),Ma[hr+1]=t.min(bn,_[Cr+9]*Xr+.5|0),Ma[hr+2]=t.min(bn,_[Cr+10]*Xr+.5|0),Ma[hr+3]=bn}}}else if(!Dn){const wa=(Vt,Or)=>Vt<Or?0:Vt>=1?255:Vt*255+.5|0,limA=Zn?.88:1;for(let Vt=0;Vt<R;Vt++){const Or=Vt*w,Vn=Vt>0,Jn=Vt<R-1,Jr=(Vt>>1)*Y;for(let hr=0;hr<w;hr++){const Ur=Or+hr,jr=Vr[Ur],Ln=re[Ur],Dr=Ur<<2;if(jr===0&&Ln===0){const nn=1-An*(1+Za*h[Ur]+mr*p[Ur]),Cr=Ha*D[Ur]*nn,ri=wa(Cr,G);if(Yn[Dr]=Fe[Ur],Yn[Dr+1]=ri,Yn[Dr+2]=0,Yn[Dr+3]=0,!Ma)continue;if(ri===0){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const $a=(Jr+(hr>>1))*12;let eA=Cr*(1+_[$a+7]);if(eA>limA&&(eA=limA),eA<=G){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const rn=eA>=1?255:eA*255+.5|0;Ma[Dr]=t.min(rn,_[$a+8]*eA+.5|0),Ma[Dr+1]=t.min(rn,_[$a+9]*eA+.5|0),Ma[Dr+2]=t.min(rn,_[$a+10]*eA+.5|0),Ma[Dr+3]=rn;continue}let Cr,Xr=0,bn=0,Ts=0;{const nn=1-An*(1+Za*h[Ur]+mr*p[Ur]),gr=jr===0?0:me(l.waveGain*(jr<0?-jr:jr)),yr=Ln*Va,cn=yr>gr?yr:gr;if(Xr=cn<.01?0:cn,re[Ur]=Xr,Cr=ur*D[Ur]*nn,bn=gr,Xr>0){Xr>Yi&&(Yi=Xr);const Mn=Ee[Ur]*(Xr*l.glowAlpha+gr*l.waveAlpha)*gn;Cr+=Er*me(Mn);const yn=gr*1.15,vn=Xr*.42,zn=yn>vn?yn:vn;bn=zn>1?1:zn;const si=hr>0?Vr[Ur-1]:jr,Xs=hr<w-1?Vr[Ur+1]:jr,gi=Vn?Vr[Ur-w]:jr,Ui=Jn?Vr[Ur+w]:jr,ks=(Xs-si)*Zt,bi=(Ui-gi)*dr,ho=(ks*ks+bi*bi)*hn;let ii=gr*Tr;if(ho>ii*ii&&ho>Ar&&(ii=t.sqrt(ho)),ii>Un){const Xo=be((ii-Un)*Ja),qn=t.round(Xo*M);if(qn>0){let Ps=t.atan2(bi,ks+1e-6)*Rt+me(jr*2.4)*.3;Ps-=t.floor(Ps),Ts=qn<<5|t.floor(Ps*Se)&31}}}Cr*=En}const ri=wa(Cr,G);if(Yn[Dr]=Fe[Ur],Yn[Dr+1]=ri,Yn[Dr+2]=Xr>0?t.max(1,bn*255+.5|0):0,Yn[Dr+3]=Ts,!Ma)continue;if(ri===0){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}let Qr=gs,Rs=Rr,xs=bs;Xr>0&&bn>0&&(Qr+=mi*bn,Rs+=Uo*bn,xs+=Kr*bn);const $a=(Jr+(hr>>1))*12,ua=_[$a+3],Qn=_[$a+4],ls=_[$a+5],_n=_[$a+6];let Sn=0;Ts>31&&(Sn=(Ts>>5)/M*zo*(.88+.12*Qn));const ni=ua+Sn;if(ni>1e-4){let nn=_[$a],gr=_[$a+1],yr=_[$a+2];if(Sn>0){const yn=((Ts&31)/Se*512|0)&511,vn=1/ni;nn=(nn*ua+vs[yn*3]*Sn)*vn,gr=(gr*ua+vs[yn*3+1]*Sn)*vn,yr=(yr*ua+vs[yn*3+2]*Sn)*vn}const cn=t.min(l.prismCap,ni),Mn=Zn?t.min(.96,cn*1.36):cn;Qr+=(nn-Qr)*Mn,Rs+=(gr-Rs)*Mn,xs+=(yr-xs)*Mn}if(Zn?Cr=t.min(.88,Cr*(1+(Oi+.72)*_n+Sn*.62+ti*.66*ls)):(Qn>0||ls>0)&&(Cr=t.min(1,Cr*(1+Oi*_n+ti*ls))),Cr<=G){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const rn=Cr>=1?255:Cr*255+.5|0,wn=t.min(rn,Qr*Cr+.5|0),cs=t.min(rn,Rs*Cr+.5|0),qs=t.min(rn,xs*Cr+.5|0);Ma[Dr]=wn,Ma[Dr+1]=cs,Ma[Dr+2]=qs,Ma[Dr+3]=rn}}}if(ai){if(E)for(let wa=0,Vt=0;wa<j;wa++,Vt+=4)B[Vt]=D[wa],B[Vt+1]=h[wa],B[Vt+2]=p[wa],B[Vt+3]=0;if(z)for(let wa=0,Vt=0;wa<_.length;wa+=12,Vt+=4)I[Vt]=_[wa+8],I[Vt+1]=_[wa+9],I[Vt+2]=_[wa+10],I[Vt+3]=_[wa+7];xe.glyph=A?Fe:null,xe.phase=E?B:null,xe.block=z?I:null,xe.blockSub=z?null:blkSub,xe.breathHalf=An,xe.idleThemeScale=Ha,xe.bs=Za,xe.bc=mr,xe.maxA=Zn?.88:1,P.drawCalm(rt,kt,xe),A=!1,E=!1,z=!1}else P.draw(rt,kt,!0);aa>0&&(bt=xt?0:aa*t.exp(-t.max(.016,ga)/.38),bt<.015&&(bt=0)),Ea=Yi>0,!Ea&&!u.active()&&(bt=0),Yt=xa,ta=at,Xt=!1},dispose(at){fn("removeEventListener"),P&&P.dispose(at)}}}const ot=Object.freeze({reach:.47,prism:0,surge:0,speed:1}),Ne=Object.freeze({default:0,follow:0,warm:1,alabaster:1,claude:1,cobalt:2,iris:3,amber:4,mono:5,graphite:5,neon:6}),_e=Object.freeze({none:0,"awaiting-decision":1,decision:1,"error-halted":2,error:2,"long-task-complete":3,"complete-jade":3}),ht=(d,w,R)=>{if(typeof d=="number"&&Number.isFinite(d))return t.max(0,t.min(R,t.round(d)));const u=String(d||"").trim().toLowerCase();return Object.prototype.hasOwnProperty.call(w,u)?w[u]:0},ka=d=>ht(d,Ne,6),ft=d=>ht(d,_e,3);function qt(d=1,w=.72,R){const u=Number(d),ee=Number.isFinite(u)&&u>0?u:1,P=pe(R),j=Fe=>+Fe.toFixed(3);if(P==="performance")return t.max(.5,t.min(.95,j(ee*.55)));if(P==="quality")return t.max(.75,t.min(2,j(ee)));if(P==="balanced")return ee<=1?t.max(.5,j(ee*.7)):t.max(.7,t.min(1.25,j(ee*.63)));const re=Number(w),Ee=Number.isFinite(re)&&re>0?re:.72;return ee<=1?t.max(.5,j(ee*Ee)):t.max(.82,t.min(1.5,j(ee*t.min(.78,Ee*.9))))}function Wa(d,w=!0){try{const R=d&&d.ownerDocument||(typeof document<"u"?document:null),u=R&&R.documentElement;if(!u||typeof u.getAttribute!="function")return 0;const ee=re=>u.getAttribute(re),P=ka(ee("data-ag-cs-accent"));if(P)return P;const j=String(ee("data-ag-cs-palette")||"").trim().toLowerCase();if(j==="warm"||j==="claude"||!w&&String(ee("data-ag-cs-light-preset")||"").trim().toLowerCase()==="alabaster")return 1;}catch{}return 0}const tn=[[27,73,178],[49,134,255],[66,133,244],[92,198,252],[140,224,255]],wr=[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],rr=[[29,78,216],[37,99,235],[2,132,199],[56,189,248],[14,165,233]],le=[0,1,2,3,2,1,4];function ct(d,w,R=!0){const u=R===2?wr:R===!1?rr:tn,ee=R&&R!==2?le:0,P=ee?7:u.length;let j=(d-t.floor(d))*P;const re=t.min(P-1,t.floor(j));j=be(j-re);const Ee=u[ee?ee[re]:re],Fe=u[ee?ee[(re+1)%P]:(re+1)%P];for(let n=0;n<3;n++)w[n]=Ee[n]+(Fe[n]-Ee[n])*j;return w}const We=`#version 300 es
void main() {
vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,Mt=`#version 300 es
precision mediump float;
uniform highp vec2 uRes;
uniform float uDpr;
uniform highp float uTime;
uniform float uDark;
uniform float uReach;
uniform float uIntensity;
uniform float uPresence;
uniform float uPrism;
uniform float uSurge;
uniform float uSpeed;
uniform float uSpectrum;
uniform float uSemantic;
uniform vec4 uPre0;
uniform vec4 uPre1;
uniform vec4 uSpecModes;
uniform vec3 uBaseA;
uniform vec3 uBaseB;
uniform vec3 uPrismA;
uniform vec3 uPrismB;
uniform vec3 uLightA;
uniform vec3 uLightB;
uniform vec3 uSurgeLead;
uniform vec3 uChimeLead;
uniform vec3 uHotAnchor;
uniform vec3 uSemA;
uniform vec3 uSemB;
uniform sampler2D uNoiseTex;
out vec4 outColor;

float hash(highp vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float ign(highp vec2 p) {
return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
float noise(highp vec2 p) {
highp vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(highp vec2 p) {
return textureLod(uNoiseTex, p * 0.3 + vec2(0.17, 0.43), 0.0).r;
}
float fbm3(highp vec2 p) {
return textureLod(uNoiseTex, p * 0.3 + vec2(0.61, 0.23), 0.0).r;
}
float halftone(highp vec2 px, highp vec2 res, float y, highp float t, float cell, float msk) {
float persp = 1.0 / (0.55 + y);
highp vec2 g = vec2((px.x - res.x * 0.5) * persp, res.y * log(0.55 + y));
g.y += 10.0 * sin(g.x * 0.007 + t * 0.42) + 3.2 * sin(g.x * 0.019 - t * 0.28) - t * 1.5;
vec2 c = fract(g / cell) - 0.5;
float dist = length(c);
float aa = clamp(fwidth(dist) * 1.15, 0.035, 0.14);
float r = 0.08 + 0.16 * msk;
return (1.0 - smoothstep(r - aa, r + aa * 0.35, dist)) * msk;
}
const float INV_FIELD_NORM = 1.1304178;
const vec3 DEEP_SPACE_BLUE = vec3(0.059, 0.090, 0.227);
const vec3 ZENITH_BLUE = vec3(0.192, 0.525, 1.000);
const vec3 SKY_BLUE = vec3(0.361, 0.776, 0.988);
const vec3 HAZE_BLUE = vec3(0.733, 0.886, 1.000);
const vec3 PRISM_COBALT = vec3(0.259, 0.522, 0.957);
const vec3 PRISM_IRIS = vec3(0.61, 0.19, 0.25);
const vec3 DAY_COBALT = vec3(0.145, 0.388, 0.922);
const vec3 DAY_IRIS = vec3(0.494, 0.118, 0.173);
const vec3 DAY_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 DAY_AMBER = vec3(0.851, 0.467, 0.024);
const vec3 DAY_CERULEAN = vec3(0.008, 0.518, 0.780);
const vec3 DAY_TERRACOTTA = vec3(0.761, 0.349, 0.204);
const vec3 DAY_SIENNA = vec3(0.635, 0.247, 0.141);
const vec3 ICE_MIST = vec3(0.839, 0.933, 1.000);
const vec3 WARM_DARK_B = vec3(0.851, 0.467, 0.341);
const vec3 MONO_DARK_HI = vec3(0.847, 0.878, 0.929);
const vec3 ZENITH_SQ = vec3(0.036864, 0.275625, 1.000000);
const vec3 BLUE_I_SQ = vec3(0.031523, 0.232821, 0.848245);
const vec3 SKY_SQ = vec3(0.130321, 0.602176, 0.976144);
const vec3 BLUE_C_SQ = vec3(0.272760, 0.666163, 0.984494);
highp float sf(highp float t){return smoothstep(0.,1.,fract(t));}
highp vec3 lmix(highp vec3 a,highp vec3 b,highp float f){return sqrt(max(mix(a*a,b*b,clamp(f,0.,1.)),vec3(0.)));}
highp vec3 blueLoop(highp float x){
highp float t=fract(x)*4.,f=sf(t);
return sqrt(max(t<1.?mix(ZENITH_SQ,BLUE_I_SQ,f):t<2.?mix(BLUE_I_SQ,SKY_SQ,f):t<3.?mix(SKY_SQ,BLUE_C_SQ,f):mix(BLUE_C_SQ,ZENITH_SQ,f),vec3(0.)));
}
highp vec3 prismLoop(highp float x){return blueLoop(x);}
highp vec3 neonLoop(highp float x){return blueLoop(x);}
vec3 daylightInkLoop(float x){return mix(DAY_COBALT,DAY_CERULEAN,.5+.5*sin(x*6.2831853));}
highp vec3 evalBaseDark(highp float ph){
return uSpecModes.x>.5?lmix(uBaseA,uBaseB,.5+.5*sin(ph*6.2831853)):blueLoop(ph);
}
highp vec3 evalPrismDark(highp float ph){
if(uSpecModes.y>.5)return uSpecModes.y>1.5?neonLoop(ph):lmix(uPrismA,uPrismB,.5+.5*sin(ph*6.2831853+1.1));
return prismLoop(ph);
}
vec3 evalInkLight(float ph,float washPh){
float m=uSpecModes.z;
if(m<.5)return daylightInkLoop(ph);
float w=.5+.5*sin(ph*6.2831853),sw=.5+.5*sin(washPh);
if(m<1.5)return mix(uLightA,uLightB,w);
if(m<2.5)return mix(DAY_TERRACOTTA,mix(DAY_AMBER,DAY_SIENNA,sw),.45+.45*w);
if(m<3.5)return mix(uLightA,uLightB,sw);
return mix(uLightA,uLightB,.5*(w+sw));
}
vec3 sm(vec3 a,float p){return uPre1.y>.001?mix(a,mix(uSemA,uSemB,.5+.5*sin(p*6.2831853)),uPre1.y):a;}
void main() {
highp vec2 uv = gl_FragCoord.xy / max(uRes, vec2(1.0));
float reach = max(uReach, 0.01);
float stretch = uPre1.w;
float surgeUp = max(uSurge, 0.0);
highp float y=uv.y/reach,yCut=y-.25*stretch;
if(yCut>1.6+.22*surgeUp){outColor=vec4(0.);return;}
highp float topFeather=1.-smoothstep(1.15+.14*surgeUp,1.58+.22*surgeUp,yCut),t=uTime;
highp float waveA=sin(uv.x*5.2-t*.68),waveB=sin(uv.x*8.6+t*.46+1.4),curtain=.5+.32*waveA+.18*waveB;
highp float xEdge=mix(.35,1.,smoothstep(0.,.3,uv.x)*(1.-smoothstep(.7,1.,uv.x))),jutWave=(waveA*.65+waveB*.35)*.24;
highp float hMin=max(y+stretch*(.36*(-.2975+jutWave)-.048125),0.);
highp float glowUpper=exp(-hMin*hMin*4.)*(.76+.42*curtain)*xEdge;
if(glowUpper * topFeather < 0.0008&&abs(uSurge)<.0001){outColor=vec4(0.);return;}
highp vec2 px=gl_FragCoord.xy/max(uDpr,.5),res=uRes/max(uDpr,.5),p=(px-res*.5)/max(res.y,1.);
highp vec2 q=p+.09*vec2(fbm3(p * 2.0+vec2(t*.16,0.)),fbm3(p * 2.0+vec2(3.1,-t*.13)))-.045;
highp float jut=(fbm3(vec2(px.x/220.+t*.18,t*.11))-.5)*.68+jutWave;
highp float h=max(y+stretch*(.36*jut+.11*(fbm3(vec2(px.x/90.-t*.21,t*.14+3.))-.5)),0.);
highp float glow=exp(-h*h*4.)*(.76+.42*curtain)*xEdge;
if (glow * topFeather < 0.0008 && abs(uSurge) < 0.0001) { outColor = vec4(0.0); return; }
highp float basePhase=px.x/max(res.x,1.)*.9+t*.15+.22*fbm3(q*1.5);
float semW=uPre1.y;
highp vec3 base=sm(evalBaseDark(basePhase),basePhase);
highp float n=fbm(q*3.+t*.16),field=(1.-exp(-1.8*glow*(.75+.45*n)))*INV_FIELD_NORM;
float effPrism = uPre1.z;
float pPhase = 0.0;
if (uDark <= 0.5 || effPrism > 0.0001 || abs(uSurge) > 0.0001) {
pPhase = uv.x * 1.18 - t * 0.18 + 0.28 * fbm3(q * 2.1 + vec2(0.0, t * 0.12)) + 0.14 * y;
}
vec3 dotPrismTint = vec3(0.0);
float dotPrismMix = 0.0, dotBoost = 0.0, surgeArc = 0.0, surgeDy = 0.0, chimeWave = 0.0, chimePhase = 0.0;
if (effPrism > 0.0001 || abs(uSurge) > 0.0001) {
vec3 pCol = sm(evalPrismDark(pPhase), pPhase);
if (effPrism > 0.0001) {
float wing=smoothstep(.04,.34,field)*(1.-.18*smoothstep(.76,.99,field)),caustics=.62+.38*smoothstep(-.24,.26,jut);
base = mix(base, pCol, clamp(effPrism * 1.45, 0.0, 1.0)) * (0.86 + 0.28 * wing * caustics);
dotPrismTint=pCol;dotPrismMix=clamp(effPrism*1.25*(.45+.55*caustics),0.,.78);
}
if (uSurge > 0.0001) {
float sp = clamp(uSurge, 0.0, 1.0), xRel = (uv.x - 0.5) * 2.0, xSpan = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x)), frontY = uPre0.y - 0.15 * xRel * xRel + 0.06 * jut, dy = y - frontY, arc = (dy >= 0.0 ? exp(-dy * dy * 24.0) : exp(-dy * dy * 5.2)) * uPre0.x * xSpan;
surgeArc = arc; surgeDy = dy - sp * 0.35;
vec3 surgeLead = sm(uSurgeLead, pPhase + 0.2), surgeTrail = sm(evalPrismDark(pPhase + surgeDy * 1.3), pPhase + surgeDy * 1.3), surgeCol = mix(surgeLead, surgeTrail, 0.62);
field = clamp(field + arc * 0.52, 0.0, 1.0);
base = mix(base, surgeCol, clamp(arc * 0.78, 0.0, 0.85));
dotBoost += arc * 0.58; dotPrismTint = mix(dotPrismTint, surgeCol, clamp(arc * 0.85, 0.0, 1.0)); dotPrismMix = max(dotPrismMix, clamp(arc * 0.82, 0.0, 0.85));
} else if (uSurge < -0.0001) {
float cp = clamp(-uSurge, 0.0, 1.0), rx = abs(uv.x - 0.5), dr = (rx - uPre0.y) / 0.135, hRip = exp(-dr * dr) + 0.32 * (1.0 - cp) * exp(-rx * rx * 18.0), dsy = y - uPre0.z, vSet = exp(-dsy * dsy * 13.5) * (1.0 - smoothstep(1.05, 1.35, y)), chime = hRip * vSet * uPre0.x;
chimeWave = chime; chimePhase = uv.x * 1.5 + rx * 2.0 - cp * 0.35;
vec3 chimeLead = sm(uChimeLead, chimePhase), chimeCol = mix(mix(chimeLead, evalPrismDark(chimePhase), 0.22), chimeLead, semW);
field = clamp(field + chime * 0.46, 0.0, 1.0);
base = mix(base, chimeCol, clamp(chime * 0.82, 0.0, 0.88));
dotBoost += chime * 0.42; dotPrismTint = mix(dotPrismTint, chimeCol, clamp(chime * 0.8, 0.0, 1.0)); dotPrismMix = max(dotPrismMix, clamp(chime * 0.75, 0.0, 0.82));
}
}
float hot = 0.75 * smoothstep(0.65, 1.0, field);
field *= topFeather;
dotBoost *= topFeather;
float band = smoothstep(0.3, 0.55, field) * (1.0 - smoothstep(0.7, 0.98, field));
float dotMsk = clamp(band * 0.8 * smoothstep(0.12, 0.32, -jut) + dotBoost, 0.0, 1.0);
float dA = dotMsk > 0.001 ? halftone(px, res, uv.y, t, 7.0, dotMsk) : 0.0;
float grain=hash(px+fract(t*7.)*91.)-.5;
vec3 c,dc;float a,da;
if(uDark>.5){
vec3 fill=base*(1.+.28*hot)*mix(.92,1.24,uIntensity);
c=fill+grain*.024;dc=min(fill*1.6,1.);
if(dotPrismMix>.0001)dc=mix(dc,min(dotPrismTint*1.22+.08,1.),dotPrismMix);
float breathMod=mix(.68,1.24,clamp(uIntensity,0.,1.));
a=clamp(field*.56*breathMod*uPresence,0.,1.);
da=clamp(dA*sqrt(a)*.78,0.,1.);
}else{
float washPh = uv.x * 3.1 + t * 0.48 + 1.3 * n;
vec3 prismInk = sm(evalInkLight(pPhase, washPh), pPhase);
vec3 washBase = sm(uSpecModes.w > 0.5 ? mix(DAY_COBALT, DAY_CERULEAN, 0.5 + 0.5 * sin(washPh)) : evalInkLight(basePhase, washPh), basePhase);
float causticsL = 0.48 + 0.52 * smoothstep(-0.24, 0.26, jut);
float dichroicW = clamp((0.48 + 0.46 * effPrism) * (0.58 + 0.42 * causticsL), 0.0, 0.94);
vec3 inkRgb = mix(washBase, prismInk, dichroicW);
if (surgeArc > 0.0001) {
vec3 surgeInk = sm(mix(washBase, evalInkLight(pPhase + surgeDy * 1.3, washPh), 0.68), pPhase + surgeDy * 1.3);
inkRgb = mix(inkRgb, surgeInk, clamp(surgeArc * 0.85, 0.0, 0.90));
} else if (chimeWave > 0.0001) {
vec3 chimeInk = sm(mix(washBase, evalInkLight(chimePhase, washPh), 0.45), chimePhase);
inkRgb = mix(inkRgb, chimeInk, clamp(chimeWave * 0.86, 0.0, 0.90));
}
vec3 hotAnchor = mix(uHotAnchor, washBase * 0.88, semW);
inkRgb = mix(inkRgb, hotAnchor, hot * 0.24);
c = clamp(inkRgb + grain * 0.022, 0.0, 1.0);
dc = clamp(mix(washBase * 0.86, prismInk * 0.92, clamp(0.26 + dotPrismMix * 0.68, 0.0, 0.90)), 0.0, 1.0);
float effPres = uPre0.w;
float washGain = mix(1.02, 1.62, clamp(uIntensity, 0.0, 1.0));
a = clamp(field * 0.66 * washGain * effPres, 0.0, 0.84);
da = clamp(dA * (0.52 + 0.44 * sqrt(a)) * effPres, 0.0, 0.88);
}
highp float outAlpha=clamp(a+da*(1.-a),0.,1.);
highp vec3 premulRgb=clamp(c,0.,1.)*a*(1.-da)+clamp(dc,0.,1.)*da;
if(outAlpha>.0006){
highp vec2 dp=gl_FragCoord.xy+fract(t*1.7)*vec2(37.,19.);
highp vec3 d3=vec3(ign(dp)-ign(dp.yx+vec2(11.3,27.1)),ign(dp+vec2(17.1,31.7))-ign(dp.yx+vec2(43.9,7.3)),ign(dp+vec2(53.3,13.9))-ign(dp.yx+vec2(29.7,61.1)));
highp float dF=smoothstep(.0006,.008,outAlpha);
outAlpha=clamp(outAlpha+d3.x*(.85/255.)*dF,0.,1.);
premulRgb=clamp(premulRgb+d3*(1.15/255.)*dF,vec3(0.),vec3(outAlpha));
}
outColor=clamp(vec4(premulRgb,outAlpha),0.,1.);
}`,ma=Mt,La=[[0,[0,0,0],[0,0,0]],[1,[.67485,.35195,.25195],[.851,.467,.341]],[0,[0,0,0],[0,0,0]],[1,[.545,.145,.208],[.682,.227,.286]],[1,[.82,.545,.2],[.949,.722,.294]],[1,[.62,.659,.725],[.847,.878,.929]],[0,[0,0,0],[0,0,0]]],Fa=[[1,[.259,.522,.957],[.361,.776,.988]],[1,[.851,.467,.341],[.933,.682,.365]],[1,[.259,.522,.957],[.361,.776,.988]],[1,[.61,.19,.25],[.682,.227,.286]],[1,[.949,.722,.294],[.933,.682,.365]],[1,[.62,.659,.725],[.847,.878,.929]],[1,[.259,.522,.957],[.361,.776,.988]]],pa=[[3,[.145,.388,.922],[.008,.518,.78]],[2,[.761,.349,.204],[.635,.247,.141]],[3,[.145,.388,.922],[.008,.518,.78]],[1,[.447,.098,.153],[.494,.118,.173]],[1,[.851,.467,.024],[.706,.325,.035]],[4,[.267,.318,.4],[.416,.475,.569]],[3,[.145,.388,.922],[.008,.518,.78]]],Ia={1:[[.949,.722,.294],[.95985,.76155,.3591]],2:[[.851,.345,.365],[.7866,.301,.325]],3:[[.314,.745,.576],[.33186,.75678,.73256]]},Br={1:[[.851,.467,.024],[.793,.4102,.0284]],2:[[.863,.149,.149],[.77795,.13535,.13885]],3:[[.02,.588,.412],[.01496,.5586,.56656]]},ha={0:[.361,.776,.988],1:[.933,.682,.365],5:[.847,.878,.929]},fr={0:[.839,.933,1],1:ha[1],5:ha[5]},Mr={0:[.19956,.36224,.92312],1:[.635,.247,.141],5:[.267,.318,.4]},an="baseA,baseB,prismA,prismB,lightA,lightB,surgeLead,chimeLead,hotAnchor,semA,semB".split(","),Hr=d=>"u"+d[0].toUpperCase()+d.slice(1);function Gr(d,w,R,u,ee,P,j){const re=u>1e-4?t.min(1,t.max(0,u)):0,Ee=u<-1e-4?t.min(1,t.max(0,-u)):0,Fe=re>0?t.pow(1-re,1.45):Ee>0?t.pow(1-Ee,1.35):1,n=t.max(0,t.min(6,t.round(Number(P)||0))),g=t.floor((Number(j)||0)+.001),p=La[n]||La[0],h=Fa[n]||Fa[0],D=pa[n]||pa[0],B=(d?Ia:Br)[g<1.5?1:g<2.5?2:3];return{pre0:[re>0?t.sin(re*t.PI)*(1-.32*re):Ee>0?t.sin(Ee*t.PI)*(1-.28*Ee):0,re>0?1.15*(1-Fe):Ee>0?.04+.43*(1-Fe):0,Ee>0?.7*Fe+.04:0,t.pow(t.max(0,t.min(1,w)),.68)],pre1:[g,g>.5?t.max(0,t.min(1,1-(j-g)/.98)):0,n===5?R*.28:R,.6*(1+.08*(ee-1))],modes:[p[0],h[0],D[0],n===0?1:0],baseA:p[1],baseB:p[2],prismA:h[1],prismB:h[2],lightA:D[1],lightB:D[2],surgeLead:ha[n]||ha[0],chimeLead:fr[n]||fr[0],hotAnchor:Mr[n]||Mr[0],semA:B[0],semB:B[1]}}function Zr(d){const w=new Uint8Array(16384),R=(j,re,Ee)=>{let Fe=Math.imul(j,374761393)+Math.imul(re,668265263)+Math.imul(Ee,1442695041)|0;return Fe=Math.imul(Fe^Fe>>>13,1274126177)|0,((Fe^Fe>>>16)>>>0)/4294967296},u=(j,re,Ee,Fe)=>{const n=t.floor(j),g=t.floor(re),p=j-n,h=re-g,D=(n%Ee+Ee)%Ee,B=(D+1)%Ee,I=(g%Ee+Ee)%Ee,A=(I+1)%Ee,E=R(D,I,Fe),z=R(B,I,Fe),_=R(D,A,Fe),Y=R(B,A,Fe),ue=p*p*(3-2*p),ne=h*h*(3-2*h);return(E+(z-E)*ue)*(1-ne)+(_+(Y-_)*ue)*ne},ee=[4,8,16];for(let j=0;j<128;j++)for(let re=0;re<128;re++){const Ee=re/128,Fe=j/128;let n=.0625,g=.5;for(let D=0;D<3;D++){const B=ee[D];n+=g*u(Ee*B,Fe*B,B,31+D*97),g*=.5}const p=t.max(0,t.min(1,n))*255+.5|0;w[j*128+re]=p}const P=d.createTexture();return d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,P),d.pixelStorei(d.UNPACK_ALIGNMENT,1),d.texImage2D(d.TEXTURE_2D,0,d.R8,128,128,0,d.RED,d.UNSIGNED_BYTE,w),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.REPEAT),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.REPEAT),P}function Ue(d){const w=d?.getContext?.("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1})||null;if(!w||w.isContextLost?.())return null;let R=null,u={},ee=null,_w=-1,_h=-1;const P=new Map;let j=null,re=!1,Ee,Fe,n,g,p,h,D;const B=()=>{P.clear(),R&&w.deleteProgram(R),ee&&w.deleteTexture(ee),R=null,ee=null,_w=_h=-1};function I(){B();const Y=Ot(w,We,Mt,"uRes,uDpr,uTime,uDark,uReach,uIntensity,uPresence,uPrism,uSurge,uSpeed,uSpectrum,uSemantic,uPre0,uPre1,uSpecModes,uNoiseTex".split(",").concat(an.map(Hr)));R=Y.prog,u=Y.u,ee=Zr(w),w.useProgram(R),ee&&(w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,ee),u.uNoiseTex&&w.uniform1i(u.uNoiseTex,0))}try{I()}catch{try{B()}catch{}return null}const A=(Y,ue)=>{Y&&P.get(Y)!==ue&&(w.uniform1f(Y,ue),P.set(Y,ue))};function E(Y,ue,ne){const Z=P.get(Y);if(Z&&Z[0]===ue[0]&&Z[1]===ue[1]&&Z[2]===ue[2]&&(ne===3||Z[3]===ue[3]))return!1;const q=Z||[];for(let ye=0;ye<ne;ye++)q[ye]=ue[ye];return Z||P.set(Y,q),!0}const z=(Y,ue)=>{Y&&typeof w.uniform3f=="function"&&E(Y,ue,3)&&w.uniform3f(Y,ue[0],ue[1],ue[2])},_=(Y,ue)=>{Y&&typeof w.uniform4f=="function"&&E(Y,ue,4)&&w.uniform4f(Y,ue[0],ue[1],ue[2],ue[3])};return{mode:"webgl2",build:I,isContextLost:()=>!!w.isContextLost?.(),clear(){!R||w.isContextLost?.()||(w.disable(w.SCISSOR_TEST),w.viewport(0,0,d.width,d.height),_w=d.width,_h=d.height,w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT))},draw(Y,ue,ne,Z,q,ye,te,$e=ot.reach,Te=0,N=0,ve=1,tt=0,dt=0){if(!R||w.isContextLost?.())return;const Re=re&&Ee===q&&Fe===te&&n===Te&&g===N&&p===ve&&h===tt&&D===dt?j:(Ee=q,Fe=te,n=Te,g=N,p=ve,h=tt,D=dt,re=!0,j=Gr(q,te,Te,N,ve,tt,dt));(Y!==_w||ue!==_h)&&(_w=Y,_h=ue,w.viewport(0,0,Y,ue),w.uniform2f(u.uRes,Y,ue)),A(u.uDpr,ne),A(u.uTime,Z),A(u.uDark,q?1:0),A(u.uReach,$e),A(u.uIntensity,ye),A(u.uPresence,te),A(u.uPrism,Te),A(u.uSurge,N),A(u.uSpeed,ve),A(u.uSpectrum,tt),A(u.uSemantic,dt),_(u.uPre0,Re.pre0),_(u.uPre1,Re.pre1),_(u.uSpecModes,Re.modes);for(const Bt of an)z(u[Hr(Bt)],Re[Bt]);w.disable(w.SCISSOR_TEST),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT);const maxUvY=t.max($e,.01)*(1.62+.22*t.max(N,0)+.25*Re.pre1[3]),scH=maxUvY>=1?ue:t.min(ue,t.ceil(ue*maxUvY)+2);scH>0&&(scH<ue&&(w.enable(w.SCISSOR_TEST),w.scissor(0,0,Y,scH)),w.drawArrays(w.TRIANGLES,0,3),scH<ue&&w.disable(w.SCISSOR_TEST))},dispose(Y){if(B(),!Y)try{w.getExtension?.("WEBGL_lose_context")?.loseContext?.()}catch{}}}}function Nt(d,w,R,u,ee){const P=.5+.5*t.sin(u*Q),j=(re,Ee,Fe)=>(ee[0]=re,ee[1]=Ee,ee[2]=Fe,ee);return w===1?R?j(242+8*P,184+28*P,75+47*P):j(217-37*P,119-36*P,6+3*P):w===2?R?j(217-41*P,88-28*P,93-25*P):j(220-62*P,38-10*P,38-8*P):w>=3?R?j(80+12*P,190+8*P,147+105*P):j(5-3*P,150-18*P,105+94*P):d===6?R?j(49+43*P,134+64*P,255-3*P):j(37-35*P,99+33*P,235-36*P):d===5?R?j(158+58*P,168+56*P,185+52*P):j(68+38*P,81+40*P,102+43*P):d===4?R?j(209+33*P,139+45*P,51+24*P):j(217-37*P,119-36*P,6+3*P):d===3?R?j(152+28*P,32+26*P,44+30*P):j(114+18*P,24+18*P,36+18*P):d===2?R?j(49+43*P,134+64*P,255-3*P):j(37-35*P,99+33*P,235-36*P):d===1?R?j(168+64*P,86+72*P,58+35*P):j(194-28*P,89+16*P,52-22*P):ct(u,ee,R)}function Ct(d){const w=d?.getContext?.("2d")||null;if(!w)return null;let R=null,u=null,ee=new Float64Array(0);const P=[0,0,0],j=[0,0,0],re=[0,0,0],Ee=(Fe,n)=>{(!R||R.width!==Fe||R.height!==n)&&(R=w.createImageData(Fe,n),u=new Uint32Array(R.data.buffer))};return{mode:"2d",build(){},clear(){typeof w.clearRect=="function"?w.clearRect(0,0,d.width||0,d.height||0):d.width>0&&d.height>0&&(Ee(d.width,d.height),u.fill(0),w.putImageData(R,0,0))},draw(Fe,n,g,p,h,D,B,I=ot.reach,A=0,E=0,z=1,_=0,Y=0){if(!Fe||!n)return;Ee(Fe,n),u.fill(0);const{max:ue,min:ne,sin:Z,exp:q,pow:ye,round:te,abs:$e,floor:Te,sqrt:N,log:ve}=t,tt=bt=>ue(0,ne(1,bt)),dt=bt=>te(ne(255,ue(0,bt)))&255,Re=(bt,Xt,fa)=>Nt(_,Y,bt,Xt,fa),Bt=ue(.01,I),va=1+.08*(z-1),Ra=ue(0,E),Qa=_===5?A*.28:A,$r=Qa>1e-4,Ya=$e(E)>1e-4,Ve=_>0||Y>0,H=ue(.5,g),xe=Fe/H,Ae=n/H,Le=ue(1,te(g)),st=h?B:ye(tt(B),.68),nt=h?1:1.02+.6*tt(D),Ut=h?.68+.56*tt(D):1,gt=E>1e-4?ne(1,E):0,pt=E<-1e-4?ne(1,-E):0,yt=gt?Z(gt*t.PI)*(1-.32*gt):0,vt=gt?1.15*(1-ye(1-gt,1.45)):0,Ie=pt?Z(pt*t.PI)*(1-.28*pt):0,ea=pt?ye(1-pt,1.35):1,Qe=.04+.43*(1-ea),Yt=.7*ea+.04,ta=9,Ea=Math.ceil(Fe/Le)*ta;ee.length!==Ea&&(ee=new Float64Array(Ea));for(let bt=0,Xt=0;bt<Fe;bt+=Le,Xt+=ta){const fa=bt/Fe,er=bt/H,Pa=Z(fa*5.2-p*.68),cr=Z(fa*8.6+p*.46+1.4),De=.5+.5*Z(fa*3.2+p*.48);ee[Xt]=fa,ee[Xt+1]=er,ee[Xt+2]=.5+.32*Pa+.18*cr,ee[Xt+3]=(de(er/220+p*.18,p*.11)-.5)*.68+(Pa*.65+cr*.35)*.24,ee[Xt+4]=fa<.3?.35+.65*be(fa/.3):fa>.7?.35+.65*be((1-fa)/.3):1,ee[Xt+5]=De,Ve&&(Re(h,h?fa*.8+p*.12:fa*.5+p*.08,re),ee[Xt+6]=re[0],ee[Xt+7]=re[1],ee[Xt+8]=re[2])}for(let bt=0;bt<n;bt+=Le){const Xt=1-bt/n,fa=Xt/Bt;if(fa>1.48+.25*Ra)continue;const er=1/(.55+Xt),Pa=Ae*ve(.55+Xt);for(let cr=0,De=0;cr<Fe;cr+=Le,De+=ta){const fn=ee[De],jn=ee[De+1],qr=ee[De+2],Nn=ee[De+3],mn=ue(0,fa+.25*va*Nn),at=ee[De+4],Tt=q(-mn*mn*4)*(.76+.42*qr)*at;let xt=h?ne(1,Tt*1.12*Ut*B):ne(1,Tt*1.12);if(!Ya&&(h?xt<.008:xt*st<.008))continue;const ga=ee[De+5],Me=h&&!$r&&!gt?0:fn*1.18-p*.18+.28*de(fn*3.1+1.7,fa*1.6-p*.12)+.14*fa;let rt,aa,xa,Ga=0,ba=0,Za=0;if(h)Ve?(rt=ee[De+6],aa=ee[De+7],xa=ee[De+8]):(rt=49+43*ga,aa=134+64*ga,xa=255-3*ga);else{Ve?(Re(!1,Me,P),re[0]=ee[De+6],re[1]=ee[De+7],re[2]=ee[De+8]):(ct(Me,P,!1),re[0]=37-35*ga,re[1]=99+33*ga,re[2]=235-36*ga);const Zt=.48+.52*be((Nn+.24)/.5),dr=Ve?Qa:A,Ja=ne(.94,(.48+.46*dr)*(.58+.42*Zt));rt=re[0]+(P[0]-re[0])*Ja,aa=re[1]+(P[1]-re[1])*Ja,xa=re[2]+(P[2]-re[2])*Ja;const Ha=ne(.9,.26+dr*.64);Ga=(Ve?re[0]*.86:32)*(1-Ha)+P[0]*.92*Ha,ba=(Ve?re[1]*.86:85)*(1-Ha)+P[1]*.92*Ha,Za=(Ve?re[2]*.86:202)*(1-Ha)+P[2]*.92*Ha}let mr=0;if($r||Ya){if(h&&$r){Re(!0,Me+.18,P);const Zt=ne(.92,(.35+.65*Qa)*be((xt-.04)/.32)*(1-.18*be((xt-.72)/.27))*(.62+.38*be((Nn+.24)/.5)));rt+=(P[0]-rt)*Zt,aa+=(P[1]-aa)*Zt,xa+=(P[2]-xa)*Zt}if(gt){const Zt=(fn-.5)*2,dr=be(fn/.22)*(1-be((fn-.78)/.22)),Ja=fa-(vt-.15*Zt*Zt+.06*Nn),Ha=(Ja>=0?q(-Ja*Ja*24):q(-Ja*Ja*5.2))*yt*dr;xt=ne(1,xt+Ha*.52*(h?B:1)),Re(h,Me+Ja*1.3-gt*.35,j);const Vr=ne(.88,Ha*.82);rt+=((Ve?j[0]:h?92:37)*.34+j[0]*.66-rt)*Vr,aa+=((Ve?j[1]:h?198:99)*.34+j[1]*.66-aa)*Vr,xa+=((Ve?j[2]:h?252:235)*.34+j[2]*.66-xa)*Vr,mr+=Ha*.58*(h?B:1)}else if(pt){const Zt=$e(fn-.5),dr=(Zt-Qe)/.135,Ja=fa-Yt,Ha=(q(-dr*dr)+.32*(1-pt)*Dt(Zt*Zt*18))*q(-Ja*Ja*13.5)*(1-be((fa-1.05)/.3))*Ie;xt=ne(1,xt+Ha*.46*(h?B:1)),Re(h,fn*1.5+Zt*2-pt*.35,j);const Vr=ne(.88,Ha*.84);rt+=((Ve?j[0]:h?214*.78+j[0]*.22:2*.55+j[0]*.45)-rt)*Vr,aa+=((Ve?j[1]:h?238*.78+j[1]*.22:132*.55+j[1]*.45)-aa)*Vr,xa+=((Ve?j[2]:h?255*.78+j[2]*.22:199*.55+j[2]*.45)-xa)*Vr,mr+=Ha*.42*(h?B:1)}}if(h?xt<.008:xt*st<.008)continue;const kt=(jn-xe*.5)*er,Fr=Pa+10*Z(kt*.007+p*.42)-p*1.4,Va=kt/7-Te(kt/7)-.5,ur=Fr/7-Te(Fr/7)-.5,En=N(Va*Va+ur*ur),An=ne(1,be((xt-.25)/.25)*(1-be((xt-.72)/.26))+mr);let Er,hn,Un,Ar,Tr;if(h){hn=En<.26?(1-be((En-.12)/.14))*An*.65:0,Er=xt*.48;const Zt=_===5?36:56;Un=dt(rt+hn*(_===5?36:72)),Ar=dt(aa+hn*Zt),Tr=dt(xa+hn*(_===5?38:24))}else{Er=ne(.84,xt*.66*nt*st),hn=En<.24?ne(.88,(1-be((En-.14)/.1))*An*(.52+.44*N(Er))*st):0;const Zt=.24*be((xt-.65)/.35),dr=Er+hn*(1-Er);if(dr<=.002)continue;const Ja=Er*(1-hn)/dr,Ha=hn/dr;Un=dt((rt*(1-Zt)+(Ve?rt*.85:46)*Zt)*Ja+Ga*Ha),Ar=dt((aa*(1-Zt)+(Ve?aa*.85:92)*Zt)*Ja+ba*Ha),Tr=dt((xa*(1-Zt)+(Ve?xa*.85:235)*Zt)*Ja+Za*Ha)}const Rt=te(tt(Er+hn*(1-Er))*255)&255;if(Rt===0)continue;const gn=it?(Rt<<24|Tr<<16|Ar<<8|Un)>>>0:(Un<<24|Ar<<16|Tr<<8|Rt)>>>0;for(let Zt=0;Zt<Le&&bt+Zt<n;Zt++)for(let dr=0,Ja=(bt+Zt)*Fe+cr;dr<Le&&cr+dr<Fe;dr++)u[Ja+dr]=gn}}w.putImageData(R,0,0)},dispose(){}}}const Dt=d=>d>40?0:t.exp(-d);function ia(d){if(d==null||d==="")return 1;const w=Number(d);return Number.isFinite(w)?w<=0?0:t.max(0,t.min(1,w>1?w/100:w)):1}function Ta(d,w={}){if(!d)return{mode:"none",resize(){},invalidate(){},clear(){},draw(){},dispose(){},setAuraParams:()=>({...ot}),getAuraParams:()=>({...ot}),getExtendedState:()=>({...ot,spectrum:"default",semantic:"none",ambientIntensity:1,sleeping:!0}),drawStaticSnapshot:()=>!1,isSleeping:()=>!0,isContextLost:()=>!1};const R=w.externalRenderer||null,u=Oe(d,w,()=>Ue(d),()=>Ct(d));let ee=t.max(0,Number(w.width??d.clientWidth??0)),P=t.max(0,Number(w.height??d.clientHeight??0));const j=R?2:1.75;let re=t.max(.5,t.min(j,Number(w.dpr||1)));const Ee={reach:St(w.reach,ot.reach,.05,1),prism:St(w.prism,ot.prism,0,1),surge:St(w.surge,ot.surge,-1,1),speed:St(w.speed,ot.speed,0,3)},Fe={...Ee};let n=w.spectrum!==void 0?String(w.spectrum):w.accent!==void 0?String(w.accent):null,g=w.semantic!==void 0?String(w.semantic):"none",p=St(w.ambientIntensity,1,0,1),h=n||"default",D=g,B=p,I=!!R||w.reach!==void 0||w.prism!==void 0||w.surge!==void 0||w.speed!==void 0,A=null,E=null,z=null,_=0,Y=-1/0,ue=null,ne=-1,Z=-1,q=-1,ye=-9,te=-1,$e=-1,Te=-1,N=0,ve=0,tt=!1,dt=!0,Re=!1;const Bt=Ve=>{Ve?.preventDefault?.();try{w?.onContextLost?.(Ve)}catch{}},va=()=>{try{u?.build?.()}catch{}dt=!0};!R&&d.addEventListener&&(d.addEventListener("webglcontextlost",Bt),d.addEventListener("webglcontextrestored",va));function Ra(Ve,H,xe){const Ae=t.max(0,t.round(Number(Ve||0))),Le=t.max(0,t.round(Number(H||0))),st=t.max(.5,t.min(j,Number(xe||re||1)));if(R){R.resize(Ae,Le,st)&&(ee=Ae,P=Le,re=st,tt=!1,dt=!0);return}const nt=t.max(1,t.round(Ae*st)),Ut=t.max(1,t.round(Le*st));(Ae!==ee||Le!==P||st!==re||d.width!==nt||d.height!==Ut)&&(ee=Ae,P=Le,re=st,Ae>0&&Le>0&&(d.width=nt,d.height=Ut),tt=!1,dt=!0)}!R&&ee>0&&P>0&&(!d.width||!d.height)&&Ra(ee,P,re);function Qa(Ve){return!Ve||typeof Ve!="object"?(Object.assign(Ee,ot),n=null,g=D="none",p=B=1,h="default",I=!!R):(Ve.reach!==void 0&&(Ee.reach=St(Ve.reach,Ee.reach,.05,1)),Ve.prism!==void 0&&(Ee.prism=St(Ve.prism,Ee.prism,0,1)),Ve.surge!==void 0&&(Ee.surge=St(Ve.surge,Ee.surge,-1,1)),Ve.speed!==void 0&&(Ee.speed=St(Ve.speed,Ee.speed,0,3)),(Ve.spectrum!==void 0||Ve.accent!==void 0)&&(n=h=String(Ve.spectrum??Ve.accent)),Ve.semantic!==void 0&&(g=D=String(Ve.semantic)),Ve.ambientIntensity!==void 0&&(p=B=St(Ve.ambientIntensity,p,0,1)),I=!0),Object.assign(Fe,Ee),dt=!0,{...Fe}}const $r=()=>{u?.clear?.(),tt=!0,Re=!0};function Ya(Ve,H={},xe,Ae,Le=!1){if(!u)return!1;if(R){if(!R.canDraw())return!1}else if(d.width<=0||d.height<=0||U(d))return!1;Le&&Ve&&typeof Ve=="object"&&(Ae=xe,xe=H,H=Ve,Ve=0);const st=typeof H=="object"&&H!==null;let nt=Le,Ut=!0,gt=1,pt=null;if(st){nt=Le||!!(H.still||H.staticSnapshot),Ut=H.dark!==!1,gt=H.strength??H.prismStrength??1;const Me=xe&&typeof xe=="object"?xe:H.extra&&typeof H.extra=="object"?H.extra:null;(Me||H.reach!==void 0||H.prism!==void 0||H.surge!==void 0||H.speed!==void 0||H.spectrum!==void 0||H.accent!==void 0||H.semantic!==void 0||H.ambientIntensity!==void 0||H.continuous!==void 0)&&(pt=Me?{...H,...Me}:H)}else Ut=H!==!1,gt=xe??1,pt=Ae&&typeof Ae=="object"?Ae:null,nt=Le||!!(pt&&(pt.still||pt.staticSnapshot));const yt=pt&&pt.ambientIntensity!==void 0?St(pt.ambientIntensity,p,0,1):p;B=yt;const vt=St(gt,1,0,1)*yt;if(yt<=0||Le&&vt<=0)return tt?Re=!0:$r(),!1;const Ie=pt?.reach!==void 0?St(pt.reach,Ee.reach,.05,1):Ee.reach,ea=pt?.prism!==void 0?St(pt.prism,Ee.prism,0,1):Ee.prism,Qe=pt?.surge!==void 0?St(pt.surge,Ee.surge,-1,1):Ee.surge,Yt=pt?.speed!==void 0?St(pt.speed,Ee.speed,0,3):Ee.speed,ta=pt&&(pt.spectrum!==void 0||pt.accent!==void 0)?pt.spectrum??pt.accent:n,Ea=ta!=null?ka(ta):Wa(d,Ut),bt=pt?.semantic!==void 0?pt.semantic:g,Xt=ft(bt);Fe.reach=Ie,Fe.prism=ea,Fe.surge=Qe,Fe.speed=Yt,h=ta||(Ea===1?"warm":"default"),D=String(bt||"none");const fa=Number(Ve||0),er=!R&&(pt?.timeUnit==="sec"||!st&&z!==null&&fa>0&&fa<1e4&&t.abs(fa-z)>0&&t.abs(fa-z)<.5);z=fa;const Pa=er?fa*1e3:fa;A===null&&(A=Pa);const cr=!!pt||I,De=nt?0:t.max(0,(Pa-A)/1e3),fn=nt||Le||cr?1:-(t.cos(t.PI*t.min(1,t.max(0,De/1.4)))-1)*.5,jn=t.max(.22,fn),qr=Le||Ut!==ue||Ea!==$e||Xt!==Te||t.abs((Xt>0?1:0)-N)>.005||t.abs(vt-ne)>=.005||t.abs(Ie-Z)>=.002||t.abs(ea-q)>=.002||t.abs(Qe-ye)>=.001||t.abs(Yt-te)>=.005,Nn=0;if(!R&&!dt&&!qr&&(nt||Nn>0&&t.abs(Pa-Y)<Nn))return Le&&(Re=!0),!1;let mn=0;if(Le?(_===0&&(_=2.4),E=Pa,Re=!0):nt?(E=Pa,Re=!0):(Re=!1,E===null||Pa<E?(E===null&&!R&&(_=t.min(2.4,De*Yt)),E=Pa):(mn=t.min(.35,t.max(0,(Pa-E)/1e3)),E=Pa,_+=mn*Yt)),Xt>0&&(ve=Xt),Le||nt)N=Xt>0?1:0;else{const Me=Xt>0?1:0;N+=(Me-N)*t.min(1,t.max(.04,mn/.45)),t.abs(Me-N)<.01&&(N=Me)}const at=ve>0&&N>.005?ve+(1-N)*.98:0,Tt=Le?.64:nt?.58:.46+.24*t.sin(_*1.15)+.06*t.sin(_*2.05+.9),xt=!cr&&vt>=.999?Tt*(.2+.8*vt):Tt*(.55+.45*vt),ga=jn*(vt<=0?0:vt>=.999?1:t.pow(vt,.78));return u.draw(d.width||0,d.height||0,re,12+_,Ut,xt,ga,Ie,ea,Qe,Yt,Ea,at,{still:!!nt,continuous:!!pt?.continuous}),tt=dt=!1,Y=Pa,ue=Ut,ne=vt,Z=Ie,q=ea,ye=Qe,te=Yt,$e=Ea,Te=Xt,!0}return{mode:u?u.mode:"none",isContextLost:()=>!!u?.isContextLost?.(),getBufferSize:()=>u?.getBufferSize?u.getBufferSize():{width:d.width||0,height:d.height||0,dpr:re},releaseBackingStore(){dt=!0,Re=!0,u?.releaseBackingStore?.()},resize:Ra,invalidate(){dt=!0},clear:$r,setAuraParams:Qa,getAuraParams:()=>({...Fe}),getExtendedState:()=>({...Fe,spectrum:h,semantic:D,ambientIntensity:B,sleeping:Re||!!u?.isSleeping?.()}),isSleeping:()=>Re||!!u?.isSleeping?.(),draw:(Ve,H={},xe,Ae)=>Ya(Ve,H,xe,Ae,!1),drawStaticSnapshot:(Ve,H={},xe,Ae)=>(dt=!0,Ya(Ve,H,xe,Ae,!0)),dispose(Ve){Re=!0,!R&&d.removeEventListener&&(d.removeEventListener("webglcontextlost",Bt),d.removeEventListener("webglcontextrestored",va)),u?.dispose(Ve)}}}const ya=Object.freeze({glowVs:We,glowFs:Mt,fieldVs:Be,fieldFs:et});return{RIPPLE:l,SPECTRUM:$,SPECTRUM_LIGHT:ie,HORIZON_SPECTRUM:Ht,HORIZON_PRISM_STOPS:tn,HORIZON_DAYLIGHT_STOPS:rr,HORIZON_SPECTRUM_MODES:Ne,HORIZON_SEMANTIC_MODES:_e,HORIZON_FRAGMENT_SHADER:Mt,GLOW_VERT_SHADER:We,GLOW_FRAG_SHADER:ma,VERTEX_SHADER:Be,FRAGMENT_SHADER:et,WORKER_SHADERS:ya,getGlyphSpectrumStops:ca,computeHorizonUniforms:Gr,packFieldDrawParams:lr,detectHostSpectrumCode:Wa,DEFAULT_HORIZON_AURA:ot,GLYPHS:ce,TANH_LUT:mt,fTanh:me,hash:J,valueNoise:de,fractalNoise:Ce,glyphIndex:he,cloudClear:lt,patchClear:Je,spectrumRgb:Ye,horizonPrismRgb:ct,resolveHorizonSpectrumCode:ka,resolveHorizonSemanticCode:ft,resolveHorizonDpr:qt,computeNebulaLobes:ja,createWaveField:ae,parseCssColorToRgb:At,parseAmbientScale:ia,createGlyphField:Ft,mountBrandHorizonGlow:Ta}}
function kl(o,f){return f==="cobalt"||f==="iris"||f==="amber"||f==="mono"?f:o==="facet-charcoal"||o==="facet-alabaster"?"warm":"cobalt"}function $i(o,f,t){const l=t!=="light",m=kl(o,f);let k=l?[146,148,156]:[85,102,130],S=l?[214,218,228]:[37,99,235];o==="facet-charcoal"?(k=[180,174,162],S=[217,119,87]):o==="facet-alabaster"&&(k=[102,92,78],S=[194,89,52]),m==="cobalt"?S=l?[102,157,246]:[37,99,235]:f==="iris"?S=l?[174,58,73]:[118,26,38]:f==="amber"?S=l?[242,184,75]:[217,119,6]:f==="mono"&&(S=l?[203,213,225]:[51,65,85]);let O="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";try{const oe=(document.body?window.getComputedStyle(document.body):null)?.getPropertyValue("--ds-font-family-code")?.trim();oe&&(O=oe)}catch{}return{ink:k,wave:S,dark:l,spectrum:m,fontFamily:O}}
// Above this point is the same ripple core as the supplied 上涌 reference.
// Shared renderer: supplied ripple core, same buffers, geometry, wave seed and time. A worker
// can own the surfaces; the main-thread fallback deliberately follows the exact same scene.
function createTidePaint(core,cfg,reduced,glow,grid){
 const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, {cellWidth:dx,cellHeight:dy}=core.RIPPLE;
 const pen={...cfg,aura:{x:0,y:0,radius:230,strength:0,active:false},auraPhase:0,alphaScale:1,ambientIntensity:1,prismStrength:cfg.spectrum==="mono"?.55:1,nebulaLiftScale:1,auraLiftScale:1};
 const ambient={dark:cfg.dark,still:reduced,strength:1,reach:.47,ambientIntensity:1,spectrum:cfg.spectrum};
 let w=0,h=0,dpr=0,field=null,glyph=null,sky=null,scale=1,clock=0;
 function resize(x,y,d){
  if(w===x&&h===y&&dpr===d)return false;
  w=x;h=y;dpr=d;const ratio=Math.min(d,2),cols=Math.ceil(w/dx),rows=Math.ceil(h/dy),gd=core.resolveHorizonDpr(d,.86);
  scale=cl(h/620,.65,1.8);if(!sky)sky=core.mountBrandHorizonGlow(glow,{width:w,height:h,dpr:gd,reach:.47,spectrum:cfg.spectrum});
  sky.resize(w,h,gd);grid.width=Math.round(cols*dx*ratio);grid.height=Math.round(rows*dy*ratio);
  if(grid.style){grid.style.width=cols*dx+"px";grid.style.height=rows*dy+"px"}field=core.createWaveField(cols,rows,()=>.613);
  if(glyph)glyph.resize(cols,rows,field,ratio);else glyph=core.createGlyphField(grid,cols,rows,field,{});
  if(!glyph||glyph.mode==="none")throw Error("glyph renderer unavailable");
  glyph.setCalmZones([{x:w*.44,y:h*.31,w:w*.12,h:h*.19,alpha:.06,feather:Math.min(84,w*.085)}]);
  if(!reduced)glyph.triggerTideSwell();clock=0;return true;
 }
 function draw(ms){
  const t=Math.min(1760,ms),target=ms*scale;
  if(field.active())for(let dt=(target-clock)/1000;dt>1e-6&&field.active();){const step=Math.min(dt,.04);field.advance(step);dt-=step}
  clock=target;const p=1-Math.pow(1-Math.min(1,t/660),2.2),fieldTime=12000+ms;
  ambient.strength=.32+.68*p;ambient.reach=.2+.27*p;pen.auraPhase=fieldTime*.0006;
  sky.draw(fieldTime,ambient);glyph.invalidate();glyph.draw(fieldTime,pen,reduced);
 }
 return {resize,draw,mode:()=>[sky?.mode,glyph?.mode],dispose(){try{glyph?.dispose(false)}finally{sky?.dispose(false)}}};
}
function tideMask(t){
 const cl=(v)=>Math.max(0,Math.min(1,v)),sm=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)};
 return [(.95-.87*sm(675,1140,t)),137-222*sm(0,1320,t),t<1320?1:0];
}
function tidePose(ms,h,landing,reduced){
 const t=Math.min(1760,ms),lift=reduced?1:1-Math.pow(1-sm(635,1480,t),1.65),buoy=reduced?0:Math.sin(Math.PI*sm(275,920,t));
 let dy=-(.034+.106*lift+.0084*buoy)*h,dx=0,sc=.89+.11*sm(20,440,t)-.39*lift,op=.12+.88*sm(0,345,t);
 if(landing){const k=sm(landing.start,landing.end,ms);dx=landing.dx*k;dy+=landing.dy*k;sc+=landing.ds*k;op*=1-sm(landing.fade,landing.end,ms)}
 return {opacity:op,transform:"translate3d(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px),0) scale("+sc+")"};
}
// Wave-only landing and crossfade use one shared timing window.
const TIDE_EXIT_FADE=0.48,TIDE_EXIT_END=0.66;
function tideLanding(w,h,start,dur,target){
 const end=start+dur*TIDE_EXIT_END,logoWidth=Math.min(w*.07,h*.13),te=Math.min(1760,end),lift=1-Math.pow(1-sm(635,1480,te),1.65),buoy=Math.sin(Math.PI*sm(275,920,te));
 const finalY=(.5-.034-.106*lift-.0084*buoy)*h,finalScale=.89+.11*sm(20,440,te)-.39*lift;
 return {start,end,fade:start+dur*TIDE_EXIT_FADE,dx:target?target.left+target.width/2-w*.5:0,dy:target?target.top+target.height/2-finalY:0,ds:target?target.width/Math.max(1,logoWidth)-finalScale:0};
}
function makeTideLayers(){
 const layer=document.createElement("div"),glow=document.createElement("canvas"),grid=document.createElement("canvas");
 layer.style.cssText="position:absolute;inset:0;overflow:hidden;contain:strict;isolation:isolate;pointer-events:none";
 glow.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";
 grid.className="dsp-grid-canvas";grid.style.cssText="position:relative;display:block;mask-composite:intersect";
 if(waveBrightness){glow.style.filter=waveBrightness;grid.style.filter=waveBrightness}
 layer.append(glow,grid);bgPlate.appendChild(layer);return {layer,glow,grid};
}
function startTideMain(resumeEpoch=null){
 const core=splashRippleCore(),cfg=$i(palId,prefs.accent,tok.dark?"dark":"light"),{layer,glow,grid}=makeTideLayers();
 const paint=createTidePaint(core,cfg,reduced,glow,grid);
 let w=0,h=0,dpr=0,lastMask=-1,raf=0,dead=false,landing=null;
 function dispose(){if(dead)return;dead=true;if(raf)cancelAnimationFrame(raf);try{paint.dispose()}finally{layer.remove()}}
 function resize(){const x=Math.max(1,innerWidth),y=Math.max(1,innerHeight),d=devicePixelRatio||1;if(w===x&&h===y&&dpr===d)return false;w=x;h=y;dpr=d;paint.resize(w,h,dpr);lastMask=-1;return true}
 function draw(ms){
  const t=Math.min(1760,ms);paint.draw(ms);const mt=Math.min(t,1320);
  if(lastMask!==mt){const [alpha,front,linear]=tideMask(mt),quiet="radial-gradient(ellipse 29% 22% at 50% 45%,rgba(0,0,0,"+alpha+") 20%,#000 100%)";
   grid.style.maskImage=linear?quiet+",linear-gradient(to bottom,transparent "+(front-43)+"%,#000 "+front+"%)":quiet;lastMask=mt}
  layer.style.opacity=.25+.75*sm(0,380,t);grid.style.opacity=.96-.24*sm(860,1620,t);
  const pose=tidePose(ms,h,landing,reduced);whaleWrap.style.opacity=pose.opacity;whaleWrap.style.transform=pose.transform;
 }
 function loop(now){raf=0;if(dead||done)return;try{draw(Math.max(0,now-waveStart));raf=requestAnimationFrame(loop)}catch{dispose();tide=null;if(!exiting&&!done)fallbackTide()}}
 function land(target,dur){if(dead||reduced)return false;landing=tideLanding(w,h,Math.max(0,performance.now()-waveStart),dur,target);return true}
 try{resize();waveStart=resumeEpoch??performance.now();draw(reduced?1760:resumeEpoch===null?0:Math.max(0,performance.now()-waveStart));if(!reduced)raf=requestAnimationFrame(loop)}catch(e){dispose();throw e}
 return {dispose,land,resize(){if(!dead&&resize()&&reduced)draw(1760)}};
}
function tideWorkerMain(coreFactory,paintFactory,maskFactory){
 "use strict";
 let paint=null,raf=0,epoch=0,mask=[.95,137,1],dead=false,doc=null;
 const cancel=()=>{if(raf){cancelAnimationFrame(raf);raf=0}};
 const fail=()=>{cancel();dead=true;try{paint?.dispose()}catch{}try{postMessage({type:"error"})}catch{}};
 function attach(canvas,masked){
  if(!masked){Object.defineProperty(canvas,"ownerDocument",{value:doc});return canvas}
  // The vendor driver remains byte-for-byte intact. Only this startup canvas adds
  // the exact two CSS mask alpha factors in its final premultiplied glyph color.
  let proxy=null,current=null;
  const locations=new WeakMap();
  const getContext=(kind,options)=>{
   if(kind!=="webgl2")return canvas.getContext(kind,options);
   const gl=canvas.getContext(kind,options);if(!gl)return null;if(proxy)return proxy;
   proxy=new Proxy(gl,{get(g,k){
    if(k==="shaderSource")return (shader,src)=>{
     if(src.includes("uniform sampler2D cells;")&&src.includes("out vec4 color;")){
      src=src.replace("void main() {","void prismGlyphMain() {")+"\n"+
       "uniform vec3 uPrismTideMask;\nvoid main(){prismGlyphMain();highp vec2 uv=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/size;"+
       "highp float r=length((uv-vec2(.5,.45))/vec2(.29,.22));"+
       "highp float a=mix(uPrismTideMask.x,1.,clamp((r-.2)/.8,0.,1.));"+
       "highp float b=uPrismTideMask.z>.5?clamp((100.*uv.y-uPrismTideMask.y+43.)/43.,0.,1.):1.;color*=a*b;}\n";
     }
     return g.shaderSource(shader,src)
    };
    if(k==="useProgram")return p=>{current=p;return g.useProgram(p)};
    if(k==="drawArrays")return (...args)=>{
     if(current){let loc=locations.get(current);if(loc===undefined){loc=g.getUniformLocation(current,"uPrismTideMask");locations.set(current,loc)}
      if(loc)g.uniform3f(loc,mask[0],mask[1],mask[2]);}
     return g.drawArrays(...args)
    };
    const v=Reflect.get(g,k,g);return typeof v==="function"?v.bind(g):v;
   }});
   return proxy;
  };
  return {ownerDocument:doc,getContext,addEventListener:canvas.addEventListener.bind(canvas),removeEventListener:canvas.removeEventListener.bind(canvas),get width(){return canvas.width},set width(v){canvas.width=v},get height(){return canvas.height},set height(v){canvas.height=v}};
 }
 function at(ms){mask=maskFactory(Math.min(ms,1320));paint.draw(ms)}
 const next=()=>requestAnimationFrame(loop);
 function loop(now){raf=0;if(dead||!epoch)return;try{at(Math.max(0,performance.timeOrigin+now-epoch));raf=next()}catch{fail()}}
 self.onmessage=e=>{const d=e.data||{};if(dead)return;try{
  if(d.type==="init"){
   if(typeof requestAnimationFrame!=="function"||typeof cancelAnimationFrame!=="function")throw Error("worker frame clock unavailable");
   const attrs=d.attrs||{};
   doc={hidden:!!d.hidden,createElement:()=>new OffscreenCanvas(1,1),documentElement:{dataset:{agCsPerfMode:attrs["data-ag-cs-perf-mode"]||""},getAttribute:k=>attrs[k]??null}};
   for(const canvas of [d.glow,d.grid]){canvas.addEventListener("webglcontextlost",fail,{once:true});canvas.addEventListener("contextlost",fail,{once:true})}
   paint=paintFactory(coreFactory(),d.cfg,false,attach(d.glow,false),attach(d.grid,true));
   paint.resize(d.w,d.h,d.dpr);if(paint.mode().some(m=>m!=="webgl2"))throw Error("worker WebGL2 unavailable");
   at(0);postMessage({type:"ready"});
  }else if(d.type==="start"){epoch=d.epoch;cancel();raf=next()}
  else if(d.type==="resize"){if(paint.resize(d.w,d.h,d.dpr))at(epoch?Math.max(0,performance.timeOrigin+performance.now()-epoch):0)}
  else if(d.type==="visibility"){doc.hidden=!!d.hidden}
  else if(d.type==="dispose"){cancel();dead=true;paint?.dispose()}
 }catch{fail()}};
}
function startTideWorker(){
 if(reduced||globalThis.__agRippleForce2D===true||typeof Worker!=="function"||typeof OffscreenCanvas!=="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen||typeof whaleWrap.animate!=="function")throw Error("worker unavailable");
 const core=splashRippleCore(),cfg=$i(palId,prefs.accent,tok.dark?"dark":"light"),{layer,glow,grid}=makeTideLayers();
 const {cellWidth:dx,cellHeight:dy}=core.RIPPLE;
 let w=0,h=0,dpr=0,url="",worker=null,ready=false,dead=false,timer=0,landing=null,anims=[];
 layer.style.opacity=".25";layer.style.willChange="opacity";grid.style.opacity=".96";grid.style.maskComposite="add";grid.style.willChange="opacity";
 function dimensions(){const x=Math.max(1,innerWidth),y=Math.max(1,innerHeight),d=devicePixelRatio||1;if(w===x&&h===y&&dpr===d)return false;w=x;h=y;dpr=d;grid.style.width=Math.ceil(w/dx)*dx+"px";grid.style.height=Math.ceil(h/dy)*dy+"px";return true}
 function play(el,from,to,value){const n=Math.max(1,Math.ceil((to-from)/8)),frames=[];for(let i=0;i<=n;i++){const u=i/n;frames.push({...value(from+(to-from)*u),offset:u})}
  const a=wa(el,frames,{duration:Math.max(.1,to-from),easing:"linear",fill:"both"});if(!a)throw Error("native compositor animation unavailable");a.startTime=waveStart+from;anims.push(a);
 }
 function cancelAnims(){for(const a of anims)try{a.cancel()}catch{}anims=[]}
 function playAll(){cancelAnims();
  play(layer,0,380,x=>({opacity:.25+.75*sm(0,380,x)}));
  play(grid,0,1620,x=>({opacity:.96-.24*sm(860,1620,x)}));
  if(!landing)play(whaleWrap,0,1760,x=>tidePose(x,h,null,false));
  else{const end=landing.end;play(whaleWrap,landing.start,end,x=>tidePose(x,h,landing,false))}
 }
 function onVisibility(){try{worker?.postMessage({type:"visibility",hidden:document.hidden})}catch{}}
 function stopWorker(){clearTimeout(timer);document.removeEventListener("visibilitychange",onVisibility);
  if(worker){try{worker.postMessage({type:"dispose"})}catch{}try{worker.terminate()}catch{}worker=null}
  if(url){try{URL.revokeObjectURL(url)}catch{}url=""}
 }
 function dispose(){if(dead)return;dead=true;stopWorker();cancelAnims();layer.remove()}
 function fail(){if(dead)return;
  // A driver fault during handoff must not cancel the already composited whale
  // trajectory or resurrect the initial pose. Keep the last surface until cleanup.
  if(exiting&&!done){stopWorker();return}
  const prior=ready?waveStart:null;dispose();tide=null;
  if(done)return;
  try{tide=startTideMain(prior);renderKind="tide"}catch{fallbackTide()}
 }
 try{
  dimensions();const gOff=glow.transferControlToOffscreen(),cOff=grid.transferControlToOffscreen();
  const code="("+tideWorkerMain.toString()+")("+splashRippleCore.toString()+","+createTidePaint.toString()+","+tideMask.toString()+");";
  url=URL.createObjectURL(new Blob([code],{type:"text/javascript"}));worker=new Worker(url);
  worker.onmessage=e=>{const d=e.data||{};if(dead)return;if(d.type==="error"){fail();return}if(d.type==="ready"&&!ready){
   clearTimeout(timer);if(url){URL.revokeObjectURL(url);url=""}if(done){dispose();return}if(exiting){stopWorker();return}
   try{waveStart=performance.now();playAll();worker.postMessage({type:"start",epoch:performance.timeOrigin+waveStart});ready=true}catch{fail()}
  }};
  worker.onerror=fail;document.addEventListener("visibilitychange",onVisibility);
  const attrs={};for(const k of ["data-ag-cs-perf-mode","data-ag-cs-accent","data-ag-cs-palette","data-ag-cs-light-preset"])attrs[k]=docEl.getAttribute(k);
  worker.postMessage({type:"init",cfg,w,h,dpr,attrs,hidden:document.hidden,glow:gOff,grid:cOff},[gOff,cOff]);
  timer=setTimeout(fail,1500)
 }catch(e){dispose();throw e}
 return {dispose,ready:()=>ready,land(target,dur){if(!ready||dead)return false;landing=tideLanding(w,h,Math.max(0,performance.now()-waveStart),dur,target);
  try{playAll();return true}catch{
   cancelAnims();const pose=tidePose(landing.start,h,null,false);whaleWrap.style.opacity=pose.opacity;whaleWrap.style.transform=pose.transform;fail();return false
  }},
  resize(){if(!dead&&dimensions()){try{worker?.postMessage({type:"resize",w,h,dpr});if(ready)playAll()}catch{fail()}}}
 };
}
function startTide(){try{return startTideWorker()}catch{return startTideMain()}}
function disposeTide(){const t=tide;tide=null;if(t)try{t.dispose()}catch{}}

function splashWorkerMain(){
"use strict";
const LUT_W=512,LUT_ROWS=8;
const GL_VS="attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}";
const GL_FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uLut;
uniform vec2 uPx;uniform float uDpr;uniform vec2 uVw;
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
vec2 uv=css/uVw;
float lift=0.0;
if(uMode>0.5){
float ax=uv.x-.5;
float drift=uChimeAnim.y/uVw.x;
float altitude=.91-.185*uKissOp+.64*ax*ax;
float h=uv.y-altitude;
float w=exp(-4.9*ax*ax);
float fall=h<0.0?7.8:4.2;
float halo=exp(-h*h*fall*fall)*w;
float soft=exp(-pow(abs(h+.026)*9.5,2.0))*exp(-pow(abs(ax-drift)*4.0,2.0));
float shade=exp(-pow(abs(h-.086)*6.0,2.0))*exp(-pow(abs(ax+drift*.67)*3.3,2.0));
lift=(.35*halo+.65*soft)*uChimeAnim.x;
bg=over(bg,lut(0.0,.27),uKissOp*(.30*halo+.57*soft*uChimeAnim.x));
bg=over(bg,lut(1.0,.04),.71*shade*uKissOp);
bg=over(bg,lut(2.0,.0),.66*lift);
}
vec2 q=vec2(css.x,css.y-uDotsTy-4.0*lift);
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
float da=uDotCol.a*ramp*maskA*(1.0+1.7*lift);
bg=over(bg,vec4(uDotCol.rgb*da,da),1.0);
if(uMode>0.5){bg=over(bg,lut(4.0,rd(css,uKissG)),uKissOp);}
}
gl_FragColor=vec4(bg.rgb,1.0);
}`;
let cv=null,gl=null,prog=null,buf=null,loc=null,texLut=null;
let vw=1,vh=1,dpr=1,waveStart=0,lastElapsed=0;
let reduced=!1,stopped=!1,running=!1,frames=0,rafId=0,hasRaf=typeof requestAnimationFrame=="function",lastErr="";
let mode=0,bg=null,lutData=null;
const isWaveMode=()=>mode<.5;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const lr=(a,b,u)=>a+(b-a)*u;
function bez(x1,y1,x2,y2){const A=(a,b)=>1-3*b+3*a,B=(a,b)=>3*b-6*a,C=a=>3*a;const ax=A(x1,x2),bx=B(x1,x2),cx=C(x1),ay=A(y1,y2),by=B(y1,y2),cy=C(y1);return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<26;i++){const v=((ax*t+bx)*t+cx)*t;if(v<x)lo=t;else hi=t;t=(lo+hi)*.5}return ((ay*t+by)*t+cy)*t}}
const easeDome=bez(.16,1,.3,1),easeOut=bez(.22,1,.36,1);
function glMakeShader(g,type,src){const s=g.createShader(type);if(!s)return null;g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){try{g.deleteShader(s)}catch{}return null}return s}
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
const tl=mkTex(3,g.LINEAR);if(!tl)return !1;
g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,tl);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,LUT_W,LUT_ROWS,0,g.RGBA,g.UNSIGNED_BYTE,lutData);
const l={};
for(const n of ["uLut","uPx","uDpr","uVw","uMode","uBase","uDotCol","uDome1","uDome2","uSurgeG","uChimeG","uKissG","uDomeAnim","uSurgeAnim","uChimeAnim","uChimeSy","uKissOp","uDotsTy"])l[n]=g.getUniformLocation(pr,n);
if(!l.uPx||!l.uDpr||!l.uLut)return !1;
gl=g;prog=pr;buf=b;loc=l;texLut=tl;return !0;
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
const cu=(t-120)/1190;
chimeTx=(cu>=1?.26:-.26)*vw;
if(cu>=1){
 const rest=cl((t-1310)/3400);
 chimeTx=.26*vw*(.5+.5*Math.cos(Math.PI*rest));
 chimeOp=.105*Math.pow(Math.sin(Math.PI*rest),2);
}
if(cu>0&&cu<1){
const q=cl(cu),p=.5-.5*Math.cos(Math.PI*q);chimeOp=.91*Math.sin(Math.PI*q);chimeTx=(p-.5)*.52*vw;
if(p<=.5){const k=p/.5;chimeTy=lr(-.025*vh,.005*vh,k);chimeSx=lr(.86,1,k);chimeSy=lr(.86,.97,k)}
else{const k=(p-.5)/.5;chimeTy=lr(.005*vh,.045*vh,k);chimeSx=lr(1,1.10,k);chimeSy=lr(.97,.80,k)}
}
const ku=(t-65)/890;if(ku>0)kissOp=1-Math.pow(1-cl(ku),2.55);else kissOp=0;
}
const ph=((t/9000)%1+1)%1;dotsTy=-12*ph-(isWaveMode()?0:5*kissOp);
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
if(cv.width<1||cv.height<1)return;
applyBgAnim(reduced?0:lastElapsed);
gl.drawArrays(gl.TRIANGLES,0,3);
}
function bindStateGL(){
if(!gl||!loc)return;
gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,!1,0,0);
gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,texLut);
gl.uniform1i(loc.uLut,3);
gl.uniform2f(loc.uPx,cv.width,cv.height);gl.uniform1f(loc.uDpr,dpr);
gl.clearColor(0,0,0,0);
}
function paintAmbient(){
if(!gl||!cv)return;
const pw=Math.max(1,Math.round(vw*dpr)),ph=Math.max(1,Math.round(vh*dpr));
if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
gl.viewport(0,0,pw,ph);bindStateGL();applyBgGeo();drawGL();
}
function tick(){
rafId=0;if(stopped||!gl)return;
try{
frames++;
const now=performance.now(),el=Math.max(0,now-waveStart);lastElapsed=el;
{
if(el>4700){drawGL();running=!1;return}
drawGL();
if(!stopped){running=!0;rafId=schedule()}
return;
}
}catch(e){lastErr=String(e&&e.stack||e);stopped=!0;running=!1;try{postMessage({type:"error",message:lastErr})}catch{}}
}
function schedule(){if(stopped)return 0;if(hasRaf)return requestAnimationFrame(tick);return setTimeout(tick,16)}
function cancelTick(){if(!rafId)return;try{if(hasRaf)cancelAnimationFrame(rafId);else clearTimeout(rafId)}catch{}rafId=0}
function stopWorker(){stopped=!0;running=!1;cancelTick()}
self.onmessage=function(ev){
const m=ev.data||{};
try{
if(m.type==="init"){
reduced=!!m.reduced;mode=Number(m.mode)||0;bg=m.bg||null;vw=Math.max(1,m.vw||1);vh=Math.max(1,m.vh||1);dpr=Math.min(1.25,m.dpr||1);cv=m.canvas;
waveStart=performance.now()-Math.max(0,Number(m.elapsed)||0);lastElapsed=0;

if(bg)lutData=buildLut(bg);
if(!initGL())throw new Error("webgl unavailable");
paintAmbient();
if(!reduced){running=!0;rafId=schedule()}
postMessage({type:"ready",worker:!0,raf:hasRaf,bg:!!bg});
}else if(m.type==="resize"){
if(!gl||stopped)return;const nw=Math.max(1,m.vw||1),nh=Math.max(1,m.vh||1),nd=Math.min(1.25,m.dpr||1);if(nw===vw&&nh===vh&&nd===dpr)return;vw=nw;vh=nh;dpr=nd;paintAmbient();
}else if(m.type==="pause"){stopWorker();
}else if(m.type==="stop"){stopWorker();
}else if(m.type==="stats"){postMessage({type:"stats",frames,raf:hasRaf,running,gl:!!gl,err:lastErr});
}else if(m.type==="dispose"){stopWorker();try{gl&&gl.deleteProgram(prog);gl&&gl.deleteBuffer(buf);gl&&gl.deleteTexture(texLut)}catch{}}
}catch(e){lastErr=String(e&&e.stack||e);postMessage({type:"error",message:lastErr})}
};
}

let worker=null,workerUrl="",workerReadyTimer=0,resizeRaf=0;
function clearWorkerReadyTimer(){if(workerReadyTimer){clearTimeout(workerReadyTimer);workerReadyTimer=0}}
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
w.onmessage=ev=>{const d=ev.data||{};if(worker!==w)return;if(d.type==="ready"){clearWorkerReadyTimer();if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}if(!reduced&&!shown&&!exiting&&!done){shown=!0;const ca=wa(cv,[{opacity:0,transform:"scale(0.988)"},{opacity:1,transform:"scale(1)"}],{duration:380,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});if(ca)ca.onfinish=()=>{if(done||exiting)return;try{ca.cancel()}catch{}cv.style.opacity="1";cv.style.transform="none";cv.style.willChange="auto"}}}else if(d.type==="error"){fallbackFromWorker(w,cv)}};
w.onerror=()=>{if(worker===w)fallbackFromWorker(w,cv)};
worker=w;workerUrl=url;renderKind="worker";
// A worker can accept init without replying. Bound the pending phase before handoff.
workerReadyTimer=setTimeout(()=>fallbackFromWorker(w,cv),reduced?400:1500);
w.postMessage({type:"init",canvas:off,vw:Math.max(1,window.innerWidth),vh:Math.max(1,window.innerHeight),dpr:Math.min(1.25,window.devicePixelRatio||1),reduced,mode:1,bg:bgCfg,elapsed:Math.max(0,performance.now()-waveStart)},[off]);
return !0;
}catch(e){clearWorkerReadyTimer();try{w&&w.terminate()}catch{}cancelOverlayAnimations(cv);try{cv&&cv.remove()}catch{}try{url&&URL.revokeObjectURL(url)}catch{}worker=null;workerUrl="";renderKind="";return !1}
}
function fallbackFromWorker(w,cv){
if(worker!==w)return;
clearWorkerReadyTimer();try{w.terminate()}catch{}if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}
worker=null;renderKind="";
// During handoff the last composed surface remains until the overlay fades.
if(done||exiting)return;
cancelOverlayAnimations(cv);try{cv&&cv.remove()}catch{}
mountDomBg();startDomBgAnimations();renderKind="dom";
}
function fallbackTide(){
 disposeTide();mountDomBg();startDomBgAnimations();renderKind="dom";
 whaleWrap.style.opacity="1";whaleWrap.style.transform="translate3d(-50%,calc(-50% - 14vh),0) scale(.61)";
}
function startWaveSplash(){
if(done||exiting)return;
waveStart=performance.now();
if(isWave){
 try{tide=startTide();renderKind="tide";return}catch(err){console.error("splash tide init failed",err);fallbackTide();return}
}else if(startWorkerRenderer())return;
mountDomBg();startDomBgAnimations();renderKind="dom";
}
function resizeSplash(){
if(done||exiting||resizeRaf)return;
resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;if(done||exiting)return;
const vw=Math.max(1,window.innerWidth),vh=Math.max(1,window.innerHeight),dpr=Math.min(1.25,window.devicePixelRatio||1);
if(renderKind==="worker"&&worker){try{worker.postMessage({type:"resize",vw,vh,dpr})}catch{}}else if(tide){try{tide.resize()}catch{fallbackTide()}}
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
// Only the visible main conversation whose identity is being restored is a
// valid landing surface; the host's settling phase and embedded panels are not.
function restoredRegion(){
 if(!savedSessionId)return null;
 try{for(const b of document.querySelectorAll('[data-conversation-region="chat"]')){
  if(b.getAttribute("data-conversation-session")!==savedSessionId||b.getAttribute("data-conversation-variant")==="embedded"||b.getAttribute("data-content-phase")==="settling")continue;
  if(isVis(b))return b;
 }}catch{}
 return null;
}
function hostSettled(){return !savedSessionId||!!restoredRegion()}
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
handoffRaf=requestAnimationFrame(()=>{
handoffRaf=requestAnimationFrame(()=>{handoffRaf=0;if(done||exiting)return;
if((!reduced&&!isHostReady())||!hostSettled()){hostSeen=!1;setupReadiness();return}
const finish=()=>{if(savedSessionId&&!hostSettled()){hostSeen=!1;setupReadiness();return}const remaining=isWave&&!reduced&&dur===865&&tide?1760-(performance.now()-waveStart):dur;fireHandoff(remaining>100&&remaining<dur?remaining:dur)};
if(reduced||performance.now()-bootT<1500){finish();return}
// 冷启动时等待连续平稳帧，限制额外等待时间。
let last=performance.now(),stable=last;
// 大会话冷启动时，消息列表会在首屏可见后分批布局。
// 让后台的涌浪或余光继续播放，重排结束且帧间隔稳定后再揭开会话。
const restoring=readySince-bootT>2000||!!document.querySelector('[data-chat-flow],[data-conversation-region="chat"][data-content-phase="active"],[data-conversation-region="chat"][data-content-phase="settling"]');
const limit=last+(restoring?1100:380),earliest=restoring?readySince+920:last;

function settle(){
 handoffRaf=0;if(done||exiting)return;
 const now=performance.now();if(now-last>32)stable=now;last=now;
 if(now>=limit||(now>=earliest&&now-stable>=110)){finish();return}
 handoffRaf=requestAnimationFrame(settle);
}
settle();
});
});
}
function onHostVisible(){
if(done||exiting||hostSeen)return;hostSeen=!0;
endReadiness();
readySince=performance.now();if(!reduced)window.dispatchEvent(new CustomEvent("dsh-prism-splash:warm"));
const check=()=>{
quietTimer=0;if(done||exiting)return;
if((isWave&&tide?.ready&&!tide.ready())||workerReadyTimer){quietTimer=setTimeout(check,40);return}
 const now=performance.now(),el=now-(isWave&&waveStart?waveStart:bootT);
if(el<minHold){quietTimer=setTimeout(check,Math.max(16,Math.min(70,minHold-el+4)));return}
const sinceReady=now-readySince;
if((sinceReady>=90&&hostSettled()||!savedSessionId&&el>=minHold+1100)&&isHostReady()){queueHandoff(reduced?200:isWave?865:560);return}
quietTimer=setTimeout(check,60);
};
check();
}
function setupReadiness(){
if(reduced){const check=()=>{reducedTimer=0;if(done||exiting)return;if(!hostSettled()){reducedTimer=setTimeout(check,60);return}queueHandoff(200)};reducedTimer=setTimeout(check,500);return}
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
function fireHandoff(dur,forceNonHero=false){
if(done||exiting)return;exiting=!0;
endReadiness();
if(handoffRaf){cancelAnimationFrame(handoffRaf);handoffRaf=0}
clearTimeout(failsafe);failsafe=0;
function stopBackground(){
clearWorkerReadyTimer();
if(worker){try{worker.postMessage({type:"pause"})}catch{}}
}
exitTimer=setTimeout(cleanup,dur+600);
/* 交接读取阶段：先完成 DOM 查询与尺寸读取，再统一写入样式，避免同步重排。 */
const restored=restoredRegion(),scope=restored||document,genericOnly=forceNonHero||!!savedSessionId&&!restored;
let dest="active",targetSvg=null,hm=null,hmHit=null,hmVisible=!1,savedOp="";
if(!genericOnly)try{hm=scope.querySelector('[data-slot="conversation.hero.brand.mark"]');hmHit=heroBrandTarget(hm);hmVisible=!!hmHit}catch{}
if(hm&&hmVisible){let cr=null;try{cr=hm.closest('[data-conversation-region="chat"]')}catch{}const ph=cr?cr.getAttribute("data-content-phase"):null;if(!cr||ph!=="active"&&ph!=="settling"){dest="hero";targetSvg=hmHit;savedOp=hmHit.style.opacity}}
const compEl=Array.from(scope.querySelectorAll("[data-composer-card]")).find(isVis)||null;
const chatEl=Array.from(scope.querySelectorAll("[data-chat-flow]")).find(isVis)||null;
const headSel='[data-slot="conversation.header"]';
const headEl=(restored&&Array.from(restored.parentElement?.querySelectorAll(headSel)||[]).find(isVis))||Array.from(document.querySelectorAll(headSel)).find(isVis)||null;
const sideEl=Array.from(document.querySelectorAll('[data-facet-shell-region="left"],[data-slot="sidebar"]')).find(isVis)||null;
const heatEl=Array.from(scope.querySelectorAll(".facet-heatmap-card")).find(isVis)||null;
const isHero=dest==="hero";
const whaleStyle=getComputedStyle(whaleWrap),whaleOpacity=Number(whaleStyle.opacity),whaleTransform=whaleStyle.transform;
const innerTransform=getComputedStyle(whaleInner).transform;
const wRect=whaleWrap.getBoundingClientRect(),sSvg=whaleInner.querySelector("svg"),wiRect=sSvg?sSvg.getBoundingClientRect():wRect,tRect=targetSvg?targetSvg.getBoundingClientRect():null;

let auraOp=1;try{const av=parseFloat(getComputedStyle(auraEl).opacity);if(Number.isFinite(av))auraOp=av}catch{}
heroMarkEl=isHero?targetSvg:null;savedHeroOp=savedOp;
/* 交接写入阶段 */
try{veilAnim?.cancel()}catch{}root.style.willChange="auto";root.style.opacity="1";if(bgBridge)bgBridge.style.visibility="hidden";root.style.pointerEvents="none";root.style.cursor="default";
// 通知首页在遮罩淡出期间接手绘制；开屏波场与首页分别维护。
try{if(isWave){docEl.setAttribute("data-dsh-prism-wave","1");setTimeout(()=>docEl.removeAttribute("data-dsh-prism-wave"),2500)}}catch{}
try{window.dispatchEvent(new CustomEvent("dsh-prism-splash:handoff",{detail:{mode}}))}catch{}
if(heroMarkEl)heroMarkEl.style.opacity="0";
// 地平背景在淡出前暂停；上涌波场保持到 cleanup。
stopBackground();
wa(bgPlate,[{opacity:1},{opacity:0}],{duration:dur,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
const finish=wa(fgLayer,[{opacity:1},{opacity:1}],{duration:dur});if(finish)finish.onfinish=cleanup;

auraEl.style.animation="none";
wa(auraEl,[{opacity:auraOp},{opacity:0}],{duration:(reduced?1:.44)*dur,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"forwards"});
try{floatAnim?.cancel()}catch{}
if(!reduced&&!isWave)wa(whaleInner,[{transform:innerTransform},{transform:"none"}],{duration:dur*.42,easing:"ease-out"});
if(isWave&&tide?.land(isHero?tRect:null,dur)){
if(heroMarkEl)heroFadeAnim=wa(heroMarkEl,[{opacity:0},{opacity:1}],{delay:dur*TIDE_EXIT_FADE,duration:dur*(TIDE_EXIT_END-TIDE_EXIT_FADE),easing:"linear",fill:"forwards"});
}else if(genericOnly||reduced||whaleOpacity<.99){
wa(whaleWrap,[{opacity:whaleOpacity,transform:whaleTransform},{opacity:0,transform:whaleTransform}],{duration:dur,easing:"ease-out",fill:"forwards"});
if(heroMarkEl)heroFadeAnim=wa(heroMarkEl,[{opacity:0},{opacity:1}],{duration:dur,easing:"ease-out",fill:"forwards"});
}else if(isHero&&tRect&&tRect.width>0){
const baseX=wRect.left+wRect.width*.5,baseY=wRect.top+wRect.height*.5,eX=tRect.left+tRect.width*.5,eY=tRect.top+tRect.height*.5,startW=wiRect.width||wRect.width||72,endSc=tRect.width/startW,frames=[];
const x0=0,y0=0,inkOffY=wiRect.height*(11.83/24-0.5),xEnd=eX-baseX,yEnd=eY-baseY-inkOffY*endSc;
for(let i=0;i<=48;i++){const u=i/48,tF=.5-.5*Math.cos(Math.PI*Math.min(1,u/.86)),dx=lr(x0,xEnd,tF),dy=lr(y0,yEnd,tF)-Math.sin(tF*Math.PI)*1.8,sc=lr(1,endSc,tF),rot=Math.sin(tF*Math.PI)*.22*(eX>=baseX?1:-1),op=u<.8?1:1-(u-.8)/.2;frames.push({offset:u,opacity:cl(op),transform:`translate3d(calc(-50% + ${dx.toFixed(1)}px),calc(-50% + ${dy.toFixed(1)}px),0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`})}
wa(whaleWrap,frames,{duration:dur*.9,easing:"linear",fill:"forwards"});
if(heroMarkEl)heroFadeAnim=wa(heroMarkEl,[{opacity:0},{opacity:1}],{delay:dur*.72,duration:dur*.18,easing:"linear",fill:"forwards"});
}else{
wa(whaleWrap,[{transform:"translate3d(-50%,-50%,0) scale(1)",opacity:1},{transform:"translate3d(-50%,calc(-50% - 10px),0) scale(1.16)",opacity:0}],{duration:dur*.46,easing:"cubic-bezier(0.16,1,0.3,1)",fill:"forwards"});
}
if(!reduced){
// 仅在入场时渐显宿主元素；结束后由宿主样式接管。
const run=(el,a,b)=>{if(!el)return;wa(el,[{opacity:a},{opacity:1}],{delay:b*dur,duration:dur*.5,easing:"ease-out",fill:"backwards"});};
run(sideEl,.2,.04);
if(isHero){run(compEl,.15,.12);run(heatEl,.15,.26)}
else{run(headEl,.2,.04);run(compEl,.15,.12);run(chatEl,.2,.06)}
}
}
function cleanup(){
if(done)return;done=!0;exiting=!0;
endReadiness();
if(handoffRaf){cancelAnimationFrame(handoffRaf);handoffRaf=0}
if(resizeRaf){cancelAnimationFrame(resizeRaf);resizeRaf=0}
clearTimeout(failsafe);clearTimeout(exitTimer);clearWorkerReadyTimer();
window.removeEventListener("resize",resizeSplash);root.removeEventListener("click",onSkip);document.removeEventListener("keydown",onKey);
if(heroFadeAnim){try{heroFadeAnim.cancel()}catch{}heroFadeAnim=null}
if(heroMarkEl){heroMarkEl.style.opacity=savedHeroOp;heroMarkEl=null}
if(worker){try{worker.postMessage({type:"dispose"})}catch{}try{worker.terminate()}catch{}worker=null}if(whaleFxWorker){try{whaleFxWorker.postMessage({type:"dispose"})}catch{}try{whaleFxWorker.terminate()}catch{}whaleFxWorker=null}if(whaleFxUrl){try{URL.revokeObjectURL(whaleFxUrl)}catch{}whaleFxUrl=""}
if(workerUrl){try{URL.revokeObjectURL(workerUrl)}catch{}workerUrl=""}
readinessSeen=null;
disposeTide();cancelOverlayAnimations(root);hideCss.remove();
docEl.removeAttribute("data-dsh-prism-splash");
try{delete window.__dshPrismSplashDispose}catch{}
domBg=null;domBgAnimated=!1;if(bgBridge)bgBridge.remove();root.remove();
}
const onSkip=()=>{if(!done&&!exiting)fireHandoff(260)};
const onKey=e=>{if(e.key==="Escape"||e.key===" "||e.key==="Enter"){if(done||exiting)return;const tg=e.target?.tagName||"";if((tg==="BUTTON"||tg==="INPUT")&&(e.key===" "||e.key==="Enter"))return;e.preventDefault();onSkip()}};
root.addEventListener("click",onSkip);document.addEventListener("keydown",onKey);window.addEventListener("resize",resizeSplash);
const bootT=performance.now(),minHold=reduced?200:isWave?895:1120;
failsafe=setTimeout(()=>{if(!done&&!exiting)fireHandoff(reduced?200:560,true)},4500);
window.__dshPrismSplashDispose=cleanup;
setupReadiness();
startWaveSplash();
})();


window.__ModuleLoader__.load({id:"dsh-prism-ledger",factory(Eo){var Fi=(()=>{const ke=new Set,Na={on:!0,get:()=>Na.on,subscribe:zr=>(ke.add(zr),()=>ke.delete(zr)),set:zr=>{const en=zr!==!1;if(Na.on!==en){Na.on=en;for(const xn of[...ke])try{xn()}catch{}}}};let v=!1;return Na.ping=()=>{if(v||typeof document>"u"||document.visibilityState==="hidden")return;v=!0;let zr="";try{zr=new URL("dsh-prism-ledger/heatmap-status",document.baseURI).pathname}catch{zr="/dsh-prism-ledger/heatmap-status"}const en=new AbortController,xn=window.setTimeout(()=>en.abort(),2500);let kn;try{kn=fetch(zr,{cache:"no-store",signal:en.signal})}catch{return window.clearTimeout(xn),void(v=!1)}Promise.resolve(kn).then(on=>{!on||(on.ok?Na.set(!0):(on.status===404||on.status===410||on.status===405)&&Na.set(!1))}).catch(()=>{}).finally(()=>{window.clearTimeout(xn),v=!1})},Na})(),Fs=(function(){const ke={data:null,error:null,loading:!1,at:0};if(typeof window>"u"||typeof document>"u"||typeof fetch!="function")return{subscribeSidebar:()=>()=>{},subscribeHeatmap:()=>()=>{},subscribeSettings:()=>()=>{},getSnapshot:()=>ke,refresh:()=>Promise.resolve(null)};const Na=new Map;let v=ke,lastRaw="",zr=null,en=0,xn=null,kn=!1,on=!1,ci=0,Ei=!1,Ai=!1,ms=null,Es=0,or=!1;const $s=()=>{for(const za of[...Na.keys()])try{za()}catch{}},As=za=>{let Nr="/token-spend/summary";try{Nr=new URL("token-spend/summary",document.baseURI).pathname}catch{}return Nr+(za?"?refresh=1":"")},hs=async za=>{const Nr=new AbortController;let ln=!1;const Us=window.setTimeout(()=>{ln=!0,Nr.abort()},3e4);try{const dn=await fetch(za,{cache:"no-store",signal:Nr.signal}),raw=await dn.text();let Kn=null;try{Kn=JSON.parse(raw)}catch{}if(!dn.ok||!Kn)throw new Error(Kn?.error??`HTTP ${dn.status}`);if(Kn.ok!==!0)throw new Error(Kn?.error??"request-failed");return{data:Kn,raw}}catch(dn){throw ln?new Error("timeout (30s)"):dn}finally{window.clearTimeout(Us)}},Js=()=>{if(ms!==null)return;const za=Math.max(1500,1e4-(Date.now()-Es));ms=window.setTimeout(()=>{ms=null,Es=Date.now(),Na.size>0&&document.visibilityState==="visible"&&$n(!0,"stale")},za)},Cs=()=>typeof document>"u"||document.visibilityState!=="hidden";function $n(za,Nr){if(!Cs()||Na.size===0)return Promise.resolve(v.data);if(xn)return za&&!kn&&(on=!0),xn;const ln=Date.now();if(Nr==="focus"&&ln-ci<1500)return Promise.resolve(v.data);ci=ln,kn=!!za,on=!1,(v.data===null||Nr==="manual")&&(v={...v,loading:!0},$s());const Us=hs(As(!!za)).then(({data:dn,raw})=>{if(raw===lastRaw&&v.error===null&&v.loading===!1)return v.at=Date.now(),dn?.stale===!0&&Js(),dn;return lastRaw=raw,v={data:dn,error:null,loading:!1,at:Date.now()},$s(),dn?.stale===!0&&Js(),dn},dn=>(v={...v,error:String(dn?.message??dn),loading:!1},$s(),null)).finally(()=>{xn=null,kn=!1,on&&(on=!1,Na.size>0&&Cs()&&(ci=0,$n(!0,"queued")))});return xn=Us,Us}const ss=()=>{let za=1/0;for(const Nr of Na.values())Nr<za&&(za=Nr);return za<1/0?Math.max(3e4,Math.min(6e4,Math.round(za))):0},Os=()=>{zr!==null&&(window.clearInterval(zr),zr=null,en=0)},_a=()=>{if(Na.size===0||!Cs())return Os();const za=ss();zr!==null&&en===za||(Os(),en=za,zr=window.setInterval(()=>$n(!0,"poll"),za))},ui=()=>{Cs()&&$n(!1,"focus")},di=()=>{Cs()?(_a(),$n(!1,"focus")):Os()},Ci=()=>{or||(or=!0,window.addEventListener("focus",ui),document.addEventListener("visibilitychange",di))},ao=()=>{or&&(or=!1,window.removeEventListener("focus",ui),document.removeEventListener("visibilitychange",di))};function Di(za,Nr){return Na.set(za,Nr),Na.size===1&&Ci(),_a(),v.at===0?Ei||(Ei=!0,Promise.resolve().then(()=>{Ei=!1,Na.size>0&&v.at===0&&$n(!0,"mount")})):Date.now()-v.at>5e3&&!xn&&(Ai||(Ai=!0,Promise.resolve().then(()=>{Ai=!1,Na.size>0&&Date.now()-v.at>5e3&&!xn&&$n(!0,"mount")}))),()=>{Na.delete(za)&&(Na.size===0?(Os(),ao()):_a())}}return{subscribeSidebar:za=>Di(za,3e4),subscribeHeatmap:za=>Di(za,6e4),subscribeSettings:za=>Di(za,6e4),getSnapshot:()=>v,refresh:(za=!0)=>$n(!!za,"manual")}})(),Yc=(function(){var ke=Object.create,Na=Object.defineProperty,v=Object.getOwnPropertyDescriptor,zr=Object.getOwnPropertyNames,en=Object.getPrototypeOf,xn=Object.prototype.hasOwnProperty,kn=(o,f)=>function(){try{return f||(0,o[zr(o)[0]])((f={exports:{}}).exports,f),f.exports}catch(t){throw f=0,t}},on=(o,f,t,l)=>{if(f&&typeof f=="object"||typeof f=="function")for(let m of zr(f))!xn.call(o,m)&&m!==t&&Na(o,m,{get:()=>f[m],enumerable:!(l=v(f,m))||l.enumerable});return o},ci=(o,f,t)=>(t=o!=null?ke(en(o)):{},on(f||!o||!o.__esModule?Na(t,"default",{value:o,enumerable:!0}):t,o)),Ei=kn({"src/vendor/dual-mascot-rig.cjs"(o,f){(function(t,l){const m=l();typeof f=="object"&&f.exports?f.exports=m:(t.__agDualMascotRig=m,t.__agPrismMascotArt=m.mascotArt,typeof window<"u"&&window&&window!==t&&(window.__agPrismMascotArt=m.mascotArt))})(typeof globalThis<"u"?globalThis:window,function(){"use strict";const{max:t,min:l,round:m,abs:k,floor:S,random:O,sin:oe,cos:ce,PI:se}=Math,G=(n,g,p)=>t(g,l(p,n)),Q=Number.isFinite,$=n=>typeof n=="function",ie=(n,g)=>Object.prototype.hasOwnProperty.call(n,g),M=()=>performance.now(),Se=["..############..","..############..","..##o######o##..","..##o######o##..","..############..","################","################","..############..","...#.#....#.#...","...#.#....#.#..."],mt=(n,g)=>{const p=g?{...g}:{};for(const h of n.split(";"))p[h[0]]=h[1]==="r"?h.slice(1):"#"+h.slice(1);return p},me=mt("k9c958c;wfbf8f1;cecdfc6;ga8a194;B5b8fb9;bcfe3ee;rcc4f45;ye8b64a;hrgba(20, 20, 19, 0.20);d9a8e80;D6f8ca6;pef9aa6;n8b5e3c;l6a6158;e78716a;F9e3324;fc9642a;Ye0a23c;Vfff1dc;mrgba(120, 112, 104, 0.55);G7dff9b;trgba(125, 255, 155, 0.38);Nff6bd6;urgba(224, 106, 120, 0.38);Weffff3;Z232120;z756f69;A3d8bff;Ed6e8ff;C2753a8;irgba(80, 150, 255, 0.78);Irgba(80, 150, 255, 0.32);Lff3b30;Hffd6d2;xb3312a;jrgba(255, 80, 60, 0.78);Jrgba(255, 80, 60, 0.32);Pd87e64;Mded6cc;Rff3b4f;ac6d9f7;v788eac;K9b72f2;S3f7f5c"),J={};for(const n of"clawd:1:#d97757;sbf684c;o141413;Od97757;qe8a88e;Qf1cbbb|cat:1:#a83b4d;s7d2230;o141413;kd9a7b0;B6a8fd6;O8a2334;qd98b97;Qf3d5d9|dragon:1:#d7dfef;s95a1c2;o1e1936;Oc6cce6;qbfbde6;Qe2e1f7;Uedf1fc;Ta3a5d6;X818ab2|whale:1:#4e6fff;s3450cf;o141413;O4e6fff;q86a2ff;Qc7d6ff;Ue5f0ff;Ta8cbff;X38bdf8|cowboy:0:#d97757;sbf684c;o141413;H8b5e3c;Ra6744e;hrgba(20, 20, 19, 0.18)|shades:0:#e0896b;sc16f53;o141413;G141413;g6d778a;wffffff;hrgba(20, 20, 19, 0.18)|wizard:0:#9a3344;s6e1c2a;o141413;M5c1724;ye8b64a;bcfe3ee;hrgba(20, 20, 19, 0.18)".split("|")){const[g,p,h]=n.split(":");J[g]=mt(h,p==="1"?me:null)}const de=Object.fromEntries("default:148,228,255;66,133,244;29,78,216;2,132,199|warm:255,220,176;240,163,126;194,89,52;217,119,6|cobalt:148,228,255;66,133,244;29,78,216;2,132,199|iris:218,148,158;174,58,73;98,16,26;132,30,42|amber:253,230,138;242,184,75;180,83,9;245,158,11|mono:236,242,248;148,163,184;51,65,85;100,116,139".split("|").map(n=>{const[g,p]=n.split(":");return[g,p.split(";")]})),Ce="facet-mascot-habitat-css",he="data-facet-mascot-dozing",be=Object.freeze("lamp,lantern,candle,campfire,crystal,starjar,cactus,hourglass,coffee,books,vinyl".split(",")),lt=Object.freeze({lamp:"warm",lantern:"warm",candle:"warm",campfire:"warm",crystal:"prism",starjar:"prism"}),Je=Object.freeze({night:be.slice(0,6),morning:["coffee","cactus","books"],afternoon:["cactus","coffee","books","vinyl","crystal"],evening:["lantern","lamp","starjar","candle","vinyl"]}),we=(n=Date.now(),g=0,p=0)=>{const h=Q(n)?n:Date.now();if(h<p)return"hourglass";const D=new Date(h).getHours(),B=D>=21||D<6?Je.night:D<11?Je.morning:D<17?Je.afternoon:Je.evening;return B[k(S(h/864e5)*7+D+S(Number(g)||0))%B.length]},Ze=(()=>{const n=".ag-v2-habitat-prop",g=n+"[data-habitat-light]",p=n+'[data-habitat-light="warm"]',h=n+'[data-habitat-light="prism"]',D=".facet-mascot-stage",B=D+'[data-facet-scheme="light"]',I=D+"["+he+"] "+g,A=(z,_=0)=>"--ag-prism-hc0:"+de[z][_]+";--ag-prism-hc1:"+de[z][_+1],E=(z,_)=>"rgba(var(--ag-prism-hc"+z+"),"+(_===0?"0":"var(--ag-prism-"+_+")")+")";return n+"{position:absolute;overflow:visible;pointer-events:none!important}"+g+"{--ag-prism-ha0:.32;--ag-prism-ha1:.15;--ag-prism-ha2:.048;--ag-prism-ga0:.26;--ag-prism-ga1:.1;--ag-prism-hd:4.8s}"+g+"::before,"+g+'::after{content:"";position:absolute;left:50%;pointer-events:none!important;z-index:-1;will-change:opacity;animation:ag-prism-hab-breath var(--ag-prism-hd) ease-in-out infinite}'+g+"::before{top:38%;width:48px;height:46px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle closest-side at 50% 50%,"+E(0,"ha0")+" 0%,"+E(0,"ha1")+" 34%,"+E(1,"ha2")+" 62%,"+E(1,0)+" 90%)}"+g+"::after{bottom:-8px;width:58px;height:8px;transform:translateX(-50%);background:radial-gradient(ellipse closest-side at 50% 50%,"+E(0,"ga0")+" 0%,"+E(1,"ga1")+" 44%,"+E(1,0)+" 82%)}"+p+"{"+A("amber")+"}"+n+':is([data-habitat-mode="candle"],[data-habitat-mode="campfire"]){--ag-prism-hd:4.3s}'+h+"{"+A("default")+";--ag-prism-hd:5.2s}"+"cobalt,iris,amber,mono".split(",").map(z=>D+'[data-facet-accent="'+z+'"] '+h+"{"+A(z)+"}"+B+'[data-facet-accent="'+z+'"] '+h+"{"+A(z,2)+"}").join("")+D+'[data-facet-palette="warm"]:not([data-facet-accent="cobalt"],[data-facet-accent="iris"],[data-facet-accent="amber"],[data-facet-accent="mono"]) '+h+"{"+A("warm")+"}"+B+" "+g+"{--ag-prism-ha0:.16;--ag-prism-ha1:.065;--ag-prism-ha2:.02;--ag-prism-ga0:.12;--ag-prism-ga1:.04}"+B+" "+p+"{"+A("amber",2)+"}"+B+" "+h+"{"+A("default",2)+"}@keyframes ag-prism-hab-breath{0%,100%{opacity:.78}50%{opacity:1}}"+I+"::before,"+I+"::after,html[data-ag-cs-win-blur=\"1\"] "+g+"::before,html[data-ag-cs-win-blur=\"1\"] "+g+"::after{animation-play-state:paused}@media (prefers-reduced-motion:reduce){"+g+"::before,"+g+"::after{animation:none!important;opacity:.86}}"})(),Ye=new WeakMap,Pt=n=>{try{n&&($(n.remove)?n.remove():n.parentNode?.removeChild?.(n))}catch{}},jt=n=>{try{return $(n?.getElementById)?n.getElementById(Ce):$(n?.querySelector)?n.querySelector("#"+Ce):null}catch{return null}},Ht=(n,g)=>{if(!n||!$(n.createElement))return null;let p=Ye.get(n);p||(p={toks:new Set,el:null},Ye.set(n,p)),g&&p.toks.add(g);try{const h=jt(n)||(p.el&&p.el.parentNode?p.el:null);if(h)return h.textContent!==Ze&&(h.textContent=Ze),p.el=h;const D=n.createElement("style");return D.id=Ce,D.setAttribute?.("id",Ce),D.setAttribute?.("data-facet-mascot","1"),D.textContent=Ze,(n.head||n.documentElement||n.body)?.appendChild?.(D),p.el=D}catch{return null}},qa=(n,g)=>{if(!n)return;const p=Ye.get(n);p&&g&&p.toks.delete(g),(!p||p.toks.size===0)&&(Pt(p?.el),Pt(jt(n)),Ye.delete(n))},Xa=n=>{const g=n||(typeof document<"u"?document:null);if(!g)return;const p=Ye.get(g);p&&p.toks.clear(),qa(g,null)},Da=(n,g=0,p=0,h=null)=>h?{rows:n,ox:g,oy:p,...h}:{rows:n,ox:g,oy:p};function ja(n,g){const p=t(...n.rows.map(D=>D.length)),h=n.rows.map(D=>D.padEnd(p,".").split("").reverse().join(""));return Da(h,g-(n.ox+p),n.oy,n.grounded?{grounded:!0}:null)}function la(n,g){return{...n,rows:n.rows.map(p=>p.replace(/./g,h=>g[h]||h))}}const ae="c.shadow!w12=2,10,g:12h;w14=1,10,g:14h;w10=3,10,g:10h|c.body!stand=2,0:12#*8;tall=2,-1:12#*9;squash=1,2:.12s./14#*6;squash2=1,4:.12s./14#*4;flat=2,7:12s/12#*2;turnL=2,0:11#s*8;turnR=~turnL;leanR=2,0:.12#*4/12#.*4;leanL=~leanR;peek=2,2:12#*6|c.eyes!open=4,2:o6.o*2;openL=@open,3,2;openR=@open,5,2;half=4,3:o6.o;shut=3,3:oo6.oo;happy=3,2:.o6.o./o.o4.o.o;squint=4,2:o6.o/.o4.o./o6.o;wide=3,2:oo6.oo*2;peekOpen=@open,4,4;peekHalf=@half,4,5;flatEyes=4,8:oo4.oo;blink=3,3:ss6.ss;upL=@open,3,1;up=@open,4,1;upR=@open,5,1|c.mouth!small=6,5:.ss.;yawn=6,5:4s/.ss.|c.legs!stand=2,8:.#.#4.#.#.*2;crouch=2,9:.#.#4.#.#.;tuck=2,8:..#.#..#.#..*2;walkA=2,8:.#.s4.#.s./.#6.#3.;walkB=~walkA;dangle=2,8:.#.#4.#.#./.#.#8.*2;dangle2=~dangle;flailA=2,8:#3.#..#3.#/#10.#;flailB=2,8:..#.#..#.#../4.#..#4.;flailC=2,8:#..#4.#..#/3.#4.#..#|c.clawL!stub=0,5:##*2;front=0,5:ss*2;up=0,-2:##*2/#.;peekGrip=1,7:ss;flatLeft=@peekGrip,0,8;open=0,4:##/.#/##|c.clawR!stub=14,5:##*2;front=14,5:ss*2;up=14,-2:##*2/.#;low=14,8:3#*2;reach1=14,4:3.##/5#;write1=@front,13,6;write2=@front;peekGrip=13,7:ss;flatRight=@peekGrip,14,8;open=14,4:##/#./##;waveOut=14,-1:.##*2/#..|k.ears!stand=2,-1:#10.#/##8.##;nod=@stand,2,0;loaf=@stand,2,2;airplane=0,0:##12.##/3#10.3#;peek=@stand,2,1;flat=1,6:#12.#;twitchL=2,-1:11.#/##8.##;twitchR=~twitchL|k.body!stand=2,1:12#*7;loaf=1,4:.12s./14#*5;stretch=2,0:s11#/12#*2/.11#*2/..10#/12#*2;turnL=2,1:11#s*7;turnR=~turnL;leanR=2,1:.12#*4/12#.*3;leanL=~leanR|k.eyes!loafShut=3,6:oo6.oo;loafHalf=4,6:o6.o|k.paws!none=0,0:;groom1=12,4:ss*2;groom2=@groom1,12,3;cheer=0,2:#14.#*2;up=0,-1:##12.##*2;peekGrip=1,7:ss10.ss;write1=@groom1,13,5;write2=@groom1,14,6;upR=14,0:##*2|k.tail!up=14,3:.s/.#*2/##;sway=14,3:.#*2/s#/#.;curl=14,4:##/.#/s#;loaf=14,6:.#*2/s#;puff=14,2:.#/##*2/s#/#.|d.ears!stand=1,-1:.T12.T./..XT8.TX..;nod=@stand,1,0;loaf=@stand,1,0;airplane=1,-1:T14.T/.XT10.TX.;peek=@stand,1,1;flat=1,6:.T12.T.;twitchL=1,-1:.E12.T./..XT8.TX..;twitchR=~twitchL,1,-1|d.body!stand=2,1:12#*4/3#6U3#/3#6q3#/3#6U3#;squash=1,2:.12s./14#*2/4#6U4#/4#6q4#/4#6U4#;loaf=@squash;stretch=2,0:s11#/12#*2/.11#*2/..3#6U#/3#6q3#/3#6U3#;flat=2,7:12s/12#/3#6U3#;turnL=2,1:11#s*4/##6U3#s/##6q3#s/##6U3#s;turnR=~turnL;leanR=2,1:.12#*4/3#6U3#./3#6q3#./3#6U3#.;leanL=~leanR;peek=2,2:12#*4/3#6U3#/3#6q3#|d.legs!stand=2,8:.##6.##.*2;crouch=2,9:.##6.##.;tuck=2,8:..##4.##..*2;walkA=2,8:.##6.ss./.##9.;walkB=~walkA;dangle=2,8:.##6.##./.##9.*2;dangle2=~dangle;flailA=2,8:##8.##*2;flailB=2,8:..##4.##../3.##..##3.;flailC=2,8:##..##4.##/3.##4.##.|d.paws!none=0,2:X14.X/Xq12.qX/.X12.X.;cheer=0,0:X14.X/Xq12.qX/.XX10.XX.;up=-1,1:XX14.XX/Xqq12.qqX/.XX12.XX.;upR=0,0:14.XX/13.qX/13.X.;groom1=0,2:X14.X/Xq11.ss/.X11.ss;groom2=@groom1,0,1;write1=0,3:X14./Xq11.ss/.X11.ss;write2=0,3:X14./Xq12.ss/.X12.ss;peekGrip=1,7:ss10.ss;tuck=1,4:X12.X*2|d.tail!up=14,4:3.T/..XT/.##./##s.;sway=14,5:3.T/.##T/##s.;curl=14,6:.##T/##s.;loaf=@curl;puff=14,3:3.T/..#T/.##./##s.|w.body!stand=2,1:.10#./12#*4/##8U##/#10U#/.#8U#./..8T..;squash=1,2:..10s../.12#./14#*3/##10U##/.#10U#./..10T..;loaf=2,4:.10s./12#*2/##8U##/#10U#/.10T.;stretch=2,0:.s9#./12#*4/##8U##/#10U#/.#8U#./..8T..;flat=2,7:.10s./12#/#10U#;turnL=2,1:.9#s./11#s*4/#8U##s/10U#s/.8U#s./..8T..;turnR=~turnL;leanR=2,1:..10#/.12#*4/.##8U##/#10U#./.#8U#../..8T..;leanL=1,1:.10#../12#.*4/##8U##./.#10U#/..#8U#./..8T..;peek=2,2:.10#./12#*4/##8T##|w.paws!none=0,6:.s/ss;flap=0,5:ss/.s;cheer=0,4:ss12.ss/.s12.s.;up=@cheer,0,2;upR=14,4:ss/.s;groom1=0,5:.s11.ss/ss11.ss;groom2=@groom1,0,4;write1=@groom1,0,5;write2=0,6:.s12.ss/ss12.ss;peekGrip=1,7:ss10.ss;tuck=1,7:s|w.tail!up=13,1:..#..#/..4#/3.##./..3#./.3#../##s3.;sway=13,2:3.#..#/..4#./..3#../.3#3./##s4.;curl=13,3:..#.#./..3#./.3#../##s3.;loaf=13,5:..#.#./.3#../##s3.;puff=13,0:..#..#/..4#/..3#./.3#../3#3./##s3.|p!dragonFlame0=14,4:.f./YVf/.f.;dragonFlame1=14,3:..fF./.YVfF/VYYfF/.fF..;dragonFlame2=14,3:3.fF./.fYVfF/VYYfF./..fF..;whaleSpout0=5,-3:.B..B./..AA../..BA../..AA..;whaleSpout1=4,-5:.B4.B./B.A..A.B/..AB.BA./3.AA3./3.BA3./3.AA3.;whaleSpout2=3,-5:..B4.B../.A6.A./B3.BB3.B/4.AA4./.B..BA..B./4.AA4.;quill1=15,3:..B/.B./k..;quill2=@quill1,16,4;sheet=12,8:6c/ckk3c/6g;mug=13,4:..4D/3DbwD/D.DbbD/3DbbD/..4D;cloth1=13,2:cw../w3c/.cwc/..c.;cloth2=14,3:..cw/3cw/.cwc/..c.;bowl=12,7:5w/DBwBD/.3D.;bowlEmpty=12,8:D3gD/.3D.;chop1=12,4:3.n/..n./.n../n3.;chop2=12,3:3.n/..n./.n../w3.;fishDish=11,7:.PPsPP./7D/.5D.;fishBone=11,7:.M.M.M./7D/.5D.;envS=12,5:6d/ddwwdd/dwddwd/d4wd/6d;envSOpen=12,4:..dd../.dwwd./6d/d4wd*2/6d;letter=14,1:7d/d5cd/d3gccd/d5cd/d4gcd/d5cd/dggccrd/7d;seed=15,8,g:On/nO;p1=16,7,g:O/l*2;p2=16,6,g:O/l*3;p3=14,5,g:..O../..l../O.l.O/.3l./..l..;p4=14,3,g:..O../O.l.O/.3l./O.l.O/.3l./..l..*2;d1=13,0,g:3.O3./O5.O/.O3.O./7./O5.O/7.*2/3.O3.;d2=13,-2,g:.q3.q./3.q3./q5.q/7./.q3.q./7./3.q3.;wilt1=14,3,g:..q../q.l.q/.3l./q.l.q/.3l./..l..*2;wilt2=14,4,g:q4./.q.q./..ll./.q.l./..ll./..l..;wilt3=15,6,g:Q.Q/.l./Ql./.l.;bfUp=13,-4:B3.B/BB.BB/.BkB./..k..;bfDn=13,-4:5.*2/BBkBB/.BkB.;bfLeftUp=@bfUp,1,-5;bfLeftDn=@bfDn,1,-5;bfRest=7,-3:..B../.BB../..k..;stickUp=14,-9:WW/GG*6;stickLT=9,-9:5.tt/WG3.tt/.GG..tt/..GG.tt/3.GGtt/4.GGt/5.GG;stickRT=~stickLT,14,-9;sirenDim=5,-4:..LL../.4x.*2/6l;sirenL=5,-4:..Lx../.HLxx./.LLxx./6l;sirenF=5,-4:..HH../.LHHL./.4L./6l;sirenR=~sirenL;beamL=-1,-7:J5./.j4./..j3./6./J3j../6./.Jjj..;beamF=4,-7:J..JJ..J/.j.jj.j.;micStand=1,4,g:6.ZZ6./6.Zz6./6.ZZ6./6.Z7.*2/5.4Z5.;micSink1=1,6,g:6.ZZ6./6.Zz6./6.ZZ6./5.4Z5.;micSink2=1,8,g:6.ZZ6./5.4Z5.;smoke=6,-4:.m./mm./.mm/.m.;iceCrystal=5,-6:..av../.aavv./3a3v/.aavv./..av..;iceCrystalHi=@iceCrystal,5,-7;laser0=16,7,g:.p./pRp/.p.;laser1=18,8,g:.R./RpR;laser2=15,8,g:pRp/.R.;blueprint=12,2:7B/B4EBB/BE3BEB/B4EBB/BE3BEB/7B;headband=1,1:.12L.L/..10H..L;goalFlame0=4,-7,g:3.Y3./..fYf../.FfYfF./FfYVYfF;goalFlame1=4,-7,g:..Y4./.fYf..Y/FfYVYf./.FfYfF.;goggles=3,0:gAAg..gAAg/gEAg..gEAg;iceCrystalSpin=6,-7:.av./aavv*2/.av.;flag0=14,-6:l4A./lAAyA./l4A./l5.*4;flag1=14,-6:l..3A/lAAyAA/l3A../l5.*4;shadesProp=3,2:4Z..4Z/ZEZZ..ZEZZ;surfboard=1,8,g:..10A../.A10EA.;waveSplash0=-3,6,g:..E./E.A./.AA.;waveSplash1=-3,6,g:E3./.EA./AA..;cloudBig=12,2:..3w../.w3Ew./5wbw/.5b.;cloudMid=13,3:.3w./wEEbw/.3b.;cubeGlow=13,3:.y.y./A3EA/AEyEA/5A;hourglass0=13,1:5n/.byb./..y../.b.b./5n;hourglass1=13,1:5n/.b.b./..y../.byb./5n;pocketWatch=12,4:..y../.ywy./ywnwy/.3y.;micHand=13,2:.ZZ./ZwZZ/.gg./..g.*2;spotlight=5,-9:..VV../.VyyV./V.yy.V;book0=12,4:5B/B3wB/BwgwB/B3wB/5B;book1=12,4:BB.BB/BwBwB/BwgwB/BwBwB/BB.BB;bulbOff=5,-8:..gg../.g..g.*2/..cc..;bulbOn=5,-9:y.yy.y/.yVVy./y4Vy/..yy../..cc..;hotCup0=12,3:.m..m./m..m../5D./D3nDD/D3nD./.3D..;hotCup1=12,3:m..m../.m..m./5D./D3nDD/D3nD./.3D..;donut0=12,4:.3p./pywpp/pp.pn/5n/.3n.;donut1=12,4:.pp../pyw../pp.pn/5n/.3n.;habCactus=0,0,g:3.P3./..lGl../l.lGl../lGlGl.l/..lGlGl/.5n./..3n..;habLamp=0,0,g:3.yy3./..lYYl../.lYVVYl./.l4Vl./..yVVy../3.zy3./3.z4./..zzy3./.l4zl.;habLantern=0,0,g:3.kk3./..k..k../..4y../.l.VV.l./.lbVVbl./.lbYYbl./.l.ff.l./..4y../.nyYYyn./.6n.;habCandle=0,0,g:3.V4./..YV4./..fVf3./..3w3./..wcc3./..wcw3./..wcc.yy/.5y.y/..nyyn..;habCampfire=0,0,g:5.V../3.Y4./..fVY3./.fYVVf../.FfVYFf./.nnFFnn./z6ez/.z4lz.;habCrystal=0,0,g:4.E3./3.EAK../.E.EAK../.AKAAK.E/.AKCAKAK/.CKCCKKC/.z3ZKKz/3Zz4Z/.6Z.;habStarjar=0,0,g:3.nn3./..bnnb../.bEIIEb./.bIVVIb./.bIAEKb./.b.EV.b./.bIiiIb./.bbEEbb./..4b..;habHourglass=0,0,g:.5n./.nbybn./..byb../3.y3./..byb../.nbybn./.5n.;habCoffee=0,0,g:..m.m3./3.m.m../..m.m3./.w3nw../.wccwcww/.wccwc.w/.wccwcww/.g4wg.;habBooks=0,0,g:..rryrr./..r3wr./.BBy4B/.B4wB./4SyySS/S6cS/8S;habVinyl=0,0,g:6.kk/..4Zk./.ZZrrZk./.ZZyZZg./.6Z./8n/3nkkyyn|s!heart=5,-7:.r.r./5r/.3r./..r..;spark=5,-8:..y..*2/5y/..y..*2;z1=10,-6:4k/..k./.k../4k;z2=12,-9:3k/.k./3k;vein=5,-7:.r.r./rr.rr/5./rr.rr/.r.r.;bang=6,-8:.r.*3/3./.r.;q=5,-9:.3k./k3.k/3.k./..k../5./..k..;note=5,-8:..kk./..k.k/..k../3k../kk3.;sweat=13,-4:.B./BbB*2/.B.;tilde=5,-7:.k3./k.k.k/3.k.;dozeZ0=@z2,12,-3;dozeZ1=@z1,13,-7;dozeZ2=14,-12:5k/3.k./..k../.k3./5k;fireSpark0=5,-8:..Y../f3.V/..f..;fireSpark1=5,-9:.V..f/..Y../f4.;fireSpark2=5,-8:f..Y./4.V/.f3.;sleepBubble0=12,4:.b./bEb/.b.;sleepBubble1=12,3:.bb./bEwb/bEEb/.bb.|m!cowboy=0,-2:5.6H5./3.10H3./..12R../..12#../..##o6#o##../16#/..12#../3.#.#4.#.#3.;shades=0,0:..12#../..4Gg##g4G../..12G../16#/..12#../3.#.#4.#.#3.;wizard=0,-3:7.MM7./6.MyMM6./5.6M5./..12M../..12#../..##o6#o##../16#/..12#../3.#.#4.#.#3.|ma.cowboy!trick=0,-2:4.6H6./..10H4./.12R3./..12#../..##o6#o##../16#/..12#../..#..#4.#..#..|ma.shades!trick=0,0:..12#../..GwGGw##GwGGw../..12G../16#/..12#../3.#.#4.#.#3.|ma.wizard!trick=0,-3:5.y10./4.yMyMM7./5.6M5./..12M../..12#../..##o6#o##../16#/..12#y./3.#.#4.#.#.y.";function At(n){const g={c:{},k:{},d:{},w:{},p:{},s:{},m:{},ma:{}};for(const p of n.split("|")){const h=p.indexOf("!"),D=p.slice(0,h).split("."),B={};for(const I of p.slice(h+1).split(";")){const A=I.indexOf("="),E=I.slice(0,A),z=I.slice(A+1),_=z[0];if(_==="@"||_==="~"){const[te,$e,Te]=z.slice(1).split(","),N=_==="~"?ja(B[te],16):B[te];B[E]=$e!==void 0?{...N,ox:+$e,oy:+Te}:_==="~"?N:{...N};continue}const Y=z.indexOf(":"),[ue,ne,Z]=z.slice(0,Y).split(","),q=z.slice(Y+1),ye=[];if(q)for(const te of q.split("/")){const $e=te.indexOf("*"),Te=$e>=0?te.slice(0,$e):te,N=$e>=0?+te.slice($e+1):1,ve=Te.replace(/(\d+)(.)/g,(tt,dt,Re)=>Re.repeat(+dt));for(let tt=0;tt<N;tt++)ye.push(ve)}B[E]=Z==="g"?{ox:+ue,oy:+ne,grounded:!0,rows:ye}:{ox:+ue,oy:+ne,rows:ye}}D.length===1?g[D[0]]=B:g[D[0]][D[1]]=B}return g}const Be=At(ae),et=Be.c,ca={shadow:et.shadow,...Be.k,mouth:et.mouth,legs:et.legs};ca.body.squash=et.body.squash,ca.body.flat=et.body.flat,ca.body.peek=et.body.peek;for(const[n,g]of Object.entries(et.eyes))n!=="peekHalf"&&(ca.eyes[n]=n==="peekOpen"||n==="flatEyes"?g:{...g,oy:g.oy+1});const zt={shadow:et.shadow,...Be.d,eyes:ca.eyes,mouth:et.mouth},lr={shadow:et.shadow,...Be.w,ears:{},legs:{},eyes:{...ca.eyes,loafShut:{...ca.eyes.loafShut,oy:5},loafHalf:{...ca.eyes.loafHalf,oy:5}},mouth:et.mouth},Ot=Be.p,ze=Be.s,it=Be.m,Sa=Be.ma;for(const n of["cowboy","shades","wizard"]){const g=it[n];Sa[n].walkB={ox:g.ox,oy:g.oy,rows:[...g.rows.slice(0,-1),"..s#.#....#.#s.."]}}["stickUp","stickLT","stickRT"].forEach(n=>{Ot[n+"M"]=la(ja(Ot[n],16),{G:"N",t:"u"})}),Ot.beamR=ja(Ot.beamL,16),["sirenDim","sirenL","sirenF","sirenR","beamL","beamR","beamF"].forEach(n=>{Ot[n+"B"]=la(Ot[n],{L:"A",H:"E",x:"C",j:"i",J:"I"})}),(()=>{const n=new Set;for(let A=0;A<=7;A++)for(let E=2;E<=13;E++)n.add(`${E},${A}`);for(let A=5;A<=6;A++)[0,1,14,15].forEach(E=>n.add(`${E},${A}`));for(let A=8;A<=9;A++)[3,5,10,12].forEach(E=>n.add(`${E},${A}`));const g=(A,E)=>E<=9&&!n.has(`${A},${E}`)&&[-1,0,1].some(z=>[-1,0,1].some(_=>n.has(`${A+z},${E+_}`))),p=-3,h=22,D=[[[-1,15,3,3,1],[3,2,3,3,0],[7,10,2,3,-1.5],[11,4,3,3,0],[16,14,3,3,-.5]],[[-1,14,3,3,1.5],[3,3,3,3,0],[7,11,3,2,-2],[11,3,3,3,0],[16,15,3,3,-1]]],B=A=>A>=2&&A<=13?0:A>=0&&A<=15?5:8,I=(A,E)=>{const z=D[E%2].map(([Z,q,ye,te,$e],Te)=>{const N=B(Z);return{cx:Z,by:N,ty:N-m(q*A),sl:ye,sr:te,h:q,sw:$e+2.4*oe(E*se/2+Te*1.3)}}),_=(Z,q)=>t(-1,...z.map(({cx:ye,by:te,ty:$e,sl:Te,sr:N,sw:ve})=>{const tt=t(0,l(1,(te-q)/t(1,te-$e))),dt=ye+ve*tt*tt;return q-$e-(Z<dt?Te:N)*k(Z-dt)})),Y=new Set;z.forEach(({cx:Z,ty:q,h:ye,sw:te},$e)=>{$e%3===E%3&&ye*A>=4&&Y.add(`${m(Z+te+($e%2?1:-1))},${q-2}`)});let ue=0;for(let Z=-16;Z<=9;Z++)for(let q=0;q<h;q++)(_(p+q,Z)>=0||Y.has(`${p+q},${Z}`))&&(ue=l(ue,Z));const ne=[];for(let Z=ue-1;Z<=9;Z++)ne.push(Array.from({length:h},(q,ye)=>{const te=p+ye;if(n.has(`${te},${Z}`))return".";if(g(te,Z))return"V";if(Y.has(`${te},${Z}`))return"f";const $e=_(te,Z);return $e<0?".":$e<1?"F":$e<4?"f":"Y"}).join(""));return Da(ne,p,ue-1,{grounded:!0})};[[1,.35],[2,.7],[3,1.05]].forEach(([A,E])=>{for(let z=0;z<4;z++)Ot["fire"+A+z]=I(E,z)})})();const Ua=new WeakSet,Ba=new WeakSet;Object.values(Ot).forEach(n=>Ua.add(n)),Object.values(ze).forEach(n=>{Ua.add(n),Ba.add(n)});const St=new WeakMap;function U(n,g,p){if(!n||!g&&!p)return n;let h=St.get(n);h||(h=new Map,St.set(n,h));const D=g+","+p;let B=h.get(D);return B||(B={...n,ox:n.ox+g,oy:n.oy+p},h.set(D,B),Ua.has(n)&&Ua.add(B),Ba.has(n)&&Ba.add(B)),B}function pe(){const n=Array.from({length:10},()=>Array(16).fill(".")),g=p=>{p.rows.forEach((h,D)=>{for(let B=0;B<h.length;B++){const I=h[B];if(I!=="."&&I!==" "){const A=p.ox+B,E=p.oy+D;E>=0&&E<10&&A>=0&&A<16&&(n[E][A]=I)}}})};return g(et.legs.stand),g(et.body.stand),g(et.eyes.open),g(et.clawL.stub),g(et.clawR.stub),n.map(p=>p.join(""))}function Oe(n,g,p,h,D,B,I=null){let A="";for(const E of B)if(!(!E||!E.rows||!E.rows.length))for(let z=0;z<E.rows.length;z++){const _=E.rows[z],Y=(p+E.oy+z)*h,ue=E.oy+z;for(let ne=0;ne<_.length;ne++){const Z=_[ne];if(Z==="."||Z===" ")continue;const q=E.ox+ne,ye=I?I(Z,q,ue,D):D[Z];if(!ye)continue;let te=1;for(;ne+te<_.length;){const $e=_[ne+te];if($e==="."||$e===" "||(I?I($e,q+te,ue,D):D[$e])!==ye)break;te++}ye!==A&&(n.fillStyle=A=ye),n.fillRect((g+q)*h,Y,h*te,h),ne+=te-1}}}function Ft(n){let g=1/0,p=1/0,h=-1/0,D=-1/0;for(const E of n)!E||!E.rows||E.rows.forEach((z,_)=>{for(let Y=0;Y<z.length;Y++){const ue=z[Y];if(ue==="."||ue===" ")continue;const ne=E.ox+Y,Z=E.oy+_;ne<g&&(g=ne),ne>h&&(h=ne),Z<p&&(p=Z),Z>D&&(D=Z)}});if(g===1/0)return null;const B=h-g+1,I=D-p+1,A=Array.from({length:I},()=>Array(B).fill("."));for(const E of n)!E||!E.rows||E.rows.forEach((z,_)=>{for(let Y=0;Y<z.length;Y++){const ue=z[Y];ue==="."||ue===" "||(A[E.oy+_-p][E.ox+Y-g]=ue)}});return{g:A,minX:g,minY:p,W:B,H:I}}function ot(n,g,p,h){const D=n.length;if(!g||D<3)return new Set;const B=(D-1)/2,I=[];for(let z=0;z<D;z++){const _=n[z],Y=!/[^.]/.test(_),ue=!Y&&/^[#.]+$/.test(_),ne=z>0&&n[z-1]===_||z<D-1&&n[z+1]===_;let Z=k(z-B)+(ue?0:ne?2:20);Y&&(Z+=40),h&&z>=D-h&&(Z+=30),(z===0||z===D-1)&&(Z+=8),I.push({i:z,score:Z,pure:ue})}I.sort((z,_)=>z.score-_.score||z.i-_.i);const A=new Set,E=l(g,D-2);for(const z of I){if(A.size>=E)break;if(p&&!z.pure){const _=Y=>Y>=0&&Y<D&&!A.has(Y)&&n[Y]===n[z.i];if(!_(z.i-1)&&!_(z.i+1))continue}A.add(z.i)}for(const z of I){if(A.size>=E)break;A.add(z.i)}return A}function Ne(n,g,p){const h=[];for(let D=0;D<n;D++)g.has(D)||(h.push(D),p.has(D)&&h.push(D));return h}function _e(n,g,p){const h=Ft(n);if(!h)return null;const{g:D,minX:B,minY:I,W:A,H:E}=h,z=D.map(dt=>dt.join("")),_=Array.from({length:A},(dt,Re)=>D.map(Bt=>Bt[Re]).join("")),Y=t(-(A-2),m(g||0)),ue=t(-(E-2),m(p||0)),ne=ot(_,k(Y),Y<0,0),Z=ot(z,k(ue),ue<0,2),q=Ne(A,Y<0?ne:new Set,Y>0?ne:new Set),ye=Ne(E,ue<0?Z:new Set,ue>0?Z:new Set),te=q.length,$e=ye.length,Te=B+m((A-te)/2),N=I+(E-$e),ve=ye.map(dt=>q.map(Re=>D[dt][Re]).join("")),tt=(dt,Re,Bt)=>{for(let va=Re;va<Bt;va++){const Ra=dt.indexOf(va);if(Ra>=0)return Ra}return dt.length};return{layer:{rows:ve,ox:Te,oy:N},shiftX:dt=>{const Re=G(dt-B,0,A-1);return Te+tt(q,Re,A)-(B+Re)},shiftY:dt=>{if(dt>I+E-1)return 0;const Re=t(0,dt-I);return N+tt(ye,Re,E)-(I+Re)}}}const ht=400,ka=new WeakMap;function ft(n){let g="";for(let p=0;p<n.length;p++){const h=n[p];if(!h)continue;let D=ka.get(h);D===void 0&&(D=Array.isArray(h.rows)?`${h.ox||0},${h.oy||0},${h.grounded?1:0}:${h.rows.join("/")}`:String(p),ka.set(h,D)),g+=(g?"|":"")+D}return g}function qt(n,g,p,h,D,B,I,A={}){const E=A.ctx||n._ctx||(n._ctx=n.getContext("2d"));if(!E)return;const z=n.width/g,_=n.height/g;E.setTransform(g,0,0,g,0,0),E.clearRect(0,0,z,_),E.imageSmoothingEnabled=!1;const Y=!!A.mirror,ue=m(Number(A.tyPx||0)/D)*D,ne=Number(A.rotDeg||0),Z=A.clipBottomY,q=A.sqW!==void 0?m(A.sqW):m(16*(Number(A.sxScale||1)-1)),ye=A.sqH!==void 0?m(A.sqH):m(10*(Number(A.syScale||1)-1)),te=(p+8)*D,$e=(h+10)*D,Te=[],N=[],ve=[];for(const Re of I)Re&&(Re.grounded?Te.push(Re):Ua.has(Re)?ve.push(Re):N.push(Re));let tt;if((q||ye)&&N.length){const Re=_e(N,q,ye);if(Re){tt=[Re.layer];for(const Bt of ve){const va=t(1,...Bt.rows.map($r=>$r.length)),Ra=m((Re.shiftX(Bt.ox)+Re.shiftX(Bt.ox+va-1))/2),Qa=Re.shiftY(Bt.oy+Bt.rows.length-1);tt.push(U(Bt,Ra,Qa))}}}tt||(tt=[...N,...ve]),E.save(),typeof Z=="number"&&$(E.clip)&&(E.beginPath(),$(E.rect)?E.rect(0,0,z,Z):(E.moveTo(0,0),E.lineTo(z,0),E.lineTo(z,Z),E.lineTo(0,Z),E.closePath()),E.clip()),Te.length&&(E.save(),Y&&(E.translate(te,0),E.scale(-1,1),E.translate(-te,0)),Oe(E,p,h,D,B,Te),E.restore());const dt=Re=>{if(Re.save(),Re.translate(0,ue),Y){const Bt=[],va=[];for(const Ra of tt)(Ba.has(Ra)?va:Bt).push(Ra);if(Re.save(),Re.translate(te,0),Re.scale(-1,1),Re.translate(-te,0),Oe(Re,p,h,D,B,Bt,A.colorResolver||null),$(A.overlayPainter)&&A.overlayPainter(Re,p,h,D),Re.restore(),va.length){const Ra=va.map(Qa=>({...Qa,ox:16-(Qa.ox+t(1,...Qa.rows.map($r=>$r.length)))}));Oe(Re,p,h,D,B,Ra,A.colorResolver||null)}}else Oe(Re,p,h,D,B,tt,A.colorResolver||null),$(A.overlayPainter)&&A.overlayPainter(Re,p,h,D);$(A.rimPainter)&&A.rimPainter(Re,z,p,h,D),Re.restore()};if(!ne)dt(E);else{const Re=Qa=>{Qa.translate(te,$e),Qa.rotate(ne*se/180),Qa.translate(-te,-$e)};let Bt=n.__agRotOff;const va=n.ownerDocument;!Bt&&va&&$(va.createElement)&&(Bt=n.__agRotOff=va.createElement("canvas"));const Ra=Bt?Bt._ctx||(Bt._ctx=Bt.getContext("2d")):null;Ra?((Bt.width!==n.width||Bt.height!==n.height)&&(Bt.width=n.width,Bt.height=n.height),Ra.setTransform(g,0,0,g,0,0),Ra.clearRect(0,0,z,_),Ra.imageSmoothingEnabled=!1,dt(Ra),E.imageSmoothingEnabled=!1,Re(E),E.drawImage(Bt,0,0,z,_)):(Re(E),dt(E))}E.restore()}const Wa=new Set(["idle","walk","lookNod","readAlong","gaze"]),tn=new Set(["idle","lookNod","readAlong","gaze"]),wr=new Set(["siren","onFire","cheerSticks","peek","flat","rickroll","carry","whaleSpout","slashGoal","slashBoost","slashSchedule","slashGrill","slashLearnBulb"]),rr=new Set([ze.sweat,ze.z1,ze.z2,ze.dozeZ0,ze.dozeZ1,ze.dozeZ2,ze.sleepBubble0,ze.sleepBubble1]),le=10,ct=[[5,"seed"],[9,"p1"],[13,"p2"],[17,"p3"],[23,"p4"],[27,"wilt1"],[31,"wilt2"]],We=[[5,"seed"],[9,"p1"],[13,"p2"],[17,"p3"],[23,"p4"]],Mt=(n,g,p)=>{for(const[h,D]of n)if(g<h)return D;return p},ma="flat:sh=w14,b=flat,e=flatEyes,l=~,C:L=flatLeft,C:R=flatRight,K:a=flat,K:w=~,K:t=curl|dangle:sh=~,e=wide,l=dangle/flailA/dangle2/flailB~4,C:b=turnL/turnR~f,C:L=up,C:R=up,K:a=airplane,K:t=puff|write:l=crouch,z=1,1=sheet,2=quill1/quill2~f,C:b=stand/turnR~f,C:R=write1/write2~f,K:a=stand/nod~f,K:w=write1/write2~f,K:t=sway/curl~f|happy:e=happy,C:b=squash/stand~f,C:l=crouch/stand~f,C:L=up,C:R=up,K:a=nod/stand~f,K:w=cheer,K:t=up/puff~f|pet:e=happy,C:b=squash/stand~f,C:l=crouch/stand~f,C:L=up,C:R=up,K:a=nod/stand~f,K:w=cheer,K:t=up/puff~f|jiggle:l=flailA/flailB/flailC~3,e=happy,C:L=up,C:R=up,K:a=stand,K:t=puff|peek:z=1,N:l=crouch,e=open/open/open/half~4,C:L=front,C:R=front,K:t=curl,W:e=peekOpen/peekOpen/peekOpen/loafHalf~4,W:w=tuck,W:t=loaf|angry:b=squash/stand~f,l=walkA/walkB~f,C:e=squint,K:a=airplane,K:e=wide,K:t=puff|groom:K:a=nod,K:e=shut,K:w=groom1/groom2~f|tilt:b=turnL,e=half,K:a=nod,K:t=curl|wow:e=wide,C:b=tall,C:L=up,C:R=up,K:a=stand,K:w=up,K:t=puff|sulk:b=turnL,e=squint/shut~c,l=tuck,y=vein,C:L=front,C:R=front,K:a=airplane,K:t=curl|polish:b=turnR,e=open/open/happy/open~4,1=mug,2=cloth1/cloth2~c,C:R=front,K:a=stand|chaseDot:S:a=airplane,S:b=squash/stretch~c,S:e=wide,S:l=walkA/stand~c,S:t=puff,S:1=laser0/laser1/laser2~l,S:y=spark|stretch:e=shut,y=tilde,C:b=tall,C:l=stand,C:L=up,C:R=up,K:a=stand,K:b=stretch,K:t=puff|spinHop:b=turnR/stand/turnL/squash~4,e=open/open/open/happy~4,l=tuck/tuck/tuck/crouch~4,K:t=puff|cheerSticks:b=squash/stand~f,l=crouch/stand~f,e=happy,1=stickLT/stickUp/stickRT/stickUp~4,2=stickRTM/stickUpM/stickLTM/stickUpM~4,y=note,C:L=up,C:R=up,K:a=stand/nod~c,K:w=up,K:t=puff|chatGreet:b=stand/squash~c,e=happy,y=heart/note~c,C:L=up/stub~c,K:a=nod,K:t=up/puff~c|balance:e=wide,C:L=open,C:R=open,K:a=airplane,K:w=cheer,K:t=puff|worry:e=half/squint~c,l=tuck,y=sweat,C:L=front,C:R=front,K:a=airplane,K:t=curl|salute:e=happy,y=spark,C:R=up,K:a=stand,K:w=upR,K:t=up|carry:C:e=up,C:L=open,C:R=open|eat:C:b=stand/squash~23-,K:b=stand/squash~21-,C:l=stand/crouch~23-,K:l=stand/crouch~21-,C:e=half/open~c,C:e=happy/~23-,K:e=happy/half~21-,C:1=bowlEmpty/bowl~21-,K:1=bowlEmpty/bowl~19-,2=chop2/chop1~c,C:2=~/~21-,K:2=~/~19-,C:Y=heart/~23-,K:Y=heart/~21-,K:a=nod|eatFish:b=stand/squash~21-,l=stand/crouch~21-,C:e=half,K:e=half/open~c,e=happy/~21-,1=fishBone/fishDish~19-,Y=heart/~21-,K:a=stand/nod~21-,K:t=sway/up~c|catStretch:S:a=loaf/nod~18-,S:b=loaf/stretch~18-,S:e=loafHalf/shut~18-,S:l=~/~18-,S:t=loaf/up~18-,S:Y=z1/tilde~18-|dragonFlame:b=turnR,e=happy/happy/happy/happy/squint/squint~l,m=small,1=dragonFlame0/dragonFlame1/dragonFlame2~l,y=fireSpark0/fireSpark1/fireSpark2~l,K:a=airplane,K:w=up/cheer~c,K:t=puff,C:L=up,C:R=front|whaleSpout:b=squash/stand~c,N:l=crouch/stand~c,W:l=~,e=happy,1=whaleSpout0/whaleSpout1/whaleSpout2~l,K:a=nod/stand~c,K:w=cheer/up~c,K:t=puff,C:L=up,C:R=up|letter:b=turnR,e=open,e=half/~10-19,e=happy/~19-,1=envS/letter~0-6,1=envSOpen/~6-11,Y=heart/~19-,K:a=nod|rickroll:b=leanR/squash/leanL/stand~4,e=happy/open~c,1=micStand/micSink1~0-31,1=micSink2/~34-,y=note,K:a=stand/nod~c,K:w=cheer,C:L=up/stub~c,C:R=stub/up~c|readAlong:e=open/open/half/half~l,e=open/~0-2,e=open/~14-,z=0/0/1/1~l,z=0/~0-2,z=0/~14-,N:l=stand/stand/crouch/crouch~l,N:l=stand/~0-2,N:l=stand/~14-,C:y=note|yawn:e=half,e=shut/~2-9,m=small/~0-2,m=yawn/~2-9,y=tilde/~4-9,K:a=nod/~0-9,K:t=puff/~2-9,K:t=curl/~9-,C:b=tall/~2-9,C:L=up/~2-9,C:R=up/~2-9|wave:e=happy,K:a=nod,K:w=upR/upR/none/none~l,K:w=none/~12-,K:y=note,C:R=up/up/waveOut/waveOut~l,C:R=stub/~12-,C:y=note/heart~0-12|slashPlan:b=turnR,1=blueprint,e=happy/open~14-,z=1/~8-11,l=crouch/~8-11,y=spark/note~14-,K:a=nod,K:w=write1,K:t=sway,C:R=front|slashGoal:0=goalFlame1/goalFlame0~c,b=squash/stand~0-8,l=crouch/stand~0-8,e=happy/squint~14-,1=headband,y=spark,K:a=nod/stand~0-8,K:w=cheer/up~0-8,K:t=puff,C:L=front/up~0-8,C:R=front/up~0-8|slashBoost:e=wide,1=goggles,2=iceCrystal/iceCrystalSpin/iceCrystalHi/iceCrystalSpin~4,y=spark,K:a=stand,K:w=up,K:t=puff,C:L=up,C:R=up|slashTeam:e=happy,1=flag0/flag1~c,y=spark,C:R=up,K:a=stand,K:w=upR,K:t=puff|slashBrowser:0=waveSplash1/waveSplash0~c,b=leanR/turnR~c,1=shadesProp,2=surfboard,y=spark,K:a=airplane,K:t=puff|slashCompact:b=squash/leanR~c,b=stand/~16-,l=crouch/stand~c,l=stand/~16-,e=happy/squint~16-,1=cloudBig/cubeGlow~0-9,1=cloudMid/~9-16,y=spark/~16-,K:a=stand/nod~16-,K:w=up/cheer~16-,K:t=puff/sway~16-,C:L=up/front~16-,C:R=up/front~16-|slashSchedule:1=hourglass1/hourglass0~c,2=pocketWatch,e=half/open~c,e=happy/~10-14,z=1/~10-14,l=crouch/~10-14,y=note,K:a=nod,K:t=sway,C:R=front|slashGrill:e=squint,1=spotlight,2=micHand,y=q,C:R=front,K:a=nod,K:w=write1,K:t=curl|slashLearnBook:e=half/open~c,1=book0/book1~c,y=note,C:R=front,K:a=nod,K:w=write1,K:t=sway|slashLearnBulb:1=bulbOn/bulbOff~9-,e=happy/half~9-,y=spark/q~9-,K:a=stand/nod~9-,K:t=puff/curl~9-,C:R=up/~9-|nightSip:e=half/happy~c,1=hotCup0/hotCup1~c,y=tilde,C:R=front,K:a=nod,K:t=curl|feedCoffee:e=happy,1=hotCup0/hotCup1~c,y=heart,C:R=front,K:a=nod/stand~f,K:t=up/puff~f|feedDonut:b=squash/stand~c,l=crouch/stand~c,e=happy,1=donut0/donut1~0-10,y=heart,K:a=nod/stand~c,K:t=up/puff~c,C:R=front",La={0:"backProp",sh:"shadow",b:"body",e:"eyes",l:"legs",L:"clawL",R:"clawR",a:"ears",w:"paws",t:"tail",m:"mouth",1:"prop1",2:"prop2",y:"extraSym",Y:"forceSym",z:"sink"},Fa=Object.create(null);for(const n of ma.split("|")){const g=n.indexOf(":");Fa[n.slice(0,g)]=n.slice(g+1).split(",").map(p=>{let h="",D=p;D[1]===":"&&(h=D[0],D=D.slice(2));const B=D.indexOf("="),I=La[D.slice(0,B)],A=D.slice(B+1);if(A==="~")return[h,I,0,null];const E=A.lastIndexOf("~");if(E>=0){const z=A.slice(E+1),_=A.slice(0,E).split("/").map(ue=>ue==="~"?null:ue),Y=z.indexOf("-");return[h,I,Y>=0?[+z.slice(0,Y),z.slice(Y+1)?+z.slice(Y+1):1e9]:z,_]}return[h,I,0,I==="sink"?+A:A]})}function pa(n,g,p){for(const[h,D,B,I]of g){if(h&&(h==="C"?p.isFelineRig:h==="K"?!p.isFelineRig:h==="S"?!p.isCat:h==="W"?!p.isWhale:p.isWhale))continue;let A=I;B&&(Array.isArray(B)?A=I[p.lt>=B[0]&&p.lt<B[1]?0:1]:B==="f"?A=I[p.frameMod?0:1]:B==="c"?A=I[p.clipMod?0:1]:B==="4"?A=I[p.phase4]:B==="3"?A=I[p.tickIdx%3]:B==="l"&&(A=I[p.lt%I.length]),A==="")||(D==="extraSym"?p.sym||(n.extraSym=A):D==="forceSym"?n.extraSym=A:n[D]=D==="sink"&&A!==null?+A:A)}}const Ia={idle:null,squash(n,{isFelineRig:g,isWhale:p,p:h}){n.shadow="w14",n.body="squash",n.legs=p?null:"crouch",g?(n.ears="nod",n.eyes="half",p&&(n.paws="tuck")):n.eyes=U(h.eyes.squint,0,1)},loaf(n,{isCat:g,isWhale:p,poseKey:h,tickIdx:D}){!g&&!p||(n.shadow="w14",n.ears="loaf",n.body="loaf",n.legs=null,p&&(n.paws="tuck"),n.eyes="loafShut",n.tail=h==="sleep"||p||S(D/4)%2?"loaf":"curl")},sleep(n,g){g.isCat||g.isWhale?Ia.loaf(n,g):g.isDragon?(n.shadow="w14",n.body="squash",n.ears="loaf",n.eyes="shut",n.legs="tuck",n.paws="tuck",n.tail="curl"):(n.body="squash",n.eyes="shut",n.legs="tuck")},walk(n,{isCat:g,isDragon:p,isWhale:h,tickIdx:D,opts:B}){const I=S(D/2)%4;if(h){n.legs=null,I%2===0&&(n.sink=-1),n.body=B.dir==="left"?"turnL":"turnR",n.paws=I<2?"flap":"none",n.tail=I<2?"puff":"sway";return}n.legs=["walkA","stand","walkB","stand"][I],I%2===0&&(n.sink=1),g?n.tail=I<2?"up":"sway":p?(n.body=B.dir==="left"?"turnL":"turnR",n.paws=I%2===0?"cheer":"none",n.tail=I<2?"up":"sway"):n.body=B.dir==="left"?"turnL":"turnR"},plant(n,{isFelineRig:g,lt:p,sym:h,p:D}){n.legs=p<8?"crouch":"stand",g?(n.ears="nod",n.body=p<8?"squash":"stand",n.eyes=p>=16&&p<=24?"happy":"open",n.prop1=Mt(We,p,"wilt2"),n.prop2=p>=17&&p<21?"d1":null):(n.body=p<8?"squash2":"stand",n.clawR=p<8?"low":"stub",n.eyes=p<8?U(D.eyes.open,0,3):p>=16&&p<=24?"happy":p>24?"half":"open",n.prop1=Mt(ct,p,"wilt3"),n.prop2=p>=17&&p<21?"d1":p>=21&&p<23?"d2":null,n.extraSym=p>28?ze.sweat:h)},butterfly(n,{isFelineRig:g,lt:p,clipMod:h,sym:D}){const B=p%16>=8,I=p>=24&&p<=30;n.eyes=I?"happy":B?"openL":"openR",n.prop1=I?"bfRest":B?h?"bfLeftUp":"bfLeftDn":h?"bfUp":"bfDn",n.extraSym=I?ze.spark:D,g?(n.ears=I?"nod":"stand",n.tail=h?"sway":"puff"):n.clawR=p%10<5?"reach1":"stub"},onFire(n,{lt:g}){const p=g>=30;n.backProp=p?null:"fire"+(g<5?1:g<10?2:3)+g%4,n.prop1="mug",n.eyes="open",n.extraSym=p?Ot.smoke:ze["fireSpark"+g%3]},siren(n,{isFelineRig:g,lt:p,clipMod:h}){const D=S(p/6)%2?"B":"",B=p%4,I=["beamL","beamF","beamR",null][B];n.body=h?"squash":"stand",n.eyes="wide",n.prop1=["sirenL","sirenF","sirenR","sirenDim"][B]+D,n.prop2=I?I+D:null,n.extraSym=h?ze.bang:ze.sweat,g&&(n.ears="airplane")},lookNod(n,{isFelineRig:g,lt:p,opts:h,sym:D}){const B=h.dir==="left",I=Number(h.clipParam??(g?9:5)),A=p>=I&&p<I+2;n.body=B?"turnL":"turnR",n.eyes=A?"happy":B?"openL":"openR",A&&(n.sink=1,n.legs="crouch"),n.extraSym=D||(p>=I+2&&p<I+8?g?ze.heart:ze.note:null)},gaze(n,{isCat:g,isDragon:p,opts:h}){const D=h.dir==="left",B=h.clipParam===1;n.body=D?"turnL":"turnR",n.eyes=B?D?"upL":"upR":D?"openL":"openR",(g||p)&&(h.earTwitch==="L"||h.earTwitch==="R")&&(n.ears=h.earTwitch==="L"?"twitchL":"twitchR")}},Br=Array.from(new Set([...Object.keys(Fa),...Object.keys(Ia),"yawnStretch"]));function ha(n,g){return typeof g=="string"?n[g]||null:g||null}function fr(n,g,p,h={}){if(g==="yawnStretch"){const Ya=Number(h.clipTick??p),Ve=Ya<le;return fr(n,Ve?"yawn":"stretch",p,{...h,clipTick:Ve?Ya:Ya-le})}const D=n==="cat",B=n==="dragon",I=n==="whale",A=D||B||I,E=D?ca:B?zt:I?lr:et,z=p%2,_=p%4,Y=h.sym?ze[h.sym]:null,ue=Number(h.clipTick??p),ne=ue%2,Z=h.blinkStage||(h.blink?"closed":null),q={backProp:null,shadow:h.noShadow?null:"w12",body:"stand",eyes:h.eyeScan===-1?"openL":h.eyeScan===1?"openR":"open",legs:I?null:"stand",mouth:null,prop1:null,prop2:null,extraSym:Y,sink:0,clawL:A?null:"stub",clawR:A?null:"stub",ears:A?"stand":null,paws:A?"none":null,tail:A?["up","sway","curl","up"][_]:null},ye={isCat:D,isDragon:B,isWhale:I,isFelineRig:A,p:E,poseKey:g,tickIdx:p,lt:ue,frameMod:z,clipMod:ne,phase4:_,opts:h,sym:Y};ie(Ia,g)?Ia[g]&&Ia[g](q,ye):Fa[g]&&pa(q,Fa[g],ye),A&&q.body==="squash"&&q.ears==="stand"&&(q.ears="nod"),B&&(g==="happy"||g==="pet")&&(q.paws=z?"up":"cheer"),B&&g==="peek"&&(q.paws="tuck"),I&&(g==="happy"||g==="pet")&&!q.prop1&&(q.prop1=z?"whaleSpout1":"whaleSpout0"),I&&g==="flat"&&(q.tail="loaf"),A&&tn.has(g)&&(q.tail=h.reduced?"up":S(p/3)%2?"sway":"up"),g==="idle"&&(D?h.earTwitch==="L"?q.ears="twitchL":h.earTwitch==="R"&&(q.ears="twitchR"):B?(h.earTwitch==="L"?q.ears="twitchL":h.earTwitch==="R"&&(q.ears="twitchR"),h.clawSnap&&(q.paws="cheer")):I?(h.earTwitch&&(q.tail="puff"),h.clawSnap&&(q.paws="flap")):h.clawSnap==="L"?q.clawL="open":h.clawSnap==="R"&&(q.clawR="open"),h.breath&&(q.sink=1,I||(q.legs="crouch"),q.shadow&&(q.shadow="w14"))),I&&q.sink>0&&(q.body==="stand"&&(q.body="squash"),q.sink=0);let te=ha(Ot,q.backProp),$e=ha(E.shadow,q.shadow),Te=ha(E.legs,q.legs),N=ha(E.body,q.body),ve=ha(E.mouth,q.mouth),tt=ha(E.eyes,q.eyes),dt=ha(Ot,q.prop1),Re=ha(Ot,q.prop2),Bt=ha(ze,q.extraSym)||(typeof q.extraSym=="object"?q.extraSym:null);if(Z&&Wa.has(g)){const Ya=tt===E.eyes.open?0:tt===E.eyes.openL?-1:tt===E.eyes.openR?1:null;Ya!==null&&(tt=U(Z==="half"?E.eyes.half:E.eyes.blink,Ya,0))}const va=Ya=>q.sink?U(Ya,0,q.sink):Ya;if(!A){let Ya=ha(E.clawL,q.clawL),Ve=ha(E.clawR,q.clawR);q.body==="squash"&&(Ya===E.clawL.up&&(Ya=U(Ya,0,2)),Ve===E.clawR.up&&(Ve=U(Ve,0,2)));let H=null;return h.crystal&&!wr.has(g)&&!(Bt&&!rr.has(Bt))&&(H=h.crystalBob?Ot.iceCrystalHi:Ot.iceCrystal),[te,$e,Te,va(N),va(ve),va(tt),va(Ya),va(Ve),dt,Re,H,Bt].filter(Boolean)}const Ra=ha(E.ears,q.ears),Qa=ha(E.paws,q.paws),$r=ha(E.tail,q.tail);return[te,$e,va($r),Te,va(N),va(ve),va(Ra),va(tt),va(Qa),dt,Re,Bt].filter(Boolean)}const Mr=["half","closed","half"],an=["half","closed","half","closed","half"],Hr=new WeakMap;function Gr(n){let g=Hr.get(n);return g||(g=la(n,{o:"s"}),Hr.set(n,g)),g}const Zr=new WeakMap;function Ue(n={}){const{xA:g=0,yA:p=0,walkingA:h=!1,dirA:D=1,xB:B=0,yB:I=0,walkingB:A=!1,dirB:E=-1,contactDist:z=42,verticalTol:_=22}=n;if(k(p-I)>_)return null;const Y=B-g;if(k(Y)>=z||!h&&!A)return null;const ue=Y>=0?1:-1,ne=D>=0?1:-1,Z=E>=0?1:-1;if(h&&A&&ne*ue>0&&Z*ue<0)return{kind:"bump",sign:ue};if(h&&!A&&ne*ue>0&&k(Y)>=10)return{kind:"passBy",mover:"A",stationary:"B",dir:ne};if(A&&!h&&Z*ue<0&&k(Y)>=10)return{kind:"passBy",mover:"B",stationary:"A",dir:Z};if(h&&A&&ne===Z&&k(Y)>=8){const q=ne>0?g<B:g>B;return{kind:"passBy",mover:q?"A":"B",stationary:q?"B":"A",dir:ne}}return null}function Nt(n,g={}){const p=Q(g.minX)?g.minX:2,h=t(p+16,Q(g.maxX)?g.maxX:220),D=Q(g.contactDist)?g.contactDist:26,B=Q(g.nowTick)?g.nowTick:0,I=[];if(!Array.isArray(n)||n.length===0)return I;let A=Zr.get(n);A||(A=new Map,Zr.set(n,A));for(const E of n){if(!E||E.act)continue;if(Q(E.px)||(E.px=Q(E.x)?E.x:p),(E.bumpUntilTick||-1)>B){E.px=G(E.px,p,h);continue}const z=Q(E.speed)?E.speed:1;E.dir=E.dir>=0?1:-1;let _=E.px+E.dir*z;_<=p?(_=p,E.dir=1):_>=h&&(_=h,E.dir=-1),E.px=_}for(let E=0;E<n.length;E++){const z=n[E];if(!(!z||z.act||(z.cooldownTick||-99)>B))for(let _=E+1;_<n.length;_++){const Y=n[_];if(!Y||Y.act||(Y.cooldownTick||-99)>B)continue;const ue=Y.px-z.px;if(k(ue)>=D)continue;const ne=ue>=0?1:-1,Z=z.dir>=0?1:-1,q=Y.dir>=0?1:-1,ye=Z*ne>0&&q*ne<0,te=Z===q&&k(ue)>=4;if(!ye&&!te)continue;const $e=(Te,N)=>{Te.px=G(Te.px+Te.dir*8,p,h),Te.passHopUntilTick=B+4,N.blinkAt=B,z.cooldownTick=Y.cooldownTick=B+9,I.push({type:"crabPass",pair:`${Te.id}-${N.id}`})};if(ye){const Te=[z.id,Y.id].sort().join("-"),N=A.get(Te)||0;A.set(Te,N+1),N%2===0?(z.px=G(z.px-ne*3,p,h),Y.px=G(Y.px+ne*3,p,h),z.dir=-ne,Y.dir=ne,z.bumpUntilTick=Y.bumpUntilTick=B+3,z.cooldownTick=Y.cooldownTick=B+8,I.push({type:"crabBump",pair:`${z.id}-${Y.id}`})):$e(z,Y)}else{const Te=Z>0?z.px<Y.px:z.px>Y.px;$e(Te?z:Y,Te?Y:z)}break}}return I}const Ct=[[66,133,244],[183,58,74],[234,67,53],[251,188,4],[92,198,252]],Dt=["#4285F4","#A63545","#EA4335","#FBBC04","#5CC6FC"],ia=Object.create(null);function Ta(n,g,p=0,h=!1){const D=n+g,B=(p%1+1)%1,I=m(B*12),A=Number.isInteger(D)&&D>=-64&&D<=128&&k(B*12-I)<1e-5;let E=0;if(A){E=I%12<<9|D+64<<1|(h?1:0);const tt=ia[E];if(tt)return tt}const z=(D*.068-(A?I%12/12:p))%1,_=(z<0?z+1:z)*Ct.length,Y=S(_)%Ct.length,ue=(Y+1)%Ct.length,ne=_-S(_),Z=ne*ne*(3-2*ne),q=Ct[Y],ye=Ct[ue];let te=q[0]+(ye[0]-q[0])*Z,$e=q[1]+(ye[1]-q[1])*Z,Te=q[2]+(ye[2]-q[2])*Z;h&&(te=te*.68+18*.14,$e=$e*.68+22*.14,Te=Te*.72+40*.14);const N=tt=>G(m(tt),0,255).toString(16).padStart(2,"0"),ve=`#${N(te)}${N($e)}${N(Te)}`;return A&&(ia[E]=ve),ve}function ya(n,g=12,p=708,h=6){const D=_=>{_.locked||(_.cx=G(_.cx,g+_.halfW,p-_.halfW))};if(!Array.isArray(n)||n.length<2)return Array.isArray(n)&&n.length===1&&D(n[0]),n;const B=t(40,p-g),I=n.reduce((_,Y)=>_+Y.halfW*2,0),A=n.length>1?t(0,(B-I)/(n.length-1)):h,E=l(h,A),z=n.map((_,Y)=>({b:_,idx:Y})).sort((_,Y)=>k(_.b.cx-Y.b.cx)>.01?_.b.cx-Y.b.cx:_.idx-Y.idx).map(_=>_.b);for(const _ of z)D(_);for(let _=0;_<6;_++){let Y=!1;for(let ue=0;ue<z.length-1;ue++){const ne=z[ue],Z=z[ue+1],q=ne.halfW+Z.halfW+E,ye=Z.cx-ne.cx;if(ye>=q-.01)continue;const te=q-ye;if(Y=!0,!(ne.locked&&Z.locked)){if(ne.locked)Z.cx+=te;else if(Z.locked)ne.cx-=te;else{const $e=t(0,ne.cx-ne.halfW-g),Te=t(0,p-(Z.cx+Z.halfW)),N=$e+Te,ve=N>1?Te/N:.5;ne.cx-=te*(1-ve),Z.cx+=te*ve}D(ne),D(Z)}}for(let ue=0;ue<z.length-1;ue++){const ne=z[ue],Z=z[ue+1],q=ne.halfW+Z.halfW+E;Z.cx-ne.cx<q&&!Z.locked&&(Z.cx=l(p-Z.halfW,ne.cx+q))}for(let ue=z.length-1;ue>0;ue--){const ne=z[ue-1],Z=z[ue],q=ne.halfW+Z.halfW+E;Z.cx-ne.cx<q&&!ne.locked&&(ne.cx=t(g+ne.halfW,Z.cx-q))}if(!Y)break}return n}function d(n={}){const g=n.canLeap!==!1,p=!!n.canPerch,h=Q(n.roll)?n.roll:O();return g&&p?h<.42?"leapfrog":h<.74?"autoPerch":"greetTurn":g?h<.58?"leapfrog":"greetTurn":p&&h<.52?"autoPerch":"greetTurn"}const w=["w","c","d","k"],R=1,u=4,ee={off:{c:0,k:0,d:0,w:0,minis:!1},crab:{c:1,k:0,d:0,w:1,minis:!1},dual:{c:1,k:0,d:0,w:1,minis:!1},minis:{c:1,k:0,d:0,w:1,minis:!0},quad:{c:1,k:1,d:1,w:1,minis:!1},"quad-minis":{c:1,k:1,d:1,w:1,minis:!0}};function P(n){if(n===!1)return{c:0,k:0,d:0,w:0,minis:!1};if(typeof n!="string")return null;if(ie(ee,n))return{...ee[n]};if(!n.startsWith("r:")||n.length<=2)return null;const g=/^r:(?:([ckdw][0-4](?:,[ckdw][0-4])*)?(\+m)?)$/.exec(n);if(!g)return null;const p={c:0,k:0,d:0,w:0,minis:!!g[2]},h=new Set;let D=0,B=0;if(g[1])for(const I of g[1].split(",")){const A=I[0],E=Number(I.slice(1));if(h.has(A)||!Number.isInteger(E)||E<0||E>4)return null;h.add(A),D+=E;const z=E>0?1:0;p[A]=z,B+=z}return D>6||B>u?null:p}function j(n){const g=n&&typeof n=="object"?n:{},p={c:0,k:0,d:0,w:0};let h=u;for(const I of w){const A=G(Number(g[I])>0?1:0,0,l(R,h));p[I]=A,h-=A}const D=!!g.minis;if(p.c+p.k+p.d+p.w===0&&!D)return"off";if(p.w===1&&p.c===1&&p.d===0&&p.k===0)return D?"minis":"crab";if(p.c===1&&p.k===1&&p.d===1&&p.w===1)return D?"quad-minis":"quad";const B=[];for(const I of w)p[I]>0&&B.push(I+p[I]);return"r:"+B.join(",")+(D?"+m":"")}function re(n,g="crab"){const p=P(n);return p?j(p):g}function Ee(n){return typeof n=="string"&&P(n)!==null}function Fe(n,g={}){if(!n)return null;const p=n.ownerDocument,h=p?.defaultView||(typeof window<"u"?window:null);let D=!1,B=null,I=!1;const A="data-ag-cs-win-blur",E="data-ag-prism-mode",z="data-ag-pp-pet-open",_="data-ag-cs-perf-mode",Y=()=>!!p?.hidden,ue=()=>p?.documentElement?.getAttribute?.(z)==="1",ne=()=>{const e=p?.documentElement;if(!e)return!1;const a=$(e.getAttribute)?e.getAttribute(A):null;return a==="1"?!0:a==="0"?!1:!!($(e.hasAttribute)&&e.hasAttribute(A))},Z=()=>!!(Y()||ne()||I),q=()=>{if(D)return!0;const e=p?.documentElement;return e?$(e.getAttribute)&&e.getAttribute(E)==="chat":!1},ye=()=>((h?.devicePixelRatio||1)>1.01?2:1);let te=ye();const $e=(e,a)=>e+O()*(a-e),Te=(e,a)=>t(1,m($e(e,a)/100));let N=0,ve=!1,tt=!1,dt=!1;const Re=()=>n?.isConnected===!1,Bt=()=>!!(ve||tt||Y()||q()||Re()),va=[["translate","no"],["data-no-translate","true"]],Ra=e=>{if(e?.setAttribute)for(const[a,r]of va)e.setAttribute(a,r);return e},Qa="data-ag-cs-ignore-rm",$r="data-ag-cs-motion",Ya=()=>h?.__agPrismMascotHop||(typeof globalThis<"u"?globalThis.__agPrismMascotHop:null)||null,Ve=e=>{const a=p?.documentElement;return a?.getAttribute?.($r)==="off"?!0:a?.getAttribute?.(Qa)==="1"?!1:!!e};let H=!1,xe=null;const Ae=e=>{H=Ve((e||xe)?.matches),H?dc():Zt=M(),rs()};try{h&&$(h.matchMedia)&&(xe=h.matchMedia("(prefers-reduced-motion: reduce)"),H=Ve(xe?.matches),$(xe?.addEventListener)?xe.addEventListener("change",Ae):$(xe?.addListener)&&xe.addListener(Ae))}catch{H=!1,xe=null}g.reducedMotion!==void 0&&(H=Ve(g.reducedMotion));const Le=new Set,st=(e,a)=>{const r=setTimeout(()=>{Le.delete(r),ve||a()},e);return Le.add(r),r},nt=(e,a,r)=>{for(const i of a.split(","))e[i]=r;return e},Ut=(e,a,r,i,s=0)=>{const y={id:e,kind:a,label:r,pose:"idle",phaseOff:s,nextBlinkTick:i+Te(2400,6e3),nextBreathTick:i+Te(2800,4200),nextTwitchTick:i+Te(6e3,1e4),nextSnapTick:i+Te(8e3,12e3),nextGlanceAt:M()+i*100+$e(3e3,7e3),walkStepTick:-1,lastRender:nt({cw:0,ch:0},"poseKey,frameIdx,flip,tintState,tyPx,sqW,sqH,lastRot,clipBottomY",null)};return nt(y,"x,y,vx,vy,rot,overrideUntil,overrideRot,clipStartTick,symUntil,flying,throws,lastThrowAt,pokeCount,lastPokeAt,nodY,nodUntil,eyeScan,seqStartTick,glanceDir,glanceUntil,balRot,passBoostUntil,lastDomRot,awakeUntil,typeWriteUntil",0),nt(y,"sqx,sqy,patrolDir,twitchLen",1),nt(y,"blinkTick,breathTick,twitchTick,snapTick,forceTwitchStart,typeWriteTick",-99),nt(y,"overridePose,sym,stackedOn,el,canvas,seq,seqThen,faceDir,clipParam,prevX,lastFx,lastSq,lastDomX,lastDomY,lastDomZ,avoidStopX,avoidHomeX",null),nt(y,"avoidDir",0),nt(y,"dragging,ballisticActive,mirror,blinkDouble,glanceSecond",!1),nt(y,"twitchSide,snapSide,forceTwitchSide","R"),y},gt=[{key:"w",kind:"whale",label:"DeepSeek Whale",basePhase:0},{key:"c",kind:"clawd",label:"Claude Clawd",basePhase:14},{key:"d",kind:"dragon",label:"GPT Dragon",basePhase:23},{key:"k",kind:"cat",label:"Gemini Cat",basePhase:31}],pt=e=>{const a=[];for(const r of gt)Number(e[r.key])>0&&a.push({id:r.kind,kind:r.kind,label:r.label,phaseTicks:r.basePhase,phaseOff:a.length*4+(r.key==="w"?0:r.key==="c"?4:r.key==="d"?7:10)});return a};let yt=(e=>{if(e.mascot!==void 0){const r=P(e.mascot);if(r)return r}const a=!!e.quadEnabled;return{w:1,c:1,d:a?1:0,k:a?1:0,minis:!!e.miniPileEnabled}})(g),vt=j(yt);const Ie=Object.create(null);let ea=[];for(const e of pt(yt))Ie[e.id]=Ut(e.id,e.kind,e.label,e.phaseTicks,e.phaseOff),ea.push(e.id);const Qe=[{id:"cowboy",x:16,dir:1},{id:"shades",x:76,dir:-1},{id:"wizard",x:136,dir:1}];Qe.forEach((e,a)=>{e.kind="mini",e.blinkAt=-99,e.nextBlink=Te(1500,6e3),e.lastX=e.px=e.x,e.speed=[1.05,.86,1.18][a]||1,nt(e,"y,vx,vy,rot,balRot,flying,perchUntil,lastDomRot",0),nt(e,"bumpUntilTick,passHopUntilTick,cooldownTick",-1),nt(e,"dragging,ballisticActive,mirror",!1),nt(e,"stackedOn,leap,act,lastDomX,lastDomY,lastDomZ,lastFrameKey",null)});const Yt=h&&$(h.requestAnimationFrame)&&h.requestAnimationFrame.bind(h)||(typeof requestAnimationFrame=="function"?requestAnimationFrame:e=>st(16,()=>e(M()))),ta="dsh-prism-ledger:chroma-whale",Ea=()=>{try{return g.storage||h?.localStorage||(typeof localStorage<"u"?localStorage:null)}catch{return null}},bt=()=>{try{return Ea()?.getItem(ta)==="1"}catch{return!1}},Xt=e=>{try{const a=Ea();if(!a)return;e?a.setItem(ta,"1"):$(a.removeItem)?a.removeItem(ta):a.setItem(ta,"0")}catch{}},fa=e=>e==="claude"||e==="gemini"||e==="gpt"||e==="deepseek"?e:"deepseek";let er=fa(g.camp),Pa=yt.d>0||yt.k>0;const cr=()=>ea;let _dA=[],_aA=[];const _syncA=()=>{_dA=ea.map(e=>Ie[e]).filter(Boolean),_aA=kt?[..._dA,...Qe]:_dA},De=()=>_dA,fn={claude:"clawd",gemini:"cat",gpt:"dragon",deepseek:"whale"},jn=(e=er)=>{const a=fn[e]||"whale";return De().filter(r=>r.kind===a)},qr=()=>{const e=jn(er);if(e.length)return e;const a=De();return a.length?[a[0]]:[]},Nn=e=>!!(e&&qr().includes(e)),mn=()=>qr()[0]||null,at=()=>{const e=De();if(!e.length)return null;const a=qr(),r=e.find(s=>!a.includes(s));if(r)return r;const i=a[0]||e[0];return e.find(s=>s!==i)||i};let Tt=!!g.streaming,xt=Number(g.streamTier||2),ga=!!g.hasError,Me=g.yieldMode||"none",rt=Number(g.leapOffsetY||0);const aa=e=>Q(Number(e))?t(0,Number(e)):0;let xa=aa(g.popoverRightWidth),Ga=aa(g.leftReserveWidth),ba=aa(g.rightReserveWidth),Za=aa(g.toBottomReserveWidth);const mr=()=>t(ba,Za);let kt=!!yt.minis,Fr=!!g.orchestrator,Va=bt();const ur=!g.storage&&n&&typeof n=="object"?n.__opChromaGates||(n.__opChromaGates={tuned:!1,forged:!1}):{tuned:!1,forged:!1},En=[];let An=0;const Er=[];let hn=!0;const Un=45e3,Ar=3e4,Tr=Q(g.quietAfterMs)?t(0,Number(g.quietAfterMs)):12e3;let Rt=!1,gn=0,Zt=M();const dr=(e,a=M())=>{Rt=e,gn=e?a:0,e?n.setAttribute?.(he,"1"):(n.removeAttribute?.(he),Zt=a)};let Ja=0,Ha=0,Vr=-1;const Yn=new Map,Ma=(e,a,r)=>{const i=Yn.get(e)||0;return a<i?!1:(Yn.set(e,a+r),!0)};let gs={type:null,pair:null,at:0,tick:-1};const Rr=(e,a,r=M())=>{gs={type:e,pair:a,at:r,tick:N}};let bs=0,is=0,Hi=0,Gn=null,mi=0,Uo=null;const Kr={on:!1,x:-9999,s:0,t:"default",d:!0};let Zn="0";const Cn={canvasDraws:0,canvasSkips:0,evalSkips:0,domTransformWrites:0,domTransformSkips:0},ws=96,hi=84,Ki=8,ys=17,ji=7,fo=2;if($(n.replaceChildren))n.replaceChildren();else if($(n.removeChild)){let e;for(;e=n.firstChild||n.children?.[0];)n.removeChild(e)}else Array.isArray(n.children)&&(n.children.length=0);const os=(e,a)=>{e&&(e.width=e.height=0,a&&(e._ctx=null,e.__agRotOff&&(os(e.__agRotOff,1),e.__agRotOff=null)))},mo=e=>{if(e){if($(e.remove))e.remove();else if(e.parentNode?.removeChild)e.parentNode.removeChild(e);else if(n?.removeChild)try{n.removeChild(e)}catch{}}},Ss=Ra(p.createElement("div"));Ss.className="ag-v2-mini-pile",Ss.style&&(Ss.style.zIndex="auto"),n.appendChild(Ss);const _o=e=>{if(e.canvas)return;const a=Ra(p.createElement("canvas"));a.className="ag-v2-mini-crab-canvas",a.width=m(40*te),a.height=m(32*te),a.dataset.miniCrab=e.id,a.style&&Object.assign(a.style,{pointerEvents:"auto",cursor:"grab",touchAction:"none",transformOrigin:"20px 26px"}),Ss.appendChild(a),e.canvas=e.el=a,e._ctx=$(a.getContext)?a._ctx=a.getContext("2d"):null,e.lastFrameKey=null},Oi=e=>{if(!$(e._pointerCleanup))return;const a=rn.indexOf(e._pointerCleanup);a>=0&&rn.splice(a,1);try{e._pointerCleanup()}catch{}e._pointerCleanup=null},zo=e=>{e._ctx=e.el=e.canvas=e.lastDomX=e.lastDomY=e.lastDomZ=null,e.lastDomRot=0,e.lastDomDirect=e.lastDomDrag=void 0},Cl=e=>{!e.canvas&&!e.el||(Oi(e),os(e.canvas,!0),mo(e.canvas||e.el),e.lastFrameKey=null,zo(e))},ti=(e=!0)=>{for(const a of Qe)if(kt){const r=!!a.canvas;_o(a),!r&&(dt||Bt())&&os(a.canvas),e&&!a._pointerCleanup&&a.el&&Jo(a)}else Cl(a)};kt&&Qe.forEach(_o);_syncA();const vs=(e,a=null)=>{if(e.el)return;const r=Ra(p.createElement("div"));r.className="ag-v2-mascot-actor";for(const[s,y]of[["data-mascot-id",e.id],["data-no-press-spring","1"],["role","button"],["tabindex","-1"],["aria-label",e.label]])r.setAttribute(s,y);const i=Ra(p.createElement("canvas"));i.className="ag-v2-mascot-canvas",i.width=m(ws*te),i.height=m(hi*te),i.style&&(i.style.transformOrigin=`${(Ki+8)*3}px ${(ys+10)*3}px`),r.appendChild(i),e.el=r,e.canvas=i,e._ctx=$(i.getContext)?i._ctx=i.getContext("2d"):null,a?.parentNode===n&&$(n.insertBefore)?n.insertBefore(r,a):n.appendChild(r)};for(const e of De())vs(e);const tr=Ra(p.createElement("canvas"));tr.className="ag-v2-chroma-fx";const Bs=()=>{tr.width=tr.height=0,tr.style&&(tr.style.width=tr.style.height="0px",tr.style.display="none"),hn=!0};tr.style&&Object.assign(tr.style,{position:"absolute",left:"0",bottom:"0",pointerEvents:"none",zIndex:"42",imageRendering:"pixelated"}),Bs(),n.appendChild(tr);const qo={};Ht(p,qo);const Dn=Ra(p.createElement("div"));Dn.className="ag-v2-habitat-prop",Dn.setAttribute("aria-hidden","true"),Dn.style&&Object.assign(Dn.style,{position:"absolute",right:"28px",bottom:"2px",width:"24px",height:"30px",pointerEvents:"none",overflow:"visible",zIndex:"14",imageRendering:"pixelated",backgroundRepeat:"no-repeat",backgroundSize:"24px 30px"});const ai=()=>{const e=mr();return t(28,e>0?e+10:28)},Yi=()=>{Dn.style&&(Dn.style.right=`${ai()}px`)};Yi(),n.appendChild(Dn);let wa="auto",Vt=0,Or="",Vn="",Jn=-1,Jr=-10;const hr=Q(g.habitatSeed)?S(Number(g.habitatSeed)):S(O()*60),Ur=$(g.getNow)?g.getNow:()=>Date.now(),jr={},Ln=(e=!1)=>{if(wa!=="auto")return wa;const a=Ur();return!e&&Vn&&k(a-Jn)<1e3?Vn:(Jn=a,Vn=we(a,hr,Vt))},Cr=()=>{const e=n?.getAttribute?.("data-facet-scheme");return e==="light"?!0:e==="dark"?!1:!!(p?.body&&!p.body.hasAttribute?.("data-ds-dark-theme"))},Xr=e=>{if(e==="warm")return"amber";const a=n?.getAttribute?.("data-facet-accent")||"auto";return a==="cobalt"||a==="iris"||a==="amber"||a==="mono"?a:(n?.getAttribute?.("data-facet-palette")||"default")==="warm"?"warm":"default"},bn=(e,a=Ln(),r=!1)=>{const i=lt[a]||null;if(!e||!i)return{lv:0,dir:0,tone:"amber",dark:!0,strength:0};const s=Ns(),y=pr(e),F=e.stackedOn?sn(e):e.y||0,X=!Cr(),W=ai(),C=Xr(i),x=`${a}|${s}|${W}|${m(y)}|${m(F)}|${C}|${X?1:0}`;if(r&&e._habK===x&&e._habL)return e._habL;const K=y-t(24,s-(W+12)),Pe=t(0,1-k(K)/240),qe=t(0,1-k(F)/56),ra=Pe*(.45+.55*Pe)*qe*(X?1:.55),Aa=m(ra*10),vr={lv:Aa,dir:Aa>0?G(m(-K/42),-2,2):0,tone:C,dark:X,strength:m(ra*100)/100};return r&&(e._habK=x,e._habL=vr),vr},Ts=e=>{if(jr[e])return jr[e];const a=Ot[be.includes(e)?"hab"+e[0].toUpperCase()+e.slice(1):"habCactus"];if(!a||!a.rows)return"";const r=3,i=t(0,S(30/r)-a.rows.length),s=J.clawd,y=[];for(let F=0;F<a.rows.length;F++){const X=a.rows[F],W=(i+a.oy+F)*r;for(let C=0;C<X.length;C++){const x=X[C],K=x!=="."&&x!==" "?s[x]:"";if(!K)continue;let Pe=1;for(;C+Pe<X.length&&X[C+Pe]===x;)Pe++;y.push(`<rect x="${(a.ox+C)*r}" y="${W}" width="${r*Pe}" height="${r}" fill="${K}"/>`),C+=Pe-1}}return jr[e]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="30" viewBox="0 0 24 30" shape-rendering="crispEdges">${y.join("")}</svg>`)}")`},Dr=(e=!1)=>{if(Bt()||!e&&N-Jr<10&&Or)return;Jr=N;const a=Ln(e);if(!e&&a===Or)return;Or=a;const r=Ts(a);r&&Dn.style&&(Dn.style.backgroundImage=r),Dn.setAttribute("data-habitat-mode",a);const i=lt[a]||"";i?Dn.setAttribute("data-habitat-light",i):Dn.removeAttribute?.("data-habitat-light")};Dr(!0);const ri=()=>{for(const e of De())e?.canvas&&(e.canvas.width=m(ws*te),e.canvas.height=m(hi*te)),e?.lastRender&&(e.lastRender.poseKey=null);for(const e of Qe)e.canvas&&(e.canvas.width=m(40*te),e.canvas.height=m(32*te)),e.lastFrameKey=null},Qr=()=>{if(!dt){dt=!0,Bs();for(const e of De())os(e?.canvas),e?.lastRender&&(e.lastRender.poseKey=null,e.lastRender.cw=e.lastRender.ch=0);for(const e of Qe)os(e.canvas),e.lastFrameKey=null}},Rs=()=>{const e=De().every(r=>r.canvas&&r.canvas.width>0),a=!kt||Qe.every(r=>r.canvas&&r.canvas.width>0);return!dt&&e&&a?!1:(te=ye(),dt=!1,ri(),Or="",!0)},xs=new Map(Qe.map(e=>[e.id,e])),$a=e=>ie(Ie,e)?Ie[e]:kt&&xs.get(e)||null,ua=e=>e?.kind==="mini",Qn=e=>ua(e)?13:22,ls=(e,a=null)=>{const r=$a(e);return!r||ua(r)?16:ua(a)?r.kind==="whale"?13:16:r.kind==="whale"?22:25},_n=()=>_aA,Sn=()=>_aA.length,ni=()=>{const e=ye();return e===te?!1:(te=e,ri(),!0)},rn=[],wn="data-facet-mascot-drag",cs="data-facet-resizing";let qs=!1;const nn=()=>{const e=!ve&&(De().some(r=>!!r.dragging)||Qe.some(r=>!!r.dragging));if(qs===e)return;qs=e;const a=p?.documentElement;if(a)try{e?a.setAttribute?.(wn,"1"):a.removeAttribute?.(wn)}catch{}},gr=n.clientWidth;let yr=typeof gr=="number"&&gr>0,cn=yr?gr:0;const Mn=ie(n,"clientWidth");let yn=!1,vn=null,zn=0,si=0,Xs=0;const gi=()=>!!(yn||p?.documentElement&&p.documentElement.getAttribute?.(cs)==="1"),Ui=e=>{const a=Number(e)||0;return k(a)<.05?0:m(a*100)/100},ks=(e,a,r,i,s=0)=>{const y=e.canvas||e.el;if(!y||!y.style)return;const F=Ui(s);e.lastDomX!==a||e.lastDomY!==r||e.lastDomRot!==F?(e.lastDomX=a,e.lastDomY=r,e.lastDomRot=F,y.style.transform=F?`translate3d(${a}px, ${r}px, 0) rotate(${F}deg)`:`translate3d(${a}px, ${r}px, 0)`,Cn.domTransformWrites+=1):Cn.domTransformSkips+=1,i!=null&&e.lastDomZ!==i&&(e.lastDomZ=i,y.style.zIndex=i)},bi=()=>{vn&&(clearTimeout(vn),Le.delete(vn),vn=null)};if(h&&$(h.addEventListener)){const e=()=>{yn=!0},a=()=>{yn=!1},r={capture:!0,passive:!0},i=[["pointerdown",e,r],["pointerup",a,r],["pointercancel",a,r],["blur",a]];for(const[s,y,F]of i)h.addEventListener(s,y,F);rn.push(()=>{if(bi(),zn){try{h.cancelAnimationFrame?.(zn)}catch{}zn=0}for(const[s,y,F]of i)h.removeEventListener(s,y,F)})}const ho=e=>us(e).maxAx,ii=e=>Me==="peek"?"8":e.dragging?"39":e.stackedOn?String(25+Ql(e.id)*2):"25",Xo=(e,a,r,i=0)=>{const s=e.canvas||e.el;if(!s)return;const y=Ws(e,s),F=Is(a,y),X=Is(r,y);e.stackedOn&&(e.px=F,e.lastX=m(F)),ks(e,F,X,ii(e),i)},qn=(e,a=M())=>{ua(e)?Xo(e,Q(e.px)?e.px:e.x,(e.y||0)+(Me==="peek"&&!e.dragging?fo:0),e.dragging||e.ballisticActive?e.rot:0):Hs(e,a);for(const r of _r(e.id)){if(r===e.id)continue;const i=$a(r);i&&(ua(i)?Xo(i,pr(e)-32,sn(i)+(Me==="peek"&&!i.dragging?ji:0)):Hs(i,a))}},Ps=e=>!!(e?.el&&!e.dragging&&!e.stackedOn),Qc=e=>{if(H)return;const a=M();for(const r of _r(e.id)){const i=$a(r);if(i?.el?.style){const s=i.glideSeq=(i.glideSeq||0)+1;i.glideUntil=a+320,i.el.style.transition="transform 320ms cubic-bezier(.22,1,.36,1)",st(340,()=>{!ve&&i.glideSeq===s&&i.el?.style&&!i.lastDomDirect&&i.el.style.transition.includes("320ms")&&(i.el.style.transition="",i.glideUntil=0)})}}},Gl=(e,a)=>{if(ve||!Ps(e)||!e.sideEdgeSnap||e.sidePushOriginX==null)return;const r=e.sidePushOriginX,{minAx:i,maxAx:s}=us(t(Ns(),cn)),y=t(i,l(r,a,s)),F=y-e.x;if(e.sideEdgeSnap=!1,e.sidePushOriginX=null,e.sideEdgeOffset=0,e.sideEdgeDirectUntil=0,F>=28&&!H&&!wi(e.id)){const X=-G(4.4+F/220,4.6,8.2);let W=X,C=0,x=0,K=0,Pe=1;for(let qe=0;qe<160;qe++)if(W=(W+.44)*.988,Pe*=.988,C+=W,K+=Pe,C>=0)if(C=0,k(W)>2.4&&x<2)W*=-.36,Pe*=.82,x+=1;else break;yo(e,F/t(1,K),X,{noSnap:!0,reboundTargetX:y,reboundNoBump:!0}),$t()}else y>e.x+1?(e.x=y,qn(e),Qc(e)):qn(e)},Zl=()=>{const{minAx:e,maxAx:a}=us(t(Ns(),cn));let r=a;return De().filter(i=>Ps(i)&&i.sideEdgeSnap&&i.sidePushOriginX!=null).sort((i,s)=>s.sidePushOriginX-i.sidePushOriginX).map(i=>{const s=G(r,e,i.sidePushOriginX);return r=t(e,s-56),{a:i,tx:s}})},Vl=()=>{bi(),vn=st(120,()=>{vn=null,gi()||Zl().forEach(({a:e,tx:a},r)=>r?st(55*r,()=>Gl(e,a)):Gl(e,a))})},eu=()=>{if(ve||gi())return;const e=Zl();e.length&&(e.some(({a,tx:r})=>r>a.x+2)?Vl():e.forEach(({a})=>{a.sideEdgeDirectUntil=0,Ws(a,a.el)}))},tu=(e,a)=>{if(ve||!Q(a)||a<=0||a===e)return;const r=M(),{minAx:i,maxAx:s}=us(a),y=De(),F=gi();if(a<e){if(bi(),!y.some(Pe=>Ps(Pe)&&Pe.x>=s-96))return;const C=y.map(Pe=>Pe?Pe.x:0),x=y.map((Pe,qe)=>qe).sort((Pe,qe)=>C[qe]-C[Pe]);let K=s;for(const Pe of x){const qe=y[Pe];Ps(qe)&&(qe.x>K?(qe.x=K,K=t(i,K-1)):K=G(qe.x-1,i,K))}ts();for(let Pe=0;Pe<y.length;Pe++){const qe=y[Pe];Ps(qe)&&(qe.x<C[Pe]-.5||qe.x>=s-4)&&(qe.sidePushOriginX==null&&(qe.sidePushOriginX=C[Pe]),qe.sideEdgeSnap=!0,qe.sideEdgeOffset=t(0,s-qe.x),qe.sideEdgeDirectUntil=r+(F?220:180),qn(qe,r))}return}if(!y.some(C=>Ps(C)&&C.sideEdgeSnap&&C.sidePushOriginX!=null))return;let X=!1;const W=ho(e);for(const C of y){if(!Ps(C)||!C.sideEdgeSnap||C.sidePushOriginX==null)continue;const x=C.sideEdgeOffset||0;if(!vn&&C.x<W-x-64){C.sideEdgeSnap=!1,C.sidePushOriginX=null;continue}const K=G(s-x,i,C.sidePushOriginX);F?(bi(),C.sideEdgeDirectUntil=r+220,C.x=K,qn(C,r),K>=C.sidePushOriginX-1&&(C.sideEdgeSnap=!1,C.sidePushOriginX=null,C.sideEdgeOffset=0)):X=!0}X&&Vl()},au=(e,a)=>{if(si||(si=e),Xs=a,zn)return;const r=()=>{if(ve)return;zn=0;const i=si,s=Xs;si=Xs=0,tu(i,s)};h&&$(h.requestAnimationFrame)?zn=h.requestAnimationFrame(r):r()},ru=M();if(!Mn&&typeof ResizeObserver=="function"&&n?.nodeType===1)try{const e=new ResizeObserver(a=>{if(ve)return;const r=(a?.length?a[a.length-1]:null)?.contentRect,i=r&&typeof r.width=="number"?m(r.width):0,s=ni();if(i>0){const y=yr,F=cn||720;yr=!0,cn=i,!y||i>F&&M()-ru<900&&!gs.at&&!De().some(X=>X.dragging||X.stackedOn)?(as(!1),$t()):i!==F&&au(F,i)}s&&$t()});e.observe(n),rn.push(()=>e.disconnect())}catch{}const Ns=()=>{if(Mn)return n.clientWidth||720;if(!yr){const e=n.clientWidth;typeof e=="number"&&e>0&&(cn=e,yr=!0)}return cn||720},_i=(e=Ns())=>{const a=mr(),r=t(14+(xa>0?l(e-150,xa+16):0),a>0?l(t(14,e-96),a):14),i=t(14,Ga>0?l(t(14,e-r-82),Ga):14),s=l(e-r,e-ai()-46);return{minX:i,maxX:t(i+82,s)}},Dl=(e,a=Ns())=>{const{minX:r,maxX:i}=_i(a),s=e?13:22,y=e?32:48,F=r+s-y;return{lo:F,hi:t(F,i-s-y)}},us=e=>{const a=Dl(!1,e);return{minAx:a.lo,maxAx:a.hi}},Sl=e=>{const a=Dl(!0,e);return{minPx:a.lo,maxPx:a.hi}},Yr=e=>{const a=Dl(!1);return G(e,a.lo,a.hi)},pr=e=>ua(e)?12+(Q(e.px)?e.px:e.x)+20:e.x+48,ds=(e,a)=>{const{minX:r,maxX:i}=_i(),s=Qn(e),y=G(a,r+s,i-s);ua(e)?(e.px=y-32,e.lastX=m(e.px)):e.x=y-48},wi=e=>{for(const a of _n())if(a.stackedOn===e)return a;return null},Jl=e=>{let a=0,r=$a(e);const i=new Set;for(;r?.stackedOn&&!i.has(r.id);){i.add(r.id);const s=$a(r.stackedOn);if(!s)break;a+=1,r=s}return{root:r,depth:a}},Ql=e=>Jl(e).depth,Gi=e=>Jl(e).root,_r=e=>{const a=Gi(e);if(!a)return[];const r=[a.id],i=new Set(r);let s=a.id;for(;;){const y=wi(s);if(!y||i.has(y.id))break;i.add(y.id),r.push(y.id),s=y.id}return r},ec=e=>{const a=_r(e);return a.length?$a(a[a.length-1]):$a(e)},nu=()=>{const e=[],a=new Set;for(const r of _n()){if(a.has(r.id))continue;const i=_r(r.id);i.forEach(s=>a.add(s)),i.length>=2&&e.push(i)}return e},sn=e=>{if(!e)return 0;if(e.stackedOn){const a=new Set([e.id]);let r=e,i=0;for(;r?.stackedOn&&!a.has(r.stackedOn);){a.add(r.stackedOn);const s=$a(r.stackedOn);if(!s)break;i-=ls(s.id,r),r=s}return(r&&r.y||0)+i}return e.y||0},es=()=>{for(const e of _n()){if(e.stackedOn)continue;const a=_r(e.id);if(a.length<2)continue;const r=pr(e);let i=e.y||0;for(let s=1;s<a.length;s++){const y=$a(a[s-1]),F=$a(a[s]);if(!F||F.dragging)break;i-=ls(y.id,F),ds(F,r),F.y=i}}},ts=(e=null)=>{const{minX:a,maxX:r}=_i(),i=[];for(const s of _n())s.stackedOn||s.dragging||s.ballisticActive||s.avoidStopX==null&&((s.y||0)<-3||s.leap||ua(s)&&s.act&&(s.act.type==="ride"||s.act.type==="leap"||s.act.type==="chase"||s.act.type==="scatter")||i.push({id:s.id,ent:s,cx:pr(s),halfW:Qn(s),locked:s.id===e}));if(i.length>=2){ya(i,a,r,6);for(const s of i)s.locked||ds(s.ent,s.cx)}es()},go=(e,a,r=12,i=!1)=>{for(let s=0;s<r;s++){Er.length>=48&&Er.shift();const y=i?-se*(.25+O()*.5):s/t(1,r)*se*2+(O()-.5)*.18,F=i?.6+O()*.9:2.2+s%2*1.15+O()*.6;Er.push({x:e+(i?(O()-.5)*14:0),y:a+(i?-4-O()*8:0),vx:ce(y)*F,vy:oe(y)*F-(i?.8:1.1),life:0,maxLife:i?6:11,color:Dt[s%Dt.length],size:i?3:s%3===0?4:3})}},Bl=()=>{const{minPx:e,maxPx:a}=Sl();for(const r of Qe)if(!r.dragging&&!r.stackedOn&&!r.act&&!r.leap){const i=Q(r.px)?r.px:r.x;(i<e||i>a)&&(r.px=r.lastX=m(G(i,e,a)))}},su=()=>{const e=De(),a=e.length;if(a===0)return{};const r=Ns(),{maxX:i}=_i(r),{minAx:s}=us(r),y=xa>0?t(185,r-xa-18):mr()>0?i+2:r-12,F=Yr(y-82);if(a===1)return{[e[0].id]:F};if(a===2&&yt.w===1&&yt.c===1&&!yt.d&&!yt.k){const K=Yr(F-66);return er==="claude"?{clawd:F,whale:K}:{whale:F,clawd:K}}const X=mn()||e[0],W=l(62,t(28,S((F-t(16,s))/t(1,a-1)))),C=e.filter(K=>K!==X),x={[X.id]:F};return C.forEach((K,Pe)=>{x[K.id]=Yr(F-W*(Pe+1))}),x},as=(e=!1)=>{const a=su(),r=M();for(const i of cr()){const s=Ie[i];if(s.dragging||s.stackedOn)continue;s.sideEdgeSnap=!1,s.sidePushOriginX=null,s.sideEdgeOffset=s.sideEdgeDirectUntil=0,s.avoidStopX=null,s.avoidWalk=!1,s.avoidDir=0,s.avoidHomeX=null;const y=a[i];if(e&&!H&&k(s.x-y)>.5&&s.y===0&&!s.leap&&!s.ballisticActive&&!(s.overridePose&&s.overridePose!=="walk"&&r<s.overrideUntil)){const F=y>=s.x?1:-1;s.avoidStopX=y,s.avoidDir=F,s.avoidWalk=!0,s.overridePose="walk",s.overrideUntil=r+Math.ceil(t(1,k(y-s.x))/1.4)*100+900,s.overrideRot=0,s.patrolDir=F,s.faceDir=F<0?"left":"right",s.y>0&&(s.y=0);continue}e&&!H&&k(s.x-y)>.5&&s.y===0&&(s.overridePose="walk",s.overrideUntil=r+380,s.overrideRot=0),s.x=y,s.y>0&&(s.y=0)}Bl(),ts()};as(!1);const Xn=(e,a,r)=>{e.seq=a.map(([i,s,y=0,F=0,X=0])=>({pose:i,ticks:s,sqW:y,sqH:F,lift:X})),e.seqStartTick=N+1,e.seqThen=r||null},tc=e=>{if(!e.seq)return null;let a=t(0,N-e.seqStartTick);for(const i of e.seq){if(a<i.ticks)return i;a-=i.ticks}e.seq=null;const r=e.seqThen;return e.seqThen=null,r&&r(),null},iu=e=>e.reduce((a,r)=>a+r[1]*100,0)+100,ac=e=>[["flat",e,2,0],["idle",1,-2,1],["idle",1,2,-1]],rc=e=>[["squash",1,2,-1,0],[e,1,-1,1,-2],[e,1,0,0,-4],[e,1,0,0,-4],[e,1,0,0,-2],["idle",1,2,-1,0]],Wo=(e,a)=>{if(e.dragging)return"dangle";if(Me==="peek")return"peek";const r=tc(e);if(r)return r.pose;if(e.overridePose&&a<e.overrideUntil)return e.overridePose;e.overridePose&&a>=e.overrideUntil&&(e.overridePose=null,e.overrideRot=0,e.mirror=!1,e.faceDir=null,e.clipParam=null);const i=Nn(e),s=a<(e.awakeUntil||0);return ga&&i?"angry":Tt?i?"write":s?e.pose||"idle":e.kind==="cat"||e.kind==="whale"?"loaf":"sleep":Rt?"sleep":!i&&!s&&(e.kind==="cat"||e.kind==="whale")&&S(a/9e3)%2===1?"loaf":e.pose||"idle"},nc=(e,a)=>e.stackedOn&&e.balRot&&!e.dragging?e.balRot:a<e.overrideUntil&&e.overrideRot?e.overrideRot:e.rot,ou=e=>{if(!e)return!1;const a=M(),r=gi(),i=(y,F)=>y.dragging||y.ballisticActive||y.leap||y.sideEdgeSnap&&r||y.sideEdgeDirectUntil>0&&a<y.sideEdgeDirectUntil||F&&(y.y||0)<-.4;if(i(e,!e.stackedOn))return!0;const s=e.stackedOn?Gi(e.id):null;return!!(s&&s!==e&&i(s,!0))},sc=(e,a,r,i,s,y)=>{r?e.setAttribute?.(a,"1"):e.removeAttribute?.(a),e.style[i]=r?s:y},Ws=(e,a)=>{if(!a||!a.style)return!1;const r=ou(e),i=!!e?.dragging;return e.lastDomDirect!==r&&(e.lastDomDirect=r,sc(a,"data-direct",r,"transition","none","")),e.lastDomDrag!==i&&(e.lastDomDrag=i,sc(a,"data-dragging",i,"cursor","grabbing","grab")),nn(),r},Is=(e,a)=>a?m(e*100)/100:m(e),Hs=(e,a=M())=>{if(!e.el)return;let r=e.y;if(e.stackedOn){const C=Gi(e.id),x=pr(C||e);e.x=Yr(x-48),r=sn(e)+(Me==="leap"?-rt:Me==="peek"&&!e.dragging?ji:0)}else Me==="leap"&&!e.dragging&&e.y===0?r-=rt:Me==="peek"&&!e.dragging&&(r+=ji);const i=Ws(e,e.el),s=e.stackedOn?Ql(e.id):0,y=Is(e.x,i),F=Is(r+(a<e.nodUntil?e.nodY:0),i),X=Me==="peek"?"8":e.dragging?"38":s>0?String(24+s*2):"24";e.lastDomX!==y||e.lastDomY!==F?(e.lastDomX=y,e.lastDomY=F,e.el.style.transform=`translate3d(${y}px, ${F}px, 0)`,Cn.domTransformWrites+=1):Cn.domTransformSkips+=1;const W=Ui(B?0:nc(e,a));e.lastDomRot!==W&&(e.lastDomRot=W,e.lastRender.lastRot=W,e.canvas?.style&&(e.canvas.style.transform=W?`rotate(${W}deg)`:""),Cn.domTransformWrites+=1),e.lastDomZ!==X&&(e.lastDomZ=X,e.el.style.zIndex=X)},lu=(e,a,r)=>{N>=e.nextBlinkTick&&(e.blinkTick=N,e.blinkDouble=O()<.15,e.nextBlinkTick=N+Te(2400,6e3)+(e.blinkDouble?5:3));const i=N-e.blinkTick,s=e.blinkDouble?an:Mr,y={blinkStage:i>=0&&i<s.length?s[i]:null,breath:!1,earTwitch:null,clawSnap:null,glance:0},F=a==="idle"&&!e.seq&&!e.dragging;if(H||!F)return N>=e.nextBreathTick&&(e.nextBreathTick=N+Te(800,1800)),N>=e.nextTwitchTick&&(e.nextTwitchTick=N+Te(1500,4e3)),N>=e.nextSnapTick&&(e.nextSnapTick=N+Te(1500,4e3)),e.glanceDir=0,r>=e.nextGlanceAt&&(e.nextGlanceAt=r+$e(1500,4e3)),y;N>=e.nextBreathTick&&(e.breathTick=N,e.nextBreathTick=N+Te(2800,4200));const X=N-e.breathTick;if(y.breath=X>=0&&X<2,e.kind==="cat"||e.kind==="dragon"||e.kind==="whale"){N>=e.nextTwitchTick&&(e.twitchTick=N,e.twitchLen=O()<.5?1:2,e.twitchSide=O()<.5?"L":"R",e.nextTwitchTick=N+Te(6e3,1e4));const W=N-e.twitchTick;W>=0&&W<e.twitchLen&&(y.earTwitch=e.twitchSide)}if(e.kind==="clawd"||e.kind==="dragon"||e.kind==="whale"){N>=e.nextSnapTick&&(e.snapTick=N,e.snapSide=O()<.5?"L":"R",e.nextSnapTick=N+Te(8e3,12e3));const W=N-e.snapTick;W>=0&&W<4&&W%2===0&&(y.clawSnap=e.snapSide)}return!e.glanceDir&&r>=e.nextGlanceAt&&(e.glanceDir=O()<.5?-1:1,e.glanceUntil=r+$e(600,1800),e.glanceSecond=O()<.3),e.glanceDir&&r>=e.glanceUntil&&(e.glanceSecond?(e.glanceDir=-e.glanceDir,e.glanceUntil=r+$e(500,1400),e.glanceSecond=!1):(e.glanceDir=0,e.nextGlanceAt=r+$e(4e3,9e3))),y.glance=e.glanceDir,y},cu=()=>{for(const e of cr()){const a=Ie[e],r=a.stackedOn?$a(a.stackedOn):null,i=r&&!H&&r.prevCx!=null?t(-8,l(8,-(pr(r)-r.prevCx)*4)):0;a.balRot=k(i)>=k(a.balRot)?i:a.balRot*.55+i*.45,k(a.balRot)<.4&&(a.balRot=0)}for(const e of _n())e.prevCx=pr(e)},uu=e=>{const a=Number(e.phaseOff)||0,r=(a*2+(e.kind==="cat"?1:e.kind==="whale"?3:0))%18;if(bo())return H||(N+a)%12<6?"sleepBubble0":"sleepBubble1";if(H)return"dozeZ1";const i=(N+r)%18;return i<4?"dozeZ0":i<8?"dozeZ1":i<12?"dozeZ2":null},du=()=>kt&&Qe.some(e=>e.act&&e.act.type==="ride"&&N>=e.act.start),pu=(e,a,r)=>{const i=e.act;if(!i)return null;const s=N-i.start;if(s<0)return null;let y=s,F=-1;for(let ra=0;ra<i.segs.length;ra++){if(y<i.segs[ra].ticks){F=ra;break}y-=i.segs[ra].ticks}if(F<0)return e.act=null,null;const X=i.segs[F],W=(y+1)/X.ticks,C=X.x0+(X.x1-X.x0)*W,x=X.y0+(X.y1-X.y0)*W-(X.arc||0)*oe(se*W);if(i.abort&&i.abort(F)){e.px=e.lastX=Ls(C);const ra=m(x/2)*2;return e.y=ra<0?ra:0,e.act=null,i.onAbort&&i.onAbort(),e.y<0&&vc(e,0,0,{noSnap:!0}),null}X.x1!==X.x0?e.mirror=X.x1<X.x0:X.face&&(e.mirror=X.face<0);const K=it[e.id],Pe=N-e.blinkAt>=0&&N-e.blinkAt<2;let qe;return X.sprite==="walk"?qe=N%2?r.walkB:K:X.sprite==="trick"?qe=r.trick:X.sprite==="wave"?qe=H||y%4<2?r.trick:K:X.sprite==="sit"?qe=y>=8&&y<14&&y%4<2?r.trick:Pe?Gr(K):K:qe=Pe?Gr(K):K,{x:m(C),y:m(x/2)*2,sprite:qe||a,mirror:e.mirror,hopPx:X.hop&&!H&&y%4<2?-2:0}},Io=e=>12+e.lastX+20,Ls=e=>{const{minPx:a,maxPx:r}=Sl();return G(m(e),a,r)},ic=e=>Qe.filter(a=>!a.act||N-a.act.start<0).sort((a,r)=>k(Io(a)-e)-k(Io(r)-e))[0]||null,Tl=(e,a)=>!e.dragging&&!e.ballisticActive&&!e.stackedOn&&!e.seq&&e.y===0&&!(e.overridePose==="dangle"&&a<e.overrideUntil),Wn=(e,a,r,i,s)=>({ticks:e,x0:a,x1:r,y0:0,y1:0,sprite:i,...s}),oi=()=>{kt&&Qe.forEach((e,a)=>{if(e.act&&e.act.type==="ride")return;const r=Ls(e.lastX);e.act={type:"wave",start:N+1+a*2,segs:[Wn(14,r,r,"wave",{hop:!0})]}})},oc=e=>{!kt||H||Qe.forEach((a,r)=>{if(a.act&&a.act.type==="ride")return;const i=Io(a)-e;if(k(i)>=64)return;const s=i>=0?1:-1,y=Ls(a.lastX),F=Ls(y+s*26);a.act={type:"scatter",start:N+r%2,segs:[Wn(5,y,F,"walk",{arc:6}),Wn(4,F,F,"still",{face:-s}),Wn(9,F,y,"walk")]}})};let lc=0;const fu=e=>{const a=M(),r=Ie.whale||De().find(ra=>ra.kind==="whale")||De()[0];if(!r||!kt||H||Rt||!Tl(r,a)||!e&&yi())return!1;const i=ic(r.x+48);if(!i)return!1;const s=Ls(i.lastX),y=s+32<r.x+48,F=Ls(y?r.x-26:r.x+58),X=y?-1:1,W=k(F-s),C=G(m(W/7),3,36),x=G(m(W/10),4,28);i.act={type:"chase",start:N+1,segs:[Wn(C,s,F,"walk"),Wn(6,F,F,"wave",{face:-X}),Wn(x,F,s,"walk",{hop:!0})]};const K=lc+=1,Pe=(C+1)*100,qe=()=>K===lc&&!ve&&!H&&Ie[r.id]===r&&!r.dragging&&!r.stackedOn&&!Rt;return st(Pe,()=>{qe()&&(ut(r,"wow",500,{sym:"bang"}),$t())}),st(Pe+500,()=>{qe()&&ut(r,"walk",1200,{patrolDir:X,mirror:X>0,sym:"spark",symDurationMs:600})}),st(Pe+1750,()=>{qe()&&(ut(r,r.kind==="whale"?"whaleSpout":"tilt",950,r.kind==="whale"?{sym:"spark"}:{rot:-9,sym:"q"}),$t())}),st(Pe+2750,()=>{qe()&&!yi()&&as(!0)}),!0},cc=e=>{const a=M(),r=Ie.clawd||De().find(ra=>ra.kind==="clawd")||De()[0];if(!r||!kt||H||Rt||Me!=="none"||!Tl(r,a)||wi(r.id)||!e&&yi())return!1;const i=ic(r.x+48);if(!i)return!1;const s=Ls(i.lastX),y=r.x,F=Ls(m(r.x+16)),X=r.kind==="clawd"?-22:-19,W=s+32<r.x+48?-1:1,C=Ls(F+W*36),x=t(1,l(36,m(k(C-s)/7))),K=22,Pe={type:"ride",start:N+1,segs:[Wn(x,s,C,"walk"),Wn(4,C,F,"trick",{y1:X,arc:10}),Wn(K,F,F,"sit",{y0:X,y1:X,face:-W}),Wn(4,F,C,"trick",{y0:X,arc:8}),Wn(t(2,x),C,s,"walk")],abort:ra=>ra>=1&&ra<=3&&(Ie[r.id]!==r||r.dragging||r.stackedOn||wi(r.id)||r.y!==0||k(r.x-y)>2||Me!=="none"||Rt),onAbort:()=>{r.overridePose==="carry"&&(r.overrideUntil=0)}};i.act=Pe;const qe=(1+x+4)*100;return st(qe,()=>{i.act!==Pe||Ie[r.id]!==r||(ut(r,"carry",K*100+60),$t())}),st(qe+(K+4)*100,()=>{i.act!==Pe||Ie[r.id]!==r||(ut(r,"happy",700,{sym:"spark"}),$t())}),!0},mu=()=>{if(!Er.length){(!hn||tr.width||tr.height)&&Bs();return}hn=!1;const e=t(240,Ns()),a=160,r=m(e*te),i=m(a*te);tr.style?.display==="none"&&(tr.style.display=""),(tr.width!==r||tr.height!==i)&&(tr.width=r,tr.height=i,tr.style&&(tr.style.width=`${e}px`,tr.style.height=`${a}px`));const s=tr._ctx||(tr._ctx=tr.getContext("2d"));if(!s){Er.length=0,Bs();return}s.setTransform(te,0,0,te,0,0),s.clearRect(0,0,e,a),s.imageSmoothingEnabled=!1;for(let y=Er.length-1;y>=0;y--){const F=Er[y];if(F.life+=1,F.life>F.maxLife){Er.splice(y,1);continue}F.x+=F.vx,F.y+=F.vy,F.vy+=.28,s.fillStyle=F.life%3===1?"#FFFFFF":F.color,s.fillRect(m(F.x/3)*3,m((a-8+F.y)/3)*3,F.size,F.size)}Er.length||Bs()};let uc=-1;const Rl=e=>{if(!Kr.on||!e)return[0,0];const a=pr(e)-Kr.x,r=e.stackedOn?sn(e):e.y||0,i=m(Kr.s*t(0,1-k(a)/240)*t(0,1-k(r)/48)*5);return[i,i>0?G(m(-a/75),-2,2):0]},$t=(e=M())=>{if(Bt()){Qr();return}Rs(),ni(),Dr(!1);const a=Ln(!1),r=lt[a]||"",i=r?`${a}|${Ns()}|${Cr()?1:0}|${Xr(r)}`:a;Va&&!H&&!Rt&&uc!==N&&(uc=N,N%3===0&&(An=(An+1/12)%1));const s=De(),y=s.some(C=>C.stackedOn)||kt&&Qe.some(C=>C.stackedOn);y&&es();let F=!1;for(const C of cr()){const x=Ie[C];if(!x||!x.canvas)continue;if(x.typeWriteUntil>0&&N!==x.typeWriteTick){const Tn=x.typeWriteUntil-e;x.typeWriteUntil=0,Tn>0&&!H&&!Rt&&!x.dragging&&!x.stackedOn&&!(x.overridePose&&e<x.overrideUntil)&&ut(x,"write",Tn,{face:"left",sym:"note"})}let K=Wo(x,e);const Pe=tc(x);if(K==="walk"&&!x.dragging&&!x.stackedOn&&!x.leap&&e<x.overrideUntil&&!H&&x.walkStepTick!==N){x.walkStepTick=N,F=!0;const{minAx:Tn,maxAx:js}=us(),eo=x.avoidStopX!=null?1.4:e<x.passBoostUntil?1.4*1.55:1.4;if(x.avoidStopX!=null){const ir=x.avoidStopX,ns=ir<x.x?-1:1;x.patrolDir=ns,x.faceDir=ns<0?"left":"right";const fs=x.x+ns*eo;(ns<0?fs<=ir:fs>=ir)?(x.x=ir,x.avoidStopX=null,x.avoidWalk=!1,x.avoidDir>0&&(x.avoidHomeX=null),x.avoidDir=0,x.overridePose==="walk"&&(x.overridePose=null,x.overrideUntil=0,x.faceDir=null)):x.x=fs}else x.x=Yr(x.x+x.patrolDir*eo),(x.x<=Tn+2||x.x>=js-2)&&(x.patrolDir*=-1);y&&es()}if(x.stackedOn&&x.perchUntil>0&&e>=x.perchUntil&&!x.dragging){x.perchUntil=0;const Tn=sn(x),js=x.kind==="whale"?1:-1;x.stackedOn=null,un(x,{keepFly:!0}),x.y=Tn,yo(x,js*2.8,-3.6,{noSnap:!0})}if(x.leap&&!x.dragging){const Tn=x.leap,js=l(1,(N-Tn.startTick+1)/t(1,Tn.ticks)),eo=Tn.cx0+(Tn.cx1-Tn.cx0)*js;if(ds(x,eo),x.y=-m(Tn.peak*oe(se*js)),K=js<1?"spinHop":"idle",js>=1)if(x.leap=null,x.y=0,Tn.landOnto){const ir=$a(Tn.landOnto);ir&&!ir.dragging&&_r(ir.id).length<Sn()?(x.stackedOn=ir.id,x.perchUntil=e+7600,x.sym="heart",x.symUntil=e+1e3,Xn(x,[["happy",1,2,-1,0]]),es()):(Xn(x,[["idle",1,2,-1,0]]),ts())}else Xn(x,[["idle",1,2,-1,0]]),ts();es()}x.stackedOn&&K==="idle"&&k(x.balRot)>1.5&&(K="balance");const qe=B?B.sym||null:x.sym&&e<x.symUntil?x.sym:Rt&&K==="sleep"?uu(x):K==="sleep"||K==="loaf"?N%8<4?"z1":"z2":K==="angry"?"vein":null,ra=B?B.tick:K==="write"?xt>=3?N:S(N/2):N,Aa=lu(x,K,e);x.lastFx=Aa;const vr=!!wi(C),_t=B?B.pose:vr&&K==="idle"?"squash":K,Wr=_t==="sulk"&&!H&&!B?N%4<2?0:-3:0,Bn=Pe?.lift&&!H?Pe.lift*3:0,Oa=Wr+Bn;let nr=B?B.sqW:Pe?Pe.sqW:0,sr=B?B.sqH:Pe?Pe.sqH:0;!B&&!Pe&&vr&&K!=="idle"&&(sr=-1),x.lastSq={w:nr,h:sr};const na=N-x.forceTwitchStart,Sr=na>=0&&na<4&&na!==2?x.forceTwitchSide:null,oa=C==="clawd"&&Fr&&!vr&&!du(),xr=!H&&S(N/6)%2===1,kr=x.dragging||x.y<-2||!!x.stackedOn,Ks=B?null:Aa.blinkStage,vi=B?!1:Aa.breath,br=B?null:Sr||Aa.earTwitch,Ir=B?null:Aa.clawSnap,xi=B?0:x.eyeScan||Aa.glance,ps=x.kind==="whale"&&Va,zc=ps?m(An*12):0,Ms=ps?S(N/2)%10:-1,sl=B?B.mirror:!!x.mirror,Xl=m(Number(Oa||0)/3)*3,Hn=x.lastRender,Wl=x.canvas.width,Il=x.canvas.height,Hl=!B&&!Pe&&!x.dragging&&!x.ballisticActive&&!x.leap&&!(x.y<-3)&&(_t==="idle"||_t==="sleep"||_t==="loaf")?[_t,_t==="idle"?x.kind==="clawd"||H?0:S(ra/3)&1:_t==="loaf"&&(x.kind==="cat"||x.kind==="whale")?S(ra/4)&1:0,qe,Ks,vi,br,Ir,xi,oa&&(xr?2:1),kr,sl,vr,ps&&`${zc}_${Ms}`,Zn,i,m(x.x),m(x.stackedOn?sn(x):x.y||0)].join("|"):null;if(Hl&&Hn.poseKey===_t&&Hn.ek===Hl&&Hn.cw===Wl&&Hn.ch===Il){Cn.canvasSkips+=1,Cn.evalSkips+=1;continue}const qc=fr(x.kind,_t,ra,{clipTick:B?B.tick:t(0,N-x.clipStartTick),sym:qe,blinkStage:Ks,breath:vi,earTwitch:br,clawSnap:Ir,clipParam:x.clipParam,reduced:H,crystal:oa,crystalBob:xr,eyeScan:xi,noShadow:kr,dir:x.faceDir||(x.vx<0||x.patrolDir<0?"left":"right")});ps&&!H&&(x.dragging||x.leap||x.y<-3||Pe?.lift||_t==="walk"&&e<x.overrideUntil)&&go(pr(x),sn(x)-6,1,!0);const Kl=!!B?.ruler,[Qi,Xc]=B?[0,0]:Rl(x),ki=B?null:x.dragging||x.ballisticActive?x._habL||null:bn(x,a,!0),Fo=ki?ki.lv:0,il=ki?ki.dir:0,Wc=ki?ki.tone:"amber",Ic=ki?ki.dark:!0,Hc=`${x.kind}:${oa?1:0}:${Kl?1:0}:${ps?`p${zc}_${Ms}`:"0"}${Qi?`:r${Qi}_${Xc}_${Kr.t}_${Kr.d?1:0}`:""}${Fo?`:h${Fo}_${il}_${Wc}_${Ic?1:0}`:""}`,Kc=ft(qc);if(Hn.ek=Hl,Hn.poseKey===_t&&Hn.frameIdx===Kc&&Hn.flip===sl&&Hn.tintState===Hc&&Hn.tyPx===Xl&&Hn.sqW===nr&&Hn.sqH===sr&&Hn.cw===Wl&&Hn.ch===Il)Cn.canvasSkips+=1;else{Object.assign(Hn,{poseKey:_t,frameIdx:Kc,flip:sl,tintState:Hc,tyPx:Xl,sqW:nr,sqH:sr,cw:Wl,ch:Il});const Tn=ps?(ir,ns,fs,Pr)=>ir==="#"?Ta(ns,fs,An,!1):ir==="s"?Ta(ns,fs,An,!0):Pr[ir]:null,js=Kl||ps&&(Ms<3||Ms>=5&&Ms<8)?(ir,ns,fs,Pr)=>{if(ps&&(Ms<3||Ms>=5&&Ms<8)){const Rn=Ms<3,Ys=(ns+(Rn?7:16))*Pr,Gs=(fs+(Rn?-1:0))*Pr;ir.fillStyle="#FFFFFF",ir.fillRect(Ys,Gs,Pr,Pr),(Ms===1||Ms===6)&&(ir.fillRect(Ys-Pr,Gs,Pr,Pr),ir.fillRect(Ys+Pr,Gs,Pr,Pr),ir.fillRect(Ys,Gs-Pr,Pr,Pr),ir.fillRect(Ys,Gs+Pr,Pr,Pr))}Kl&&(ir.fillStyle="rgba(234,67,53,0.92)",ir.fillRect(0,(fs+10)*Pr-1,(ns+20)*Pr,1))}:null,eo=Qi>0||Fo>0?(ir,ns,fs,Pr,Rn)=>{if(typeof ir.createRadialGradient!="function")return;const Ys=(Pr+10)*Rn;ir.save(),ir.globalCompositeOperation="source-atop";const Gs=(Zs,Vs,li,to,ol,ll,Bu,jc,Tu,jl,Ru,Pu)=>{const cl=ir.createRadialGradient(Zs,Vs,0,Zs,Vs,li);cl.addColorStop(0,`rgba(${jc},${Tu.toFixed(3)})`),jl&&cl.addColorStop(Pu,`rgba(${jl},${Ru.toFixed(3)})`),cl.addColorStop(1,`rgba(${jl||jc},0)`),ir.fillStyle=cl,ir.fillRect(to,t(0,ol),ll,Bu)};if(Qi>0){const Zs=de[Kr.t]||de.default,Vs=Kr.d?0:2,li=Qi/5*(Kr.d?1:.65),to=(fs+8)*Rn+Xc*9;Gs(to,Ys+2,34,0,Ys-30,ns,30,Zs[Vs],.36*li,Zs[Vs+1],.16*li,.5),Gs(to,Ys,26,0,Ys-Rn,ns,Rn,Zs[Vs],.3*li)}if(Fo>0){const Zs=de[Wc]||de.amber,Vs=Ic?0:2,li=Fo/10*(Qi>0?.85:1),to=(fs+8)*Rn+il*12,ol=(Pr+6)*Rn;if(Gs(to,ol,32,0,(Pr-2)*Rn,ns,13*Rn,Zs[Vs],.42*li,Zs[Vs+1],.18*li,.52),il!==0){const ll=(fs+(il>0?14:1))*Rn;Gs(ll+Rn*.5,ol,20,ll-Rn,(Pr-1)*Rn,Rn*3,11*Rn,Zs[Vs],.34*li)}}ir.restore()}:null;qt(x.canvas,te,Ki,ys,3,J[x.kind],qc,{ctx:x._ctx,mirror:sl,tyPx:Xl,sqW:nr,sqH:sr,rotDeg:0,colorResolver:Tn,overlayPainter:js,rimPainter:eo}),Cn.canvasDraws+=1}}const X=kt?"flex":"none";if(Uo!==X&&(Uo=X,Ss.style.display=X),kt){ti(!0);const{minPx:C,maxPx:x}=Sl();if(!H&&!Rt&&Me!=="peek"&&Vr!==N){Vr=N;const K=Qe.filter(qe=>!qe.dragging&&!qe.ballisticActive&&!qe.stackedOn&&!qe.leap&&qe.y===0),Pe=Nt(K,{minX:C,maxX:x,contactDist:26,nowTick:N});Pe.length&&Rr(Pe[0].type,Pe[0].pair,e)}es(),Qe.forEach((K,Pe)=>{const qe=Sa[K.id],ra=!H&&!Rt&&Me!=="peek";if(K.stackedOn&&K.perchUntil>0&&e>=K.perchUntil&&!K.dragging){K.perchUntil=0;const Ir=sn(K),xi=Pe%2===0?-1:1;K.stackedOn=null,K.y=Ir,vc(K,xi*2.8,-3.6,{noSnap:!0})}if(K.leap&&!K.dragging){const Ir=K.leap,xi=l(1,(N-Ir.startTick+1)/t(1,Ir.ticks));if(ds(K,Ir.cx0+(Ir.cx1-Ir.cx0)*xi),K.y=-m(Ir.peak*oe(se*xi)),xi>=1){K.leap=null,K.y=0;const ps=Ir.landOnto?$a(Ir.landOnto):null;ps&&!ps.dragging&&_r(ps.id).length<Sn()?(K.stackedOn=ps.id,K.perchUntil=e+7200,es()):ts()}}const Aa=(N+Pe*7)%24,vr=ra&&!K.stackedOn&&Aa>=18,_t=ra&&N<K.bumpUntilTick,Wr=ra&&N<K.passHopUntilTick;let Bn=K.dragging?N%2===0?qe.walkB:it[K.id]:K.leap||_t||vr&&!Wr||K.stackedOn&&Aa>=20?qe.trick:!K.stackedOn&&ra&&N%4>=2?qe.walkB:it[K.id];N>=K.nextBlink&&(K.blinkAt=N,K.nextBlink=N+Te(2600,6500)),!K.dragging&&N-K.blinkAt>=0&&N-K.blinkAt<2&&!vr&&!_t&&(Bn=Gr(Bn));const Oa=Aa-18;let nr=0;if(!K.dragging&&!K.stackedOn&&!K.leap)if(Wr){const Ir=K.passHopUntilTick-N;nr=Ir===2||Ir===3?-4:-2}else _t?nr=-2:ra&&(nr=(vr?Oa===1||Oa===2?-1:0:(N+Pe*3)%14===0?-1:0)*2);const sr=!K.dragging&&!K.stackedOn&&!K.leap?pu(K,Bn,qe):null,na=sr?sr.sprite:Bn,Sr=sr?!!sr.mirror:!!(ra&&K.dir<0),oa=sr?sr.hopPx:nr,xr=Ws(K,K.canvas);let kr,Ks;if(K.stackedOn&&!K.dragging)kr=Is(pr(Gi(K.id)||K)-32,xr),Ks=Is(sn(K)+(Me==="peek"?ji:0),xr),K.px=kr,K.lastX=m(kr);else if(sr)kr=sr.x,Ks=sr.y,sr.y===0&&(K.px=K.lastX=G(sr.x,C,x));else{const Ir=K.dragging?K.px:G(ra?K.px:K.px??K.x,C,x);kr=Is(Ir,xr),Ks=Is((K.y||0)+(Me==="peek"&&!K.dragging&&!K.stackedOn&&!K.leap?fo:0),xr),K.lastX=m(kr)}const vi=ii(K);if(!K.canvas)return;const br=`${ft([na])}|${Sr?1:0}|${oa}|${K.canvas.width}`;K.lastFrameKey!==br&&(K.lastFrameKey=br,qt(K.canvas,te,2,5,2,J[K.id],[na],{ctx:K._ctx,mirror:Sr,tyPx:oa})),ks(K,kr,Ks,vi,K.dragging||K.ballisticActive?K.rot:0)})}const W=s.find(C=>C.dragging);(F||W||y||kt||s.some(C=>C.leap||C.ballisticActive))&&ts(W?W.id:(Qe.find(C=>C.dragging)||{}).id||null);for(const C of s)Hs(C,e);if(kt){const C=Me==="peek"?fo:0;for(const x of Qe)!x.dragging&&!x.ballisticActive&&!x.stackedOn&&!x.act&&!x.leap&&x.y===0&&(Ws(x,x.canvas),ks(x,m(x.px),C,null,0))}(Er.length||!hn)&&mu()},ut=(e,a,r,i={})=>{const s=M();e.overridePose=a,e.overrideUntil=s+r,e.overrideRot=i.rot||0,e.mirror=!!i.mirror,e.faceDir=i.face||null,e.clipParam=i.param??null,e.clipStartTick=N,e.avoidStopX=null,e.avoidWalk=!1,e.avoidDir=0,i.sym&&(e.sym=i.sym,e.symUntil=s+(i.symDurationMs||r)),i.patrolDir&&(e.patrolDir=i.patrolDir)},un=(e,a={})=>{if(e){if(a.keepFly||(e.flying+=1),a.keepBallistic||(e.ballisticActive=!1),e.leap=null,a.keepVel||(e.vx=e.vy=0),e.rot=0,ua(e)){a.keepAct||(e.act=null);return}a.keepPose||(e.overridePose=null,e.overrideUntil=0),e.typeWriteUntil=0,e.avoidStopX=null,e.avoidWalk=!1,e.avoidDir=0,e.avoidHomeX=null,e.overrideRot=e.balRot=0,a.keepMirror||(e.mirror=!1),e.faceDir=e.clipParam=null,a.keepSeq||(e.seq=e.seqThen=null)}};function dc(){Er.length=0,Bs();for(const e of De()){const a=e.overridePose&&e.overridePose!=="walk"&&e.overridePose!=="dangle";un(e,{keepPose:a}),e.passBoostUntil=0,e.stackedOn||(e.y=0)}Qe.forEach(e=>{un(e,{keepAct:!!(e.act&&e.act.type==="wave")}),e.bumpUntilTick=-1,e.passHopUntilTick=-1,e.cooldownTick=-1,e.stackedOn||(e.y=0,e.px=e.x,e.lastX=e.x)});for(const e of De())e.overridePose==="carry"&&(e.overrideUntil=0);as(!1)}const hu=(e,a=null)=>{Va=!Va,Xt(Va);const r=a||Ie.whale||De().find(y=>y.kind==="whale")||mn();if(!r)return;un(r);const i=pr(r),s=sn(r);Va?(go(i,s-18,12,!1),r.kind==="whale"?ut(r,"whaleSpout",1500,{sym:"spark"}):Xn(r,rc("spinHop")),r.sym="spark",r.symUntil=e+1500,Rr("chromaAwaken",r.id,e)):(go(i,s-16,6,!0),ut(r,r.kind==="whale"?"whaleSpout":"groom",900,{sym:"note"}),Rr("chromaRest",r.id,e))},pc=(e,a=M())=>!e||ua(e)?!1:Rt?!0:!Nn(e)&&a>=(e.awakeUntil||0)&&(Tt||(e.kind==="cat"||e.kind==="whale")&&S(a/9e3)%2===1),Pl=(e,a)=>{if(!e)return;const r=M(),i=!!(e._wokeOnDown||pc(e,r));if(e._wokeOnDown=!1,Rt&&!q()&&!Y()&&dr(!1,r),i&&(e.awakeUntil=r+2e4),In(),a&&i){e.flying+=1,e.seq=null,e.pokeCount=0,e.lastPokeAt=r,ut(e,"sulk",1100,{mirror:!0,sym:"vein"}),Rr("sleepWakeGrumpy",e.id,r),$t(r);return}if(e.kind==="whale"){const y=_r(e.id).length;if(y>=4&&(ur.tuned=!0,ur.forged=!0),y>=2&&(Va||ur.tuned&&ur.forged)){for(;En.length&&r-En[0]>2600;)En.shift();if(En.push(r),En.length>=4){En.length=0,e.pokeCount=0,hu(r,e),$t(r);return}ut(e,"whaleSpout",650,{sym:"spark"}),$t(r);return}}r-e.lastPokeAt>4500&&(e.pokeCount=0),e.pokeCount+=1,e.lastPokeAt=r;const s=_r(e.id).length>=2;if(e.pokeCount===1){const y=e.kind==="cat"&&O()<.45?"groom":e.kind==="dragon"&&O()<.55?"dragonFlame":e.kind==="whale"&&O()<.55?"whaleSpout":"happy";ut(e,y,y==="dragonFlame"||y==="whaleSpout"?1400:750,{sym:"spark"}),a&&!s&&yo(e,0,-4.4,{anticipate:!0})}else e.pokeCount===2?(e.flying+=1,e.seq=null,ut(e,"jiggle",950,{sym:"note"})):e.pokeCount===3?(e.flying+=1,ut(e,"tilt",1100,{rot:-9,sym:"q"})):e.pokeCount===4?(ut(e,"wow",950,{sym:"bang"}),a&&!s&&yo(e,0,-3.2,{anticipate:!0})):(e.flying+=1,e.pokeCount=0,ut(e,"sulk",3200,{mirror:!0,sym:"vein"}));$t(r)},Ho="letter,plant,butterfly,walk".split(","),fc={clawd:[..."polish,eat,stretch,spinHop,wave,yawn".split(","),...Ho],cat:[..."groom,eatFish,chaseDot,catStretch,yawnStretch".split(","),...Ho],dragon:[..."dragonFlame,polish,eat,stretch,spinHop,wave,yawn".split(","),...Ho],whale:[..."whaleSpout,eatFish,spinHop,wave,yawn".split(","),...Ho]},gu={wave:1.3,yawn:.6,yawnStretch:1.1,dragonFlame:2.2,whaleSpout:2.2},bu=new Set(["yawn","yawnStretch","stretch","catStretch"]),wu={wave:1500,yawn:1300,yawnStretch:2200,dragonFlame:2400,whaleSpout:2400},bo=()=>{const e=new Date().getHours();return e>=23||e<5},yu=e=>{const a=bo(),r=e.map(s=>(gu[s]??1)*(a&&bu.has(s)?3:1));let i=O()*r.reduce((s,y)=>s+y,0);for(let s=0;s<e.length;s++)if(i-=r[s],i<0)return e[s];return e[e.length-1]},mc=["onFire","cheerSticks","rickroll","siren"],vu=[["chatGreet",.4],["lookNod",.25],["whalePlay",.2],["readAlong",.15]],hc=()=>{let e=O();for(const[a,r]of vu)if((e-=r)<0)return a;return"chatGreet"},yi=()=>Tt||ga||Me!=="none"||De().some(e=>e.dragging||e.stackedOn)||Qe.some(e=>e.dragging||e.stackedOn);let gc=0;const Ko={lookNod:e=>{const a=e.mains,r=[];for(let i=0;i<a.length;i+=2){const s=a[i],y=a[i+1];if(y){const F=qi(s,y);r.push([0,s.id,"lookNod",2e3,{face:F,param:5}]),r.push([0,y.id,"lookNod",2e3,{face:F==="right"?"left":"right",param:9}])}else r.push([0,s.id,"lookNod",2e3,{face:"left",param:5}])}return{dur:2500,steps:r}},readAlong:e=>({dur:2500,steps:e.mains.map((a,r)=>[0,a.id,"readAlong",1600,r%2===0?{sym:"note"}:{}])}),chatGreet:e=>({dur:2500,steps:[...e.mains.map(a=>a.kind==="dragon"?[0,a.id,"dragonFlame",2200,{sym:"spark"}]:a.kind==="whale"?[0,a.id,"whaleSpout",2200,{sym:"heart"}]:a.kind==="cat"?[0,a.id,"chatGreet",2400,{mirror:!0,sym:"note"}]:[0,a.id,"chatGreet",2400,{sym:"heart"}]),[0,"crabsWave"]]}),whalePlay:e=>{const a=e.mains.find(X=>X.kind==="whale")||e.mains.find(X=>X.kind==="cat"),r=e.mains.find(X=>X!==a&&X.kind==="clawd")||e.mains.find(X=>X!==a);if(!a||!r)return Ko.chatGreet(e);const i=r.x<a.x?-1:1,s=l(16,m(t(0,k(r.x-a.x)-46)/1.4)),y=s*100,F=[];return s>=2&&F.push([0,a.id,"walk",y,{patrolDir:i}]),F.push([y,a.id,a.kind==="whale"?"whaleSpout":"groom",1600,{mirror:i<0}]),F.push([y+400,r.id,"pet",1300,{sym:"heart"}]),s>=2&&F.push([y+1700,a.id,"walk",y,{patrolDir:-i}]),F.push([y*2+1800,"resetHome"]),{dur:y*2+2e3,steps:F}},catRub:e=>Ko.whalePlay(e)},bc=e=>{const a=M(),r=De();if(!r.length){kt&&(oi(),$t(a));return}const i=(Ko[e]||Ko.chatGreet)({mains:r,now:a}),s=gc+=1;Ha=a+(i.dur||2500);const y=()=>s===gc&&!ve&&!yi()&&!H&&!q()&&!Z(),F=X=>{const[,W,C,x,K]=X;W==="crabsWave"?oi():W==="resetHome"?as(!1):$(W)?W():ie(Ie,W)&&Ie[W]&&ut(Ie[W],C,x,K||{})};for(const X of i.steps)X[0]?st(X[0],()=>{y()&&(F(X),$t())}):F(X);$t(a)},Nl=()=>!ve&&!Rt&&!tt&&!Re()&&!Y()&&!q()&&!Z()&&!ue(),wc=()=>{if(ve||Re()||tt){is=0;return}if(!yi()&&!H&&Nl()){const e=M(),a=De(),r=a.every(s=>!s.overridePose||e>=s.overrideUntil),i=Qe.some(s=>s.act);if(!a.length)kt&&!i&&O()<.35&&(oi(),$t(e));else if(kt&&r&&!i&&O()<.18){const s=O();(s<.4?fu(!1):s<.8?cc(!1):(oi(),!0))&&$t(e)}else if(r&&O()<.3)bc(hc());else{const s=a[Hi%a.length];if(Hi+=1,!s.overridePose||e>=s.overrideUntil){if(O()<.06)ut(s,mc[S(O()*mc.length)],3800);else{const y=yu(fc[s.kind]||fc.clawd);if(ut(s,y,wu[y]||3600,{patrolDir:O()<.5?-1:1}),y==="walk"){const F=s,X=()=>!yi()&&!H&&Ie[F.id]===F&&!F.seq&&F.y===0&&!q();st(3700,()=>{X()&&ut(F,"walk",3600,{patrolDir:-F.patrolDir})}),st(7400,()=>{X()&&as(!0)})}}$t(e)}}}is=Nl()?setTimeout(wc,4600+m(O()*2600)):0},Ll=e=>{clearTimeout(is),is=Nl()?setTimeout(wc,e??4600+m(O()*2600)):0};Ll(3800);const Ml=(e,a=M())=>{if(!e||e.dragging)return!1;const r=_r(e.id),i=Sn(),s=pr(e),y=e.y||0,F=new Set(r);for(const X of _n()){const W=Gi(X.id);if(!W||F.has(W.id)||(F.add(W.id),W.dragging||W.ballisticActive||W.leap||(W.y||0)<-4)||!ua(W)&&a<W.overrideUntil&&["onFire","siren","spinHop"].includes(W.overridePose))continue;const C=_r(W.id);if(C.length+r.length>i)continue;const x=$a(C[C.length-1]);if(!x||x.dragging||x.ballisticActive||x.leap||(x.y||0)<-2&&!x.stackedOn)continue;const K=sn(x)-ls(x.id,e);if(k(s-pr(x))<=28&&y>=K-24&&y<=K+20)return un(e,{keepFly:!0}),e.stackedOn=x.id,e.y=e.perchUntil=0,_r(e.id).length>=4&&(ur.tuned=!0,ur.forged=!0),ua(e)||(e.overridePose="happy",e.overrideUntil=a+950,e.sym="heart",e.symUntil=a+1100,Xn(e,[["happy",1,2,-1]])),es(),$t(a),!0}return!1},xu=(e,a)=>{if(!e)return;const r=_r(e.id).length,i=(W,C)=>{e.ballisticActive=!1,e.vx=e.vy=e.rot=e.y=0,W?(e.stackedOn=W.id,C&&!ua(e)&&Xn(e,[["idle",1,2,-1]]),es()):(e.stackedOn=null,C&&!ua(e)&&Xn(e,ac(1)),ts())};if(H){e.flying+=1;const W=a?$a(a):null;i(W&&!W.dragging&&_r(W.id).length+r<=Sn()?W:null,!1),$t();return}const s=e.flying+=1;e.ballisticActive=!0,Ws(e,ua(e)?e.canvas:e.el);let y=.65,F=M();const X=W=>{if(ve||s!==e.flying||e.dragging){(ve||e.dragging)&&(e.ballisticActive=!1);return}const C=t(.5,l(2.5,(W-F)/16.6667));F=W;let x=a?$a(a):null;x&&(x.dragging||_r(x.id).includes(e.id)||_r(x.id).length+r>Sn())&&(x=null);const K=x?sn(x)-ls(x.id,e):0;if(Y()||q()||tt){i(x,!1),qn(e,W),Qr();return}if(x){const Pe=pr(e);ds(e,Pe+(pr(x)-Pe)*l(1,.35*C))}if(y=l(14,y+.54*C),e.y+=y*C,e.vy=y,e.y>=K){i(x,!0),qn(e,W),$t(W);return}es(),qn(e,W),Yt(X)};Yt(X)},jo=e=>{const a=$a(e);if(!a)return;const r=a.stackedOn||null,i=wi(e);if(i){const s=sn(i),y=pr(i);i.stackedOn=null,i.perchUntil=0,un(i,{keepFly:!0}),ds(i,y),i.y=s}a.stackedOn=null,a.perchUntil=0,i&&xu(i,r)},Yo=e=>{const a=_r(e),r=a.indexOf(e);if(r<0||r>=a.length-1)return!1;const i=a.slice(r+1).map(s=>$a(s)).filter(Boolean).map(s=>({r:s,footY:sn(s),cx:pr(s)}));for(const s of i)s.r.stackedOn=null,s.r.perchUntil=0,un(s.r,{keepFly:!0}),s.r.y=s.footY,ds(s.r,s.cx);return i.forEach((s,y)=>{const F=y%2===0?-1:1;if(H)ds(s.r,s.cx+F*(28+y*18)),s.r.y=0;else{const X=ua(s.r);zi(s.r,F*((X?2.6:2.8)+y*.6),(X?-3.5:-3.8)-y*.4,{noSnap:!0})}}),H&&(ts(),$t()),!0},wo=(e,a,r=null)=>{const i=$a(e),s=$a(a);if(!i||!s||i.id===s.id)return null;const y=M(),F=Gi(s.id)||s;if(F.id===i.id)return null;const X=pr(i),W=pr(F),C=X<=W?1:-1,x=W+C*(Qn(F)+Qn(i)+12),{minX:K,maxX:Pe}=_i(),qe=Qn(i),ra=x>=K+qe+2&&x<=Pe-qe-2,Aa=_r(F.id).length,vr=_r(i.id).length===1&&Aa<Sn();let _t=r||d({canLeap:ra,canPerch:vr});if(_t==="autoPerch"&&!vr&&(_t=ra?"leapfrog":"greetTurn"),_t==="leapfrog"&&!ra&&(_t=vr?"autoPerch":"greetTurn"),_t==="leapfrog"){const Wr=l(62,26+t(0,Aa-1)*14);un(i,{keepFly:!0}),H?(ds(i,x),i.y=0,ts()):(i.leap={cx0:X,cx1:x,peak:Wr,startTick:N,ticks:6,landOnto:null},ua(i)||(i.faceDir=C>0?"right":"left",i.sym="spark",i.symUntil=y+750))}else if(_t==="autoPerch"){const Wr=ec(F.id);un(i,{keepFly:!0}),H?(i.stackedOn=Wr.id,i.y=0,i.perchUntil=y+7200,es()):(i.leap={cx0:X,cx1:pr(Wr),peak:t(26,k(sn(Wr)-ls(Wr.id,i))+10),startTick:N,ticks:5,landOnto:Wr.id},!ua(F)&&!F.dragging&&!F.stackedOn&&ut(F,"walk",2800,{patrolDir:C}))}else _t="greetTurn",ua(i)?(i.act=null,i.bumpUntilTick=N+6,i.blinkAt=N,i.dir=-C,ds(i,X-C*4)):(i.nextBlinkTick=N,i.patrolDir=-C,ut(i,i.kind==="clawd"?"wave":"tilt",560,{face:C>0?"right":"left",sym:"note",rot:i.kind==="cat"?-8:0}),st(520,()=>{!ve&&!yi()&&!H&&!Rt&&!i.dragging&&!i.stackedOn&&ut(i,"walk",2e3,{patrolDir:-C})})),ua(F)?(F.bumpUntilTick=N+5,F.blinkAt=N):(F.nextBlinkTick=N,F.nodY=3,F.nodUntil=y+180);return Rr(_t,`${i.id}->${F.id}`,y),$t(y),_t},yc=(e,a,r,i={})=>{const s=ua(e),y=e.flying+=1,F=!s&&typeof i.reboundTargetX=="number"&&Q(i.reboundTargetX),X=s?14:18,W=F?64:X;let C=G(a,-W,W),x=G(r,-X,X),K=0,Pe=!1;un(e,{keepFly:!0,keepVel:!0,keepBallistic:!0}),e.ballisticActive=!0,s||(e.reboundNoBump=!!i.reboundNoBump,e.overridePose="dangle",e.overrideUntil=M()+3e3),Ws(e,s?e.canvas:e.el);let qe=M();const ra=Aa=>{if(ve||y!==e.flying||e.dragging){(ve||e.dragging)&&(e.ballisticActive=!1);return}if(Y()||q()||tt){if(F){const{minAx:Oa,maxAx:nr}=us();e.x=G(i.reboundTargetX,Oa,nr)}s||(e.reboundNoBump=!1),un(e,{keepFly:!0}),e.y=0,ts(),s?qn(e,Aa):Hs(e,Aa),Qr();return}const vr=t(.5,l(2.5,(Aa-qe)/16.6667));qe=Aa,x+=(s?.46:.44)*vr;const _t=Math.pow(s?.985:.988,vr);C*=_t,x*=_t;const{minAx:Wr,maxAx:Bn}=us();if(s){const{minX:Oa,maxX:nr}=_i(),sr=Qn(e);let na=pr(e)+C*vr;na<Oa+sr?(na=Oa+sr,C=-.45*C):na>nr-sr&&(na=nr-sr,C=-.45*C),ds(e,na),e.y=t(-180,(e.y||0)+x*vr)}else{if(e.x+=C*vr,e.y+=x*vr,F){const Oa=G(i.reboundTargetX,Wr,Bn);(C>=0&&e.x>Oa||C<0&&e.x<Oa)&&(e.x=Oa,C=0)}e.x<Wr?(e.x=Wr,C=-.45*C):e.x>Bn&&(e.x=Bn,C=-.45*C),e.y<-180&&(e.y=-180,x=-.45*x)}if(e.vx=C,e.vy=x,!(!i.noSnap&&x>=0&&Ml(e,Aa))){if(!s&&!i.reboundNoBump){for(const Oa of De())if(Oa!==e&&!Oa.reboundNoBump&&!Oa.dragging&&!Oa.stackedOn&&!e.stackedOn&&k(e.x-Oa.x)<42&&k(e.y-Oa.y)<22&&(e.x<Oa.x&&C>.35||e.x>=Oa.x&&C<-.35)&&Ma("ballistic",Aa,650)){const nr=e.x<Oa.x?-1:1,sr=C;e.x=Yr(Oa.x+nr*42),C=-sr*.46,k(C)<1.6&&(C=nr*1.8),e.sym="sweat",e.symUntil=Aa+750,ut(Oa,"wow",800,{sym:"bang",face:nr<0?"left":"right"}),zi(Oa,G(sr*.62||-nr*2.6,-7.2,7.2),-2.7),Rr("ballisticBump",`${e.id}->${Oa.id}`,Aa),$t(Aa);break}}if(e.y>=0)if(e.y=0,!s&&!Pe&&(Pe=!0,oc(e.x+48)),k(x)>(s?2.6:2.4)&&K<(s?1:2))x=-x*(s?.32:.36),C*=s?.78:.82,K+=1,s||Xn(e,[["flat",1,2,0]]);else{const Oa=k(x);if(F&&(e.x=G(i.reboundTargetX,Wr,Bn)),s||(e.reboundNoBump=!1),un(e,{keepFly:!0}),!s){const nr=ac(Oa>1.2||K>0?2:1);Xn(e,nr),e.throws>=3&&(e.throws=0,ut(e,"angry",1400+iu(nr),{sym:"vein"}))}ts(),s?qn(e,Aa):Hs(e,Aa),$t(Aa);return}e.rot=G(-C*.65,-14,14),e.vx=C,e.vy=x,es(),s?qn(e,Aa):(Hs(e,Aa),Wo(e,Aa)!==e.lastRender.poseKey&&$t(Aa)),Yt(ra)}};Yt(ra)},zi=(e,a,r,i={})=>{if(!e)return;const s=ua(e);if(!s&&Math.hypot(a,r)>2.2&&Yo(e.id),H){un(e,{keepPose:!s&&e.overridePose!=="dangle"}),!s&&typeof i.reboundTargetX=="number"&&Q(i.reboundTargetX)&&(e.x=Yr(i.reboundTargetX)),(i.noSnap||!Ml(e,M()))&&(e.y=0,ts(),s?qn(e):Hs(e),$t());return}if(!s&&i.anticipate&&e.y===0&&!e.stackedOn){const y=e.flying+=1;e.ballisticActive=!1,Xn(e,[["squash",2,2,-1]]),st(200,()=>{e.flying===y&&!e.dragging&&yc(e,a,r,i)});return}yc(e,a,r,i)},yo=zi,vc=zi,Zi=[];let Go=!1,Zo=0,vo=0;const xc=()=>{!ve&&!vo&&(vo=Yt(()=>{vo=0,ve||$t()}))},kc=h&&$(h.cancelAnimationFrame)&&h.cancelAnimationFrame.bind(h)||(typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null),Vo=()=>{Go||ve||(Go=!0,Zo=Yt(e=>{Zo=0,Go=!1,ve||$t(e)}))},xo=(e,a="donut")=>{if(!e||ua(e)||ve)return!1;const r=M();In(),e.pokeCount=0,e.lastPokeAt=0,(e.overridePose==="sulk"||e.overridePose==="angry")&&un(e);const i=a==="coffee"?"feedCoffee":"feedDonut";return ut(e,i,2200,{sym:"heart"}),Rr(i,e.id,r),$t(r),!0},Jo=e=>{const a=ua(e),r=a?e.canvas:e.el,i=a?2.5:7;let s=0,y=0,F=0,X=0,W=720,C=680,x=0,K=0,Pe=0,qe=!1,ra=0,Aa=!1;const vr=na=>{if(Me==="peek"||na.button!==0||a&&!kt)return;if(na.preventDefault(),na.stopPropagation(),!a&&na.altKey){xo(e,"coffee");return}try{e.el.setPointerCapture?.(na.pointerId)}catch{}const Sr=M();if(e.glideUntil&&Sr<e.glideUntil){e.glideSeq=(e.glideSeq||0)+1,e.glideUntil=0;try{const oa=e.el?.getBoundingClientRect?.(),xr=n?.getBoundingClientRect?.();oa&&xr&&Q(oa.left)&&Q(xr.left)&&(Q(oa.width)&&oa.width>0||Q(oa.right)&&oa.right>oa.left)&&(a?ds(e,oa.left-xr.left+20):e.x=Yr(oa.left-xr.left))}catch{}if(a)e.el?.style&&(e.el.style.transition="");else{for(const oa of _r(e.id)){const xr=$a(oa);xr&&(xr.glideSeq=(xr.glideSeq||0)+1,xr.glideUntil=0,xr.el?.style&&(xr.el.style.transition=""))}qn(e)}}if(a||(e.reboundNoBump=!1),a){const{minX:oa,maxX:xr}=_i(),kr=Qn(e);W=oa+kr,C=xr-kr,F=pr(e)}else W=Ns(),F=e.x;s=x=na.clientX,y=K=na.clientY,X=e.stackedOn?sn(e):e.y||0,Pe=Sr,qe=Aa=!1,a||(e._wokeOnDown=pc(e,Sr),e._wokeOnDown&&(e.awakeUntil=Sr+2e4),Rt&&!q()&&!Y()&&dr(!1,Sr)),In(),un(e),a||(clearTimeout(ra),ra=setTimeout(()=>{!qe&&!ve&&(Aa=!0,ut(e,"pet",1100,{sym:"heart"}),$t())},360))},_t=na=>{if(Pe===0)return;const Sr=na.clientX-s,oa=na.clientY-y;let xr=!1;if(!qe&&Math.hypot(Sr,oa)>i&&(qe=xr=!0,clearTimeout(ra),jo(e.id),a||(e.sideEdgeSnap=!1,e.sidePushOriginX=null,e.sideEdgeDirectUntil=0),e.ballisticActive=!1,e.dragging=!0,Ws(e,r),nn()),!qe)return;na.stopPropagation?.();const kr=M(),Ks=t(4,kr-Pe);e.vx=e.vx*.4+(na.clientX-x)/Ks*16*.6,e.vy=e.vy*.4+(na.clientY-K)/Ks*16*.6,e.rot=G(-e.vx*.7,-14,14),x=na.clientX,K=na.clientY,Pe=kr;const vi=G(X+oa,-180,0);if(a){const br=G(F+Sr,W,C)-32;e.px=br,e.lastX=m(br),e.y=vi,ks(e,Is(br,!0),Is(vi,!0),"39",e.rot)}else{const{minAx:br,maxAx:Ir}=us(W);e.x=G(F+Sr,br,Ir),e.y=vi,Hs(e,kr)}if(xr?$t(kr):Vo(),!a&&!H&&e.dragging&&e.y>-22){for(const br of De())if(!(br===e||br.dragging||br.stackedOn||br.y!==0||k(e.x-br.x)>=38)){if(k(e.vx)>=2&&Ma("dragBump",kr,750)){const Ir=e.vx>=0?1:-1;ut(br,"wow",750,{sym:"bang",face:Ir>0?"left":"right"}),zi(br,Ir*l(5.2,k(e.vx)*.58),-2.5),Rr("dragBump",`${e.id}->${br.id}`,kr),Vo();break}else if(k(e.vx)<2&&Ma("dragPass",kr,1400)){al(br,e.x<br.x?"left":"right",750,!1,"note"),ko(br,"wave"),Rr("dragPass",`${e.id}->${br.id}`,kr),Vo();break}}kt&&e.y>-16&&k(e.vx)>1.4&&Ma("dragCrab",kr,800)&&Qe.some(br=>!br.act&&!br.stackedOn&&k(Io(br)-(e.x+48))<32)&&(oc(e.x+48),Rr("crabScatter",e.id,kr),Vo())}},Wr=na=>{if(Pe===0)return;clearTimeout(ra);try{e.el.releasePointerCapture?.(na.pointerId)}catch{}const Sr=Pe;if(Pe=0,qe){a||(e._wokeOnDown=!1),e.dragging=!1,nn();const oa=M();if(oa-Sr>35&&(e.vx=e.vy=0),Math.hypot(e.vx,e.vy)<4.5&&Ml(e,oa)){Ws(e,r),qe=!1;return}if(!a){const kr=Date.now();kr-e.lastThrowAt>8e3&&(e.throws=0),e.throws+=1,e.lastThrowAt=kr}const xr=a?.78:.85;zi(e,e.vx*xr,e.vy*xr),qe=!1;return}a?(e.bumpUntilTick=N+6,e.passHopUntilTick=N+4,$t()):Aa||Pl(e,!0)},Bn=()=>{Pe===0&&!e.dragging||(clearTimeout(ra),Pe=0,(qe||e.dragging)&&(qe=e.dragging=e.ballisticActive=!1,e.vx=e.vy=e.rot=0,nn(),Ws(e,r),ve||zi(e,0,0,{noSnap:!0})))};Zi.push(Bn);const Oa=na=>{!a&&Me!=="peek"&&(na.preventDefault(),na.stopPropagation(),xo(e,"donut"))},nr=[["pointerdown",vr],["pointermove",_t],["pointerup",Wr],["pointercancel",Wr]];a||nr.push(["contextmenu",Oa]);for(const[na,Sr]of nr)e.el.addEventListener(na,Sr);const sr=()=>{clearTimeout(ra);const na=Zi.indexOf(Bn);if(na>=0&&Zi.splice(na,1),e.el)for(const[Sr,oa]of nr)e.el.removeEventListener(Sr,oa)};e._pointerCleanup=sr,rn.push(sr)},ku=e=>{if(e){e.stackedOn=null;for(const a of[...Object.values(Ie),...Qe])a?.stackedOn===e.id&&(a.stackedOn=null,a.y=0);un(e),e.dragging=!1,e.y=0,Oi(e),os(e.canvas,1),mo(e.el),zo(e),e.lastRender&&(e.lastRender.poseKey=null,e.lastRender.cw=e.lastRender.ch=0)}},Fu=()=>{for(const e of Qe){const a=wi(e.id);a&&(a.stackedOn=e.stackedOn,a.stackedOn||(a.y=0)),un(e),e.stackedOn=null,e.dragging=!1,e.y=e.perchUntil=0}},Eu=()=>{const e=pt(yt),a=e.map(s=>s.id),r=new Set(a);let i=!1;for(const s of ea)if(!r.has(s)){const y=Ie[s];y&&ku(y),delete Ie[s],i=!0}for(const s of e){let y=Ie[s.id];y||(y=Ut(s.id,s.kind,s.label,s.phaseTicks,s.phaseOff),Ie[s.id]=y),y.el||(vs(y,tr),(dt||Bt())&&os(y.canvas),Jo(y),i=!0)}return ea=a,Pa=yt.d>0||yt.k>0,kt=!!yt.minis,_syncA(),ti(!0),vt=j(yt),nn(),i};for(const e of De())Jo(e);kt&&Qe.forEach(e=>e.el&&Jo(e));const Fc=e=>De().some(a=>a.overridePose&&e<a.overrideUntil),Qo=()=>_n().some(e=>e.dragging||e.ballisticActive||e.leap||!e.stackedOn&&e.y<-.4||k(e.vy)>.01)||!!vn,$l=()=>Tt||ga||Me!=="none"||Qo(),Vi=()=>!Bt()&&!Z()&&!ue(),Ol=()=>{if(!ve){if(Re()||tt||Y()||q()){rs(),Qr();return}if(!ne()&&(I=!1,Rt)){Ul();return}rs(),!is&&mi>0&&!Rt&&!H&&Ll(),Vi()&&$t()}},Ec=()=>{if(!ve){I=!0;for(let e=0;e<Zi.length;e++)Zi[e]();rs()}},Ac=()=>{I=!1,Ol()};h&&$(h.addEventListener)&&(h.addEventListener("blur",Ec),h.addEventListener("focus",Ac),rn.push(()=>{h.removeEventListener?.("blur",Ec),h.removeEventListener?.("focus",Ac)}));const Cc=["data-ag-cs-theme","data-ag-cs-accent","data-ag-cs-palette","data-ag-cs-light-preset"],el=[A,E,z,_,cs,Qa,$r,...Cc];if(p?.documentElement){let e=p.documentElement.getAttribute?.(cs)==="1";const a=y=>{if(ve)return;const F=p.documentElement.getAttribute?.(cs)==="1",X=e&&!F;e=F,X&&eu(),Array.isArray(y)&&y.some(W=>W&&(W.attributeName===Qa||W.attributeName===$r))&&Ae(xe),!Array.isArray(y)||y.some(W=>!W||!W.attributeName||W.attributeName===A||W.attributeName===E||W.attributeName===z||W.attributeName===_)?Ol():y.some(W=>W&&Cc.includes(W.attributeName))&&Vi()&&$t()},r=h&&(h.__agDomBus||h.__agPrismDomBus);let i=null;if(r?.subscribe)try{i=r.subscribe("dual-mascot-root",a,{priority:"high",attributes:!0,attributeFilter:el,filter:y=>y?.type==="attributes"&&y.target===p.documentElement&&el.includes(y.attributeName),observeOptions:{childList:!1,subtree:!1,attributes:!0,attributeFilter:el}}),rn.push(i)}catch{i=null}const s=i?null:h?.MutationObserver||(typeof MutationObserver=="function"?MutationObserver:null);if(s)try{const y=new s(a);y.observe(p.documentElement,{attributes:!0,attributeFilter:el}),rn.push(()=>y.disconnect())}catch{}}const qi=(e,a)=>!e||!a||a.x>=e.x?"right":"left",Dc=(e=M())=>Rt&&!$l()&&!Fc(e)&&gn>0&&e-gn>=Tr,Sc=(e=M())=>Re()||tt||Y()||q()||ue()||Z()&&(Rt||!Qo())||H&&!Qo()||Dc(e)&&!Qo(),Au=()=>{if(ve)return;const e=M();if(Sc(e)){rs(e),Bt()&&Qr();return}N+=1,cu(),Su(),Cu(e),$t(e),rs(e)};function rs(e=M()){let a=100;ve||Sc(e)?a=0:Rt&&!$l()&&!Fc(e)&&(a=ht),a===0||Rt||H?(clearTimeout(is),is=0):is||Ll(),Bt()&&Qr(),a!==mi&&(Gn!==null&&(clearInterval(Gn),Gn=null),mi=a,a>0&&(Gn=setInterval(Au,a),Gn&&$(Gn.unref)&&Gn.unref()))}function Ul(){Rt&&(dr(!1),rs(),De().forEach((e,a)=>{const r=()=>{!Rt&&Ie[e.id]===e&&ut(e,e.kind==="whale"?"whaleSpout":"stretch",e.kind==="whale"?1200:1100)};a?st(200*a,r):r()}),$t())}function In(){ne()||(I=!1),Zt=M(),Rt&&!q()&&!Z()?Ul():rs()}function Bc(e){if(Rt)return;dr(!0);for(const r of De())r.awakeUntil=r.typeWriteUntil=0,r.overridePose&&r.overridePose!=="dangle"&&(r.overrideUntil=0),r.eyeScan=0;if(!e){const r=bo()?"nightSip":"yawn",i=bo()?1800:1200;De().forEach((s,y)=>{y?st(400*y,()=>{Rt&&ut(s,r,i)}):ut(s,r,i)})}const a=M();$t(a),rs(a)}const tl=e=>[["squash",1,2,-1,0],[e,2,-1,1,-2],["idle",1,1,-1,0]],Cu=e=>{if($l()){Zt=e,Rt&&Ul();return}if(!Rt&&e-Zt>(bo()?Ar:Un)){Bc(!1);return}if(H||Rt||e<Ha)return;const a=De(),r=s=>!s.dragging&&!s.ballisticActive&&!s.stackedOn&&!s.leap&&s.y===0&&s.avoidStopX==null,i=s=>Wo(s,e)==="walk"&&e<s.overrideUntil;for(let s=0;s<a.length;s++){const y=a[s];if(!r(y))continue;const F=i(y);for(let X=s+1;X<a.length;X++){const W=a[X];if(!r(W))continue;const C=Ue({xA:y.x,yA:y.y,walkingA:F,dirA:y.patrolDir,xB:W.x,yB:W.y,walkingB:i(W),dirB:W.patrolDir,contactDist:46,verticalTol:22});if(C?.kind==="bump"&&Ma(`mainWalk:${y.id}:${W.id}`,e,1200)){y.x=Yr(y.x-C.sign*5),W.x=Yr(W.x+C.sign*5),y.faceDir=C.sign>0?"right":"left",W.faceDir=C.sign>0?"left":"right",y.sym="bang",W.sym="spark",y.symUntil=W.symUntil=e+850,y.overridePose=W.overridePose="idle",y.overrideUntil=W.overrideUntil=e+440,Xn(y,tl("wow")),Xn(W,tl("tilt")),st(420,()=>{ve||yi()||H||Rt||(ut(y,"walk",2200,{patrolDir:-C.sign}),ut(W,"walk",2200,{patrolDir:C.sign}))}),Rr("bump",`${y.id}-${W.id}`,e);return}if(C?.kind==="passBy"&&Ma(`mainPass:${y.id}:${W.id}`,e,1500)){wo((C.mover==="A"?y:W).id,(C.mover==="A"?W:y).id);return}}}if(kt)for(const s of a){if(!r(s))continue;const y=i(s);for(const F of Qe){if(!r(F)||F.act)continue;const X=pr(F)-pr(s);if(k(X)<40&&Ma(`obs:${s.id}:${F.id}`,e,1600)){if(y&&X*s.patrolDir>0){wo(s.id,F.id);return}if(X*F.dir<0){wo(F.id,s.id);return}}}}},ko=(e,a,r)=>{const i=M(),s=!!wi(e.id);if(H||!Tl(e,i)||s){r&&r();return}Xn(e,rc(a),r)},al=(e,a,r,i=!1,s=null)=>{const y=M();e.dragging||e.overridePose==="dangle"&&y<e.overrideUntil||ut(e,"gaze",r,{face:a==="left"?"left":"right",param:i?1:0,sym:s||void 0})},_l=(e=null)=>{const a=M();if(a-Ja<700)return;Ja=a,Ha=a+1200;const r=qr(),i=r[0]||null;if(!i){oi(),$t();return}const s=(e?jn(e).filter(x=>!r.includes(x)):[])[0]||at(),y=!!(s&&s!==i),F=()=>{if(!ve){for(const x of r)ut(x,"happy",900,{sym:"spark"});y&&ut(s,"lookNod",1300,{face:qi(s,i),param:2}),oi(),$t()}};if(H){as(!1),F();return}const X=y?[...r,s]:[...r];let W=X.length;const C=()=>{W-=1,W===0&&F()};for(const x of X)ko(x,"jiggle",C);st(200,()=>as(!1))},Tc=()=>{const e=De();if(!e.length){oi();return}const a=qr(),r=new Set(a),i=M();for(const s of a)s.sym="heart",s.symUntil=i+1500;if(H){e.forEach(s=>ut(s,r.has(s)?"happy":s.kind==="whale"?"whaleSpout":"happy",900,r.has(s)?{sym:"heart"}:{}));return}e.forEach(s=>ko(s,"jiggle"))},Rc={plan(e,a,r){for(const i of e)ut(i,"slashPlan",2600);for(const i of a)ut(i,"tilt",1300,{rot:-8,sym:"q",face:r(i)}),st(1350,()=>{!ve&&Ie[i.id]===i&&ut(i,"lookNod",1200,{face:r(i),param:2})})},goal(e,a){for(const r of e)ut(r,"slashGoal",2600);for(const r of a)ut(r,"salute",2400,{sym:"spark"})},boost(e,a){for(const r of e)ut(r,"slashBoost",2600),H||(go(pr(r),sn(r)-18,12,!1),ko(r,"slashBoost"));for(const r of a)ut(r,"wow",2200,{sym:"spark"})},teamwork(e,a){for(const r of e)ut(r,"slashTeam",2800);for(const r of a)ut(r,"salute",2600,{sym:"spark"});if(kt){const r=m(Ns()*.45);Qe.forEach((i,s)=>{if(i.act?.type==="ride")return;const y=Ls(i.lastX),F=Ls(r+(s-1)*28);i.act={type:"wave",start:N+1,segs:[Wn(6,y,F,"walk"),Wn(14,F,F,"wave",{hop:!0}),Wn(6,F,y,"walk")]}})}},browser(e,a){for(const r of e){const i=r.x,s=i>Ns()*.5?-1:1;ut(r,"slashBrowser",2600,{mirror:s<0}),!H&&!r.stackedOn&&!r.dragging&&(r.x=Yr(i+s*28),st(2200,()=>{!ve&&Ie[r.id]===r&&!r.dragging&&!r.stackedOn&&as(!0)}))}for(const r of a)ut(r,"wow",2200,{sym:"spark"})},compact(){for(const e of De())ut(e,"slashCompact",2800,e.kind==="cat"||e.kind==="whale"?{mirror:!0}:{})},schedule(e,a,r){Vt=Ur()+18e5,Dr(!0);for(const i of e)ut(i,"slashSchedule",2600);for(const i of a)ut(i,"lookNod",2200,{face:r(i),param:3})},"grill-me"(e,a,r){for(const i of e)ut(i,"slashGrill",2600);for(const i of a)ut(i,"lookNod",2400,{face:r(i),param:4})},learn(){for(const e of De())ut(e,e.kind==="cat"||e.kind==="dragon"?"slashLearnBook":"slashLearnBulb",2600)}},Pc=e=>{const a=String(e||"").replace(/^\/+/,"").trim().toLowerCase(),r=a==="swarm"?"teamwork":a,i=a&&!ve&&ie(Rc,r)?Rc[r]:null;if(!i)return!1;const s=M(),y=qr(),F=y[0]||null,X=De().filter(W=>!y.includes(W));return Ha=s+2900,i(y,X,W=>qi(W,F)),Rr("slash:"+r,F?F.id:"minis",s),!0},Ji={activity(){},"slash-cmd"(e){Pc(e?.cmd)||Ji.send()},"effort-tier"(e){const a=String(e?.tier||"").toLowerCase();if(a!=="high"&&a!=="xhigh")return;const r=qr();if(r.length){for(const i of r)ut(i,"slashBoost",2200,{sym:"spark"}),H||go(pr(i),sn(i)-16,6,!0);Rr("effort-tier:"+a,r[0].id,M())}},"aura-complete"(){const e=M(),a=De();if(!a.length){oi(),Rr("aura-complete","minis",e);return}Ha=e+2200;const r=a.find(s=>s.kind==="whale"),i=a.find(s=>s.kind==="clawd");for(const s of a)s.kind==="dragon"?ut(s,"dragonFlame",2e3,{sym:"spark"}):s.kind==="whale"?ut(s,"whaleSpout",2e3,{face:i?qi(s,i):"left",sym:"spark"}):s.kind==="cat"?ut(s,"happy",2e3,{face:r?qi(s,r):"right",sym:"spark"}):ut(s,"happy",2e3,{face:r?qi(s,r):"right",sym:"heart"});H||a.forEach(s=>ko(s,"happy")),Rr("aura-complete",a.length>2?"multi":"whale-clawd",e)},campSwitch(){_l()},"model-shift"(){ur.tuned=!0;for(const e of qr())al(e,"left",800,!0,"spark")},"code-copied"(){ur.forged=!0;const e=M();for(const a of qr())a.nodY=3,a.nodUntil=e+180,a.sym="note",a.symUntil=e+850},"files-changed"(){ur.forged=!0;for(const e of qr())ut(e,"salute",780,{sym:"spark"})},complete(){ur.forged=!0,Tc()},orchestrator(e){Fr=!!e.on,Fr&&De().forEach(a=>al(a,"left",900,!0,"spark"))},streamDone(e){if(e.error){De().forEach(a=>ut(a,"worry",1500,{sym:"sweat"}));return}ur.forged=!0,Tc()},ripple(e){const a=Number(e.x);if(Q(a))for(const r of De()){const i=a<r.x+48?"left":"right";al(r,i,700),(r.kind==="whale"||r.kind==="cat"||r.kind==="dragon")&&(r.forceTwitchStart=N,r.forceTwitchSide=i==="left"?"L":"R")}},send(){const e=qr(),a=e[0]||null;if(!a){oi();return}for(const r of e)ut(r,"salute",900,{sym:"spark"});for(const r of De())e.includes(r)||ut(r,"lookNod",1200,{face:qi(r,a),param:2})},"host-sleep"(e){D=!!e?.sleep,zl()},"roof-land"(){if(!(H||Rt||Me==="peek"||Bt()))for(const e of De())!e.dragging&&!e.seq&&ut(e,"squash",240)}},zl=()=>{rs(),Bt()?Qr():Z()||$t()},Du=(e,a)=>{if(ve)return;const r=ie(Ji,e)?Ji[e]:null;if(!r)return;const i=a&&typeof a=="object"?a:{};if(e==="host-sleep"||e==="roof-land"){r(i),e==="roof-land"&&!H&&!Rt&&Me!=="peek"&&!Bt()&&$t();return}const s=Rt;if(In(),e==="activity"){s&&$t();return}r(i),$t()},rl=()=>{Me!=="peek"&&(Rt||M()-Zt>=1e3)&&In()};$(n.addEventListener)&&(n.addEventListener("pointerenter",rl,{passive:!0}),n.addEventListener("pointermove",rl,{passive:!0}),rn.push(()=>{n.removeEventListener("pointerenter",rl),n.removeEventListener("pointermove",rl)}));const Nc=()=>{ve||zl()};p&&$(p.addEventListener)&&(p.addEventListener("visibilitychange",Nc),rn.push(()=>{p.removeEventListener("visibilitychange",Nc)}));const ql=(e,a)=>{const r=$a(e),i=$a(a);if(!r||!i||r.id===i.id||!kt&&(ua(r)||ua(i)))return!1;const s=ec(i.id);return!s||_r(s.id).includes(r.id)||_r(s.id).length+_r(r.id).length>Sn()?!1:(r.stackedOn&&jo(r.id),r.flying+=1,r.ballisticActive=!1,r.leap=null,ua(r)&&(r.act=null),r.stackedOn=s.id,r.y=r.vx=r.vy=r.rot=r.perchUntil=0,_r(r.id).length>=4&&(ur.tuned=!0,ur.forged=!0),ua(r)||(r.seq=null,ut(r,"happy",900,{sym:"heart"})),es(),$t(),!0)},Lc=(e,a,r,i)=>r?e?.setAttribute?.(a,i):e?.removeAttribute?.(a),nl=()=>{const e=Me==="peek";n&&(Lc(n,"data-ag-mascot-peek",e,"1"),n.style&&(n.style.pointerEvents=e?"none":"",n.style.zIndex=e?"8":"")),e&&Zi.forEach(a=>{try{a()}catch{}});for(const a of De())a?.el&&(e&&!a.dragging&&(a.seq=a.overridePose=null,a.overrideUntil=0),a.el.setAttribute?.("tabindex","-1"),Lc(a.el,"aria-hidden",e,"true"),a.el.style&&(a.el.style.pointerEvents=e?"none":""),Hs(a,M()));Ss?.style&&(Ss.style.pointerEvents=e?"none":"");for(const a of Qe){if(!a?.el)continue;a.el.style&&(a.el.style.pointerEvents=e?"none":"auto");const r=ii(a);a.lastDomZ!==r&&(a.lastDomZ=r,a.el.style&&(a.el.style.zIndex=r))}};nl(),$t(),rs();const Mc=(e,a,r)=>{const i=a>=e.x?1:-1,s=k(a-e.x);e.avoidStopX=a,e.avoidDir=i,e.avoidWalk=!0,e.overridePose="walk",e.overrideUntil=r+Math.ceil(t(1,s)/1.4)*100+900,e.overrideRot=0,e.patrolDir=i,e.faceDir=i<0?"left":"right",e.sideEdgeSnap=!1,e.sidePushOriginX=null,e.sideEdgeOffset=e.sideEdgeDirectUntil=0},$c=e=>{e.avoidStopX!=null&&(e.avoidStopX=null,e.avoidDir=0,e.avoidWalk&&(e.avoidWalk=!1,e.overridePose==="walk"&&(e.overridePose=null,e.overrideUntil=0,e.faceDir=null)))},Oc=e=>{for(const a of De()){if(a.dragging||a.stackedOn||a.leap||a.ballisticActive||a.seq||a.overridePose&&e<a.overrideUntil)continue;let r=null;if(a.avoidStopX!=null)r=a.avoidStopX;else if(a.avoidHomeX!=null){if(r=Yr(a.avoidHomeX),k(a.x-r)<=.5){a.avoidHomeX=null;continue}k(r-a.avoidHomeX)>.5&&(a.avoidHomeX=null)}if(r!=null){if(H){a.avoidStopX=null,a.avoidDir=0,a.avoidWalk=!1,a.avoidHomeX=null,a.x=Yr(r);continue}Mc(a,r,e)}}},Uc=(e=!1)=>{const a=M(),r=De();if(e){if(!(Za>0)){Oc(a);return}}else{for(const C of r)$c(C);for(const C of r)C.dragging||C.stackedOn||C.leap||C.ballisticActive||(C.seq=null,C.seqThen=null,C.typeWriteUntil=0,C.overridePose=null,C.overrideUntil=0,C.overrideRot=0);if(!(Za>0)){Oc(a);return}}const{minAx:i,maxAx:s}=us(),y=C=>C.avoidStopX!=null&&C.overridePose==="walk"&&a<C.overrideUntil,F=[];for(const C of r)if(!(C.dragging||C.stackedOn||C.leap||C.ballisticActive)){if(y(C))return;C.seq||C.overridePose&&a<C.overrideUntil||(C.avoidStopX!=null&&C.x<=s+.5&&(C.avoidStopX=null,C.avoidDir=0,C.avoidWalk=!1),F.push(C))}if(!F.length)return;let X=-1/0;for(const C of F)C.x>X&&(X=C.x);if(!Q(X))return;const W=X-s;if(W<=.5){for(const C of F)$c(C);return}for(const C of F){let x=C.avoidStopX!=null?C.avoidStopX:null;if(x==null&&(C.avoidHomeX==null&&(C.avoidHomeX=C.x),x=t(i,C.x-W)),H){C.avoidStopX=null,C.avoidDir=0,C.avoidWalk=!1,C.x=Yr(C.x>x?x:C.x);continue}Mc(C,x,a)}Bl()},Su=()=>{if(ve||H)return;const e=M(),{maxAx:a}=us(),r=De();for(const s of r)if(s.avoidStopX!=null&&s.overridePose==="walk"&&e<s.overrideUntil)return;let i=!1;for(const s of r)if(!(s.dragging||s.stackedOn||s.leap||s.ballisticActive)&&!(s.seq||s.overridePose&&e<s.overrideUntil)){if(s.avoidStopX!=null){i=!0;break}if(Za>0){if(s.x>a+.5){i=!0;break}}else if(s.avoidHomeX!=null){i=!0;break}}i&&Uc(!0)},_c=()=>[xa,er,Tt,xt,ga,Me,rt,kt,Pa,Fr,H,vt,Ga,ba,Za];return{setState(e={}){const a=_c(),{camp:r,streaming:i,streamTier:s,hasError:y,yieldMode:F,leapOffsetY:X,popoverRightWidth:W,leftReserveWidth:C,rightReserveWidth:x,toBottomReserveWidth:K,orchestrator:Pe,reducedMotion:qe,mascot:ra,quadEnabled:Aa,miniPileEnabled:vr}=e;r!==void 0&&(er=fa(r)),i!==void 0&&(Tt=!!i),s!==void 0&&(xt=Number(s||2)),y!==void 0&&(ga=!!y),F!==void 0&&(Me=F||"none"),X!==void 0&&(rt=Number(X||0)),W!==void 0&&(xa=aa(W)),C!==void 0&&(Ga=aa(C)),x!==void 0&&(ba=aa(x)),K!==void 0&&(Za=aa(K)),Pe!==void 0&&(Fr=!!Pe),qe!==void 0&&(H=Ve(qe),H&&!a[10]?dc():!H&&a[10]&&(Zt=M()));let _t={...yt},Wr=!1;if(ra!==void 0){const na=P(ra);na&&(_t=na,Wr=!0)}if(Wr||(Aa!==void 0&&(Aa?(!_t.c&&!_t.k&&!_t.d&&!_t.w&&(_t.w=_t.c=1),_t.d=_t.k=1):(_t.d=_t.k=0,!_t.w&&!_t.c&&(_t.w=_t.c=1))),vr!==void 0&&(_t.minis=!!vr)),kt&&!_t.minis&&Fu(),yt=_t,vt=j(_t),Pa=_t.d>0||_t.k>0,kt=!!_t.minis,_c().every((na,Sr)=>na===a[Sr]))return;vt!==a[11]||Pa!==a[8]?Eu()&&(as(!1),nl()):kt!==a[7]&&(_syncA(),ti(!0),nl());const Bn=Ga!==a[12],Oa=ba!==a[13],nr=Za!==a[14],sr=Bn||Oa||nr;if((Oa||nr)&&Yi(),er!==a[1])In(),_l(a[1]),M()-Ja>50&&as(xa!==a[0]||sr);else if(xa!==a[0]||kt!==a[7]||Oa){as(xa!==a[0]||Oa);const{minAx:na,maxAx:Sr}=us();for(const oa of De())!oa.dragging&&!oa.stackedOn&&(oa.x<na||oa.x>Sr)&&(oa.x=Yr(oa.x),oa.sideEdgeSnap=!1,oa.sidePushOriginX=null);es()}else if(Bn){const{minAx:na,maxAx:Sr}=us();for(const oa of De())!oa.dragging&&!oa.stackedOn&&(oa.x<na||oa.x>Sr)&&(oa.x=Yr(oa.x),oa.sideEdgeSnap=!1,oa.sidePushOriginX=null);Bl(),ts()}else nr&&Uc();(Me!==a[5]||rt!==a[6])&&nl(),(Tt||ga)&&Rt&&!q()&&!Z()&&dr(!1),(H!==a[10]||Tt!==a[2]||ga!==a[4]||Me!==a[5]||Fr!==a[9]||vt!==a[11])&&rs(),$t()},notify:Du,stackOnto:ql,pullFromStack(e,a="settle"){const r=$a(e);if(!r)return!1;if(a==="sideHop")return Yo(r.id);const i=pr(r);return jo(r.id),un(r),r.y=0,ds(r,i-64),ts(),$t(),!0},triggerObstacle:wo,triggerDemo(e){const a=M(),r=mn(),i=at();B=null;const s=F=>{if(!r||!i||r===i)return;i.stackedOn=r.stackedOn=null,i.y=r.y=0;const X=m((Yr(9999)+16)*.48);i.x=Yr(X),r.x=Yr(X-50),wo(r.id,i.id,F)},y={doze:()=>Bc(!0),wake:In,theater:()=>{In(),bc(hc())},campSwitch:()=>{In();const F=er,X=["deepseek","claude","gpt","gemini"].filter(C=>jn(C).length>0),W=X.length>=2?X:Pa?["deepseek","claude","gpt","gemini"]:["deepseek","claude"];er=W[(W.indexOf(er)+1)%W.length],Ja=0,_l(F)},streamDone:()=>{In(),Ji.streamDone({error:!1})},crabRide:()=>{In(),kt=!0,yt.minis=!0,_syncA(),vt=j(yt),ti(!0),as(!1),cc(!0)},bump:()=>{In();const F=De(),X=Ie.whale||F[0],W=(Ie.clawd&&Ie.clawd!==X?Ie.clawd:F.find(x=>x!==X))||null;if(!X||!W)return;const C=m((Yr(9999)+16)*.46);X.stackedOn=W.stackedOn=null,X.y=W.y=0,W.x=Yr(C-20),X.x=Yr(C+20),W.sym="bang",X.sym="spark",W.symUntil=X.symUntil=a+900,Xn(W,tl("wow")),Xn(X,tl("tilt")),Rr("bump",`${W.id}-${X.id}`,a)},passBy:()=>{In(),s("leapfrog")},leapfrog:()=>s("leapfrog"),autoPerch:()=>s("autoPerch"),greetTurn:()=>s("greetTurn"),stack:()=>{i&&r&&i!==r?ql(i.id,r.id):kt&&Qe.length>=2&&ql(Qe[1].id,Qe[0].id)},unstack:()=>{for(const F of _n())F.stackedOn=null,F.perchUntil=0,un(F),F.y=0;as(!0)},toss:()=>{r&&(Yo(r.id),r.stackedOn&&jo(r.id),r.y=-48,yo(r,-3.5,-7.8))},poke:()=>{r&&Pl(r,!1)},feedDonut:()=>{r&&xo(r,"donut")},feedCoffee:()=>{r&&xo(r,"coffee")},auraComplete:()=>Ji["aura-complete"]({}),effortHigh:()=>Ji["effort-tier"]({tier:"xhigh"})};if(ie(y,e))y[e]();else if(typeof e=="string"&&/^(?:slash:|\/)/.test(e))In(),Pc(e.replace(/^(?:slash:|\/)/,""));else if(r){const F={fire:"onFire",cheer:"cheerSticks",rickroll:"rickroll",siren:"siren"}[e]||e;["onFire","siren","spinHop"].includes(F)&&Yo(r.id),ut(r,F,3800),i&&i!==r&&["onFire","cheerSticks","rickroll","siren"].includes(F)&&ut(i,F==="cheerSticks"?"cheerSticks":"wow",3600,{sym:F==="siren"?"sweat":"spark"})}$t(a)},inspectPose(e=null){return!e||e.active===!1?(B=null,rs(),$t(),null):(B={pose:e.pose||"idle",tick:Q(e.tick)?t(0,S(e.tick)):N,mirror:!!e.mirror,sqW:m(Number(e.sqW||0)),sqH:m(Number(e.sqH||0)),ruler:!!e.ruler,sym:e.sym||null},N=B.tick,$t(),{...B})},stepTick(e=1){const a=m(Number(e||1));return N=t(0,N+a),B&&(B.tick=N),$t(),N},listPoses(){return Br.slice()},poke(e="whale"){const a=Ie[e]||De()[0]||null;a&&Pl(a,!1)},feed(e="whale",a="donut"){const r=Ie[e]||De()[0]||null;return r?xo(r,a):!1},setHabitatPreview(e="auto"){return wa=e==="auto"||be.includes(e)?e:"auto",Dr(!0),Vi()&&$t(),Ln()},onUserType(e=""){const a=M();In();const r=qr();if(!r.length)return;const i=De(),s=typeof e=="string"?e:"",y=(s.length>16?s.slice(-16):s).trimEnd().slice(-4),F=/[?？]$/.test(y);if(F||/[!！]$/.test(y)){for(const X of i)X.typeWriteUntil=0;for(const X of r)ut(X,F?"tilt":"wow",F?750:700,F?{rot:-9,sym:"q"}:{sym:"bang"}),Hs(X,a)}else{const X=i.find(W=>W.kind==="clawd")||r[0];X&&!X.dragging&&!X.stackedOn&&(X.overridePose==="write"&&a<X.overrideUntil?(X.overrideUntil=a+1200,X.sym==="note"&&(X.symUntil=a+1200)):(X.typeWriteUntil=a+1200,X.typeWriteTick=N));for(const W of r)W.nodY=3,W.nodUntil=a+140,W.eyeScan=0;clearTimeout(bs),bs=setTimeout(()=>{if(!ve){for(const W of qr())W.eyeScan=N%2?-1:1;xc(),st(500,()=>{for(const W of De())W.eyeScan=0})}},450)}xc()},setRimLight(e=null){if(ve)return;const a=!!(e?.active&&Number(e.strength)>.015),r=a?Number(e.localX)||0:-9999,i=a?t(0,l(1,Number(e.strength)||0)):0,s=a&&de[e.toneKey]?e.toneKey:"default",y=a?e.dark!==!1:!0,F=a?`1|${m(r/24)}|${m(i*6)}|${s}|${y?1:0}`:"0";if(F===Zn)return;const X=De(),W=X.map(K=>Rl(K).join(",")),C=Kr.t,x=Kr.d;Zn=F,Kr.on=a,Kr.x=r,Kr.s=i,Kr.t=s,Kr.d=y,!(!X.some((K,Pe)=>{const qe=Rl(K);return`${qe[0]},${qe[1]}`!==W[Pe]||qe[0]>0&&(s!==C||y!==x)})||!Vi())&&$t()},getLayoutSnapshot(){const e=M(),a=Ln(),r=bn(Ie.clawd||De()[0]||null,a);return{camp:er,mascot:vt,roster:{...yt},miniPileEnabled:kt,quadEnabled:Pa,reducedMotion:H,yieldMode:Me,dozing:Rt,orchestrator:Fr,leftReserveWidth:Ga,rightReserveWidth:ba,rimLight:{active:Kr.on,strength:m(Kr.s*100)/100,toneKey:Kr.t},habitat:{mode:a,lightKind:lt[a]||null,poolSize:be.length,clawdLightStrength:r.strength,scheduleActive:Ur()<Vt},towers:nu(),chromaResonance:{active:Va,tuned:ur.tuned,forged:ur.forged,sparkCount:Er.length},perf:{timerIntervalMs:mi,timerPaused:Re()||tt||Z()||q()||mi===0,quietPaused:Dc(),vramReclaimed:dt,...Cn},lastInteraction:{...gs},minis:Qe.map(i=>({id:i.id,act:i.act&&N>=i.act.start?i.act.type:null,x:m(i.lastX),y:m(i.stackedOn?sn(i):i.y||0),worldCx:m(pr(i)),dir:i.dir,stackedOn:i.stackedOn,leap:!!i.leap})),actors:cr().map(i=>{const s=Ie[i],y=s.el?s.el.getBoundingClientRect():null,F=s.lastFx||{};return{id:i,x:s.x,y:s.y,footY:m(sn(s)),worldCx:m(pr(s)),pose:Wo(s,e),sym:s.sym&&e<s.symUntil?s.sym:null,rot:nc(s,e),pokeCount:s.pokeCount,stackedOn:s.stackedOn,leap:!!s.leap,rect:y?{left:y.left,right:y.right,top:y.top,bottom:y.bottom}:null,squash:s.lastSq?{...s.lastSq}:{w:0,h:0},blinkStage:F.blinkStage||null,breath:!!F.breath,earTwitch:F.earTwitch||null,clawSnap:F.clawSnap||null,glance:F.glance||0,tick:N,renderCache:{poseKey:s.lastRender.poseKey,frameIdx:s.lastRender.frameIdx,flip:s.lastRender.flip,tintState:s.lastRender.tintState,lastX:s.lastDomX,lastY:s.lastDomY,lastRot:s.lastRender.lastRot}}})}},getDebugState(){const e=this.getLayoutSnapshot();return{...e,habitat:{...e.habitat,preview:wa}}},refreshTheme(){ve||(Dr(!0),Vi()&&$t())},park(e=!0){ve||(tt=!!e,zl())},resume(){ve||(tt=!1,rs(),Vi()&&$t())},syncPowerState:Ol,getHopBridge:Ya,destroy(){this.dispose()},dispose(){ve=!0,Kr.on=!1,Kr.s=0,Zn="0",n.removeAttribute?.(he);try{Ya()?.cancelForStage?.(n)}catch{}const e=De();for(const a of[...e,...Qe])a&&(a.dragging=a.ballisticActive=!1,a.rot=0);nn(),Gn!==null&&(clearInterval(Gn),Gn=null),mi=0;for(const a of[Zo,vo,zn])if(a&&kc)try{kc(a)}catch{}Zo=vo=zn=0,Go=!1,clearTimeout(bs),clearTimeout(is),Le.forEach(a=>clearTimeout(a)),Le.clear();try{xe?.removeEventListener?.("change",Ae)??xe?.removeListener?.(Ae)}catch{}Yn.clear();try{Qr(),os(tr,1);for(const a of[...e,...Qe])a&&(a._ctx=null,os(a.canvas,1))}catch{}rn.forEach(a=>a());for(const a of[Ss,...e.map(r=>r.el),tr,Dn])mo(a);qa(p,qo)}}}return{PX:3,TICK:100,DOZE_TICK:ht,OFFICIAL_OPEN_REF:Se,PALETTES:J,CLAWD_PARTS:et,CAT_PARTS:ca,DRAGON_PARTS:zt,WHALE_PARTS:lr,MINI_SPRITES:it,MINI_ANIM_FRAMES:Sa,PROPS:Ot,SYMS:ze,mascotArt:{source:"ch10-rig",PALETTES:J,MINI_SPRITES:it,MINI_ANIM_FRAMES:Sa,PROPS:Ot,SYMS:ze,buildClipLayers:fr,drawLayerSet:Oe,drawMainActor(n,g,p,h,D,B,I,A={}){if(!n)return 0;const E=fr(g,p,h,A);return Oe(n,D,B,I,J[g]||J.clawd,E),E.length},drawMiniCrab(n,g,p,h,D,B){if(!n)return 0;const I=p&&Sa[g]?.[p]?Sa[g][p]:it[g];return I?(Oe(n,h,D,B,J[g]||J.cowboy,[I]),1):0}},MASCOT_SPECIES_ORDER:w,MASCOT_MAX_PER_SPECIES:R,MASCOT_MAX_TOTAL:u,HABITAT_MODES:be,HABITAT_LIGHT_KIND:lt,HABITAT_LIGHT_STYLE_ID:Ce,HABITAT_LIGHT_CSS:Ze,resolveHabitatModeForTime:we,parseMascotSpec:P,encodeMascotSpec:j,normalizeMascotValue:re,isValidMascotValue:Ee,resolveClawdStandGrid:pe,drawLayerSet:Oe,renderPixelLayers:qt,buildClipLayers:fr,classifyPairEncounter:Ue,stepMiniCrabCorridor:Nt,evalChromaColorAt:Ta,resolveGroundSeparation:ya,chooseObstacleAction:d,mountDualMascotStage:Fe,dispose:Xa}})}}),Ai=kn({"src/vendor/ripple-core.cjs"(o,f){(function(t,l){typeof f=="object"&&f.exports?f.exports=l():t.__agCsRippleCore=l()})(typeof globalThis<"u"?globalThis:window,function(){const t=Math,l={fontSize:10,cellWidth:7,cellHeight:15,changeRate:2,digitRatio:.3,cloudScale:100,cloudCoverage:1,cloudSoftness:.1,cloudDrift:8,idleAlphaLight:.172,idleAlphaDark:.13,speedNear:1100,speedFar:80,speedFalloff:240,damping:1,borderCells:6,turbulence:.45,turbulenceScale:180,sourceFrequency:6,sourceRadius:36,sourceAmplitude:1.4,waveGain:3.5,glowDecay:1.2,glowAlpha:.3,waveAlpha:.85,patchScale:60,patchFloor:.3,edgeFeather:.05,breathPeriod:10.5,breathDepth:.24,breathScale:280,calmAlpha:.45,calmFeather:36,lightAlphaScale:.72,lightInkCool:[74,90,118],lightWaveCool:[37,99,235],lightCoolMix:.68,waveAlphaCap:.7,injectSoftness:.8,injectLoadDecay:.9,heightKnee:.9,heightCap:1.6,auraTint:.48,auraLift:.78,prismTint:.68,prismCap:.74,prismBands:3,prismSlopeScale:60,prismThreshold:.2,nebulaTint:.58,nebulaLift:1.08,nebulaFrameMs:0,nebulaPeriods:[8.4,10.8,12.8]},m=1/600,k=.05,S=.003,O="0123456789",oe="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",ce=O+oe,se=.39,G=.01,Q=t.PI*2,$=[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],ie=[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],M=7,Se=32,mt=new Float32Array(513);for(let d=0;d<513;d++)mt[d]=t.tanh(d*.01);const me=d=>{const w=d<0?-d:d,R=w>=5.12?1:mt[w*100+.5|0];return d<0?-R:R};function J(d,w){let R=d*374761393+w*668265263|0;return R=t.imul(R^R>>>13,1274126177)|0,((R^R>>>16)>>>0)/4294967296}function de(d,w){const R=t.floor(d),u=t.floor(w),ee=d-R,P=w-u,j=ee*ee*(3-2*ee),re=P*P*(3-2*P),Ee=J(R,u)+(J(R+1,u)-J(R,u))*j,Fe=J(R,u+1)+(J(R+1,u+1)-J(R,u+1))*j;return Ee+(Fe-Ee)*re}function Ce(d,w){return(de(d,w)*4+de(d*2.1+7,w*2.1+3)*2+de(d*4.3+13,w*4.3+11))/7}function he(d,w,R){const u=J(d*7+R*13,w*11+R*3)<l.digitRatio,ee=J(d*131+R,w*197+R*7);return u?t.floor(ee*O.length):O.length+t.floor(ee*oe.length)}function be(d){const w=t.max(0,t.min(1,d));return w*w*(3-2*w)}function lt(d,w){const R=Ce(d/l.cloudScale,w/l.cloudScale),u=.5+(l.cloudCoverage-.5)*se;return .22+.78*be((R-u+l.cloudSoftness)/(2*l.cloudSoftness))}function Je(d,w){const R=Ce(d/l.patchScale+31,w/l.patchScale+17);return l.patchFloor+(1-l.patchFloor)*be((R-.35)/.3)}const we={0:$,1:[[148,74,52],[217,119,87],[238,155,122],[246,189,96]],2:[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],3:[[78,8,20],[104,18,30],[136,32,45],[164,52,66]],4:[[146,64,14],[217,119,6],[242,184,75],[253,230,138]],5:[[100,116,139],[148,163,184],[203,213,225],[241,245,249]]},Ze={0:ie,1:[[154,52,18],[194,89,52],[217,119,87],[217,119,6]],2:[[29,78,216],[37,99,235],[2,132,199],[56,189,248]],3:[[72,10,20],[96,16,27],[122,26,38],[150,40,52]],4:[[120,53,15],[180,83,9],[217,119,6],[234,88,12]],5:[[30,41,59],[51,65,85],[71,85,105],[100,116,139]]};function Ye(d,w,R=!0,u=0){const ee=(R===!1?Ze:we)[u]||(R===!1?ie:$);let P=(d-t.floor(d))*4;const j=t.min(3,t.floor(P));P-=j;const re=ee[j],Ee=ee[j+1&3];return w[0]=re[0]+(Ee[0]-re[0])*P,w[1]=re[1]+(Ee[1]-re[1])*P,w[2]=re[2]+(Ee[2]-re[2])*P,w}const Pt=new Map;function jt(d,w){const R=`${d?1:0}:${w}`;let u=Pt.get(R);if(!u){u=new Float32Array(512*3);const ee=[0,0,0];for(let P=0;P<512;P++)Ye(P/512,ee,d,w),u[P*3]=ee[0],u[P*3+1]=ee[1],u[P*3+2]=ee[2];Pt.set(R,u)}return u}const Ht=[[15,23,58],[49,134,255],[92,198,252],[187,226,255]],qa=[.35,2.45,4.55],Xa=[2.85,.52,4.62],Da=[.04,.54,.8];function ja(d,w,R,u,ee){const P=u?2.4:d,j=t.max(1,w),re=t.max(1,R),Ee=t.sqrt(j*j+re*re),Fe=l.nebulaPeriods||[8.4,10.8,12.8];for(let n=0;n<3;n++){const g=t.max(1,Number(Fe[n])||10),p=.5+.5*t.sin(Q*P/g+qa[n]),h=p*p*(3-2*p),D=u?.28:.04+.96*t.pow(h,1.3),B=n===1?-1:1,I=Xa[n]+.52*t.sin(P*(.13+n*.023)+n*1.7)+B*P*(.045+n*.006),A=.34+.045*t.cos(P*(.11+n*.019)+n*1.1),E=ee[n];E.x=(.5+A*1.06*t.cos(I))*j,E.y=(.5+A*.92*t.sin(I))*re,E.radius=Ee*(.29+.06*D),E.strength=D;const z=Da[n]+.14*t.sin(P*.09+n*2.1);E.hue=z-t.floor(z)}return ee}function la(d){return d>0&&Number.isFinite(d)?t.floor(d):0}function ae(d,w,R=t.random){d=la(d),w=la(w);const u=d*w,ee=new Float32Array(u),P=new Float32Array(u),j=new Float32Array(u),re=new Float32Array(u),Ee=new Float32Array(u),Fe=R()*1e3,{cellWidth:n,cellHeight:g}=l,p=n*n,h=g*g,D=1/p,B=1/h,I=t.exp(-m/l.injectLoadDecay),A=t.exp(-m/.2),E=l.heightKnee,z=t.max(.01,l.heightCap-l.heightKnee),_=[];let Y=!1,ue=0,ne=0,Z=0,q=!1,ye=d,te=-1,$e=w,Te=-1,N=new Float64Array(32),ve=new Float64Array(64);const tt=(H,xe,Ae,Le)=>{re[H]=t.min(1.4,t.max(.3,1+l.turbulence*(Le-.5)*3.2));const st=t.min(xe,Ae,d-1-xe,w-1-Ae),nt=t.max(0,1-st/l.borderCells);Ee[H]=l.damping+nt*nt*12};if(d>=32&&w>=16){const H=t.ceil(d/2)+1,xe=t.ceil(w/2)+1,Ae=new Float32Array(H*xe);for(let Le=0;Le<xe;Le++){const st=t.min(w-1,Le*2)*g/l.turbulenceScale+Fe;for(let nt=0;nt<H;nt++){const Ut=t.min(d-1,nt*2);Ae[Le*H+nt]=Ce(Ut*n/l.turbulenceScale+Fe,st)}}for(let Le=0;Le<w;Le++){const st=Le>>1,nt=(Le&1)*.5,Ut=st*H,gt=t.min(xe-1,st+1)*H;for(let pt=0;pt<d;pt++){const yt=pt>>1,vt=t.min(H-1,yt+1),Ie=(pt&1)*.5,ea=Ae[Ut+yt]+(Ae[Ut+vt]-Ae[Ut+yt])*Ie,Qe=Ae[gt+yt]+(Ae[gt+vt]-Ae[gt+yt])*Ie;tt(Le*d+pt,pt,Le,ea+(Qe-ea)*nt)}}}else for(let H=0;H<w;H++)for(let xe=0;xe<d;xe++)tt(H*d+xe,xe,H,Ce(xe*n/l.turbulenceScale+Fe,H*g/l.turbulenceScale+Fe));function dt(){if(q)return;const H=l.speedFar;for(let xe=0;xe<u;xe++){const Ae=H*re[xe],Le=Ae*Ae;Le>j[xe]&&(j[xe]=Le)}q=!0}function Re(H,xe,Ae,Le,st){dt();const nt=Ae*Ae,Ut=t.ceil(Ae/n),gt=t.ceil(Ae/g),pt=t.max(0,xe-gt),yt=t.min(w-1,xe+gt),vt=t.max(0,H-Ut),Ie=t.min(d-1,H+Ut);for(let ea=pt;ea<=yt;ea++){const Qe=(ea-xe)*g,Yt=Qe*Qe,ta=ea*d;for(let Ea=vt;Ea<=Ie;Ea++){const bt=(Ea-H)*n,Xt=bt*bt+Yt;if(Xt>nt)continue;const fa=ta+Ea,er=(l.speedFar+Le*t.exp(-t.sqrt(Xt)/st))*re[fa],Pa=er*er;Pa>j[fa]&&(j[fa]=Pa)}}}const Bt=(H,xe)=>Re(H,xe,l.speedFalloff*4.6,l.speedNear-l.speedFar,l.speedFalloff),va=(H,xe,Ae)=>Re(H,xe,l.speedFalloff*.65,(l.speedNear-l.speedFar)*(.14+.14*Ae),l.speedFalloff*.55),Ra=(H,xe)=>{const Ae=1+xe;return t.tanh(H*Ae)/(t.tanh(H)*Ae)},Qa=()=>Ra(l.injectSoftness,ne),$r=()=>Ra(.85,Z);function Ya(){let H=0;for(let xe=0;xe<_.length;xe++){const Ae=_[xe];if(Ae.delay>0){Ae.delay-=m,_[H++]=Ae;continue}const Le=Ae.frequency||l.sourceFrequency,st=t.sin(t.PI*Ae.time/Ae.duration),nt=t.cos(Q*Le*Ae.time)*Q*l.sourceFrequency,Ut=l.sourceRadius*Ae.radiusScale,gt=1/(2*Ut*Ut),pt=l.sourceAmplitude*Ae.amplitudeScale*st*nt*m,yt=t.ceil(Ut*3/n),vt=t.ceil(Ut*3/g),Ie=t.max(0,Ae.row-vt),ea=t.min(w-1,Ae.row+vt),Qe=t.max(0,Ae.column-yt),Yt=t.min(d-1,Ae.column+yt);Ie<$e&&($e=Ie),ea>Te&&(Te=ea),Qe<ye&&(ye=Qe),Yt>te&&(te=Yt);const ta=ea-Ie+1,Ea=Yt-Qe+1;ta>N.length&&(N=new Float64Array(ta)),Ea>ve.length&&(ve=new Float64Array(Ea));for(let bt=Ie;bt<=ea;bt++){const Xt=(bt-Ae.row)*g;N[bt-Ie]=t.exp(-(Xt*Xt)*gt)}for(let bt=Qe;bt<=Yt;bt++){const Xt=(bt-Ae.column)*n;ve[bt-Qe]=t.exp(-(Xt*Xt)*gt)}for(let bt=Ie;bt<=ea;bt++){const Xt=pt*N[bt-Ie],fa=bt*d;for(let er=Qe;er<=Yt;er++){const Pa=fa+er;let cr=ee[Pa]+Xt*ve[er-Qe],De=cr<0?-cr:cr;De>E&&(cr=(cr<0?-1:1)*(E+z*me((De-E)/z))),ee[Pa]=cr}}Ae.time+=m,Ae.time<Ae.duration&&(_[H++]=Ae)}_.length=H}function Ve(){let H=0;if(ye<=te&&$e<=Te){const xe=t.max(0,$e-1),Ae=t.min(w-1,Te+1),Le=t.max(0,ye-1),st=t.min(d-1,te+1),nt=1-.35*m;for(let vt=xe;vt<=Ae;vt++){const Ie=vt*d,ea=vt>0,Qe=vt<w-1;for(let Yt=Le;Yt<=st;Yt++){const ta=Ie+Yt,Ea=ee[ta],bt=Yt>0?ee[ta-1]:Ea,Xt=Yt<d-1?ee[ta+1]:Ea,fa=ea?ee[ta-d]:Ea,er=Qe?ee[ta+d]:Ea,Pa=(bt+Xt-2*Ea)*D+(fa+er-2*Ea)*B;P[ta]+=(j[ta]*Pa-Ee[ta]*P[ta])*m}}let Ut=d,gt=-1,pt=w,yt=-1;for(let vt=xe;vt<=Ae;vt++){const Ie=vt*d;for(let ea=Le;ea<=st;ea++){const Qe=Ie+ea,Yt=P[Qe];let ta=(ee[Qe]+Yt*m)*nt;const Ea=ta<0?-ta:ta,bt=Yt<0?-Yt:Yt;Ea>H&&(H=Ea),Ea>1e-5||bt>5e-5?(ee[Qe]=ta,ea<Ut&&(Ut=ea),ea>gt&&(gt=ea),vt<pt&&(pt=vt),vt>yt&&(yt=vt)):(ta!==0||Yt!==0)&&(ee[Qe]=0,P[Qe]=0)}}ye=Ut,te=gt,$e=pt,Te=yt}if(Ya(),H===0&&ye<=te)for(let xe=$e;xe<=Te;xe++){const Ae=xe*d;for(let Le=ye;Le<=te;Le++){const st=t.abs(ee[Ae+Le]);st>H&&(H=st)}}if(ne*=I,Z*=A,Y=_.length>0||H>S,!Y){if(ye<=te&&$e<=Te)for(let xe=$e;xe<=Te;xe++){const Ae=xe*d+ye,Le=xe*d+te+1;ee.fill(0,Ae,Le),P.fill(0,Ae,Le)}else ee.fill(0),P.fill(0);j.fill(0),ne=0,Z=0,q=!1,ye=d,te=-1,$e=w,Te=-1}}return{height:ee,active:()=>Y,disturb(H,xe,Ae){if(d<=0||w<=0||!Number.isFinite(H)||!Number.isFinite(xe))return;const Le=t.max(0,t.min(d-1,t.floor(H))),st=t.max(0,t.min(w-1,t.floor(xe))),nt=Ae&&typeof Ae=="object"?Ae:null;nt?.wake?va(Le,st,Number.isFinite(nt.speedNorm)?t.max(0,t.min(1,nt.speedNorm)):.5):Bt(Le,st);const Ut=(Yt,ta)=>Number.isFinite(Yt)&&Yt>0?Yt:ta,gt=(Yt,ta)=>Number.isFinite(Yt)?t.max(0,Yt):ta,pt=Ut(nt?.duration,(2+t.floor(R()*2))/l.sourceFrequency),yt=Ut(nt?.radiusScale,.78+R()*.92),vt=gt(nt?.amplitudeScale,.78+R()*.72),Ie=Ut(nt?.frequency,l.sourceFrequency),ea=gt(nt?.loadWeight,1),Qe=Ut(nt?.delay,0);_.push({column:Le,row:st,time:0,delay:Qe,duration:pt,radiusScale:yt,amplitudeScale:vt*Qa(),frequency:Ie,skimmer:!1}),ne+=ea,Y=!0},skimmer(H,xe,Ae=.5){if(d<=0||w<=0||!Number.isFinite(H)||!Number.isFinite(xe))return;const Le=t.max(0,t.min(d-1,t.floor(H))),st=t.max(0,t.min(w-1,t.floor(xe))),nt=Number.isFinite(Number(Ae))?t.max(0,t.min(1,Number(Ae))):.5;va(Le,st,nt);const Ut=(.048+.088*nt)*$r(),gt=_.length>0?_[_.length-1]:null;if(gt&&gt.skimmer&&t.abs(gt.column-Le)<=2&&t.abs(gt.row-st)<=2&&gt.time<.036){gt.column=Le,gt.row=st,gt.amplitudeScale=t.min(.145,t.max(gt.amplitudeScale,Ut)),Y=!0;return}if(_.length>=24){const yt=_.findIndex(vt=>vt.skimmer);yt>=0&&_.splice(yt,1)}const pt=.105;_.push({column:Le,row:st,time:0,duration:pt,radiusScale:.52,amplitudeScale:Ut,frequency:1.5/pt,skimmer:!0}),Z=t.min(2.4,Z+.28),Y=!0},advance(H,xe=0){if(!Y&&_.length===0&&ye>te){ue=0;return}const Ae=t.min(H,k);ue=xe>0?t.min(ue+Ae,k*2):ue+Ae;let Le=0;for(;ue>=m&&(!(xe>0)||Le<xe);)Ve(),ue-=m,Le+=1}}}function At(d){const w=String(d||"").trim();if(!w)return null;if(w[0]==="#"){const u=w.slice(1);if(u.length===3)return[parseInt(u[0]+u[0],16),parseInt(u[1]+u[1],16),parseInt(u[2]+u[2],16)];if(u.length>=6)return[parseInt(u.slice(0,2),16),parseInt(u.slice(2,4),16),parseInt(u.slice(4,6),16)]}const R=/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(w);return R?[t.round(Number(R[1])),t.round(Number(R[2])),t.round(Number(R[3]))]:null}const Be=`#version 300 es
void main() {
vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,et=`#version 300 es
precision highp float;
uniform sampler2D cells;
uniform sampler2D tint;
uniform sampler2D atlas;
uniform highp vec2 size;
uniform vec2 grid;
uniform highp vec2 cellPixels;
uniform highp vec2 atlasCell;
uniform float glyphCount;
uniform float uCalm;
uniform sampler2D glyphMap;
uniform sampler2D phaseMap;
uniform sampler2D blockMap;
uniform highp vec4 uBreath;
uniform float uMaxA;
out vec4 color;
vec4 calmCellTint(ivec2 c, ivec2 maxCell) {
  c = clamp(c, ivec2(0), maxCell);
  highp vec4 phase = texelFetch(phaseMap, c, 0);
  highp float breath = 1.0 - uBreath.x * (1.0 + uBreath.z * phase.y + uBreath.w * phase.z);
  highp float alpha = uBreath.y * phase.x * breath;
  if (alpha < 0.01) return vec4(0.0);
  highp vec4 blk = texelFetch(blockMap, c >> 1, 0);
  highp float a2 = alpha * (1.0 + blk.a);
  if (a2 > uMaxA) a2 = uMaxA;
  if (a2 <= 0.01) return vec4(0.0);
  highp float a8 = a2 >= 1.0 ? 255.0 : floor(a2 * 255.0 + 0.5);
  highp vec3 pm = min(vec3(a8), floor(blk.rgb * a2 + 0.5));
  return vec4(pm / 255.0, a8 / 255.0);
}
void main() {
highp vec2 position = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
highp vec2 cell = min(floor(position / cellPixels), grid - 1.0);
highp vec2 local = position - cell * cellPixels;
if (uCalm > 0.5) {
  ivec2 centerCell = ivec2(cell);
  highp float glyph = floor(texelFetch(glyphMap, centerCell, 0).r * 255.0 + 0.5);
  highp vec2 inAtlas = vec2(glyph * atlasCell.x + clamp(local.x * atlasCell.x / cellPixels.x, 0.5, atlasCell.x - 0.5), clamp(local.y * atlasCell.y / cellPixels.y, 0.5, atlasCell.y - 0.5));
  float coverage = textureLod(atlas, inAtlas / vec2(glyphCount * atlasCell.x, atlasCell.y), 0.0).a;
  if (coverage <= 0.001) { color = vec4(0.0); return; }
  highp vec4 cPhase = texelFetch(phaseMap, centerCell, 0);
  highp float cBreath = 1.0 - uBreath.x * (1.0 + uBreath.z * cPhase.y + uBreath.w * cPhase.z);
  if (uBreath.y * cPhase.x * cBreath < 0.01) { color = vec4(0.0); return; }
  highp vec2 tc = position / size * grid - 0.5;
  highp vec2 base = floor(tc), f = tc - base;
  ivec2 maxCell = ivec2(grid) - ivec2(1);
  ivec2 i0 = ivec2(base);
  vec4 t00 = calmCellTint(i0, maxCell), t10 = calmCellTint(i0 + ivec2(1, 0), maxCell);
  vec4 t01 = calmCellTint(i0 + ivec2(0, 1), maxCell), t11 = calmCellTint(i0 + ivec2(1, 1), maxCell);
  vec4 tinted = mix(mix(t00, t10, f.x), mix(t01, t11, f.x), f.y);
  tinted = floor(tinted * 255.0 + 0.5) / 255.0;
  if (tinted.a <= 0.0005) { color = vec4(0.0); return; }
  color = tinted * coverage;
  return;
}
vec4 data = texelFetch(cells, ivec2(cell), 0);
if (data.g <= 0.0) { color = vec4(0.0); return; }
float glyph = floor(data.r * 255.0 + 0.5);
highp vec2 inAtlas = vec2(glyph * atlasCell.x + clamp(local.x * atlasCell.x / cellPixels.x, 0.5, atlasCell.x - 0.5), clamp(local.y * atlasCell.y / cellPixels.y, 0.5, atlasCell.y - 0.5));
float coverage = textureLod(atlas, inAtlas / vec2(glyphCount * atlasCell.x, atlasCell.y), 0.0).a;
if (coverage <= 0.001) { color = vec4(0.0); return; }
vec4 tinted = texture(tint, position / size);
if (tinted.a <= 0.0005) { color = vec4(0.0); return; }
color = tinted * coverage;
}`;function ca(d,w){return(d===!1?Ze:we)[w]||(d===!1?ie:$)}function zt(d){const w=d.aura&&d.aura.active?d.aura:null;return{x:w?Number(w.x||0):0,y:w?Number(w.y||0):0,radius:w?t.max(1,Number(w.radius||230)):230,strength:w?t.max(0,t.min(1,Number(w.strength??1))):0}}function lr(d,w){const R=St(d.ambientIntensity,1,0,1),u=Number(d.spectrumCode??0),ee=ca(d.dark,u),P=d.aura?.active?d.aura:null,j=d.nebula,re=d.nebulaLiftScale??1,Ee=n=>n?[n.x*w,n.y*w,n.radius*w,n.strength*R]:[0,0,1,0],Fe=n=>[n[0]/255,n[1]/255,n[2]/255];return{font:d.fontFamily||"monospace",dpr:w,lightMode:d.dark===!1?1:0,ink:Fe(d.ink),wave:Fe(d.wave),aura:P?[Number(P.x||0)*w,Number(P.y||0)*w,t.max(1,Number(P.radius||230))*w,St(P.strength,1,0,1)*R]:[0,0,230*w,0],optics:[l.auraTint*(u===5?.55:1),l.prismTint*(u===5?.45:1),l.prismCap,d.prismStrength],auraLift:l.auraLift*R*(d.auraLiftScale??1),auraPhase:d.auraPhase||0,sp0:Fe(ee[0]),sp1:Fe(ee[1]),sp2:Fe(ee[2]),sp3:Fe(ee[3]),n0:Ee(j?.[0]),n1:Ee(j?.[1]),n2:Ee(j?.[2]),nOpt:[j?.[0]?.hue||0,j?.[1]?.hue||0,j?.[2]?.hue||0,l.nebulaTint*R*(u===5?.45:1)*(.35+.65*re)],nLift:l.nebulaLift*R*re}}function Ot(d,w,R,u){const ee=(Fe,n)=>{const g=d.createShader(Fe);if(d.shaderSource(g,n),d.compileShader(g),!d.getShaderParameter(g,d.COMPILE_STATUS)){const p=d.getShaderInfoLog(g)||"shader err";throw d.deleteShader?.(g),new Error(p)}return g},P=ee(d.VERTEX_SHADER,w),j=ee(d.FRAGMENT_SHADER,R),re=d.createProgram();if(d.attachShader(re,P),d.attachShader(re,j),d.linkProgram(re),d.deleteShader?.(P),d.deleteShader?.(j),!d.getProgramParameter(re,d.LINK_STATUS))throw new Error(d.getProgramInfoLog(re)||"link err");d.useProgram(re);const Ee={};for(const Fe of u)Ee[Fe]=d.getUniformLocation(re,Fe);return{prog:re,u:Ee}}function ze(d,w,R){const u=d.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!u||u.isContextLost?.())return null;const ee=d.ownerDocument.createElement("canvas"),P=ee.getContext("2d");if(!P)return null;let j=w,re=R,Ee=new Uint8Array(j*re*4),Fe=new Uint8Array(j*re*4),n,g,p,h,D,B,I,A,E="",_w=-1,_h=-1,_gw=-1,_gh=-1,_cw=-1,_ch=-1,_cm=-1,_up=!1;const z=(q,ye)=>{const te=u.createTexture();return u.activeTexture(u.TEXTURE0+q),u.bindTexture(u.TEXTURE_2D,te),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,ye),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,ye),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),te},_=()=>{g&&u.deleteTexture(g),g=z(0,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA8,j,re),p&&u.deleteTexture(p),p=z(2,u.LINEAR),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA8,j,re),D&&u.deleteTexture(D),D=z(3,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.R8,j,re),B&&u.deleteTexture(B),B=z(4,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA16F,j,re),I&&u.deleteTexture(I),I=z(5,u.NEAREST),u.texStorage2D(u.TEXTURE_2D,1,u.RGBA16F,j+1>>1,re+1>>1)},Y=()=>{n&&u.deleteProgram(n),g&&u.deleteTexture(g),p&&u.deleteTexture(p),h&&u.deleteTexture(h),D&&u.deleteTexture(D),B&&u.deleteTexture(B),I&&u.deleteTexture(I),n=g=p=h=D=B=I=null,_w=_h=_gw=_gh=_cw=_ch=_cm=-1,_up=!1};function ue(){Y();const q=Ot(u,Be,et,"cells,tint,atlas,size,grid,cellPixels,atlasCell,glyphCount,uCalm,glyphMap,phaseMap,blockMap,uBreath,uMaxA".split(","));n=q.prog,A=q.u,_(),h=z(1,u.LINEAR),u.uniform1i(A.cells,0),u.uniform1i(A.atlas,1),u.uniform1i(A.tint,2),u.uniform1i(A.glyphMap,3),u.uniform1i(A.phaseMap,4),u.uniform1i(A.blockMap,5),E="",_up=!0}function ne(q,ye){const te=q+"|"+ye;if(te===E)return;const $e=t.ceil(l.cellWidth*ye),Te=t.ceil(l.cellHeight*ye);ee.width=$e*ce.length,ee.height=Te,P.setTransform($e/l.cellWidth,0,0,Te/l.cellHeight,0,0),P.clearRect(0,0,l.cellWidth*ce.length,l.cellHeight),P.font=`${l.fontSize}px ${q}`,P.textBaseline="middle",P.textAlign="center",P.fillStyle="#fff";for(let N=0;N<ce.length;N++)P.fillText(ce[N],N*l.cellWidth+l.cellWidth/2,l.cellHeight/2);u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,h),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,ee),u.uniform2f(A.atlasCell,$e,Te),u.uniform1f(A.glyphCount,ce.length),E=te}const _st=(q,ye,te)=>{_up||(u.useProgram(n),_up=!0),ne(q.fontFamily||"monospace",ye);const $e=d.width,Te=d.height;($e!==_w||Te!==_h)&&(_w=$e,_h=Te,u.viewport(0,0,$e,Te),u.uniform2f(A.size,$e,Te)),(j!==_gw||re!==_gh)&&(_gw=j,_gh=re,u.uniform2f(A.grid,j,re));const N=l.cellWidth*ye,ve=l.cellHeight*ye;(N!==_cw||ve!==_ch)&&(_cw=N,_ch=ve,u.uniform2f(A.cellPixels,N,ve)),te!==_cm&&(_cm=te,u.uniform1f(A.uCalm,te))};try{ue()}catch{try{Y()}catch{}return null}const Z={mode:"webgl2",data:Ee,tintData:Fe,build:ue,resize(q,ye){return!n||u.isContextLost?.()||q<=0||ye<=0?!1:(j=q,re=ye,Ee=new Uint8Array(j*re*4),Fe=new Uint8Array(j*re*4),Z.data=Ee,Z.tintData=Fe,_(),_gw=_gh=-1,!0)},isContextLost:()=>!!u.isContextLost?.(),draw(q,ye,te=!0){!n||u.isContextLost?.()||(_st(q,ye,0),te!==!1&&(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,g),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.UNSIGNED_BYTE,Ee),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,p),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.UNSIGNED_BYTE,Fe)),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.drawArrays(u.TRIANGLES,0,3))},drawCalm(q,ye,te){if(!n||u.isContextLost?.()||!te)return;_st(q,ye,1),u.uniform4f(A.uBreath,te.breathHalf,te.idleThemeScale,te.bs,te.bc),u.uniform1f(A.uMaxA,te.maxA),te.glyph&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,D),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RED,u.UNSIGNED_BYTE,te.glyph)),te.phase&&(u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,B),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j,re,u.RGBA,u.FLOAT,te.phase)),te.block?(u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,I),u.texSubImage2D(u.TEXTURE_2D,0,0,0,j+1>>1,re+1>>1,u.RGBA,u.FLOAT,te.block)):te.blockSub&&(u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,I),u.texSubImage2D(u.TEXTURE_2D,0,te.blockSub.x,te.blockSub.y,te.blockSub.w,te.blockSub.h,u.RGBA,u.FLOAT,te.blockSub.data)),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.drawArrays(u.TRIANGLES,0,3)},dispose(q){if(Y(),!q)try{u.getExtension?.("WEBGL_lose_context")?.loseContext?.()}catch{}}};return Z}const it=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function Sa(d,w,R){const u=d.getContext("2d");if(!u)return null;const ee=d.ownerDocument,P=ee&&ee.createElement?ee.createElement("canvas"):null,j=P?P.getContext("2d",{willReadFrequently:!0}):null;if(!j)return null;let re=w,Ee=R,Fe=new Uint8Array(re*Ee*4);const n=[0,0,0],g=[0,0,0],p=[0,0,0],h=[{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0}];let D=null,B="",I=1,A=1,E=null,z=null;function _(ne,Z){const q=ne+"|"+Z;if(q===B&&D)return;const{cellWidth:ye,cellHeight:te}=l;I=t.max(1,t.ceil(ye*Z)),A=t.max(1,t.ceil(te*Z)),P.width=I*ce.length,P.height=A,j.setTransform(I/ye,0,0,A/te,0,0),j.clearRect(0,0,ye*ce.length,te),j.font=`${l.fontSize}px ${ne}`,j.textBaseline="middle",j.textAlign="center",j.fillStyle="#fff";for(let N=0;N<ce.length;N++)j.fillText(ce[N],N*ye+ye/2,te/2);const $e=j.getImageData(0,0,P.width,A).data,Te=P.width;D=new Uint8Array(ce.length*I*A);for(let N=0;N<ce.length;N++)for(let ve=0;ve<A;ve++)for(let tt=0;tt<I;tt++)D[(N*A+ve)*I+tt]=$e[(ve*Te+N*I+tt)*4+3];B=q}function Y(){(!E||E.width!==d.width||E.height!==d.height)&&(E=u.createImageData(t.max(1,d.width),t.max(1,d.height)),z=new Uint32Array(E.data.buffer))}const ue={mode:"2d",data:Fe,build(){B=""},resize(ne,Z){return ne<=0||Z<=0?!1:(re=ne,Ee=Z,Fe=new Uint8Array(re*Ee*4),ue.data=Fe,!0)},draw(ne,Z){_(ne.fontFamily,Z),Y(),z.fill(0);const q=E.width,ye=E.height,te=ne.ink,$e=ne.wave,Te=ne.dark===!1,N=Number.isFinite(Number(ne.ambientIntensity))?t.max(0,t.min(1,Number(ne.ambientIntensity))):1,ve=Number(ne.spectrumCode??0),tt=zt(ne),dt=tt.strength*N,Re=dt>.001,Bt=ne.auraPhase||0,va=tt.x*Z,Ra=tt.y*Z,Qa=tt.radius*Z,$r=Qa*Qa,Ya=N>.001?ne.nebula:null;let Ve=0;for(let yt=0;yt<3;yt++){const vt=Ya&&Ya[yt],Ie=h[yt];vt&&vt.strength*N>.001?(Ie.x=vt.x*Z,Ie.y=vt.y*Z,Ie.r=t.max(1,vt.radius*Z),Ie.r2=Ie.r*Ie.r,Ie.s=vt.strength*N,Ie.hue=vt.hue,Ve++):Ie.s=0}const H=l.auraTint*(ve===5?.55:1),xe=l.auraLift*(ne.auraLiftScale??1),Ae=ne.nebulaLiftScale??1,Le=l.nebulaTint*N*(ve===5?.45:1)*(.35+.65*Ae),st=l.nebulaLift*N*Ae,nt=l.prismTint*ne.prismStrength*(ve===5?.45:1),Ut=l.cellWidth*Z,gt=l.cellHeight*Z,pt=I*A;for(let yt=0;yt<Ee;yt++){const vt=t.round(yt*gt);if(vt>=ye)break;const Ie=t.min(A,ye-vt),ea=yt*gt+gt/2,Qe=ea-Ra,Yt=Qe*Qe,ta=ea-h[0].y,Ea=ea-h[1].y,bt=ea-h[2].y,Xt=ta*ta,fa=Ea*Ea,er=bt*bt;for(let Pa=0;Pa<re;Pa++){const cr=(yt*re+Pa)*4;let De=Fe[cr+1]/255;if(De<=0)continue;const fn=Fe[cr+2]/255;let jn=te[0]+($e[0]-te[0])*fn,qr=te[1]+($e[1]-te[1])*fn,Nn=te[2]+($e[2]-te[2])*fn;const mn=Fe[cr+3],at=Pa*Ut+Ut/2;let Tt=0,xt=0,ga=0;if(Re){const Ar=at-va,Tr=Ar*Ar+Yt;if(Tr<$r){const Rt=t.sqrt(Tr)/Qa,gn=1-Rt,Zt=gn*gn*(3-2*gn);Tt=Zt*(.35+.65*Zt),xt=Tt*H*dt,ga=t.atan2(Qe,Ar+1e-5)/Q+.5-Rt*.45+Bt}}let Me=0,rt=0,aa=0,xa=0;if(Ve>0)for(let Ar=0;Ar<3;Ar++){const Tr=h[Ar];if(Tr.s<=0)continue;const Rt=at-Tr.x,gn=Ar===0?ta:Ar===1?Ea:bt,Zt=Rt*Rt+(Ar===0?Xt:Ar===1?fa:er);if(Zt<Tr.r2){const dr=t.sqrt(Zt)/Tr.r,Ja=1-dr,Ha=Ja*Ja*(3-2*Ja),Vr=Ha*(.3+.7*Ha)*Tr.s,Yn=t.atan2(gn,Rt+1e-5)/Q;Ye(Tr.hue+Yn*.22-dr*.26,p,!Te,ve),Me+=Vr,rt+=p[0]*Vr,aa+=p[1]*Vr,xa+=p[2]*Vr}}const Ga=Me>1?1:Me,ba=Ga*Le,Za=mn>31?(mn>>5)/M*nt*(.88+.12*Tt):0;Te?De=t.min(.88,De*(1+(xe+.72)*Tt*dt+Za*.62+st*.66*Ga)):(Tt>0||Ga>0)&&(De=t.min(1,De*(1+xe*Tt*dt+st*Ga)));const mr=xt+Za+ba;if(mr>1e-4){const Ar=t.min(l.prismCap,mr),Tr=Te?t.min(.96,Ar*1.36):Ar;xt>0&&Ye(ga,n,!Te,ve),Za>0&&Ye((mn&31)/Se,g,!Te,ve);const Rt=Me>1e-4?rt/Me:0,gn=Me>1e-4?aa/Me:0,Zt=Me>1e-4?xa/Me:0,dr=(n[0]*xt+g[0]*Za+Rt*ba)/mr,Ja=(n[1]*xt+g[1]*Za+gn*ba)/mr,Ha=(n[2]*xt+g[2]*Za+Zt*ba)/mr;jn+=(dr-jn)*Tr,qr+=(Ja-qr)*Tr,Nn+=(Ha-Nn)*Tr}const kt=t.round(De*256),Fr=t.round(jn)&255,Va=t.round(qr)&255,ur=t.round(Nn)&255,En=it?ur<<16|Va<<8|Fr:Fr<<24|Va<<16|ur<<8,An=t.round(Pa*Ut);if(An>=q)continue;const Er=t.min(I,q-An),hn=Fe[cr]%ce.length*pt;let Un=vt*q+An;for(let Ar=0,Tr=hn;Ar<Ie;Ar++,Tr+=I,Un+=q)for(let Rt=0;Rt<Er;Rt++){const gn=D[Tr+Rt];if(gn===0)continue;const Zt=gn*kt>>8;z[Un+Rt]=it?(Zt<<24|En)>>>0:(En|Zt)>>>0}}}u.putImageData(E,0,0)},dispose(){}};return ue}function Ua(d){if(!Array.isArray(d))return[];const w=[];for(const R of d){if(!R)continue;const u=Number(R.x),ee=Number(R.y),P=Number(R.w??R.width),j=Number(R.h??R.height);![u,ee,P,j].every(Number.isFinite)||P<=0||j<=0||w.push({x:u,y:ee,w:P,h:j,alpha:Number.isFinite(Number(R.alpha))?t.max(0,t.min(1,Number(R.alpha))):l.calmAlpha,feather:Number.isFinite(Number(R.feather))?t.max(1,Number(R.feather)):l.calmFeather})}return w}function Ba(d){let w="";for(const R of d)w+=`${Math.round(R.x)},${Math.round(R.y)},${Math.round(R.w)},${Math.round(R.h)},${R.alpha},${R.feather};`;return w}function St(d,w,R,u){const ee=Number(d);return Number.isFinite(ee)?t.max(R,t.min(u,ee)):w}function U(d){const w=d&&d.ownerDocument;return w&&typeof w.hidden=="boolean"?w.hidden:typeof document<"u"&&!!(document&&document.hidden===!0)}const pe=d=>{if(typeof d=="string")return d.trim().toLowerCase();const w=d?.documentElement||d?.ownerDocument?.documentElement||(typeof document<"u"?document.documentElement:null);return String(w?.dataset?.agCsPerfMode||w?.getAttribute?.("data-ag-cs-perf-mode")||"").trim().toLowerCase()},Oe=(d,w,R,u)=>{if(w?.externalRenderer)return w.externalRenderer;const ee=!!w?.force2D||typeof globalThis<"u"&&globalThis.__agRippleForce2D===!0,P=pe(d);return(ee||w?.prefer2D?null:R())||(!ee&&(w?.no2DFallback||P==="performance"||P==="eco")?null:u())};function Ft(d,w,R,u,ee){w=la(w),R=la(R);const P=w>0&&R>0?Oe(d,ee,()=>ze(d,w,R),()=>Sa(d,w,R)):null;let j=0,re,Ee,Fe,n,g,p,h,D,B=null,I=null,nb=null,A=!0,E=!0,z=!0,_=null,Y=0,ue=0,ne=-1,Z=!0,q=0,ye=!1,te=!0,$e=!1,Te=NaN,N=NaN,ve=NaN,tt=NaN,dt=NaN,Re=NaN,Bt=null,va=null,Ra=NaN,Qa=NaN,$r=NaN,Ya=NaN,Ve=null,H=-1,nbQ=-1,laX=NaN,laY=NaN,laS=NaN,laP=NaN,laR=NaN,laBox=null,subBuf=null,xe={glyph:null,phase:null,block:null,blockSub:null,breathHalf:0,idleThemeScale:0,bs:0,bc:0,maxA:1};const Ae=[{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0},{x:0,y:0,r:1,r2:1,s:0,hue:0}],Le=new Map,st=[{x:0,y:0,radius:1,strength:0,hue:0},{x:0,y:0,radius:1,strength:0,hue:0},{x:0,y:0,radius:1,strength:0,hue:0}],{cellWidth:nt,cellHeight:Ut}=l,gt={dark:!0,ink:[0,0,0],wave:[0,0,0],fontFamily:"monospace",aura:null,nebula:st,prismStrength:1,auraPhase:0,ambientIntensity:1,spectrumCode:0,alphaScale:1,nebulaLiftScale:1,auraLiftScale:1};let pt=!0,yt=Ua(ee&&ee.calmZones),vt=Ba(yt),Ie=null,ea=null,Qe=[],Yt=-1,ta=-1/0,Ea=!1,bt=0,Xt=!0;function fa(at,Tt){w=la(at),R=la(Tt),j=w*R,re=new Float32Array(j),Ee=new Float32Array(j),Fe=new Uint8Array(j),n=new Float32Array(j),g=new Float32Array(j),p=new Float32Array(j),h=new Float32Array(j),D=new Float32Array(j),ne=-1,Z=!0,Y=w+1>>1,ue=R+1>>1,_=new Float32Array(Y*ue*12),nb=new Float32Array(Y*ue*5),B=new Float32Array(j*4),I=new Float32Array(Y*ue*4),A=!0,E=!0,z=!0,q=0,ye=!1,te=!0,$e=!1,Te=NaN,N=NaN,ve=NaN,tt=NaN,dt=NaN,Re=NaN,Bt=null,va=null,Ra=NaN,Qa=NaN,$r=NaN,Ya=NaN,Ve=null,H=-1,nbQ=-1,laX=NaN,laY=NaN,laS=NaN,laP=NaN,laR=NaN,laBox=null,subBuf=null,Le.clear(),Ie=null,Yt=-1,Ea=!1,Xt=!0;const xt=t.max(1,w*l.edgeFeather),ga=t.max(1,R*l.edgeFeather);for(let Me=0;Me<R;Me++){const rt=Me*Ut+Ut/2,aa=be((t.min(Me,R-1-Me)+.5)/ga),xa=Me*w;for(let Ga=0;Ga<w;Ga++){const ba=xa+Ga,Za=Ga*nt+nt/2;Ee[ba]=Je(Za,rt);const mr=be((t.min(Ga,w-1-Ga)+.5)/xt);n[ba]=g[ba]=mr*aa;const kt=Ce(Za/l.breathScale+53,rt/l.breathScale+71)*Q*1.7;p[ba]=t.sin(kt),h[ba]=t.cos(kt)}}}fa(w,R);function er(at){const Tt=Ba(at);if(Tt!==Ie){Ie=Tt;for(let xt=0;xt<R;xt++){const ga=xt*Ut+Ut/2;for(let Me=0;Me<w;Me++){const rt=xt*w+Me,aa=Me*nt+nt/2;let xa=1;for(let Ga=0;Ga<at.length;Ga++){const ba=at[Ga],Za=t.max(ba.x-aa,0,aa-(ba.x+ba.w)),mr=t.max(ba.y-ga,0,ga-(ba.y+ba.h)),kt=Za>0||mr>0?t.sqrt(Za*Za+mr*mr):-t.min(aa-ba.x,ba.x+ba.w-aa,ga-ba.y,ba.y+ba.h-ga);if(kt>=ba.feather)continue;const Fr=ba.feather*.35,Va=be((kt+Fr)/(ba.feather+Fr)),ur=ba.alpha+(1-ba.alpha)*Va;ur<xa&&(xa=ur)}g[rt]=n[rt]*xa}}Z=!0,Xt=!0}}function Pa(at){const Tt=at&&Array.isArray(at.calmZones)?at.calmZones:null;return Tt?(Tt!==ea&&(ea=Tt,Qe=Ua(Tt)),Qe):yt}const cr=at=>{at?.preventDefault?.();try{ee?.onContextLost?.(at)}catch{}},De=()=>{try{P?.build?.()}catch{}A=!0,E=!0,z=!0,Xt=!0},fn=at=>{d?.[at]&&(d[at]("webglcontextlost",cr),d[at]("webglcontextrestored",De))};fn("addEventListener");function jn(at,Tt){return Tt?0:t.floor(at/1e3*l.changeRate)}function qr(at){let Tt=Le.get(at);if(!Tt){Tt=new Float32Array(R);for(let xt=0;xt<R;xt++)Tt[xt]=lt(at*nt+nt/2,xt*Ut+Ut/2);Le.set(at,Tt)}return Tt}function Nn(at,Tt,xt){const ga=at.dark!==!1,Me=at.spectrum??at.accentTone??at.accent,rt=Me!=null?ka(Me):Wa(d,ga),aa=(Va,ur)=>Va!==void 0?St(Va,1,0,1):ur,xa=aa(at.ambientIntensity,1),Ga=at.ink||[146,148,156],ba=at.wave||[214,218,228],Za=!ga&&(rt===0||rt===2)?l.lightCoolMix:0;for(let Va=0;Va<3;Va++)gt.ink[Va]=t.round(Ga[Va]+(l.lightInkCool[Va]-Ga[Va])*Za),gt.wave[Va]=t.round(ba[Va]+(l.lightWaveCool[Va]-ba[Va])*Za*.65);const mr=at.conv===!0;gt.dark=ga,gt.fontFamily=at.fontFamily||"monospace",gt.aura=xa<=.001?null:at.aura||null,gt.ambientIntensity=xa,gt.spectrumCode=rt,gt.alphaScale=aa(at.alphaScale,mr?xa<=.001?0:.85:1),gt.nebulaLiftScale=aa(at.nebulaLiftScale,mr?.75:1),gt.auraLiftScale=aa(at.auraLiftScale,mr?.75:1),at.nebula===!1||xa<=.001?(gt.nebula=null,pt=!1):(gt.nebula=ja(Tt,w*nt,R*Ut,!!xt,st),pt=!0);const kt=Number(at.prismStrength??(at.aura&&at.aura.active?at.aura.strength:1));gt.prismStrength=(Number.isFinite(kt)?t.max(0,t.min(1,kt)):1)*xa;const Fr=Number.isFinite(Number(at.auraPhase))?Number(at.auraPhase):Tt*.12;return gt.auraPhase=Fr-t.floor(Fr),gt}function mn(){return!!(u&&u.active())||Ea||bt>0}return{mode:P?P.mode:"none",isContextLost:()=>!!(P&&P.isContextLost&&P.isContextLost()),getBufferSize:()=>P&&P.getBufferSize?P.getBufferSize():{width:d?.width||0,height:d?.height||0},releaseBackingStore(){P?.releaseBackingStore?.()},invalidate(){Xt=!0},resize(at,Tt,xt,ga){xt&&(u=xt);const Me=la(at),rt=la(Tt);return!P||typeof P.resize!="function"||Me<=0||rt<=0?!1:Me===w&&rt===R?(P.mode==="worker-webgl2"&&ga&&P.resize(Me,rt,ga),Xt=!0,!0):P.resize(Me,rt,ga)?(fa(Me,rt),!0):!1},setCalmZones(at){const Tt=Ua(at),xt=Ba(Tt);xt!==vt&&(yt=Tt,vt=xt,Xt=!0)},busy:mn,isSettled:()=>!mn(),triggerLiftoffBurst(at=.5,Tt=.62){if(!u||typeof u.disturb!="function"||w<=0||R<=0)return!1;const xt=St(at,.5,0,1),ga=St(Tt,.62,0,1),Me=t.max(0,t.min(w-1,t.round(xt*(w-1)))),rt=t.max(0,t.min(R-1,t.round(ga*(R-1))));return u.disturb(Me,rt,{amplitudeScale:1.55,radiusScale:1.45,duration:.42,frequency:6.4,loadWeight:.22}),u.disturb(Me,t.max(0,rt-1),{amplitudeScale:1.28,radiusScale:2.35,duration:.56,frequency:4.5,delay:.035,loadWeight:.22}),bt=1,Xt=!0,!0},triggerTideSwell(){if(!u||typeof u.disturb!="function"||w<=0||R<=0)return!1;const at=t.max(0,R-1-t.min(2,t.floor(R*.06)));for(const[Tt,xt,ga,Me,rt,aa]of[[.5,0,.78,1.32,.62,3.2],[.22,.07,.66,1.18,.6,3.1],[.78,.14,.66,1.18,.6,3.1]])u.disturb(t.max(0,t.min(w-1,t.round(Tt*(w-1)))),at,{amplitudeScale:ga,radiusScale:Me,duration:rt,frequency:aa,delay:xt,loadWeight:.16});return Xt=!0,!0},needsDraw(at,Tt){return U(d)?!1:Xt||mn()||jn(at,Tt)!==Yt?!0:Tt||!pt?!1:t.abs(at-ta)>=l.nebulaFrameMs},draw(at,Tt,xt){if(w<=0||R<=0||U(d))return;const ga=ta>-1/0?t.max(0,(at-ta)/1e3):0;if(!P){u.active()?bt>0&&(bt=xt?0:bt*t.exp(-t.max(.016,ga)/.38),bt<.015&&(bt=0)):(Ea=!1,bt=0),ta=at,Xt=!1;return}er(Pa(Tt||{}));const Me=xt?0:at/1e3,rt=Nn(Tt||{},Me,xt),aa=bt;aa>0&&(rt.prismStrength=t.min(1.35,t.max(rt.prismStrength,.96)+.34*aa));const xa=jn(at,xt),Ga=u.active(),ba=Q/l.breathPeriod*Me,Za=t.sin(ba),mr=t.cos(ba),kt=P.mode==="worker-webgl2"?P.getBufferSize?.().dpr||1:d.width/(w*nt);if(xa!==Yt){for(let wa=0;wa<R;wa++)for(let Vt=0;Vt<w;Vt++)Fe[wa*w+Vt]=he(Vt,wa,xa);A=!0}const Fr=t.floor(Me*l.cloudDrift/nt);if(Fr!==H){H=Fr;for(const wa of Le.keys())wa<Fr&&Le.delete(wa)}const Va=xt?0:ga>0?t.exp(-ga/l.glowDecay):Ga?1:.88,ur=rt.dark?l.idleAlphaDark:l.idleAlphaLight,En=(rt.dark?1:l.lightAlphaScale)*rt.alphaScale,An=l.breathDepth*.5,Er=l.waveAlphaCap,hn=l.prismSlopeScale*l.prismSlopeScale,Un=t.min(.95,t.max(0,l.prismThreshold*(1-.38*aa))),Ar=Un*Un,Tr=.78+.34*aa,Rt=l.prismBands/Q,gn=1/Er,Zt=1/(2*nt),dr=1/(2*Ut),Ja=1/t.max(1e-4,1-Un),Ha=ur*En,Vr=u.height,{data:Yn}=P,Ma=P.tintData||null;if(Z||ne!==Fr){for(let wa=0;wa<w;wa++){const Vt=qr(wa+Fr),Or=wa;for(let Vn=0;Vn<R;Vn++){const Jn=Vn*w+Or;D[Jn]=Vt[Vn]*g[Jn]}}ne=Fr,Z=!1,E=!0}const gs=rt.ink[0],Rr=rt.ink[1],bs=rt.ink[2],is=rt.wave[0],Hi=rt.wave[1],Gn=rt.wave[2],mi=is-gs,Uo=Hi-Rr,Kr=Gn-bs,Zn=!rt.dark,Cn=rt.spectrumCode,ws=rt.ambientIntensity,hi=rt.aura,Ki=hi?t.max(0,t.min(1,Number(hi.strength)||0))*ws:0,ys=!!Ma&&Ki>.001,ji=ys?(Number(hi.x)||0)*kt:0,fo=ys?(Number(hi.y)||0)*kt:0,os=ys?Math.max(1,Number(hi.radius)||230)*kt:1,mo=os*os,Ss=rt.auraPhase||0,_o=l.auraTint*(Cn===5?.55:1),Oi=l.auraLift*ws*rt.auraLiftScale,zo=l.prismTint*rt.prismStrength*(Cn===5?.45:1),Cl=l.nebulaTint*ws*(Cn===5?.45:1)*(.35+.65*rt.nebulaLiftScale),ti=l.nebulaLift*ws*rt.nebulaLiftScale,vs=Ma?jt(Zn,Cn):null;let tr=0;const Bs=ws>.001?rt.nebula:null;for(let wa=0;wa<3;wa++){const Vt=Bs&&Bs[wa],Or=Ae[wa];Vt&&(Number(Vt.strength)||0)*ws>.001?(Or.x=(Number(Vt.x)||0)*kt,Or.y=(Number(Vt.y)||0)*kt,Or.r=Math.max(1,(Number(Vt.radius)||1)*kt),Or.r2=Or.r*Or.r,Or.s=(Number(Vt.strength)||0)*ws,Or.hue=Number(Vt.hue)||0,tr++):Or.s=0}const qo=gs!==Te||Rr!==N||bs!==ve||is!==tt||Hi!==dt||Gn!==Re||Zn!==Bt||Cn!==va||ws!==Ra||rt.prismStrength!==Qa||rt.auraLiftScale!==$r||rt.nebulaLiftScale!==Ya||!!Bs!==Ve;Te=gs,N=Rr,ve=bs,tt=is,dt=Hi,Re=Gn,Bt=Zn,va=Cn,Ra=ws,Qa=rt.prismStrength,$r=rt.auraLiftScale,Ya=rt.nebulaLiftScale,Ve=!!Bs;const Dn=!!Ma&&!Ga&&!Ea&&aa<=0,ai=Dn&&typeof P.drawCalm=="function";let blkSub=null;if(Ma){const wa=nt*kt,Vt=Ut*kt,Or=tr>0||ys,nbInt=Ga||aa>0?6:16,needNb=tr>0&&(qo||xt||!ye||te||nbQ<0||q-nbQ>=nbInt),clrNb=tr===0&&(ye&&nbQ>=0||qo||te),auraCh=ys!==$e||ys&&(t.abs(ji-laX)>.75||t.abs(fo-laY)>.75||t.abs(Ki-laS)>.006||t.abs(Ss-laP)>.008||t.abs(os-laR)>.5),needFull=qo||xt||!ye||te||needNb||clrNb,cmb=(x0,y0,x1,y1)=>{for(let Jr=y0;Jr<=y1;Jr++){const hr=Jr<<1,Ur=t.min(R-1,hr+1),jr=(hr+Ur+1)*.5*Vt,row=Jr*Y;for(let Ln=x0;Ln<=x1;Ln++){const Cr=Ln<<1,Xr=t.min(w-1,Cr+1),bn=(Cr+Xr+1)*.5*wa,idx=row+Ln,ni5=idx*5,ua=idx*12;let Ts=nb[ni5],Dr=nb[ni5+1],ri=nb[ni5+2],Qr=nb[ni5+3],Rs=0,xs=nb[ni5+4],$a=0;if(ys){const wn=bn-ji,cs=jr-fo,qs=wn*wn+cs*cs;if(qs<mo){const nn=Math.sqrt(qs)/os,gr=1-nn,yr=gr*gr*(3-2*gr);Rs=yr*(.35+.65*yr);const cn=t.atan2(cs,wn+1e-5)/Q+.5-nn*.45+Ss,Mn=((cn-t.floor(cn))*512|0)&511,yn=Rs*_o*Ki;Ts+=vs[Mn*3]*yn,Dr+=vs[Mn*3+1]*yn,ri+=vs[Mn*3+2]*yn,Qr+=yn,$a=Rs*Ki}}let Qn=0,ls=0,_n=0;if(Qr>1e-4){const wn=1/Qr;Qn=Ts*wn,ls=Dr*wn,_n=ri*wn}_[ua]=Qn,_[ua+1]=ls,_[ua+2]=_n,_[ua+3]=Qr,_[ua+4]=Rs,_[ua+5]=xs,_[ua+6]=$a;const Sn=Zn?(Oi+.72)*$a+ti*.66*xs:Oi*$a+ti*xs,ni=Qr<l.prismCap?Qr:l.prismCap,rn=Zn?t.min(.96,ni*1.36):ni;_[ua+7]=Sn,_[ua+8]=gs+(Qn-gs)*rn,_[ua+9]=Rr+(ls-Rr)*rn,_[ua+10]=bs+(_n-bs)*rn}}};if(Or){if(needNb){for(let Jr=0;Jr<ue;Jr++){const hr=Jr<<1,Ur=t.min(R-1,hr+1),jr=(hr+Ur+1)*.5*Vt,row=Jr*Y;for(let Ln=0;Ln<Y;Ln++){const Cr=Ln<<1,Xr=t.min(w-1,Cr+1),bn=(Cr+Xr+1)*.5*wa,ni5=(row+Ln)*5;let Ts=0,Dr=0,ri=0,Qr=0,xs=0,wn=0,cs=0,qs=0,nn=0;for(let gr=0;gr<3;gr++){const yr=Ae[gr];if(yr.s<=0)continue;const cn=bn-yr.x,Mn=jr-yr.y,yn=cn*cn+Mn*Mn;if(yn>=yr.r2)continue;const vn=Math.sqrt(yn)/yr.r,zn=1-vn,si=zn*zn*(3-2*zn),Xs=si*(.3+.7*si)*yr.s,gi=t.atan2(Mn,cn+1e-5)/Q,Ui=yr.hue+gi*.22-vn*.26,ks=((Ui-t.floor(Ui))*512|0)&511;wn+=Xs,cs+=vs[ks*3]*Xs,qs+=vs[ks*3+1]*Xs,nn+=vs[ks*3+2]*Xs}if(wn>0){xs=wn>1?1:wn;const gr=xs*Cl;if(gr>1e-4){const yr=1/wn;Ts=cs*yr*gr,Dr=qs*yr*gr,ri=nn*yr*gr,Qr=gr}}nb[ni5]=Ts,nb[ni5+1]=Dr,nb[ni5+2]=ri,nb[ni5+3]=Qr,nb[ni5+4]=xs}}nbQ=q}else clrNb&&(nb.fill(0),nbQ=-1);let curBox=null;if(ys){const s2w=2*wa,s2h=2*Vt;curBox=[t.max(0,t.floor((ji-os)/s2w)-1),t.max(0,t.floor((fo-os)/s2h)-1),t.min(Y-1,t.ceil((ji+os)/s2w)+1),t.min(ue-1,t.ceil((fo+os)/s2h)+1)]}if(needFull)cmb(0,0,Y-1,ue-1),ye=!0,te=!1,z=!0;else if(auraCh){let x0=0,y0=0,x1=-1,y1=-1;if(laBox&&curBox)x0=t.min(laBox[0],curBox[0]),y0=t.min(laBox[1],curBox[1]),x1=t.max(laBox[2],curBox[2]),y1=t.max(laBox[3],curBox[3]);else if(curBox)[x0,y0,x1,y1]=curBox;else if(laBox)[x0,y0,x1,y1]=laBox;if(x0<=x1&&y0<=y1){if(cmb(x0,y0,x1,y1),ai&&!z){const sw=x1-x0+1,sh=y1-y0+1,needLen=sw*sh*4;(!subBuf||subBuf.length<needLen)&&(subBuf=new Float32Array(needLen));let di=0;for(let Jr=y0;Jr<=y1;Jr++){const row=Jr*Y;for(let Ln=x0;Ln<=x1;Ln++){const ua=(row+Ln)*12,iv=(row+Ln)*4;I[iv]=subBuf[di++]=_[ua+8],I[iv+1]=subBuf[di++]=_[ua+9],I[iv+2]=subBuf[di++]=_[ua+10],I[iv+3]=subBuf[di++]=_[ua+7]}}blkSub={x:x0,y:y0,w:sw,h:sh,data:subBuf.subarray(0,needLen)}}else z=!0}}laBox=curBox,ys?(laX=ji,laY=fo,laS=Ki,laP=Ss,laR=os):(laX=laY=laS=laP=laR=NaN)}else if(!te||_[8]!==gs||_[9]!==Rr||_[10]!==bs){nb.fill(0),nbQ=-1,_.fill(0);for(let Jr=0;Jr<_.length;Jr+=12)_[Jr+8]=gs,_[Jr+9]=Rr,_[Jr+10]=bs;te=!0,ye=!1,z=!0,laBox=null,laX=laY=laS=laP=laR=NaN}$e=ys}q++;let Yi=0;if(Dn&&!ai){const wa=Zn?.88:1;for(let Vt=0;Vt<R;Vt++){const Or=Vt*w,Vn=(Vt>>1)*Y;for(let Jn=0;Jn<w;Jn++){const Jr=Or+Jn,hr=Jr<<2,Ur=1-An*(1+Za*h[Jr]+mr*p[Jr]),jr=Ha*D[Jr]*Ur,Ln=jr<G?0:jr>=1?255:jr*255+.5|0;if(Yn[hr]=Fe[Jr],Yn[hr+1]=Ln,Yn[hr+2]=0,Yn[hr+3]=0,Ln===0){Ma[hr]=0,Ma[hr+1]=0,Ma[hr+2]=0,Ma[hr+3]=0;continue}const Cr=(Vn+(Jn>>1))*12;let Xr=jr*(1+_[Cr+7]);if(Xr>wa&&(Xr=wa),Xr<=G){Ma[hr]=0,Ma[hr+1]=0,Ma[hr+2]=0,Ma[hr+3]=0;continue}const bn=Xr>=1?255:Xr*255+.5|0;Ma[hr]=t.min(bn,_[Cr+8]*Xr+.5|0),Ma[hr+1]=t.min(bn,_[Cr+9]*Xr+.5|0),Ma[hr+2]=t.min(bn,_[Cr+10]*Xr+.5|0),Ma[hr+3]=bn}}}else if(!Dn){const wa=(Vt,Or)=>Vt<Or?0:Vt>=1?255:Vt*255+.5|0,limA=Zn?.88:1;for(let Vt=0;Vt<R;Vt++){const Or=Vt*w,Vn=Vt>0,Jn=Vt<R-1,Jr=(Vt>>1)*Y;for(let hr=0;hr<w;hr++){const Ur=Or+hr,jr=Vr[Ur],Ln=re[Ur],Dr=Ur<<2;if(jr===0&&Ln===0){const nn=1-An*(1+Za*h[Ur]+mr*p[Ur]),Cr=Ha*D[Ur]*nn,ri=wa(Cr,G);if(Yn[Dr]=Fe[Ur],Yn[Dr+1]=ri,Yn[Dr+2]=0,Yn[Dr+3]=0,!Ma)continue;if(ri===0){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const $a=(Jr+(hr>>1))*12;let eA=Cr*(1+_[$a+7]);if(eA>limA&&(eA=limA),eA<=G){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const rn=eA>=1?255:eA*255+.5|0;Ma[Dr]=t.min(rn,_[$a+8]*eA+.5|0),Ma[Dr+1]=t.min(rn,_[$a+9]*eA+.5|0),Ma[Dr+2]=t.min(rn,_[$a+10]*eA+.5|0),Ma[Dr+3]=rn;continue}let Cr,Xr=0,bn=0,Ts=0;{const nn=1-An*(1+Za*h[Ur]+mr*p[Ur]),gr=jr===0?0:me(l.waveGain*(jr<0?-jr:jr)),yr=Ln*Va,cn=yr>gr?yr:gr;if(Xr=cn<.01?0:cn,re[Ur]=Xr,Cr=ur*D[Ur]*nn,bn=gr,Xr>0){Xr>Yi&&(Yi=Xr);const Mn=Ee[Ur]*(Xr*l.glowAlpha+gr*l.waveAlpha)*gn;Cr+=Er*me(Mn);const yn=gr*1.15,vn=Xr*.42,zn=yn>vn?yn:vn;bn=zn>1?1:zn;const si=hr>0?Vr[Ur-1]:jr,Xs=hr<w-1?Vr[Ur+1]:jr,gi=Vn?Vr[Ur-w]:jr,Ui=Jn?Vr[Ur+w]:jr,ks=(Xs-si)*Zt,bi=(Ui-gi)*dr,ho=(ks*ks+bi*bi)*hn;let ii=gr*Tr;if(ho>ii*ii&&ho>Ar&&(ii=t.sqrt(ho)),ii>Un){const Xo=be((ii-Un)*Ja),qn=t.round(Xo*M);if(qn>0){let Ps=t.atan2(bi,ks+1e-6)*Rt+me(jr*2.4)*.3;Ps-=t.floor(Ps),Ts=qn<<5|t.floor(Ps*Se)&31}}}Cr*=En}const ri=wa(Cr,G);if(Yn[Dr]=Fe[Ur],Yn[Dr+1]=ri,Yn[Dr+2]=Xr>0?t.max(1,bn*255+.5|0):0,Yn[Dr+3]=Ts,!Ma)continue;if(ri===0){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}let Qr=gs,Rs=Rr,xs=bs;Xr>0&&bn>0&&(Qr+=mi*bn,Rs+=Uo*bn,xs+=Kr*bn);const $a=(Jr+(hr>>1))*12,ua=_[$a+3],Qn=_[$a+4],ls=_[$a+5],_n=_[$a+6];let Sn=0;Ts>31&&(Sn=(Ts>>5)/M*zo*(.88+.12*Qn));const ni=ua+Sn;if(ni>1e-4){let nn=_[$a],gr=_[$a+1],yr=_[$a+2];if(Sn>0){const yn=((Ts&31)/Se*512|0)&511,vn=1/ni;nn=(nn*ua+vs[yn*3]*Sn)*vn,gr=(gr*ua+vs[yn*3+1]*Sn)*vn,yr=(yr*ua+vs[yn*3+2]*Sn)*vn}const cn=t.min(l.prismCap,ni),Mn=Zn?t.min(.96,cn*1.36):cn;Qr+=(nn-Qr)*Mn,Rs+=(gr-Rs)*Mn,xs+=(yr-xs)*Mn}if(Zn?Cr=t.min(.88,Cr*(1+(Oi+.72)*_n+Sn*.62+ti*.66*ls)):(Qn>0||ls>0)&&(Cr=t.min(1,Cr*(1+Oi*_n+ti*ls))),Cr<=G){Ma[Dr]=0,Ma[Dr+1]=0,Ma[Dr+2]=0,Ma[Dr+3]=0;continue}const rn=Cr>=1?255:Cr*255+.5|0,wn=t.min(rn,Qr*Cr+.5|0),cs=t.min(rn,Rs*Cr+.5|0),qs=t.min(rn,xs*Cr+.5|0);Ma[Dr]=wn,Ma[Dr+1]=cs,Ma[Dr+2]=qs,Ma[Dr+3]=rn}}}if(ai){if(E)for(let wa=0,Vt=0;wa<j;wa++,Vt+=4)B[Vt]=D[wa],B[Vt+1]=h[wa],B[Vt+2]=p[wa],B[Vt+3]=0;if(z)for(let wa=0,Vt=0;wa<_.length;wa+=12,Vt+=4)I[Vt]=_[wa+8],I[Vt+1]=_[wa+9],I[Vt+2]=_[wa+10],I[Vt+3]=_[wa+7];xe.glyph=A?Fe:null,xe.phase=E?B:null,xe.block=z?I:null,xe.blockSub=z?null:blkSub,xe.breathHalf=An,xe.idleThemeScale=Ha,xe.bs=Za,xe.bc=mr,xe.maxA=Zn?.88:1,P.drawCalm(rt,kt,xe),A=!1,E=!1,z=!1}else P.draw(rt,kt,!0);aa>0&&(bt=xt?0:aa*t.exp(-t.max(.016,ga)/.38),bt<.015&&(bt=0)),Ea=Yi>0,!Ea&&!u.active()&&(bt=0),Yt=xa,ta=at,Xt=!1},dispose(at){fn("removeEventListener"),P&&P.dispose(at)}}}const ot=Object.freeze({reach:.47,prism:0,surge:0,speed:1}),Ne=Object.freeze({default:0,follow:0,warm:1,alabaster:1,claude:1,cobalt:2,iris:3,amber:4,mono:5,graphite:5,neon:6}),_e=Object.freeze({none:0,"awaiting-decision":1,decision:1,"error-halted":2,error:2,"long-task-complete":3,"complete-jade":3}),ht=(d,w,R)=>{if(typeof d=="number"&&Number.isFinite(d))return t.max(0,t.min(R,t.round(d)));const u=String(d||"").trim().toLowerCase();return Object.prototype.hasOwnProperty.call(w,u)?w[u]:0},ka=d=>ht(d,Ne,6),ft=d=>ht(d,_e,3);function qt(d=1,w=.72,R){const u=Number(d),ee=Number.isFinite(u)&&u>0?u:1,P=pe(R),j=Fe=>+Fe.toFixed(3);if(P==="performance")return t.max(.5,t.min(.95,j(ee*.55)));if(P==="quality")return t.max(.75,t.min(2,j(ee)));if(P==="balanced")return ee<=1?t.max(.5,j(ee*.7)):t.max(.7,t.min(1.25,j(ee*.63)));const re=Number(w),Ee=Number.isFinite(re)&&re>0?re:.72;return ee<=1?t.max(.5,j(ee*Ee)):t.max(.82,t.min(1.5,j(ee*t.min(.78,Ee*.9))))}function Wa(d,w=!0){try{const R=d&&d.ownerDocument||(typeof document<"u"?document:null),u=R&&R.documentElement;if(!u||typeof u.getAttribute!="function")return 0;const ee=re=>u.getAttribute(re),P=ka(ee("data-ag-cs-accent"));if(P)return P;const j=String(ee("data-ag-cs-palette")||"").trim().toLowerCase();if(j==="warm"||j==="claude"||!w&&String(ee("data-ag-cs-light-preset")||"").trim().toLowerCase()==="alabaster")return 1;}catch{}return 0}const tn=[[27,73,178],[49,134,255],[66,133,244],[92,198,252],[140,224,255]],wr=[[27,73,178],[49,134,255],[92,198,252],[140,224,255]],rr=[[29,78,216],[37,99,235],[2,132,199],[56,189,248],[14,165,233]],le=[0,1,2,3,2,1,4];function ct(d,w,R=!0){const u=R===2?wr:R===!1?rr:tn,ee=R&&R!==2?le:0,P=ee?7:u.length;let j=(d-t.floor(d))*P;const re=t.min(P-1,t.floor(j));j=be(j-re);const Ee=u[ee?ee[re]:re],Fe=u[ee?ee[(re+1)%P]:(re+1)%P];for(let n=0;n<3;n++)w[n]=Ee[n]+(Fe[n]-Ee[n])*j;return w}const We=`#version 300 es
void main() {
vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,Mt=`#version 300 es
precision mediump float;
uniform highp vec2 uRes;
uniform float uDpr;
uniform highp float uTime;
uniform float uDark;
uniform float uReach;
uniform float uIntensity;
uniform float uPresence;
uniform float uPrism;
uniform float uSurge;
uniform float uSpeed;
uniform float uSpectrum;
uniform float uSemantic;
uniform vec4 uPre0;
uniform vec4 uPre1;
uniform vec4 uSpecModes;
uniform vec3 uBaseA;
uniform vec3 uBaseB;
uniform vec3 uPrismA;
uniform vec3 uPrismB;
uniform vec3 uLightA;
uniform vec3 uLightB;
uniform vec3 uSurgeLead;
uniform vec3 uChimeLead;
uniform vec3 uHotAnchor;
uniform vec3 uSemA;
uniform vec3 uSemB;
uniform sampler2D uNoiseTex;
out vec4 outColor;

float hash(highp vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float ign(highp vec2 p) {
return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
float noise(highp vec2 p) {
highp vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(highp vec2 p) {
return textureLod(uNoiseTex, p * 0.3 + vec2(0.17, 0.43), 0.0).r;
}
float fbm3(highp vec2 p) {
return textureLod(uNoiseTex, p * 0.3 + vec2(0.61, 0.23), 0.0).r;
}
float halftone(highp vec2 px, highp vec2 res, float y, highp float t, float cell, float msk) {
float persp = 1.0 / (0.55 + y);
highp vec2 g = vec2((px.x - res.x * 0.5) * persp, res.y * log(0.55 + y));
g.y += 10.0 * sin(g.x * 0.007 + t * 0.42) + 3.2 * sin(g.x * 0.019 - t * 0.28) - t * 1.5;
vec2 c = fract(g / cell) - 0.5;
float dist = length(c);
float aa = clamp(fwidth(dist) * 1.15, 0.035, 0.14);
float r = 0.08 + 0.16 * msk;
return (1.0 - smoothstep(r - aa, r + aa * 0.35, dist)) * msk;
}
const float INV_FIELD_NORM = 1.1304178;
const vec3 DEEP_SPACE_BLUE = vec3(0.059, 0.090, 0.227);
const vec3 ZENITH_BLUE = vec3(0.192, 0.525, 1.000);
const vec3 SKY_BLUE = vec3(0.361, 0.776, 0.988);
const vec3 HAZE_BLUE = vec3(0.733, 0.886, 1.000);
const vec3 PRISM_COBALT = vec3(0.259, 0.522, 0.957);
const vec3 PRISM_IRIS = vec3(0.61, 0.19, 0.25);
const vec3 DAY_COBALT = vec3(0.145, 0.388, 0.922);
const vec3 DAY_IRIS = vec3(0.494, 0.118, 0.173);
const vec3 DAY_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 DAY_AMBER = vec3(0.851, 0.467, 0.024);
const vec3 DAY_CERULEAN = vec3(0.008, 0.518, 0.780);
const vec3 DAY_TERRACOTTA = vec3(0.761, 0.349, 0.204);
const vec3 DAY_SIENNA = vec3(0.635, 0.247, 0.141);
const vec3 ICE_MIST = vec3(0.839, 0.933, 1.000);
const vec3 WARM_DARK_B = vec3(0.851, 0.467, 0.341);
const vec3 MONO_DARK_HI = vec3(0.847, 0.878, 0.929);
const vec3 ZENITH_SQ = vec3(0.036864, 0.275625, 1.000000);
const vec3 BLUE_I_SQ = vec3(0.031523, 0.232821, 0.848245);
const vec3 SKY_SQ = vec3(0.130321, 0.602176, 0.976144);
const vec3 BLUE_C_SQ = vec3(0.272760, 0.666163, 0.984494);
highp float sf(highp float t){return smoothstep(0.,1.,fract(t));}
highp vec3 lmix(highp vec3 a,highp vec3 b,highp float f){return sqrt(max(mix(a*a,b*b,clamp(f,0.,1.)),vec3(0.)));}
highp vec3 blueLoop(highp float x){
highp float t=fract(x)*4.,f=sf(t);
return sqrt(max(t<1.?mix(ZENITH_SQ,BLUE_I_SQ,f):t<2.?mix(BLUE_I_SQ,SKY_SQ,f):t<3.?mix(SKY_SQ,BLUE_C_SQ,f):mix(BLUE_C_SQ,ZENITH_SQ,f),vec3(0.)));
}
highp vec3 prismLoop(highp float x){return blueLoop(x);}
highp vec3 neonLoop(highp float x){return blueLoop(x);}
vec3 daylightInkLoop(float x){return mix(DAY_COBALT,DAY_CERULEAN,.5+.5*sin(x*6.2831853));}
highp vec3 evalBaseDark(highp float ph){
return uSpecModes.x>.5?lmix(uBaseA,uBaseB,.5+.5*sin(ph*6.2831853)):blueLoop(ph);
}
highp vec3 evalPrismDark(highp float ph){
if(uSpecModes.y>.5)return uSpecModes.y>1.5?neonLoop(ph):lmix(uPrismA,uPrismB,.5+.5*sin(ph*6.2831853+1.1));
return prismLoop(ph);
}
vec3 evalInkLight(float ph,float washPh){
float m=uSpecModes.z;
if(m<.5)return daylightInkLoop(ph);
float w=.5+.5*sin(ph*6.2831853),sw=.5+.5*sin(washPh);
if(m<1.5)return mix(uLightA,uLightB,w);
if(m<2.5)return mix(DAY_TERRACOTTA,mix(DAY_AMBER,DAY_SIENNA,sw),.45+.45*w);
if(m<3.5)return mix(uLightA,uLightB,sw);
return mix(uLightA,uLightB,.5*(w+sw));
}
vec3 sm(vec3 a,float p){return uPre1.y>.001?mix(a,mix(uSemA,uSemB,.5+.5*sin(p*6.2831853)),uPre1.y):a;}
void main() {
highp vec2 uv = gl_FragCoord.xy / max(uRes, vec2(1.0));
float reach = max(uReach, 0.01);
float stretch = uPre1.w;
float surgeUp = max(uSurge, 0.0);
highp float y=uv.y/reach,yCut=y-.25*stretch;
if(yCut>1.6+.22*surgeUp){outColor=vec4(0.);return;}
highp float topFeather=1.-smoothstep(1.15+.14*surgeUp,1.58+.22*surgeUp,yCut),t=uTime;
highp float waveA=sin(uv.x*5.2-t*.68),waveB=sin(uv.x*8.6+t*.46+1.4),curtain=.5+.32*waveA+.18*waveB;
highp float xEdge=mix(.35,1.,smoothstep(0.,.3,uv.x)*(1.-smoothstep(.7,1.,uv.x))),jutWave=(waveA*.65+waveB*.35)*.24;
highp float hMin=max(y+stretch*(.36*(-.2975+jutWave)-.048125),0.);
highp float glowUpper=exp(-hMin*hMin*4.)*(.76+.42*curtain)*xEdge;
if(glowUpper * topFeather < 0.0008&&abs(uSurge)<.0001){outColor=vec4(0.);return;}
highp vec2 px=gl_FragCoord.xy/max(uDpr,.5),res=uRes/max(uDpr,.5),p=(px-res*.5)/max(res.y,1.);
highp vec2 q=p+.09*vec2(fbm3(p * 2.0+vec2(t*.16,0.)),fbm3(p * 2.0+vec2(3.1,-t*.13)))-.045;
highp float jut=(fbm3(vec2(px.x/220.+t*.18,t*.11))-.5)*.68+jutWave;
highp float h=max(y+stretch*(.36*jut+.11*(fbm3(vec2(px.x/90.-t*.21,t*.14+3.))-.5)),0.);
highp float glow=exp(-h*h*4.)*(.76+.42*curtain)*xEdge;
if (glow * topFeather < 0.0008 && abs(uSurge) < 0.0001) { outColor = vec4(0.0); return; }
highp float basePhase=px.x/max(res.x,1.)*.9+t*.15+.22*fbm3(q*1.5);
float semW=uPre1.y;
highp vec3 base=sm(evalBaseDark(basePhase),basePhase);
highp float n=fbm(q*3.+t*.16),field=(1.-exp(-1.8*glow*(.75+.45*n)))*INV_FIELD_NORM;
float effPrism = uPre1.z;
float pPhase = 0.0;
if (uDark <= 0.5 || effPrism > 0.0001 || abs(uSurge) > 0.0001) {
pPhase = uv.x * 1.18 - t * 0.18 + 0.28 * fbm3(q * 2.1 + vec2(0.0, t * 0.12)) + 0.14 * y;
}
vec3 dotPrismTint = vec3(0.0);
float dotPrismMix = 0.0, dotBoost = 0.0, surgeArc = 0.0, surgeDy = 0.0, chimeWave = 0.0, chimePhase = 0.0;
if (effPrism > 0.0001 || abs(uSurge) > 0.0001) {
vec3 pCol = sm(evalPrismDark(pPhase), pPhase);
if (effPrism > 0.0001) {
float wing=smoothstep(.04,.34,field)*(1.-.18*smoothstep(.76,.99,field)),caustics=.62+.38*smoothstep(-.24,.26,jut);
base = mix(base, pCol, clamp(effPrism * 1.45, 0.0, 1.0)) * (0.86 + 0.28 * wing * caustics);
dotPrismTint=pCol;dotPrismMix=clamp(effPrism*1.25*(.45+.55*caustics),0.,.78);
}
if (uSurge > 0.0001) {
float sp = clamp(uSurge, 0.0, 1.0), xRel = (uv.x - 0.5) * 2.0, xSpan = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x)), frontY = uPre0.y - 0.15 * xRel * xRel + 0.06 * jut, dy = y - frontY, arc = (dy >= 0.0 ? exp(-dy * dy * 24.0) : exp(-dy * dy * 5.2)) * uPre0.x * xSpan;
surgeArc = arc; surgeDy = dy - sp * 0.35;
vec3 surgeLead = sm(uSurgeLead, pPhase + 0.2), surgeTrail = sm(evalPrismDark(pPhase + surgeDy * 1.3), pPhase + surgeDy * 1.3), surgeCol = mix(surgeLead, surgeTrail, 0.62);
field = clamp(field + arc * 0.52, 0.0, 1.0);
base = mix(base, surgeCol, clamp(arc * 0.78, 0.0, 0.85));
dotBoost += arc * 0.58; dotPrismTint = mix(dotPrismTint, surgeCol, clamp(arc * 0.85, 0.0, 1.0)); dotPrismMix = max(dotPrismMix, clamp(arc * 0.82, 0.0, 0.85));
} else if (uSurge < -0.0001) {
float cp = clamp(-uSurge, 0.0, 1.0), rx = abs(uv.x - 0.5), dr = (rx - uPre0.y) / 0.135, hRip = exp(-dr * dr) + 0.32 * (1.0 - cp) * exp(-rx * rx * 18.0), dsy = y - uPre0.z, vSet = exp(-dsy * dsy * 13.5) * (1.0 - smoothstep(1.05, 1.35, y)), chime = hRip * vSet * uPre0.x;
chimeWave = chime; chimePhase = uv.x * 1.5 + rx * 2.0 - cp * 0.35;
vec3 chimeLead = sm(uChimeLead, chimePhase), chimeCol = mix(mix(chimeLead, evalPrismDark(chimePhase), 0.22), chimeLead, semW);
field = clamp(field + chime * 0.46, 0.0, 1.0);
base = mix(base, chimeCol, clamp(chime * 0.82, 0.0, 0.88));
dotBoost += chime * 0.42; dotPrismTint = mix(dotPrismTint, chimeCol, clamp(chime * 0.8, 0.0, 1.0)); dotPrismMix = max(dotPrismMix, clamp(chime * 0.75, 0.0, 0.82));
}
}
float hot = 0.75 * smoothstep(0.65, 1.0, field);
field *= topFeather;
dotBoost *= topFeather;
float band = smoothstep(0.3, 0.55, field) * (1.0 - smoothstep(0.7, 0.98, field));
float dotMsk = clamp(band * 0.8 * smoothstep(0.12, 0.32, -jut) + dotBoost, 0.0, 1.0);
float dA = dotMsk > 0.001 ? halftone(px, res, uv.y, t, 7.0, dotMsk) : 0.0;
float grain=hash(px+fract(t*7.)*91.)-.5;
vec3 c,dc;float a,da;
if(uDark>.5){
vec3 fill=base*(1.+.28*hot)*mix(.92,1.24,uIntensity);
c=fill+grain*.024;dc=min(fill*1.6,1.);
if(dotPrismMix>.0001)dc=mix(dc,min(dotPrismTint*1.22+.08,1.),dotPrismMix);
float breathMod=mix(.68,1.24,clamp(uIntensity,0.,1.));
a=clamp(field*.56*breathMod*uPresence,0.,1.);
da=clamp(dA*sqrt(a)*.78,0.,1.);
}else{
float washPh = uv.x * 3.1 + t * 0.48 + 1.3 * n;
vec3 prismInk = sm(evalInkLight(pPhase, washPh), pPhase);
vec3 washBase = sm(uSpecModes.w > 0.5 ? mix(DAY_COBALT, DAY_CERULEAN, 0.5 + 0.5 * sin(washPh)) : evalInkLight(basePhase, washPh), basePhase);
float causticsL = 0.48 + 0.52 * smoothstep(-0.24, 0.26, jut);
float dichroicW = clamp((0.48 + 0.46 * effPrism) * (0.58 + 0.42 * causticsL), 0.0, 0.94);
vec3 inkRgb = mix(washBase, prismInk, dichroicW);
if (surgeArc > 0.0001) {
vec3 surgeInk = sm(mix(washBase, evalInkLight(pPhase + surgeDy * 1.3, washPh), 0.68), pPhase + surgeDy * 1.3);
inkRgb = mix(inkRgb, surgeInk, clamp(surgeArc * 0.85, 0.0, 0.90));
} else if (chimeWave > 0.0001) {
vec3 chimeInk = sm(mix(washBase, evalInkLight(chimePhase, washPh), 0.45), chimePhase);
inkRgb = mix(inkRgb, chimeInk, clamp(chimeWave * 0.86, 0.0, 0.90));
}
vec3 hotAnchor = mix(uHotAnchor, washBase * 0.88, semW);
inkRgb = mix(inkRgb, hotAnchor, hot * 0.24);
c = clamp(inkRgb + grain * 0.022, 0.0, 1.0);
dc = clamp(mix(washBase * 0.86, prismInk * 0.92, clamp(0.26 + dotPrismMix * 0.68, 0.0, 0.90)), 0.0, 1.0);
float effPres = uPre0.w;
float washGain = mix(1.02, 1.62, clamp(uIntensity, 0.0, 1.0));
a = clamp(field * 0.66 * washGain * effPres, 0.0, 0.84);
da = clamp(dA * (0.52 + 0.44 * sqrt(a)) * effPres, 0.0, 0.88);
}
highp float outAlpha=clamp(a+da*(1.-a),0.,1.);
highp vec3 premulRgb=clamp(c,0.,1.)*a*(1.-da)+clamp(dc,0.,1.)*da;
if(outAlpha>.0006){
highp vec2 dp=gl_FragCoord.xy+fract(t*1.7)*vec2(37.,19.);
highp vec3 d3=vec3(ign(dp)-ign(dp.yx+vec2(11.3,27.1)),ign(dp+vec2(17.1,31.7))-ign(dp.yx+vec2(43.9,7.3)),ign(dp+vec2(53.3,13.9))-ign(dp.yx+vec2(29.7,61.1)));
highp float dF=smoothstep(.0006,.008,outAlpha);
outAlpha=clamp(outAlpha+d3.x*(.85/255.)*dF,0.,1.);
premulRgb=clamp(premulRgb+d3*(1.15/255.)*dF,vec3(0.),vec3(outAlpha));
}
outColor=clamp(vec4(premulRgb,outAlpha),0.,1.);
}`,ma=Mt,La=[[0,[0,0,0],[0,0,0]],[1,[.67485,.35195,.25195],[.851,.467,.341]],[0,[0,0,0],[0,0,0]],[1,[.545,.145,.208],[.682,.227,.286]],[1,[.82,.545,.2],[.949,.722,.294]],[1,[.62,.659,.725],[.847,.878,.929]],[0,[0,0,0],[0,0,0]]],Fa=[[1,[.259,.522,.957],[.361,.776,.988]],[1,[.851,.467,.341],[.933,.682,.365]],[1,[.259,.522,.957],[.361,.776,.988]],[1,[.61,.19,.25],[.682,.227,.286]],[1,[.949,.722,.294],[.933,.682,.365]],[1,[.62,.659,.725],[.847,.878,.929]],[1,[.259,.522,.957],[.361,.776,.988]]],pa=[[3,[.145,.388,.922],[.008,.518,.78]],[2,[.761,.349,.204],[.635,.247,.141]],[3,[.145,.388,.922],[.008,.518,.78]],[1,[.447,.098,.153],[.494,.118,.173]],[1,[.851,.467,.024],[.706,.325,.035]],[4,[.267,.318,.4],[.416,.475,.569]],[3,[.145,.388,.922],[.008,.518,.78]]],Ia={1:[[.949,.722,.294],[.95985,.76155,.3591]],2:[[.851,.345,.365],[.7866,.301,.325]],3:[[.314,.745,.576],[.33186,.75678,.73256]]},Br={1:[[.851,.467,.024],[.793,.4102,.0284]],2:[[.863,.149,.149],[.77795,.13535,.13885]],3:[[.02,.588,.412],[.01496,.5586,.56656]]},ha={0:[.361,.776,.988],1:[.933,.682,.365],5:[.847,.878,.929]},fr={0:[.839,.933,1],1:ha[1],5:ha[5]},Mr={0:[.19956,.36224,.92312],1:[.635,.247,.141],5:[.267,.318,.4]},an="baseA,baseB,prismA,prismB,lightA,lightB,surgeLead,chimeLead,hotAnchor,semA,semB".split(","),Hr=d=>"u"+d[0].toUpperCase()+d.slice(1);function Gr(d,w,R,u,ee,P,j){const re=u>1e-4?t.min(1,t.max(0,u)):0,Ee=u<-1e-4?t.min(1,t.max(0,-u)):0,Fe=re>0?t.pow(1-re,1.45):Ee>0?t.pow(1-Ee,1.35):1,n=t.max(0,t.min(6,t.round(Number(P)||0))),g=t.floor((Number(j)||0)+.001),p=La[n]||La[0],h=Fa[n]||Fa[0],D=pa[n]||pa[0],B=(d?Ia:Br)[g<1.5?1:g<2.5?2:3];return{pre0:[re>0?t.sin(re*t.PI)*(1-.32*re):Ee>0?t.sin(Ee*t.PI)*(1-.28*Ee):0,re>0?1.15*(1-Fe):Ee>0?.04+.43*(1-Fe):0,Ee>0?.7*Fe+.04:0,t.pow(t.max(0,t.min(1,w)),.68)],pre1:[g,g>.5?t.max(0,t.min(1,1-(j-g)/.98)):0,n===5?R*.28:R,.6*(1+.08*(ee-1))],modes:[p[0],h[0],D[0],n===0?1:0],baseA:p[1],baseB:p[2],prismA:h[1],prismB:h[2],lightA:D[1],lightB:D[2],surgeLead:ha[n]||ha[0],chimeLead:fr[n]||fr[0],hotAnchor:Mr[n]||Mr[0],semA:B[0],semB:B[1]}}function Zr(d){const w=new Uint8Array(16384),R=(j,re,Ee)=>{let Fe=Math.imul(j,374761393)+Math.imul(re,668265263)+Math.imul(Ee,1442695041)|0;return Fe=Math.imul(Fe^Fe>>>13,1274126177)|0,((Fe^Fe>>>16)>>>0)/4294967296},u=(j,re,Ee,Fe)=>{const n=t.floor(j),g=t.floor(re),p=j-n,h=re-g,D=(n%Ee+Ee)%Ee,B=(D+1)%Ee,I=(g%Ee+Ee)%Ee,A=(I+1)%Ee,E=R(D,I,Fe),z=R(B,I,Fe),_=R(D,A,Fe),Y=R(B,A,Fe),ue=p*p*(3-2*p),ne=h*h*(3-2*h);return(E+(z-E)*ue)*(1-ne)+(_+(Y-_)*ue)*ne},ee=[4,8,16];for(let j=0;j<128;j++)for(let re=0;re<128;re++){const Ee=re/128,Fe=j/128;let n=.0625,g=.5;for(let D=0;D<3;D++){const B=ee[D];n+=g*u(Ee*B,Fe*B,B,31+D*97),g*=.5}const p=t.max(0,t.min(1,n))*255+.5|0;w[j*128+re]=p}const P=d.createTexture();return d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,P),d.pixelStorei(d.UNPACK_ALIGNMENT,1),d.texImage2D(d.TEXTURE_2D,0,d.R8,128,128,0,d.RED,d.UNSIGNED_BYTE,w),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.REPEAT),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.REPEAT),P}function Ue(d){const w=d?.getContext?.("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1})||null;if(!w||w.isContextLost?.())return null;let R=null,u={},ee=null,_w=-1,_h=-1;const P=new Map;let j=null,re=!1,Ee,Fe,n,g,p,h,D;const B=()=>{P.clear(),R&&w.deleteProgram(R),ee&&w.deleteTexture(ee),R=null,ee=null,_w=_h=-1};function I(){B();const Y=Ot(w,We,Mt,"uRes,uDpr,uTime,uDark,uReach,uIntensity,uPresence,uPrism,uSurge,uSpeed,uSpectrum,uSemantic,uPre0,uPre1,uSpecModes,uNoiseTex".split(",").concat(an.map(Hr)));R=Y.prog,u=Y.u,ee=Zr(w),w.useProgram(R),ee&&(w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,ee),u.uNoiseTex&&w.uniform1i(u.uNoiseTex,0))}try{I()}catch{try{B()}catch{}return null}const A=(Y,ue)=>{Y&&P.get(Y)!==ue&&(w.uniform1f(Y,ue),P.set(Y,ue))};function E(Y,ue,ne){const Z=P.get(Y);if(Z&&Z[0]===ue[0]&&Z[1]===ue[1]&&Z[2]===ue[2]&&(ne===3||Z[3]===ue[3]))return!1;const q=Z||[];for(let ye=0;ye<ne;ye++)q[ye]=ue[ye];return Z||P.set(Y,q),!0}const z=(Y,ue)=>{Y&&typeof w.uniform3f=="function"&&E(Y,ue,3)&&w.uniform3f(Y,ue[0],ue[1],ue[2])},_=(Y,ue)=>{Y&&typeof w.uniform4f=="function"&&E(Y,ue,4)&&w.uniform4f(Y,ue[0],ue[1],ue[2],ue[3])};return{mode:"webgl2",build:I,isContextLost:()=>!!w.isContextLost?.(),clear(){!R||w.isContextLost?.()||(w.disable(w.SCISSOR_TEST),w.viewport(0,0,d.width,d.height),_w=d.width,_h=d.height,w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT))},draw(Y,ue,ne,Z,q,ye,te,$e=ot.reach,Te=0,N=0,ve=1,tt=0,dt=0){if(!R||w.isContextLost?.())return;const Re=re&&Ee===q&&Fe===te&&n===Te&&g===N&&p===ve&&h===tt&&D===dt?j:(Ee=q,Fe=te,n=Te,g=N,p=ve,h=tt,D=dt,re=!0,j=Gr(q,te,Te,N,ve,tt,dt));(Y!==_w||ue!==_h)&&(_w=Y,_h=ue,w.viewport(0,0,Y,ue),w.uniform2f(u.uRes,Y,ue)),A(u.uDpr,ne),A(u.uTime,Z),A(u.uDark,q?1:0),A(u.uReach,$e),A(u.uIntensity,ye),A(u.uPresence,te),A(u.uPrism,Te),A(u.uSurge,N),A(u.uSpeed,ve),A(u.uSpectrum,tt),A(u.uSemantic,dt),_(u.uPre0,Re.pre0),_(u.uPre1,Re.pre1),_(u.uSpecModes,Re.modes);for(const Bt of an)z(u[Hr(Bt)],Re[Bt]);w.disable(w.SCISSOR_TEST),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT);const maxUvY=t.max($e,.01)*(1.62+.22*t.max(N,0)+.25*Re.pre1[3]),scH=maxUvY>=1?ue:t.min(ue,t.ceil(ue*maxUvY)+2);scH>0&&(scH<ue&&(w.enable(w.SCISSOR_TEST),w.scissor(0,0,Y,scH)),w.drawArrays(w.TRIANGLES,0,3),scH<ue&&w.disable(w.SCISSOR_TEST))},dispose(Y){if(B(),!Y)try{w.getExtension?.("WEBGL_lose_context")?.loseContext?.()}catch{}}}}function Nt(d,w,R,u,ee){const P=.5+.5*t.sin(u*Q),j=(re,Ee,Fe)=>(ee[0]=re,ee[1]=Ee,ee[2]=Fe,ee);return w===1?R?j(242+8*P,184+28*P,75+47*P):j(217-37*P,119-36*P,6+3*P):w===2?R?j(217-41*P,88-28*P,93-25*P):j(220-62*P,38-10*P,38-8*P):w>=3?R?j(80+12*P,190+8*P,147+105*P):j(5-3*P,150-18*P,105+94*P):d===6?R?j(49+43*P,134+64*P,255-3*P):j(37-35*P,99+33*P,235-36*P):d===5?R?j(158+58*P,168+56*P,185+52*P):j(68+38*P,81+40*P,102+43*P):d===4?R?j(209+33*P,139+45*P,51+24*P):j(217-37*P,119-36*P,6+3*P):d===3?R?j(152+28*P,32+26*P,44+30*P):j(114+18*P,24+18*P,36+18*P):d===2?R?j(49+43*P,134+64*P,255-3*P):j(37-35*P,99+33*P,235-36*P):d===1?R?j(168+64*P,86+72*P,58+35*P):j(194-28*P,89+16*P,52-22*P):ct(u,ee,R)}function Ct(d){const w=d?.getContext?.("2d")||null;if(!w)return null;let R=null,u=null,ee=new Float64Array(0);const P=[0,0,0],j=[0,0,0],re=[0,0,0],Ee=(Fe,n)=>{(!R||R.width!==Fe||R.height!==n)&&(R=w.createImageData(Fe,n),u=new Uint32Array(R.data.buffer))};return{mode:"2d",build(){},clear(){typeof w.clearRect=="function"?w.clearRect(0,0,d.width||0,d.height||0):d.width>0&&d.height>0&&(Ee(d.width,d.height),u.fill(0),w.putImageData(R,0,0))},draw(Fe,n,g,p,h,D,B,I=ot.reach,A=0,E=0,z=1,_=0,Y=0){if(!Fe||!n)return;Ee(Fe,n),u.fill(0);const{max:ue,min:ne,sin:Z,exp:q,pow:ye,round:te,abs:$e,floor:Te,sqrt:N,log:ve}=t,tt=bt=>ue(0,ne(1,bt)),dt=bt=>te(ne(255,ue(0,bt)))&255,Re=(bt,Xt,fa)=>Nt(_,Y,bt,Xt,fa),Bt=ue(.01,I),va=1+.08*(z-1),Ra=ue(0,E),Qa=_===5?A*.28:A,$r=Qa>1e-4,Ya=$e(E)>1e-4,Ve=_>0||Y>0,H=ue(.5,g),xe=Fe/H,Ae=n/H,Le=ue(1,te(g)),st=h?B:ye(tt(B),.68),nt=h?1:1.02+.6*tt(D),Ut=h?.68+.56*tt(D):1,gt=E>1e-4?ne(1,E):0,pt=E<-1e-4?ne(1,-E):0,yt=gt?Z(gt*t.PI)*(1-.32*gt):0,vt=gt?1.15*(1-ye(1-gt,1.45)):0,Ie=pt?Z(pt*t.PI)*(1-.28*pt):0,ea=pt?ye(1-pt,1.35):1,Qe=.04+.43*(1-ea),Yt=.7*ea+.04,ta=9,Ea=Math.ceil(Fe/Le)*ta;ee.length!==Ea&&(ee=new Float64Array(Ea));for(let bt=0,Xt=0;bt<Fe;bt+=Le,Xt+=ta){const fa=bt/Fe,er=bt/H,Pa=Z(fa*5.2-p*.68),cr=Z(fa*8.6+p*.46+1.4),De=.5+.5*Z(fa*3.2+p*.48);ee[Xt]=fa,ee[Xt+1]=er,ee[Xt+2]=.5+.32*Pa+.18*cr,ee[Xt+3]=(de(er/220+p*.18,p*.11)-.5)*.68+(Pa*.65+cr*.35)*.24,ee[Xt+4]=fa<.3?.35+.65*be(fa/.3):fa>.7?.35+.65*be((1-fa)/.3):1,ee[Xt+5]=De,Ve&&(Re(h,h?fa*.8+p*.12:fa*.5+p*.08,re),ee[Xt+6]=re[0],ee[Xt+7]=re[1],ee[Xt+8]=re[2])}for(let bt=0;bt<n;bt+=Le){const Xt=1-bt/n,fa=Xt/Bt;if(fa>1.48+.25*Ra)continue;const er=1/(.55+Xt),Pa=Ae*ve(.55+Xt);for(let cr=0,De=0;cr<Fe;cr+=Le,De+=ta){const fn=ee[De],jn=ee[De+1],qr=ee[De+2],Nn=ee[De+3],mn=ue(0,fa+.25*va*Nn),at=ee[De+4],Tt=q(-mn*mn*4)*(.76+.42*qr)*at;let xt=h?ne(1,Tt*1.12*Ut*B):ne(1,Tt*1.12);if(!Ya&&(h?xt<.008:xt*st<.008))continue;const ga=ee[De+5],Me=h&&!$r&&!gt?0:fn*1.18-p*.18+.28*de(fn*3.1+1.7,fa*1.6-p*.12)+.14*fa;let rt,aa,xa,Ga=0,ba=0,Za=0;if(h)Ve?(rt=ee[De+6],aa=ee[De+7],xa=ee[De+8]):(rt=49+43*ga,aa=134+64*ga,xa=255-3*ga);else{Ve?(Re(!1,Me,P),re[0]=ee[De+6],re[1]=ee[De+7],re[2]=ee[De+8]):(ct(Me,P,!1),re[0]=37-35*ga,re[1]=99+33*ga,re[2]=235-36*ga);const Zt=.48+.52*be((Nn+.24)/.5),dr=Ve?Qa:A,Ja=ne(.94,(.48+.46*dr)*(.58+.42*Zt));rt=re[0]+(P[0]-re[0])*Ja,aa=re[1]+(P[1]-re[1])*Ja,xa=re[2]+(P[2]-re[2])*Ja;const Ha=ne(.9,.26+dr*.64);Ga=(Ve?re[0]*.86:32)*(1-Ha)+P[0]*.92*Ha,ba=(Ve?re[1]*.86:85)*(1-Ha)+P[1]*.92*Ha,Za=(Ve?re[2]*.86:202)*(1-Ha)+P[2]*.92*Ha}let mr=0;if($r||Ya){if(h&&$r){Re(!0,Me+.18,P);const Zt=ne(.92,(.35+.65*Qa)*be((xt-.04)/.32)*(1-.18*be((xt-.72)/.27))*(.62+.38*be((Nn+.24)/.5)));rt+=(P[0]-rt)*Zt,aa+=(P[1]-aa)*Zt,xa+=(P[2]-xa)*Zt}if(gt){const Zt=(fn-.5)*2,dr=be(fn/.22)*(1-be((fn-.78)/.22)),Ja=fa-(vt-.15*Zt*Zt+.06*Nn),Ha=(Ja>=0?q(-Ja*Ja*24):q(-Ja*Ja*5.2))*yt*dr;xt=ne(1,xt+Ha*.52*(h?B:1)),Re(h,Me+Ja*1.3-gt*.35,j);const Vr=ne(.88,Ha*.82);rt+=((Ve?j[0]:h?92:37)*.34+j[0]*.66-rt)*Vr,aa+=((Ve?j[1]:h?198:99)*.34+j[1]*.66-aa)*Vr,xa+=((Ve?j[2]:h?252:235)*.34+j[2]*.66-xa)*Vr,mr+=Ha*.58*(h?B:1)}else if(pt){const Zt=$e(fn-.5),dr=(Zt-Qe)/.135,Ja=fa-Yt,Ha=(q(-dr*dr)+.32*(1-pt)*Dt(Zt*Zt*18))*q(-Ja*Ja*13.5)*(1-be((fa-1.05)/.3))*Ie;xt=ne(1,xt+Ha*.46*(h?B:1)),Re(h,fn*1.5+Zt*2-pt*.35,j);const Vr=ne(.88,Ha*.84);rt+=((Ve?j[0]:h?214*.78+j[0]*.22:2*.55+j[0]*.45)-rt)*Vr,aa+=((Ve?j[1]:h?238*.78+j[1]*.22:132*.55+j[1]*.45)-aa)*Vr,xa+=((Ve?j[2]:h?255*.78+j[2]*.22:199*.55+j[2]*.45)-xa)*Vr,mr+=Ha*.42*(h?B:1)}}if(h?xt<.008:xt*st<.008)continue;const kt=(jn-xe*.5)*er,Fr=Pa+10*Z(kt*.007+p*.42)-p*1.4,Va=kt/7-Te(kt/7)-.5,ur=Fr/7-Te(Fr/7)-.5,En=N(Va*Va+ur*ur),An=ne(1,be((xt-.25)/.25)*(1-be((xt-.72)/.26))+mr);let Er,hn,Un,Ar,Tr;if(h){hn=En<.26?(1-be((En-.12)/.14))*An*.65:0,Er=xt*.48;const Zt=_===5?36:56;Un=dt(rt+hn*(_===5?36:72)),Ar=dt(aa+hn*Zt),Tr=dt(xa+hn*(_===5?38:24))}else{Er=ne(.84,xt*.66*nt*st),hn=En<.24?ne(.88,(1-be((En-.14)/.1))*An*(.52+.44*N(Er))*st):0;const Zt=.24*be((xt-.65)/.35),dr=Er+hn*(1-Er);if(dr<=.002)continue;const Ja=Er*(1-hn)/dr,Ha=hn/dr;Un=dt((rt*(1-Zt)+(Ve?rt*.85:46)*Zt)*Ja+Ga*Ha),Ar=dt((aa*(1-Zt)+(Ve?aa*.85:92)*Zt)*Ja+ba*Ha),Tr=dt((xa*(1-Zt)+(Ve?xa*.85:235)*Zt)*Ja+Za*Ha)}const Rt=te(tt(Er+hn*(1-Er))*255)&255;if(Rt===0)continue;const gn=it?(Rt<<24|Tr<<16|Ar<<8|Un)>>>0:(Un<<24|Ar<<16|Tr<<8|Rt)>>>0;for(let Zt=0;Zt<Le&&bt+Zt<n;Zt++)for(let dr=0,Ja=(bt+Zt)*Fe+cr;dr<Le&&cr+dr<Fe;dr++)u[Ja+dr]=gn}}w.putImageData(R,0,0)},dispose(){}}}const Dt=d=>d>40?0:t.exp(-d);function ia(d){if(d==null||d==="")return 1;const w=Number(d);return Number.isFinite(w)?w<=0?0:t.max(0,t.min(1,w>1?w/100:w)):1}function Ta(d,w={}){if(!d)return{mode:"none",resize(){},invalidate(){},clear(){},draw(){},dispose(){},setAuraParams:()=>({...ot}),getAuraParams:()=>({...ot}),getExtendedState:()=>({...ot,spectrum:"default",semantic:"none",ambientIntensity:1,sleeping:!0}),drawStaticSnapshot:()=>!1,isSleeping:()=>!0,isContextLost:()=>!1};const R=w.externalRenderer||null,u=Oe(d,w,()=>Ue(d),()=>Ct(d));let ee=t.max(0,Number(w.width??d.clientWidth??0)),P=t.max(0,Number(w.height??d.clientHeight??0));const j=R?2:1.75;let re=t.max(.5,t.min(j,Number(w.dpr||1)));const Ee={reach:St(w.reach,ot.reach,.05,1),prism:St(w.prism,ot.prism,0,1),surge:St(w.surge,ot.surge,-1,1),speed:St(w.speed,ot.speed,0,3)},Fe={...Ee};let n=w.spectrum!==void 0?String(w.spectrum):w.accent!==void 0?String(w.accent):null,g=w.semantic!==void 0?String(w.semantic):"none",p=St(w.ambientIntensity,1,0,1),h=n||"default",D=g,B=p,I=!!R||w.reach!==void 0||w.prism!==void 0||w.surge!==void 0||w.speed!==void 0,A=null,E=null,z=null,_=0,Y=-1/0,ue=null,ne=-1,Z=-1,q=-1,ye=-9,te=-1,$e=-1,Te=-1,N=0,ve=0,tt=!1,dt=!0,Re=!1;const Bt=Ve=>{Ve?.preventDefault?.();try{w?.onContextLost?.(Ve)}catch{}},va=()=>{try{u?.build?.()}catch{}dt=!0};!R&&d.addEventListener&&(d.addEventListener("webglcontextlost",Bt),d.addEventListener("webglcontextrestored",va));function Ra(Ve,H,xe){const Ae=t.max(0,t.round(Number(Ve||0))),Le=t.max(0,t.round(Number(H||0))),st=t.max(.5,t.min(j,Number(xe||re||1)));if(R){R.resize(Ae,Le,st)&&(ee=Ae,P=Le,re=st,tt=!1,dt=!0);return}const nt=t.max(1,t.round(Ae*st)),Ut=t.max(1,t.round(Le*st));(Ae!==ee||Le!==P||st!==re||d.width!==nt||d.height!==Ut)&&(ee=Ae,P=Le,re=st,Ae>0&&Le>0&&(d.width=nt,d.height=Ut),tt=!1,dt=!0)}!R&&ee>0&&P>0&&(!d.width||!d.height)&&Ra(ee,P,re);function Qa(Ve){return!Ve||typeof Ve!="object"?(Object.assign(Ee,ot),n=null,g=D="none",p=B=1,h="default",I=!!R):(Ve.reach!==void 0&&(Ee.reach=St(Ve.reach,Ee.reach,.05,1)),Ve.prism!==void 0&&(Ee.prism=St(Ve.prism,Ee.prism,0,1)),Ve.surge!==void 0&&(Ee.surge=St(Ve.surge,Ee.surge,-1,1)),Ve.speed!==void 0&&(Ee.speed=St(Ve.speed,Ee.speed,0,3)),(Ve.spectrum!==void 0||Ve.accent!==void 0)&&(n=h=String(Ve.spectrum??Ve.accent)),Ve.semantic!==void 0&&(g=D=String(Ve.semantic)),Ve.ambientIntensity!==void 0&&(p=B=St(Ve.ambientIntensity,p,0,1)),I=!0),Object.assign(Fe,Ee),dt=!0,{...Fe}}const $r=()=>{u?.clear?.(),tt=!0,Re=!0};function Ya(Ve,H={},xe,Ae,Le=!1){if(!u)return!1;if(R){if(!R.canDraw())return!1}else if(d.width<=0||d.height<=0||U(d))return!1;Le&&Ve&&typeof Ve=="object"&&(Ae=xe,xe=H,H=Ve,Ve=0);const st=typeof H=="object"&&H!==null;let nt=Le,Ut=!0,gt=1,pt=null;if(st){nt=Le||!!(H.still||H.staticSnapshot),Ut=H.dark!==!1,gt=H.strength??H.prismStrength??1;const Me=xe&&typeof xe=="object"?xe:H.extra&&typeof H.extra=="object"?H.extra:null;(Me||H.reach!==void 0||H.prism!==void 0||H.surge!==void 0||H.speed!==void 0||H.spectrum!==void 0||H.accent!==void 0||H.semantic!==void 0||H.ambientIntensity!==void 0||H.continuous!==void 0)&&(pt=Me?{...H,...Me}:H)}else Ut=H!==!1,gt=xe??1,pt=Ae&&typeof Ae=="object"?Ae:null,nt=Le||!!(pt&&(pt.still||pt.staticSnapshot));const yt=pt&&pt.ambientIntensity!==void 0?St(pt.ambientIntensity,p,0,1):p;B=yt;const vt=St(gt,1,0,1)*yt;if(yt<=0||Le&&vt<=0)return tt?Re=!0:$r(),!1;const Ie=pt?.reach!==void 0?St(pt.reach,Ee.reach,.05,1):Ee.reach,ea=pt?.prism!==void 0?St(pt.prism,Ee.prism,0,1):Ee.prism,Qe=pt?.surge!==void 0?St(pt.surge,Ee.surge,-1,1):Ee.surge,Yt=pt?.speed!==void 0?St(pt.speed,Ee.speed,0,3):Ee.speed,ta=pt&&(pt.spectrum!==void 0||pt.accent!==void 0)?pt.spectrum??pt.accent:n,Ea=ta!=null?ka(ta):Wa(d,Ut),bt=pt?.semantic!==void 0?pt.semantic:g,Xt=ft(bt);Fe.reach=Ie,Fe.prism=ea,Fe.surge=Qe,Fe.speed=Yt,h=ta||(Ea===1?"warm":"default"),D=String(bt||"none");const fa=Number(Ve||0),er=!R&&(pt?.timeUnit==="sec"||!st&&z!==null&&fa>0&&fa<1e4&&t.abs(fa-z)>0&&t.abs(fa-z)<.5);z=fa;const Pa=er?fa*1e3:fa;A===null&&(A=Pa);const cr=!!pt||I,De=nt?0:t.max(0,(Pa-A)/1e3),fn=nt||Le||cr?1:-(t.cos(t.PI*t.min(1,t.max(0,De/1.4)))-1)*.5,jn=t.max(.22,fn),qr=Le||Ut!==ue||Ea!==$e||Xt!==Te||t.abs((Xt>0?1:0)-N)>.005||t.abs(vt-ne)>=.005||t.abs(Ie-Z)>=.002||t.abs(ea-q)>=.002||t.abs(Qe-ye)>=.001||t.abs(Yt-te)>=.005,Nn=0;if(!R&&!dt&&!qr&&(nt||Nn>0&&t.abs(Pa-Y)<Nn))return Le&&(Re=!0),!1;let mn=0;if(Le?(_===0&&(_=2.4),E=Pa,Re=!0):nt?(E=Pa,Re=!0):(Re=!1,E===null||Pa<E?(E===null&&!R&&(_=t.min(2.4,De*Yt)),E=Pa):(mn=t.min(.35,t.max(0,(Pa-E)/1e3)),E=Pa,_+=mn*Yt)),Xt>0&&(ve=Xt),Le||nt)N=Xt>0?1:0;else{const Me=Xt>0?1:0;N+=(Me-N)*t.min(1,t.max(.04,mn/.45)),t.abs(Me-N)<.01&&(N=Me)}const at=ve>0&&N>.005?ve+(1-N)*.98:0,Tt=Le?.64:nt?.58:.46+.24*t.sin(_*1.15)+.06*t.sin(_*2.05+.9),xt=!cr&&vt>=.999?Tt*(.2+.8*vt):Tt*(.55+.45*vt),ga=jn*(vt<=0?0:vt>=.999?1:t.pow(vt,.78));return u.draw(d.width||0,d.height||0,re,12+_,Ut,xt,ga,Ie,ea,Qe,Yt,Ea,at,{still:!!nt,continuous:!!pt?.continuous}),tt=dt=!1,Y=Pa,ue=Ut,ne=vt,Z=Ie,q=ea,ye=Qe,te=Yt,$e=Ea,Te=Xt,!0}return{mode:u?u.mode:"none",isContextLost:()=>!!u?.isContextLost?.(),getBufferSize:()=>u?.getBufferSize?u.getBufferSize():{width:d.width||0,height:d.height||0,dpr:re},releaseBackingStore(){dt=!0,Re=!0,u?.releaseBackingStore?.()},resize:Ra,invalidate(){dt=!0},clear:$r,setAuraParams:Qa,getAuraParams:()=>({...Fe}),getExtendedState:()=>({...Fe,spectrum:h,semantic:D,ambientIntensity:B,sleeping:Re||!!u?.isSleeping?.()}),isSleeping:()=>Re||!!u?.isSleeping?.(),draw:(Ve,H={},xe,Ae)=>Ya(Ve,H,xe,Ae,!1),drawStaticSnapshot:(Ve,H={},xe,Ae)=>(dt=!0,Ya(Ve,H,xe,Ae,!0)),dispose(Ve){Re=!0,!R&&d.removeEventListener&&(d.removeEventListener("webglcontextlost",Bt),d.removeEventListener("webglcontextrestored",va)),u?.dispose(Ve)}}}const ya=Object.freeze({glowVs:We,glowFs:Mt,fieldVs:Be,fieldFs:et});return{RIPPLE:l,SPECTRUM:$,SPECTRUM_LIGHT:ie,HORIZON_SPECTRUM:Ht,HORIZON_PRISM_STOPS:tn,HORIZON_DAYLIGHT_STOPS:rr,HORIZON_SPECTRUM_MODES:Ne,HORIZON_SEMANTIC_MODES:_e,HORIZON_FRAGMENT_SHADER:Mt,GLOW_VERT_SHADER:We,GLOW_FRAG_SHADER:ma,VERTEX_SHADER:Be,FRAGMENT_SHADER:et,WORKER_SHADERS:ya,getGlyphSpectrumStops:ca,computeHorizonUniforms:Gr,packFieldDrawParams:lr,detectHostSpectrumCode:Wa,DEFAULT_HORIZON_AURA:ot,GLYPHS:ce,TANH_LUT:mt,fTanh:me,hash:J,valueNoise:de,fractalNoise:Ce,glyphIndex:he,cloudClear:lt,patchClear:Je,spectrumRgb:Ye,horizonPrismRgb:ct,resolveHorizonSpectrumCode:ka,resolveHorizonSemanticCode:ft,resolveHorizonDpr:qt,computeNebulaLobes:ja,createWaveField:ae,parseCssColorToRgb:At,parseAmbientScale:ia,createGlyphField:Ft,mountBrandHorizonGlow:Ta}})}}),ms=[{id:"facet-noir",colorScheme:"dark",tokens:{"--dsw-alias-bg-base":"#0E0E11","--dsw-alias-bg-layer-1":"#16161A","--dsw-alias-bg-layer-2":"#1C1C21","--dsw-alias-bg-layer-3":"#23232A","--dsw-alias-bg-overlay":"#1A1A1F","--dsw-alias-bg-module-platform":"#23232A","--dsw-specific-sidebar-fill":"#09090B","--dsw-specific-sidebar-tint":"#0B0B0E","--dsw-specific-sidebar-nav-item-active":"#23232A","--dsw-specific-sidebar-nav-item-active-accent":"#23232A","--dsw-specific-input-major":"#1B1B20","--dsw-specific-bubble":"#1D1D24","--dsw-specific-bubble-highlight":"#262833","--dsw-specific-selector":"#202028","--dsw-alias-border-l1":"#232329","--dsw-alias-border-l2":"#2E2E36","--dsw-alias-border-l3":"#3A3A44","--dsw-alias-border-l4":"#454552","--dsw-alias-border-selected":"#505060","--dsw-alias-appearance-selected-fill":"#24242C","--dsw-alias-appearance-selected-border":"#545464","--dsw-alias-label-primary":"#ECECF2","--dsw-alias-label-primary-bluish":"#D7E6FF","--dsw-alias-label-deep-diving":"#569AFC","--dsw-alias-label-deep-diving-shimmer":"#7CAFFA","--dsw-alias-label-secondary":"#A6A6B2","--dsw-alias-label-tertiary":"#76767F","--dsw-alias-label-caption":"#8A8A95","--dsw-alias-label-dimmed":"#5C5C66","--dsw-alias-brand-primary":"#3186FF","--dsw-alias-brand-primary-new-colorprimary-new-color":"#3186FF","--dsw-alias-label-primary-foreground":"#0F1115","--dsw-alias-button-primary-hover":"#4B96FF","--dsw-alias-button-info-fill":"#3186FF","--dsw-alias-button-info-hover":"#4B96FF","--dsw-alias-button-elevated-fill":"#222229","--dsw-alias-button-floating-fill":"#1D1D24","--dsw-alias-button-floating-hover":"#262630","--dsw-alias-button-ghost-active-fill":"#24242C","--dsw-alias-button-ghost-active-border":"#444452","--dsw-alias-button-ghost-active-hover":"#2C2C36","--dsw-alias-link":"#58A0FF","--dsw-alias-toast-action":"#58A0FF","--dsw-alias-state-business-primary":"#3186FF","--dsw-alias-state-business-tertiary":"rgba(49, 134, 255, 0.16)","--dsw-alias-state-error-primary":"#F0616A","--dsw-alias-state-warn-primary":"#E3A63F","--dsw-alias-state-success-primary":"#45B58A","--dsw-alias-state-idle-primary":"#6E6E7A","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.06)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.10)","--dsw-alias-interactive-bg-hover-solid":"#202027","--dsw-alias-interactive-bg-hover-accent":"rgba(255, 255, 255, 0.14)","--dsw-alias-card-fill":"#151519","--dsw-alias-card-fill-hover":"#1B1B21","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.04)","--dsw-alias-hovercard-bg":"#1E1E24","--dsw-alias-tooltip-bg":"#23232A","--dsw-menu-surface-fill":"#1B1B21","--dsw-alias-menu-group-header-fill":"rgba(27, 27, 33, 0.94)","--dsw-alias-markdown-code-block":"#101014","--dsw-alias-markdown-code-block-banner":"#15151A","--dsw-alias-markdown-inline-code":"#1E1E24","--dsw-alias-scrollbar-bg-l1":"rgba(255, 255, 255, 0.04)","--dsw-alias-scrollbar-bg-l2":"rgba(255, 255, 255, 0.10)","--dsw-alias-scrollbar-hover-l1":"rgba(255, 255, 255, 0.12)","--dsw-alias-scrollbar-hover-l2":"rgba(255, 255, 255, 0.18)","--dsw-alias-chart-system":"#3186FF","--dsw-alias-chart-tools":"#A63545","--dsw-alias-chart-messages":"#45B58A","--dsw-specific-menu":"rgba(27, 27, 33, 0.94)"}},{id:"facet-charcoal",colorScheme:"dark",tokens:{"--dsw-alias-bg-base":"#141413","--dsw-alias-bg-layer-1":"#1B1B19","--dsw-alias-bg-layer-2":"#222220","--dsw-alias-bg-layer-3":"#2A2A27","--dsw-alias-bg-overlay":"#1E1E1C","--dsw-alias-bg-module-platform":"#2A2A27","--dsw-specific-sidebar-fill":"#10100F","--dsw-specific-sidebar-tint":"#111110","--dsw-specific-sidebar-nav-item-active":"#2A2A26","--dsw-specific-sidebar-nav-item-active-accent":"#2A2A26","--dsw-specific-input-major":"#20201D","--dsw-specific-bubble":"#23221F","--dsw-specific-bubble-highlight":"#2E2C27","--dsw-specific-selector":"#272622","--dsw-alias-border-l1":"#2A2A26","--dsw-alias-border-l2":"#35352F","--dsw-alias-border-l3":"#43433B","--dsw-alias-border-l4":"#4F4F46","--dsw-alias-border-selected":"#625E53","--dsw-alias-appearance-selected-fill":"#2B2A26","--dsw-alias-appearance-selected-border":"#666257","--dsw-alias-label-primary":"#F0EDE6","--dsw-alias-label-primary-bluish":"#F5DEC2","--dsw-alias-label-deep-diving":"#D69E64","--dsw-alias-label-deep-diving-shimmer":"#DDB285","--dsw-alias-label-secondary":"#ADA79B","--dsw-alias-label-tertiary":"#7C776D","--dsw-alias-label-caption":"#8E887C","--dsw-alias-label-dimmed":"#635E55","--dsw-alias-brand-primary":"#D08A44","--dsw-alias-brand-primary-new-colorprimary-new-color":"#D08A44","--dsw-alias-label-primary-foreground":"#0F1115","--dsw-alias-button-primary-hover":"#DC9A56","--dsw-alias-button-info-fill":"#B9722E","--dsw-alias-button-info-hover":"#CA823C","--dsw-alias-button-elevated-fill":"#292824","--dsw-alias-button-floating-fill":"#23221F","--dsw-alias-button-floating-hover":"#2D2C28","--dsw-alias-button-ghost-active-fill":"#2B2A26","--dsw-alias-button-ghost-active-border":"#4E4B43","--dsw-alias-button-ghost-active-hover":"#34322D","--dsw-alias-link":"#E09B54","--dsw-alias-toast-action":"#E09B54","--dsw-alias-state-business-primary":"#D08A44","--dsw-alias-state-business-tertiary":"rgba(208, 138, 68, 0.16)","--dsw-alias-state-error-primary":"#E4626B","--dsw-alias-state-warn-primary":"#DFA340","--dsw-alias-state-success-primary":"#4FB08C","--dsw-alias-state-idle-primary":"#78736A","--dsw-alias-interactive-bg-hover":"rgba(255, 246, 230, 0.06)","--dsw-alias-interactive-bg-active":"rgba(255, 246, 230, 0.10)","--dsw-alias-interactive-bg-hover-solid":"#262522","--dsw-alias-interactive-bg-hover-accent":"rgba(255, 246, 230, 0.14)","--dsw-alias-card-fill":"#1A1A17","--dsw-alias-card-fill-hover":"#21201D","--dsw-alias-card-tile-fill":"rgba(255, 246, 230, 0.04)","--dsw-alias-hovercard-bg":"#232320","--dsw-alias-tooltip-bg":"#2A2A26","--dsw-menu-surface-fill":"#232320","--dsw-alias-menu-group-header-fill":"rgba(35, 35, 32, 0.94)","--dsw-alias-markdown-code-block":"#161614","--dsw-alias-markdown-code-block-banner":"#1C1C19","--dsw-alias-markdown-inline-code":"#242320","--dsw-alias-scrollbar-bg-l1":"rgba(255, 246, 230, 0.04)","--dsw-alias-scrollbar-bg-l2":"rgba(255, 246, 230, 0.10)","--dsw-alias-scrollbar-hover-l1":"rgba(255, 246, 230, 0.12)","--dsw-alias-scrollbar-hover-l2":"rgba(255, 246, 230, 0.18)","--dsw-alias-chart-system":"#D08A44","--dsw-alias-chart-tools":"#9C4A56","--dsw-alias-chart-messages":"#4FB08C","--dsw-specific-menu":"rgba(35, 35, 32, 0.94)"}},{id:"facet-crystal",colorScheme:"light",tokens:{"--dsw-alias-bg-base":"#F4F7FB","--dsw-alias-bg-layer-1":"#FFFFFF","--dsw-alias-bg-layer-2":"#F9FBFD","--dsw-alias-bg-layer-3":"#FFFFFF","--dsw-alias-bg-overlay":"#FFFFFF","--dsw-alias-bg-module-platform":"#EEF3F9","--dsw-specific-sidebar-fill":"#E8EEF6","--dsw-specific-sidebar-tint":"#EDF2F8","--dsw-specific-sidebar-nav-item-active":"#E3EBF5","--dsw-specific-sidebar-nav-item-active-accent":"#E1ECFA","--dsw-specific-input-major":"#FFFFFF","--dsw-specific-bubble":"#EAF1FB","--dsw-specific-bubble-highlight":"#D8E7FA","--dsw-specific-selector":"#EEF3F9","--dsw-alias-border-l1":"#DCE4EE","--dsw-alias-border-l2":"#C9D4E2","--dsw-alias-border-l3":"#B4C2D3","--dsw-alias-border-l4":"#A5B5C9","--dsw-alias-border-selected":"#8CA3C0","--dsw-alias-appearance-selected-fill":"#E6EFF9","--dsw-alias-appearance-selected-border":"#5B7394","--dsw-alias-label-primary":"#14181F","--dsw-alias-label-primary-bluish":"#17469B","--dsw-alias-label-deep-diving":"#225BB9","--dsw-alias-label-deep-diving-shimmer":"#1E4A93","--dsw-alias-label-secondary":"#4A5462","--dsw-alias-label-tertiary":"#6E7887","--dsw-alias-label-caption":"#5C6673","--dsw-alias-label-dimmed":"#94A0B0","--dsw-alias-brand-primary":"#256CE0","--dsw-alias-brand-primary-new-colorprimary-new-color":"#256CE0","--dsw-alias-label-primary-foreground":"#FFFFFF","--dsw-alias-button-primary-hover":"#1D5BC4","--dsw-alias-button-info-fill":"#256CE0","--dsw-alias-button-info-hover":"#1D5BC4","--dsw-alias-button-elevated-fill":"#FFFFFF","--dsw-alias-button-floating-fill":"#FFFFFF","--dsw-alias-button-floating-hover":"#EDF2F8","--dsw-alias-button-ghost-active-fill":"#E6EFF9","--dsw-alias-button-ghost-active-border":"#8CA3C0","--dsw-alias-button-ghost-active-hover":"#DBE6F4","--dsw-alias-link":"#1D5BC4","--dsw-alias-toast-action":"#1D5BC4","--dsw-alias-state-business-primary":"#256CE0","--dsw-alias-state-business-tertiary":"#E3EEFF","--dsw-alias-state-error-primary":"#D92D3A","--dsw-alias-state-warn-primary":"#B7791F","--dsw-alias-state-success-primary":"#1F8A5B","--dsw-alias-state-idle-primary":"#94A0B0","--dsw-alias-interactive-bg-hover":"rgba(16, 24, 40, 0.05)","--dsw-alias-interactive-bg-active":"rgba(16, 24, 40, 0.09)","--dsw-alias-interactive-bg-hover-solid":"#ECF1F7","--dsw-alias-interactive-bg-hover-accent":"rgba(16, 24, 40, 0.11)","--dsw-alias-card-fill":"#FFFFFF","--dsw-alias-card-fill-hover":"#F2F6FB","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.62)","--dsw-menu-surface-fill":"#FFFFFF","--dsw-alias-menu-group-header-fill":"rgba(255, 255, 255, 0.94)","--dsw-alias-markdown-code-block":"#F1F5FA","--dsw-alias-markdown-code-block-banner":"#E8EFF7","--dsw-alias-markdown-inline-code":"#EDF2F8","--dsw-alias-scrollbar-bg-l1":"rgba(16, 24, 40, 0.08)","--dsw-alias-scrollbar-bg-l2":"rgba(16, 24, 40, 0.12)","--dsw-alias-scrollbar-hover-l1":"rgba(16, 24, 40, 0.18)","--dsw-alias-scrollbar-hover-l2":"rgba(16, 24, 40, 0.24)","--dsw-alias-chart-system":"#256CE0","--dsw-alias-chart-tools":"#8B2E3D","--dsw-alias-chart-messages":"#1F8A5B","--dsw-specific-menu":"rgba(255, 255, 255, 0.94)"}},{id:"facet-alabaster",colorScheme:"light",tokens:{"--dsw-alias-bg-base":"#F6F4EE","--dsw-alias-bg-layer-1":"#FFFFFF","--dsw-alias-bg-layer-2":"#FBF9F4","--dsw-alias-bg-layer-3":"#FFFFFF","--dsw-alias-bg-overlay":"#FFFEFA","--dsw-alias-bg-module-platform":"#F0ECE3","--dsw-specific-sidebar-fill":"#EBE6DC","--dsw-specific-sidebar-tint":"#F0ECE3","--dsw-specific-sidebar-nav-item-active":"#E6E0D4","--dsw-specific-sidebar-nav-item-active-accent":"#EFE4D4","--dsw-specific-input-major":"#FFFFFF","--dsw-specific-bubble":"#F1EAE0","--dsw-specific-bubble-highlight":"#E6D9C5","--dsw-specific-selector":"#F0ECE3","--dsw-alias-border-l1":"#E0D9CC","--dsw-alias-border-l2":"#CFC6B5","--dsw-alias-border-l3":"#BBB09C","--dsw-alias-border-l4":"#ACA08A","--dsw-alias-border-selected":"#A89982","--dsw-alias-appearance-selected-fill":"#EFE8DC","--dsw-alias-appearance-selected-border":"#7A6B56","--dsw-alias-label-primary":"#1B1813","--dsw-alias-label-primary-bluish":"#6E3E11","--dsw-alias-label-deep-diving":"#8D541D","--dsw-alias-label-deep-diving-shimmer":"#70451A","--dsw-alias-label-secondary":"#574F42","--dsw-alias-label-tertiary":"#7B7263","--dsw-alias-label-caption":"#6A6255","--dsw-alias-label-dimmed":"#9A9081","--dsw-alias-brand-primary":"#A9631F","--dsw-alias-brand-primary-new-colorprimary-new-color":"#A9631F","--dsw-alias-label-primary-foreground":"#FFFFFF","--dsw-alias-button-primary-hover":"#8F5319","--dsw-alias-button-info-fill":"#A9631F","--dsw-alias-button-info-hover":"#8F5319","--dsw-alias-button-elevated-fill":"#FFFFFF","--dsw-alias-button-floating-fill":"#FFFFFF","--dsw-alias-button-floating-hover":"#F1EDE4","--dsw-alias-button-ghost-active-fill":"#EFE8DC","--dsw-alias-button-ghost-active-border":"#A89982","--dsw-alias-button-ghost-active-hover":"#E7DEC9","--dsw-alias-link":"#945518","--dsw-alias-toast-action":"#945518","--dsw-alias-state-business-primary":"#A9631F","--dsw-alias-state-business-tertiary":"#F3E5D0","--dsw-alias-state-error-primary":"#C0392B","--dsw-alias-state-warn-primary":"#A87515","--dsw-alias-state-success-primary":"#3F7D53","--dsw-alias-state-idle-primary":"#9A9081","--dsw-alias-interactive-bg-hover":"rgba(40, 33, 20, 0.05)","--dsw-alias-interactive-bg-active":"rgba(40, 33, 20, 0.09)","--dsw-alias-interactive-bg-hover-solid":"#EFEAE0","--dsw-alias-interactive-bg-hover-accent":"rgba(40, 33, 20, 0.11)","--dsw-alias-card-fill":"#FFFFFF","--dsw-alias-card-fill-hover":"#F5F1E9","--dsw-alias-card-tile-fill":"rgba(255, 254, 250, 0.66)","--dsw-menu-surface-fill":"#FFFFFF","--dsw-alias-menu-group-header-fill":"rgba(255, 254, 250, 0.94)","--dsw-alias-markdown-code-block":"#F2EFE7","--dsw-alias-markdown-code-block-banner":"#EAE5D9","--dsw-alias-markdown-inline-code":"#EDE8DE","--dsw-alias-scrollbar-bg-l1":"rgba(40, 33, 20, 0.08)","--dsw-alias-scrollbar-bg-l2":"rgba(40, 33, 20, 0.12)","--dsw-alias-scrollbar-hover-l1":"rgba(40, 33, 20, 0.18)","--dsw-alias-scrollbar-hover-l2":"rgba(40, 33, 20, 0.24)","--dsw-alias-chart-system":"#A9631F","--dsw-alias-chart-tools":"#8C4E58","--dsw-alias-chart-messages":"#3F7D53","--dsw-specific-menu":"rgba(255, 254, 250, 0.94)"}}],Es={"facet-noir":{ambientCore:"#1E78D8",ambientAccent:"#18A4D4",ambientSecondary:"#5862E8",dotTint:"#9BC8FF",rimTop:"rgb(226 240 255 / 0.24)",rimTopStrong:"rgb(232 244 255 / 0.34)",rimMid:"rgb(148 184 235 / 0.10)",rimBottom:"rgb(110 155 220 / 0.05)",rimQuiet:"rgb(210 228 255 / 0.08)",flowSecondary:"#38BDF8",flowTertiary:"#3B82F6",bloom:"#3186FF",bloomAlt:"#38BDF8",innerTop:"rgb(255 255 255 / 0.14)",innerTopStrong:"rgb(255 255 255 / 0.22)",innerBottom:"rgb(56 189 248 / 0.05)",depthShadow:"0 10px 30px -12px rgb(0 0 0 / 0.56)",depthShadowStrong:"0 14px 38px -12px rgb(0 0 0 / 0.68)"},"facet-charcoal":{ambientCore:"#2B7A78",ambientAccent:"#C97B3B",ambientSecondary:"#9B6538",dotTint:"#F2D8B6",rimTop:"rgb(255 245 226 / 0.22)",rimTopStrong:"rgb(255 247 232 / 0.32)",rimMid:"rgb(220 182 134 / 0.10)",rimBottom:"rgb(185 148 106 / 0.05)",rimQuiet:"rgb(245 226 198 / 0.08)",flowSecondary:"#E5A952",flowTertiary:"#4FA89B",bloom:"#D08A44",bloomAlt:"#4FA89B",innerTop:"rgb(255 248 235 / 0.13)",innerTopStrong:"rgb(255 249 238 / 0.20)",innerBottom:"rgb(229 169 82 / 0.05)",depthShadow:"0 10px 30px -12px rgb(0 0 0 / 0.54)",depthShadowStrong:"0 14px 38px -12px rgb(0 0 0 / 0.66)"},"facet-crystal":{ambientCore:"#5A92F6",ambientAccent:"#3B82F6",ambientSecondary:"#4AB6E8",dotTint:"#4868AA",rimTop:"rgb(255 255 255 / 0.92)",rimTopStrong:"rgb(255 255 255 / 0.98)",rimMid:"rgb(92 130 206 / 0.20)",rimBottom:"rgb(112 132 198 / 0.14)",rimQuiet:"rgb(96 128 190 / 0.12)",flowSecondary:"#60A5FA",flowTertiary:"#3B82F6",bloom:"#2A72E8",bloomAlt:"#4AB6E8",innerTop:"rgb(255 255 255 / 0.85)",innerTopStrong:"rgb(255 255 255 / 0.95)",innerBottom:"rgb(90 146 246 / 0.07)",depthShadow:"0 8px 24px -10px rgb(24 44 88 / 0.10)",depthShadowStrong:"0 12px 32px -10px rgb(24 44 88 / 0.15)"},"facet-alabaster":{ambientCore:"#E89B54",ambientAccent:"#DC856A",ambientSecondary:"#E4B872",dotTint:"#8C643C",rimTop:"rgb(255 253 248 / 0.92)",rimTopStrong:"rgb(255 254 250 / 0.98)",rimMid:"rgb(168 124 76 / 0.19)",rimBottom:"rgb(176 132 92 / 0.13)",rimQuiet:"rgb(165 124 80 / 0.12)",flowSecondary:"#E39A4B",flowTertiary:"#D9795E",bloom:"#C47B2B",bloomAlt:"#DE8866",innerTop:"rgb(255 253 248 / 0.86)",innerTopStrong:"rgb(255 254 250 / 0.95)",innerBottom:"rgb(224 150 78 / 0.08)",depthShadow:"0 8px 24px -10px rgb(74 48 20 / 0.09)",depthShadowStrong:"0 12px 32px -10px rgb(74 48 20 / 0.14)"}},or=[{id:"cobalt",tokens:{"--dsw-alias-brand-primary":{light:"#1F6FEB",dark:"#4C9BFF"},"--dsw-alias-brand-primary-new-colorprimary-new-color":{light:"#1F6FEB",dark:"#4C9BFF"},"--dsw-alias-label-primary-foreground":{light:"#FFFFFF",dark:"#0F1115"},"--dsw-alias-button-primary-fill":{light:"#1F6FEB",dark:"#4C9BFF"},"--dsw-alias-button-primary-hover":{light:"#1A5FD0",dark:"#6AACFF"},"--dsw-alias-button-info-fill":{light:"#1F6FEB",dark:"#2E7CF6"},"--dsw-alias-button-info-hover":{light:"#1A5FD0",dark:"#458CFF"},"--dsw-alias-link":{light:"#1A5FD0",dark:"#63A8FF"},"--dsw-alias-toast-action":{light:"#1A5FD0",dark:"#63A8FF"},"--dsw-alias-state-business-primary":{light:"#1F6FEB",dark:"#4C9BFF"},"--dsw-alias-state-business-tertiary":{light:"#E3EEFF",dark:"rgba(76, 155, 255, 0.18)"},"--dsw-alias-label-primary-bluish":{light:"#16469A",dark:"#D6E8FF"},"--dsw-alias-label-deep-diving":{light:"#1D5EC2",dark:"#6CABFC"},"--dsw-alias-label-deep-diving-shimmer":{light:"#1B4C99",dark:"#8CBBFA"}}},{id:"iris",tokens:{"--dsw-alias-brand-primary":{light:"#7D1E2C",dark:"#AE3A49"},"--dsw-alias-brand-primary-new-colorprimary-new-color":{light:"#7D1E2C",dark:"#AE3A49"},"--dsw-alias-label-primary-foreground":{light:"#FFFFFF",dark:"#0F1115"},"--dsw-alias-button-primary-fill":{light:"#7D1E2C",dark:"#AE3A49"},"--dsw-alias-button-primary-hover":{light:"#651723",dark:"#BD4655"},"--dsw-alias-button-info-fill":{light:"#7D1E2C",dark:"#B03A49"},"--dsw-alias-button-info-hover":{light:"#651723",dark:"#AE3A49"},"--dsw-alias-link":{light:"#691824",dark:"#CF6A78"},"--dsw-alias-toast-action":{light:"#691824",dark:"#CF6A78"},"--dsw-alias-state-business-primary":{light:"#7D1E2C",dark:"#AE3A49"},"--dsw-alias-state-business-tertiary":{light:"#F3E0E3",dark:"rgba(174, 58, 73, 0.20)"},"--dsw-alias-label-primary-bluish":{light:"#53111B",dark:"#F0D3D8"},"--dsw-alias-label-deep-diving":{light:"#681D29",dark:"#C26A77"},"--dsw-alias-label-deep-diving-shimmer":{light:"#531C27",dark:"#C7818D"}}},{id:"amber",tokens:{"--dsw-alias-brand-primary":{light:"#A9631F",dark:"#E3A63F"},"--dsw-alias-brand-primary-new-colorprimary-new-color":{light:"#A9631F",dark:"#E3A63F"},"--dsw-alias-label-primary-foreground":{light:"#FFFFFF",dark:"#0F1115"},"--dsw-alias-button-primary-fill":{light:"#A9631F",dark:"#E3A63F"},"--dsw-alias-button-primary-hover":{light:"#8F5319",dark:"#F0B955"},"--dsw-alias-button-info-fill":{light:"#A9631F",dark:"#B9722E"},"--dsw-alias-button-info-hover":{light:"#8F5319",dark:"#CE853C"},"--dsw-alias-link":{light:"#945518",dark:"#ECB352"},"--dsw-alias-toast-action":{light:"#945518",dark:"#ECB352"},"--dsw-alias-state-business-primary":{light:"#A9631F",dark:"#E3A63F"},"--dsw-alias-state-business-tertiary":{light:"#F5E7D2",dark:"rgba(227, 166, 63, 0.18)"},"--dsw-alias-label-primary-bluish":{light:"#6E3E11",dark:"#FCE7C2"},"--dsw-alias-label-deep-diving":{light:"#8B541C",dark:"#E5B463"},"--dsw-alias-label-deep-diving-shimmer":{light:"#6F451A",dark:"#E7C287"}}},{id:"mono",tokens:{"--dsw-alias-brand-primary":{light:"#4A5462",dark:"#C4C4CE"},"--dsw-alias-brand-primary-new-colorprimary-new-color":{light:"#4A5462",dark:"#C4C4CE"},"--dsw-alias-label-primary-foreground":{light:"#FFFFFF",dark:"#0F1115"},"--dsw-alias-button-primary-fill":{light:"#4A5462",dark:"#C4C4CE"},"--dsw-alias-button-primary-hover":{light:"#3B4450",dark:"#D6D6DE"},"--dsw-alias-button-info-fill":{light:"#4A5462",dark:"#5C5D6B"},"--dsw-alias-button-info-hover":{light:"#3B4450",dark:"#6F7080"},"--dsw-alias-link":{light:"#3B4450",dark:"#D0D0DA"},"--dsw-alias-toast-action":{light:"#3B4450",dark:"#D0D0DA"},"--dsw-alias-state-business-primary":{light:"#4A5462",dark:"#C4C4CE"},"--dsw-alias-state-business-tertiary":{light:"#E6E9EE",dark:"rgba(196, 196, 206, 0.15)"},"--dsw-alias-label-primary-bluish":{light:"#28303B",dark:"#E6E6EE"},"--dsw-alias-label-deep-diving":{light:"#3F4855",dark:"#CCCCD5"},"--dsw-alias-label-deep-diving-shimmer":{light:"#343C44",dark:"#D4D4DC"}}}],$s=[{id:"cool",dark:"facet-noir",light:"facet-crystal"},{id:"warm",dark:"facet-charcoal",light:"facet-alabaster"}];function As(o,f){const t=$s.find(l=>l.id===o);return t?f==="light"?t.light:t.dark:null}var hs=["off","standard","strong"],Js="data-facet-glass",Cs="data-facet-sidebar",$n=['[data-conversation-region="chat"]:has(',"[data-chat-running]:not([data-holding]),",'[data-streaming="true"],','[data-variant="think"][data-state="running"],','.facet-pet:is([data-state="thinking"],[data-state="streaming"],[data-state="tool"],[data-state="waiting"]),','.facet-pet-overlay:is([data-state="thinking"],[data-state="streaming"],[data-state="tool"],[data-state="waiting"])',") [data-composer-card]"].join(""),ss='[data-conversation-region="chat"] [data-composer-card]:has([data-sending])',Os={standard:{cardBlur:"blur(22px) saturate(.75)",ambientCore:{dark:11,light:12},ambientAccent:{dark:7,light:9},ambientSecondary:{dark:6,light:7},dot:{dark:0,light:0},focusRimOpacity:.92,activeRimOpacity:1,focusBrandPct:68,focusSecPct:48,focusTertPct:34,activeBrandPct:82,activeSecPct:66,activeTertPct:52,focusDuration:"10s",activeDuration:"7.5s"},strong:{cardBlur:"blur(7px) saturate(1.2)",ambientCore:{dark:18,light:20},ambientAccent:{dark:12,light:14},ambientSecondary:{dark:10,light:11},dot:{dark:6,light:5.5},focusRimOpacity:.96,activeRimOpacity:1,focusBrandPct:76,focusSecPct:58,focusTertPct:44,activeBrandPct:92,activeSecPct:78,activeTertPct:64,focusDuration:"8.5s",activeDuration:"6.2s"}};function _a(o,f,t){return`color-mix(in srgb, ${o} ${f}%, ${t})`}function ui(o,f){const t=f==="strong",l=o.colorScheme==="light",m=o.tokens,k=t?l?"rgb(62 108 134 / .065)":"rgb(37 69 98 / .09)":l?"#f6f8fc7d":"rgb(148 175 201 / .145)",S=t?"radial-gradient(ellipse at 78% 115%,#5598bf10,transparent 65%)":"linear-gradient(119deg,#d7eafb14 4%,#a4bcd606 49%,transparent 77%)",O=m["--dsw-alias-bg-base"]||(l?"#f4f6f8":"#17181c"),oe=($,ie)=>_a($||O,ie,k),ce=oe(m["--dsw-specific-menu"],t?61:76),se=oe(m["--dsw-specific-input-major"],t?20:48),G=m["--dsw-specific-sidebar-fill"]||O,Q=_a(G,t?72:53,`oklch(from ${G} l .032 236)`);return{fill:k,sheen:S,menu:ce,input:se,shell:Q,solid:m["--dsw-alias-bg-layer-3"]||O,menuSurface:S+","+ce,blur:Os[f].cardBlur,focus:t?"radial-gradient(ellipse at 78% 104%,#61a4ca1e,transparent 65%)":S,focusFill:t?k:l?"#f6f8fc98":"rgb(150 177 203 / .19)",sidebar:oe(m["--dsw-specific-sidebar-tint"],t?30:55),wash:t?4:6,ambient:t?.63:.83}}function di(o,f){if(f==="off"||!Os[f])return{};const t=ui(o,f),l=Es[o.id],m=l?.ambientCore||"var(--dsw-alias-brand-primary)",k=l?.ambientAccent||m,S=oe=>"var(--facet-solid-surface, "+oe+")",O={"--dsw-specific-menu":S(t.menu),"--dsw-alias-menu-group-header-fill":S(t.menu),"--dsw-menu-surface-fill":S(t.menuSurface),"--dsw-menu-backdrop-filter":"var(--facet-solid-filter, "+t.blur+")","--dsw-specific-input-major":S(t.input),"--dsw-specific-sidebar-tint":S(t.sidebar),"--dsw-specific-sidebar-wash-top":_a(m,t.wash+2,"transparent"),"--dsw-specific-sidebar-wash-top-clear":_a(m,0,"transparent"),"--dsw-specific-sidebar-wash-bottom":_a(k,t.wash,"transparent"),"--dsw-specific-sidebar-wash-bottom-clear":_a(k,0,"transparent")};return Object.fromEntries(Object.entries(O).map(([oe,ce])=>[oe,{light:ce,dark:ce}]))}function Ci(o,f,t){const l="[data-facet-workspace]",m=l+'>[data-facet-shell-region="left"]',k=l+'>[data-facet-shell-region="center"]',S=l+">[data-rightbar-col]",O="var(--dsw-alias-brand-primary)",oe=_a(O,f?t?14:12:t?22:19,"transparent"),ce=_a(O,f?t?22:17:t?33:29,"transparent"),se="html[data-windows-titlebar] "+m+' [data-slot="sidebar"] [data-sidebar-scrollport]:has(+span[aria-hidden="true"]:last-child)',G="var(--dsw-alias-bg-base)",Q=f?"white":"var(--dsw-alias-label-primary)",$="linear-gradient(to bottom,"+_a(Q,f?4:9,G)+","+_a(Q,f?3:7,G)+" 24%,"+_a(Q,f?1:2.4,G)+" 58%,"+G+" 90%)",ie="radial-gradient(ellipse 52% 112% at 53% 46%,transparent 12%,"+_a(O,f?t?1.5:1.3:t?2.4:2.1,"transparent")+" 35%,"+_a(O,f?t?6:5:t?9:8,"transparent")+" 60%,"+oe+" 87%,"+ce+" 120%)";return[l+"{isolation:isolate}",l+" > [data-facet-workspace-field]{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:"+ie+","+$+","+G+"}",l+' > [data-facet-workspace-field][data-facet-field-mode="animated"]{background:var(--dsw-alias-bg-base)}',"[data-facet-workspace-field]>.facet-workspace-glass{position:absolute;z-index:2;pointer-events:none;background:color-mix(in srgb,"+o.shell+" 32%,transparent);-webkit-backdrop-filter:"+o.blur+";backdrop-filter:"+o.blur+"}",'[data-facet-workspace-field]>.facet-workspace-glass[data-facet-glass-part="left"]{left:0;top:0;bottom:0;width:var(--facet-cut-left,0px);clip-path:var(--facet-cut-notch,none)}','[data-facet-workspace-field]>.facet-workspace-glass[data-facet-glass-part="top"]{left:var(--facet-cut-left,0px);right:calc(100% - var(--facet-cut-right,100%));top:0;height:var(--facet-cut-top,0px)}','[data-facet-workspace-field]>.facet-workspace-glass[data-facet-glass-part="right"]{left:var(--facet-cut-right,100%);right:0;top:0;bottom:0}',"html[data-windows-titlebar] "+l+"::before{background:transparent}",se+"{mask-image:linear-gradient(to bottom,#000 max(0px,calc(100% - 24px)),transparent)}",se+' + span[aria-hidden="true"]:last-child{background:transparent}',se+":has(:focus-visible){mask-image:none}","@media (forced-colors:active),(prefers-reduced-transparency:reduce){"+se+"{mask-image:none}}","html "+m+",html "+m+" > div:has(>[data-window-drag]),html "+m+' [data-slot="sidebar"] div:has(>[data-window-drag]),html '+S+"{background:transparent}","html "+k+"{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-base)) 24%,transparent)}",k+' [data-phase]:has([data-conversation-region="chat"]),'+k+' [data-conversation-region="chat"]{background-color:transparent}',"@media(prefers-reduced-transparency:no-preference) and (forced-colors:none){"+k+" > [data-global-panel] [data-slot=main] section[data-testid=task-manager-page]{background-color:transparent}}",S+' [data-dockkit-host="dock"] > section[data-dockkit-content][data-dockkit-pane]{background:transparent}',S+' [data-dockkit-host="dock"],'+S+" [data-dockkit-empty]{background:color-mix(in srgb,var(--dsw-alias-bg-base) 16%,transparent)}","html "+l+'[data-sidebar-drawer] > [data-facet-shell-region="left"]{background:color-mix(in srgb,'+o.shell+" 95%,transparent)}",S+' [data-sidebar-right-panel="fullscreen"] :is([data-dockkit-host="dock"],[data-dockkit-empty]){background:color-mix(in srgb,var(--dsw-alias-bg-base) 94%,transparent)}',k+' [data-conversation-region="chat"]:is([data-content-phase="hero"],[data-content-phase="active"],[data-content-phase="settling"])::before,'+k+' [data-conversation-region="chat"]::after{opacity:0}',"@media (prefers-reduced-transparency:reduce){[data-facet-workspace-field]>.facet-workspace-glass{backdrop-filter:none;-webkit-backdrop-filter:none;background:"+o.shell+"}html "+k+",html "+S+' [data-dockkit-host="dock"],html '+S+" [data-dockkit-empty]{background:var(--dsw-alias-bg-base)}}"].join(`
`)}function ao(o){const f='[data-conversation-region="chat"] [data-chat-flow]',t="[data-conversation-region=chat] nav.SNx2jG_frame>div[role=tooltip].SNx2jG_preview,div.KGxpjW_card",l=".facet-hero-tip,.ts-tip,.tstip",m=["aside[data-session-panel]",".qBtc6G_float","._4EiRdG_push","._4EiRdG_overlay",".qfricG_panel",".hBe43q_panel",".YND1Ca_dialog",".AnXs9G_panel","._7W63OG_panel","._3zXc5G_loadingFloat"].join(","),k='[data-composer-seat] [data-slot="conversation.input.dock"] ',S=k+":is([data-goal-bar]>.Gc24Bq_bar,section.timeline-dock>.timeline-dock-bar)",O=k+'section[data-testid="todo-panel"]',oe="[data-composer-seat] [data-queue-dock]",ce=oe+">div",se=ce+"::before",G=S+"::before,"+O+","+se,Q="[data-composer-overlay] [data-trigger-menu][data-menu-material]",$=".Dg_RgW_notice",ie="[data-conversation-region=chat] [data-composer-card]:is(:has("+Q+"),:has("+$+"))",M=o.sheen+","+o.fill,Se=["[data-question-key]>section","[data-plan-review-key]>section","[data-approval-key]>div","[data-cua-first-use]>section","aside[data-front]",".KNiR_a_frame",".nAwbUW_panel",".KrldvW_surface",".Afo8jG_card"].join(","),mt=$+" .Dg_RgW_arrowArea",me=Se,J="var(--facet-solid-surface,"+o.menu+")",de=o.focus+","+_a("var(--dsw-alias-label-primary)",7,o.focusFill),Ce=["[data-presented-files-row]>[data-presented-file]","[data-changed-files]","[data-message-attachments]>span[title]","[data-message-bubble]","[data-command-input] .rhSLKq_bubble","[data-plan-artifacts]>button[data-plan-card]","section[data-action-card][data-action]",'div[data-tool="schedule_create"]',"section[data-turn-trigger]",'[data-inspect-scope]:not([data-state="error"]) :is(div,dl).ZG377q_card','[data-inspect-scope]:not([data-state="error"]) :is(.hKdVjq_ioCard,.cr4P6W_ioCard,._1h1PMq_root)','[data-context-injection-body]:is([data-context-form="catalog"],[data-context-form="recall"],[data-context-form="snapshot"])'],he=f+" :is("+Ce.join(",")+"):not([data-inspect-scope][data-state=error] *)",be=he+":where([data-presented-file],button[data-plan-card]:enabled,div[data-tool=schedule_create]:has([class$=_cardOpen]),section[data-turn-trigger])";return[S+","+O+"{--dsw-elevation-stroke-color:transparent}",ce+"::after{border-color:transparent}",G+"{background:"+M+";backdrop-filter:"+o.blur+"}",me+"{--dsw-elevation-stroke-color:transparent;background:"+M+";-webkit-backdrop-filter:"+o.blur+";backdrop-filter:"+o.blur+"}",$+"{--dsw-elevation-stroke-color:transparent;background:var(--dsw-menu-surface-fill);-webkit-backdrop-filter:var(--dsw-menu-backdrop-filter);backdrop-filter:var(--dsw-menu-backdrop-filter)}",mt+"{fill:"+J+";stroke:"+J+"}","@media(prefers-reduced-transparency:reduce){"+G+"{background:var(--dsw-alias-bg-layer-3,Canvas);backdrop-filter:none}"+ce+"::after{border-color:var(--dsw-alias-border-l1)}}","@media(prefers-reduced-transparency:reduce){"+me+","+$+"{background:var(--dsw-alias-bg-layer-3,Canvas);--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);-webkit-backdrop-filter:none;backdrop-filter:none}"+mt+"{fill:var(--dsw-alias-bg-layer-3,Canvas);stroke:var(--dsw-alias-bg-layer-3,Canvas)}}","@media(forced-colors:active){"+G+"{background:Canvas;backdrop-filter:none}"+S+","+O+"{--dsw-elevation-stroke-color:CanvasText}"+ce+"::after{border-color:CanvasText}}","@media(forced-colors:active){"+me+","+$+"{background:Canvas;-webkit-backdrop-filter:none;backdrop-filter:none;--dsw-elevation-stroke-color:CanvasText}"+mt+"{fill:Canvas;stroke:Canvas}}",he+"{background:"+M+";border-color:transparent}",f+" [data-changed-files]{--changes-fill:transparent;--changes-hover:"+de+"}","@media(hover:hover){"+be+":hover{background:"+de+"}}",m+"{background:var(--dsw-menu-surface-fill);-webkit-backdrop-filter:var(--dsw-menu-backdrop-filter);backdrop-filter:var(--dsw-menu-backdrop-filter)}","@media (prefers-reduced-transparency:no-preference) and (forced-colors:none){"+ie+","+ie+":focus-within{background:none;isolation:isolate;backdrop-filter:none;-webkit-backdrop-filter:none}"+ie+'::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;corner-shape:inherit;background:'+M+";backdrop-filter:"+o.blur+";-webkit-backdrop-filter:"+o.blur+"}"+ie+":focus-within::after{background:"+o.focus+","+o.focusFill+"}}",t+"{--dsw-elevation-stroke-color:transparent;background:var(--dsw-menu-surface-fill);-webkit-backdrop-filter:var(--dsw-menu-backdrop-filter);backdrop-filter:var(--dsw-menu-backdrop-filter)}",l+"{--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);border:0;border-radius:var(--dsw-radius-lg,13px);background:var(--dsw-menu-surface-fill);-webkit-backdrop-filter:var(--dsw-menu-backdrop-filter);backdrop-filter:var(--dsw-menu-backdrop-filter);box-shadow:var(--dsw-elevation-prominent)}","@media(prefers-reduced-transparency:reduce){"+l+"{background:var(--dsw-alias-bg-layer-3,Canvas);--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);-webkit-backdrop-filter:none;backdrop-filter:none}}","@media(forced-colors:active){"+l+"{background:Canvas;--dsw-elevation-stroke-color:CanvasText;-webkit-backdrop-filter:none;backdrop-filter:none}}","@media (prefers-reduced-transparency:no-preference) and (forced-colors:none){"+ie+" "+Q+"{--dsw-elevation-stroke-color:transparent}}","@media(prefers-reduced-transparency:reduce){"+t+"{background:var(--dsw-alias-bg-layer-3,Canvas);--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);-webkit-backdrop-filter:none;backdrop-filter:none}"+m+"{background:var(--dsw-alias-bg-layer-3,Canvas);-webkit-backdrop-filter:none;backdrop-filter:none}"+he+"{background:var(--dsw-alias-bg-layer-2,Canvas)}"+be+":hover{background:var(--dsw-alias-interactive-bg-hover-solid,ButtonFace)}"+f+" [data-changed-files]{--changes-hover:var(--dsw-alias-interactive-bg-hover-solid,ButtonFace)}}","@media(forced-colors:active){"+t+"{background:Canvas;-webkit-backdrop-filter:none;backdrop-filter:none;--dsw-elevation-stroke-color:CanvasText}"+m+"{background:Canvas;-webkit-backdrop-filter:none;backdrop-filter:none}"+he+"{background:Canvas;border-color:CanvasText}"+be+":hover{background:ButtonFace}"+f+" [data-changed-files]{--changes-hover:ButtonFace}}"].join(`
`)}function Di(o,f){if(!o||f==="off")return"";const t=Os[f],l=Es[o.id];if(!t||!l)return"";const m=o.colorScheme==="light"?"light":"dark",k=f==="strong",S=ui(o,f),O=_a(l.ambientCore,t.ambientCore[m]*S.ambient,"transparent"),oe=_a(l.ambientAccent,t.ambientAccent[m]*S.ambient,"transparent"),ce=_a(l.ambientSecondary,t.ambientSecondary[m]*S.ambient,"transparent"),se="calc(var(--dsh-chat-end-inset,0px) + var(--dsh-scrollbar-width,5px) + 2px)",G=['[data-conversation-region="chat"]{isolation:isolate}',`[data-conversation-region="chat"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;will-change:transform;contain:paint;background:radial-gradient(ellipse 84% 46% at 50% 104%,${O},transparent 72%),radial-gradient(ellipse 52% 36% at 78% 102%,${oe},transparent 68%),radial-gradient(ellipse 46% 32% at 22% 106%,${ce},transparent 70%)}`,'[data-conversation-region="chat"][data-content-phase="hero"]:has(.facet-hero-bg)::before,[data-phase="hero"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="hero"]::before{opacity:0}','[data-phase="active"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="active"]::before,[data-phase="settling"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="settling"]::before,[data-phase="active"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="active"]::after,[data-phase="settling"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="settling"]::after{opacity:0}',`[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"])::before{right:${se};background:radial-gradient(ellipse 64% 46% at 50% 104%,${O},transparent 72%),radial-gradient(ellipse 36% 34% at 68% 102%,${oe},transparent 68%),radial-gradient(ellipse 36% 32% at 32% 106%,${ce},transparent 70%)}`,'[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"]):has([data-session-panel-moving])::before{transition:right 160ms cubic-bezier(0.4,0,0.2,1)}','[data-conversation-region="chat"]:has([data-conversation-composer-overlay])::before{display:none}','[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"]):not(:has([data-conversation-composer-overlay])) [data-composer-seat][data-conversation-region="composer"]{background:transparent}','html [data-chat-running]>span[aria-hidden="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,var(--dsw-alias-border-l2))}'];if(k&&t.dot[m]>0){const ae=_a(l.dotTint,t.dot[m]*S.ambient,"transparent");G.push(`[data-conversation-region="chat"]::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;will-change:transform;contain:paint;background-image:radial-gradient(circle at 1px 1px,${ae} 1px,transparent 0);background-size:18px 18px;-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.42) 26%,transparent 56%);mask-image:linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.42) 26%,transparent 56%)}`,`[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"])::after{right:${se};-webkit-mask-image:radial-gradient(ellipse 64% 58% at 50% 100%,rgba(0,0,0,.92) 0%,rgba(0,0,0,.42) 44%,transparent 72%);mask-image:radial-gradient(ellipse 64% 58% at 50% 100%,rgba(0,0,0,.92) 0%,rgba(0,0,0,.42) 44%,transparent 72%)}`,'[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"]):has([data-session-panel-moving])::after{transition:right 160ms cubic-bezier(0.4,0,0.2,1)}','[data-conversation-region="chat"]:has([data-conversation-composer-overlay])::after{display:none}')}const Q='[data-conversation-region="chat"] [data-composer-card]',$=m==="light",{fill:ie,sheen:M,focus:Se,focusFill:mt}=S,me='.facet-heatmap-card[data-facet-heatmap][data-auth="prism-ledger"]';G.push(`html[data-windows-titlebar]:has([data-shell-bottom]):has([data-shell-overlay]) body{--dsw-specific-sidebar-fill:${S.shell}!important}`,Ci(S,$,k),ao(S));const de=Q+' button[class$="_add"][aria-haspopup="listbox"][aria-expanded]',Ce='[data-slot="sidebar"] [data-slot="sidebar.session.action"] button[class$="_newSession"]:has(>span>span>svg+span)',he='[data-conversation-region="chat"] [class$="_toBottomSlot"]>button[class$="_toBottom"]',be='[data-conversation-region="chat"] [data-variant="think"][data-expanded]>[data-open]>[data-disclosure-header]',lt="[data-plugin-body]>[data-plugin-bar][data-natural]:not([data-measuring])::before,[data-plugin-body]>[data-plugin-bar]:not([data-natural]):not([data-compact]):not([data-measuring])::before",Je=Q+" [data-voice-activity]>button.fD5ZVa_roundButton",we=`:is(${de},${Ce},${he},${Je})`,Ze=`${de},${Ce},${he},${be},${lt},${Je}`,Ye="var(--dsw-alias-brand-primary)",Pt=_a(Ye,$?73:68,$?"#EBEBEB":"#F1F1F1"),jt=_a(Ye,$?38:42,$?"#808080":"#6C6C6C"),Ht=_a("var(--dsw-alias-brand-primary)",t.focusBrandPct,"transparent"),qa=_a(Pt,t.focusSecPct,"transparent"),Xa=_a(jt,t.focusTertPct,"transparent"),Da=_a("var(--dsw-alias-brand-primary)",t.activeBrandPct,"transparent"),ja=_a(Pt,t.activeSecPct,"transparent"),la=_a(jt,t.activeTertPct,"transparent");return G.push('@property --facet-rim-angle{syntax:"<angle>";inherits:false;initial-value:324deg}',"@keyframes facet-rim-orbit{from{--facet-rim-angle:324deg}to{--facet-rim-angle:684deg}}",`${Q},${me},${Ze}{background:${M},${ie}}`,`${Q},${me},${he},${be},${lt}{-webkit-backdrop-filter:${t.cardBlur};backdrop-filter:${t.cardBlur}}`,`${be}{border-radius:4px}`,`${Ce}{border-color:transparent}`,`${he}{--dsw-elevation-stroke-color:transparent}`,`@media (hover:hover){${we}:enabled:hover{background:${Se},${_a("var(--dsw-alias-label-primary)",7,mt)}}`,`${we}:enabled:active{background:${Se},${_a("var(--dsw-alias-label-primary)",12,mt)}}`,`@media(prefers-reduced-transparency:reduce){${Ze}{background:var(--dsw-alias-bg-base,Canvas);-webkit-backdrop-filter:none;backdrop-filter:none}${we}:enabled:is(:hover,:active){background:var(--dsw-alias-interactive-bg-hover-solid,ButtonFace)}}`,`@media(forced-colors:active){${we},${we}:enabled:is(:hover,:active){background:ButtonFace;box-shadow:none;outline:1px solid ButtonText;outline-offset:-1px;backdrop-filter:none}${we}:focus-visible{outline:2px solid Highlight;outline-offset:-2px}${be},${lt}{background:Canvas;backdrop-filter:none}}`,`${Q},${me}{box-shadow:${$?"0 14px 21px -19px #37445d70":"0 15px 26px -18px #050a1180"}}`,`${Q}:focus-within{background:${Se},${mt}}`,`${Q}:focus-within::before,${$n}::before,${ss}::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;contain:strict;transform:translateZ(0);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude}`,`${Q}:focus-within::before{background:conic-gradient(from var(--facet-rim-angle),${Ht} 0deg,${qa} 22deg,${Xa} 44deg,transparent 68deg,transparent 332deg,${Ht} 360deg);opacity:${t.focusRimOpacity};animation:facet-rim-orbit ${t.focusDuration} linear infinite}`,`${$n}::before,${ss}::before{background:conic-gradient(from var(--facet-rim-angle),${Da} 0deg,${ja} 26deg,${la} 52deg,transparent 80deg,transparent 326deg,${Da} 360deg);opacity:${t.activeRimOpacity};animation:facet-rim-orbit ${t.activeDuration} linear infinite}`,`html:is([data-ag-pp-open="1"],[data-ag-cs-win-blur="1"],[data-facet-mascot-drag="1"],[data-facet-resizing="1"]) ${Q}::before{animation-play-state:paused}`,`${Q}[data-facet-composer-band]::before,${$n}[data-facet-composer-band]::before,${ss}[data-facet-composer-band]::before{padding:0;border-radius:0;-webkit-mask:none;mask:none;clip-path:var(--facet-rim-cut)}`,'@media (prefers-reduced-motion:reduce){[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"])::before{transition:none}'+(k?'[data-conversation-region="chat"]:is([data-content-phase="active"],[data-content-phase="settling"])::after{transition:none}':"")+`${Q}{transition:none}${Q}::before{content:none!important;animation:none!important}}`,`@media (prefers-reduced-transparency:reduce){:root{--facet-solid-surface:${S.solid};--facet-solid-filter:none}${Q},${Q}:focus-within,${me}{background:var(--dsw-alias-bg-base,Canvas);-webkit-backdrop-filter:none;backdrop-filter:none}html:not([data-input-modality="pointer"]) ${Q}:has(:focus-visible){outline:2px solid var(--dsw-alias-state-business-primary,Highlight);outline-offset:2px}${k?'[data-conversation-region="chat"]::after{display:none}':""}}`,`@media (forced-colors:active){${me}{background:Canvas;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none}${Q}:focus-within{outline:2px solid Highlight;outline-offset:2px}}`,':root[data-windows-titlebar] body>span[style*="--dsw-specific-sidebar-fill"][style*="--dsw-alias-label-primary"]{transition:none!important;animation:none!important}'),G.join(`
`)}function za(o){return o?`:is([data-sidebar-list-area],[data-sidebar-scrollport]) [role="tree"] [role="treeitem"][aria-selected="true"]{background-color:color-mix(in srgb,var(--dsw-alias-brand-primary) ${o.colorScheme==="light"?8:11}%,var(--dsw-alias-interactive-bg-hover))}`:""}let Nr=null,ln=null,Us=null,dn=!1;function Kn(){if(typeof document>"u"||!document.head)return;const o=Array.from(document.head.querySelectorAll("style")).pop()||null,f=!!(Nr&&Nr.isConnected),t=!!(ln&&ln.isConnected);if(!(!f&&!t)){if(f&&t){if(o===ln&&Nr.compareDocumentPosition(ln)&4)return}else if(f&&o===Nr||t&&o===ln)return;f&&document.head.appendChild(Nr),t&&document.head.appendChild(ln)}}function ul(){dn||(dn=!0,queueMicrotask(()=>{dn=!1,Kn()}))}function dl(){Us||typeof document>"u"||!document.head||typeof MutationObserver!="function"||(Us=new MutationObserver(ul),Us.observe(document.head,{childList:!0}))}function Si(o){typeof document>"u"||!document.head||document.head.querySelectorAll(`style[${o}]`).forEach(f=>f.remove())}const _sReg=new Map;function _useStyle(o,k,css){o.useLayoutEffect(()=>{if(typeof document>"u"||!document.head)return;let e=_sReg.get(k);if(!e){const el=document.createElement("style");el.setAttribute("data-facet-style",k),el.textContent=css;const ref=Nr&&Nr.isConnected?Nr:ln&&ln.isConnected?ln:null;ref?document.head.insertBefore(el,ref):document.head.appendChild(el),e={el,n:0},_sReg.set(k,e)}else e.el.textContent!==css&&(e.el.textContent=css);return e.n+=1,()=>{e.n-=1,e.n<=0&&(e.el.remove(),_sReg.delete(k))}},[k,css])}function Co(o,f,t){if(!t)return o&&o.remove(),Si(f),null;if(typeof document>"u"||!document.head)return null;if(dl(),!o||!o.isConnected){Si(f);const l=document.createElement("style");return l.setAttribute(f,"1"),l.textContent=t,document.head.appendChild(l),Kn(),l}return o.textContent!==t&&(o.textContent=t),Kn(),o}function Do(){Nr&&(Nr.remove(),Nr=null),ln&&(ln.remove(),ln=null),Si(Js),Si(Cs)}function _s(o,f){Nr=Co(Nr,Js,Di(o,f)),ln=Co(ln,Cs,za(o)),Kn()}var Bi=["off","cool","warm"],Ti=["none","crab","quad","quad-minis"],zs=["default","bright","high"],SPLASH_MODES=["off","wave","horizon"],Ds="dsh-prism-ledger:prefs",pl="dsh-prism-ledger/layers",Xi={zh:{title:"\u76AE\u80A4",desc:"\u8C03\u6574\u914D\u8272\u4E0E\u5F3A\u8C03\u8272\uFF1B\u5149\u5B66\u78E8\u7802\u9002\u7528\u4E8E\u672C\u63D2\u4EF6\u914D\u8272\u3002",palette:"\u914D\u8272","palette.hint":"\u9009\u62E9\u754C\u9762\u4F7F\u7528\u7684\u914D\u8272\u65B9\u6848\uFF1B\u9009\u62E9\u300C\u5173\u95ED\u300D\u53EF\u5173\u95ED\u76AE\u80A4\u5E76\u6062\u590D\u5BBF\u4E3B\u9ED8\u8BA4\u5916\u89C2","palette.off":"\u5173\u95ED",autoPair:"\u81EA\u52A8\u914D\u5BF9","autoPair.aria":"\u968F\u7CFB\u7EDF\u81EA\u52A8\u914D\u5BF9\u6DF1/\u6D45\u9884\u8BBE","autoPair.hint":"\u8DDF\u968F\u7CFB\u7EDF\u81EA\u52A8\u5207\u6362\u6DF1\u8272\u4E0E\u6D45\u8272\u9884\u8BBE","autoPair.off":"\u5173\u95ED","autoPair.cool":"\u51B7\u8272","autoPair.warm":"\u6696\u8272",accent:"\u5F3A\u8C03\u8272","accent.hint":"\u9009\u62E9\u754C\u9762\u4E3B\u8981\u6309\u94AE\u4E0E\u5F3A\u8C03\u5143\u7D20\u7684\u989C\u8272",glass:"\u5149\u5B66\u78E8\u7802","glass.hint":"\u8C03\u6574\u5149\u5B66\u78E8\u7802\u6548\u679C\u7684\u5F3A\u5EA6","glass.off":"\u5173\u95ED","glass.standard":"\u6807\u51C6","glass.strong":"\u5F3A\u5316",auto:"\u8DDF\u968F\u5BBF\u4E3B",cobalt:"\u94B4\u84DD",iris:"\u6697\u7EA2",amber:"\u7425\u73C0",mono:"\u77F3\u58A8","facet-noir":"\u9ED1\u66DC","facet-charcoal":"\u6696\u70AD","facet-crystal":"\u6676\u77F3","facet-alabaster":"\u96EA\u77F3","pet.roster":"\u4F19\u4F34\u9635\u5BB9","pet.roster.hint":"\u8BBE\u7F6E\u540C\u53F0\u663E\u793A\u7684\u50CF\u7D20\u4F19\u4F34\u9635\u5BB9\uFF0C\u9009\u62E9\u300C\u65E0\u300D\u53EF\u5173\u95ED","pet.roster.quad":"\u56DB\u5BA0\u540C\u53F0","pet.roster.crab":"\u53CC\u5BA0\u7ECF\u5178","pet.roster.quad-minis":"\u56DB\u5BA0 + \u8FF7\u4F60\u87F9","pet.roster.none":"\u65E0",brightness:"\u4EAE\u5EA6\u8C03\u8282","brightness.hint":"\u8C03\u6574\u80CC\u666F\u4EAE\u5EA6","brightness.default":"\u9ED8\u8BA4","brightness.bright":"\u63D0\u4EAE","brightness.high":"\u9AD8\u4EAE","heroSweep.label":"\u9996\u9875\u6D41\u4F53\u8272\u6563","heroSweep.label.hint":"\u5728\u9996\u9875\u663E\u793A\u6D41\u4F53\u8272\u6563\u80CC\u666F","convBg.label":"\u5BF9\u8BDD\u80CC\u666F\u540C\u6B65","convBg.label.hint":"\u8BA9\u5BF9\u8BDD\u80CC\u666F\u4E0E\u9996\u9875\u6D41\u4F53\u8272\u6563\u4FDD\u6301\u540C\u6B65","heatmap.title":"\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE","heatmap.collapse":"\u6536\u8D77\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE","heatmap.expand":"\u5C55\u5F00\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE",splash:"\u5F00\u5C4F\u52A8\u753B","splash.hint":"\u9ED8\u8BA4\u5173\u95ED\uFF1B\u5F00\u542F\u540E\u4F1A\u5728\u51B7\u542F\u52A8\u6216\u65B0\u7A97\u53E3\u64AD\u653E\u4E0E\u76AE\u80A4\u8054\u52A8\u7684\u5F00\u5C4F\u52A8\u753B","splash.off":"\u5173","splash.wave":"\u6CE2\u957F\u89E3\u6270","splash.horizon":"\u5730\u5E73\u5149\u5F27"},en:{title:"Skin",desc:"Adjust the palette and accent. Optical glass is available with the plugin's own palettes.",palette:"Palette","palette.hint":"Choose the interface color palette; Off disables the skin and restores the host appearance","palette.off":"Off",autoPair:"Auto pair","autoPair.aria":"Auto-pair dark and light presets with system","autoPair.hint":"Follow the system to switch between dark and light presets","autoPair.off":"Off","autoPair.cool":"Cool","autoPair.warm":"Warm",accent:"Accent","accent.hint":"Choose the color used for buttons and emphasis",glass:"Optical glass","glass.hint":"Adjust the strength of the optical glass effect","glass.off":"Off","glass.standard":"Standard","glass.strong":"Enhanced",auto:"Host",cobalt:"Cobalt",iris:"Dark Red",amber:"Amber",mono:"Graphite","facet-noir":"Noir","facet-charcoal":"Charcoal","facet-crystal":"Crystal","facet-alabaster":"Alabaster","pet.roster":"Pet roster","pet.roster.hint":"Choose which pixel companions appear together; choose None to hide them","pet.roster.quad":"Quad squad","pet.roster.crab":"Classic duo","pet.roster.quad-minis":"Quad + Minis","pet.roster.none":"None",brightness:"Brightness","brightness.hint":"Adjust the backdrop brightness","brightness.default":"Default","brightness.bright":"Bright","brightness.high":"High","heroSweep.label":"Fluid prism backdrop","heroSweep.label.hint":"Show the fluid prism backdrop on the home page","convBg.label":"Sync chat backdrop","convBg.label.hint":"Keep the chat backdrop in sync with the home page","heatmap.title":"Daily usage heatmap","heatmap.collapse":"Collapse daily usage heatmap","heatmap.expand":"Expand daily usage heatmap",splash:"Splash animation","splash.hint":"Off by default; when enabled, plays a skin-synced splash animation on launch or in a new window","splash.off":"Off","splash.wave":"Wavelength Unfold","splash.horizon":"Horizon Arc"}},fl=`.facet-group{
  display:block;
  padding:0;
  color:var(--dsw-alias-label-primary);
}
.facet-row{
  border-bottom:.5px solid var(--dsw-alias-border-l2);
  align-items:center;
  gap:8px;
  padding:16px 0;
  display:flex;
}
.facet-row-text{
  flex-direction:column;
  flex:1;
  gap:4px;
  min-width:0;
  padding-right:48px;
  display:flex;
}
.facet-title{
  color:var(--dsw-alias-label-primary);
  font-size:14px;
  font-weight:400;
  line-height:22px;
}
.facet-hint{
  color:var(--dsw-alias-label-tertiary);
  font-size:12px;
  font-weight:400;
  line-height:18px;
}
.facet-ctl{display:contents}
.facet-row:last-child{border-bottom:0}
.facet-select-root{position:relative;display:inline-flex}
.facet-selector{
  border-radius:var(--dsw-radius-md);
  background:var(--dsw-alias-bg-module-platform);
  height:36px;
  font:inherit;
  color:var(--dsw-alias-label-primary);
  cursor:pointer;
  border:none;
  align-items:center;
  gap:12px;
  padding:0 14px;
  font-size:14px;
  line-height:22px;
  display:inline-flex;
  white-space:nowrap;
}
@media (hover:hover){.facet-selector:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.facet-selector:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.facet-chevron{flex:none}
.facet-menu{
  box-sizing:border-box;
  position:absolute;
  top:calc(100% + 4px);
  right:0;
  z-index:100;
  display:flex;
  flex-direction:column;
  gap:0;
  min-width:min(144px,calc(100vw - 24px));
  max-width:min(360px,calc(100vw - 24px));
  padding:4px;
  border:0;
  border-radius:var(--dsw-radius-lg);
  background:var(--dsw-menu-surface-fill,var(--dsw-alias-bg-layer-3));
  -webkit-backdrop-filter:var(--dsw-menu-backdrop-filter,none);
  backdrop-filter:var(--dsw-menu-backdrop-filter,none);
  box-shadow:var(--dsw-elevation-prominent);
  animation:facet-menu-in var(--dsh-menu-enter,120ms) ease-out;
}
@keyframes facet-menu-in{0%{opacity:0}to{opacity:1}}
.facet-menu-item{
  width:100%;
  min-height:34px;
  border-radius:var(--dsw-radius-md);
  cursor:pointer;
  color:var(--dsw-alias-label-primary);
  text-align:left;
  background:transparent;
  border:none;
  align-items:center;
  gap:6px;
  padding:6px 8px;
  font-size:13px;
  line-height:20px;
  display:flex;
  white-space:nowrap;
}
@media (hover:hover){.facet-menu-item:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.facet-menu-item:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}
.facet-menu-item:disabled{opacity:.4;cursor:not-allowed}
.facet-menu-icon{width:14px;height:14px;border-radius:50%;flex:none;display:inline-block;box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l3)}
.facet-menu-preview{width:14px;height:14px;border-radius:var(--dsw-radius-sm);flex:none;display:inline-block;box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l2)}
.facet-menu-label{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}
.facet-menu-check{flex:none;width:14px;height:14px;color:var(--dsw-alias-label-primary)}
.facet-switch-control{box-sizing:border-box;corner-shape:round;position:relative;flex:none;width:36px;height:20px;padding:2px;border:0;border-radius:999px;background:var(--dsw-alias-border-l3);cursor:pointer;transition:background-color 120ms ease}
.facet-switch-control[aria-checked=true]{background:var(--dsw-alias-brand-primary)}
.facet-switch-control:disabled{cursor:default;opacity:.5}
.facet-switch-control:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.facet-switch-thumb{corner-shape:round;display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground);transition:transform 120ms ease}
.facet-switch-control[aria-checked=false] .facet-switch-thumb{background:var(--dsw-alias-switch-thumb)}
.facet-switch-control[aria-checked=true] .facet-switch-thumb{transform:translateX(16px)}
@media (max-width:767px){
  html:not([data-windows-titlebar]):not([data-platform=darwin]) .facet-row-text{padding-right:16px}
}
@media (prefers-reduced-motion:reduce){.facet-switch-thumb,.facet-switch-control,.facet-menu{transition:none;animation:none}}`.trim();function ml(){const o={palette:"auto",autoPair:"off",accent:"auto",glass:"standard",petRoster:"quad",brightness:"default",splash:"off",heroSweep:!0,convBg:!1,heatmapCollapsed:null};try{const f=window.localStorage.getItem(Ds);if(!f)return o;const t=JSON.parse(f);return{palette:t.palette==="off"||ms.some(l=>l.id===t.palette)?t.palette:o.palette,autoPair:Bi.includes(t.autoPair)?t.autoPair:o.autoPair,accent:t.accent==="auto"||or.some(l=>l.id===t.accent)?t.accent:o.accent,glass:hs.includes(t.glass)?t.glass:o.glass,petRoster:t.showPet===!1?"none":Ti.includes(t.petRoster)?t.petRoster:o.petRoster,brightness:zs.includes(t.brightness)?t.brightness:o.brightness,splash:t.splash===!1?"off":t.splash===!0?"wave":SPLASH_MODES.includes(t.splash)?t.splash:o.splash,heroSweep:typeof t.heroSweep=="boolean"?t.heroSweep:o.heroSweep,convBg:typeof t.convBg=="boolean"?t.convBg:o.convBg,heatmapCollapsed:typeof t.heatmapCollapsed=="boolean"?t.heatmapCollapsed:o.heatmapCollapsed}}catch{return o}}function Ri(o){try{window.localStorage.setItem(Ds,JSON.stringify(o))}catch{}}function hl(o){const f=()=>{let t="en";try{const l=o.locale.getLocale();t=String(l?.active||l?.id||l?.locale||"en")}catch{}return t.toLowerCase().startsWith("zh")?Xi.zh:Xi.en};return t=>f()[t]||Xi.en[t]||t}function Pn(o){const f=ml(),t=new Set,l=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;let m=null,k=0,S=!1,O=null,oe=null,ce=0,se=!1,G=!1;function Q(){O=null,oe!==null&&(window.clearTimeout(oe),oe=null)}function $(ae){return ae==="light"||ae==="dark"||ae==="system"}function ie(ae){Q(),!G&&$(ae)&&(O={preference:ae,until:Date.now()+800},oe=window.setTimeout(Q,800))}function M(ae){k+=1;try{return ae()}finally{k-=1}}function Se(ae){return ms.some(At=>At.id===ae)}function mt(){try{return o.theme.getTheme().active.id}catch{return""}}function me(){try{const ae=o.theme.getTheme().active.colorScheme;if(ae==="dark"||ae==="light")return ae}catch{}return typeof document<"u"&&document.body?.hasAttribute("data-ds-dark-theme")?"dark":"light"}let J="system";function de(){try{const ae=o.theme.getTheme().preference;$(ae)&&(J=ae)}catch{}}de();function Ce(ae=f.palette==="off"?"default":f.brightness){typeof document>"u"||!document.documentElement||(ae==="bright"||ae==="high"?document.documentElement.setAttribute("data-ag-prism-bright",ae):document.documentElement.removeAttribute("data-ag-prism-bright"))}Ce();function he(){return J==="dark"?"dark":J==="light"?"light":l?.matches?"dark":"light"}function be(){return f.palette==="off"?"off":f.autoPair!=="off"&&As(f.autoPair,he())||(f.palette==="auto"?he()==="dark"?"facet-noir":"facet-crystal":f.palette)}function lt(){const ae=be();return ae!=="auto"&&ae!=="off"&&Se(ae)}function Je(){try{if(o.theme.getTheme().preference===J)return}catch{}ie(J),M(()=>{try{o.theme.setTheme(J)}catch{Q()}})}function we(){const ae=be();if(ae==="off")return Je();ae==="auto"||mt()===ae||(de(),M(()=>{try{o.theme.setTheme(ae)}catch{}}))}function Ze(){Do();const ae=m;m=null,ae&&M(ae)}function Ye(){if(G)return Ze();if(f.palette==="off"){Ce("default"),_s(null,f.glass);const zt=m;m=null,zt&&M(zt);return}Ce();const ae=mt(),At=be(),Be=ms.find(zt=>zt.id===ae&&zt.id===At);_s(Be,f.glass);const et={...or.find(zt=>zt.id===f.accent)?.tokens,...Be&&di(Be,f.glass)};if(Object.keys(et).length===0){const zt=m;m=null,zt&&M(zt);return}const ca=m;M(()=>{try{m=o.theme.overrideTokens(pl,et)}catch{m=null}ca?.()})}function Pt(){we(),Ye()}function jt({syncTheme:ae=!0}={}){Ce(),Ri(f),ae&&Pt(),t.forEach(At=>At())}function Ht(ae=!0){S||(S=!0,queueMicrotask(()=>{if(S=!1,G)return;const At=be();ae&&At!=="auto"&&At!=="off"?(mt()!==At?Pt():Ye(),t.forEach(Be=>Be())):mt()!==At&&Ye()}))}const qa=window.setTimeout(()=>{const ae=be();ae!=="off"&&ae!=="auto"&&mt()!==ae&&(f.autoPair!=="off"&&(f.palette=ae),Pt(),t.forEach(At=>At())),se=!0},400);function Xa(){if(G||f.palette==="off"||J!=="system"||f.autoPair==="off"&&f.palette!=="auto")return;const ae=be();ae&&ae!=="auto"&&f.autoPair!=="off"&&(f.palette=ae,Ri(f)),Pt(),t.forEach(At=>At())}l?.addEventListener?.("change",Xa);function Da(ae){const At=ae.target;if(!(At instanceof Element))return;const Be=At.closest("button[aria-pressed]");!Be||Be.closest(".facet-group")||Be.closest('[data-slot="settings.general.item"]')&&(ce=Date.now()+250)}typeof document<"u"&&document.addEventListener("click",Da,!0);function ja(){if(k>0)return;let ae;try{ae=o.theme.getTheme()}catch{return}const At=ae?.active?.id||"",Be=ae?.preference,et=be();if(f.palette==="off"){$(Be)&&(J=Be),t.forEach(zt=>zt());return}if(f.palette==="auto"&&$(Be)){J=Be,O&&Be===O.preference&&Q(),Ht(!0);return}if(et==="auto"){$(Be)&&(J=Be),O&&Be===O.preference&&Q(),t.forEach(zt=>zt());return}if(At===et||At==="")return;if(O&&Be===O.preference&&Date.now()<=O.until){Q(),Ht(!0);return}if(!se){if($(Be)&&(J=Be),f.autoPair!=="off"){const zt=be();zt&&zt!=="auto"&&(f.palette=zt,Ri(f))}Ht(!0);return}const ca=Date.now()<=ce;if(ce=0,$(Be)&&Be===J&&!ca){Ht(!0);return}if(f.autoPair!=="off"&&$(Be)){J=Be;const zt=be();if(zt&&zt!=="auto"){f.palette=zt,Ri(f),ie(Be),Ht(!0);return}}Q(),Do(),$(Be)&&(J=Be),Ht(!0),f.autoPair="off",f.palette="auto",Ri(f),t.forEach(zt=>zt())}const la=o.on("theme/change",ja);return{get:()=>({...f}),getColorScheme:me,getResolvedPalette:be,isFacetActive:lt,subscribe(ae){return t.add(ae),()=>t.delete(ae)},setPalette(ae){(ae==="off"||ae==="auto"||ms.some(At=>At.id===ae))&&(f.autoPair="off",f.palette=ae,jt())},setAutoPair(ae){if(Bi.includes(ae)&&f.autoPair!==ae){if(f.autoPair=ae,ae!=="off"){const At=As(ae,he());At&&(f.palette=At)}jt()}},setAccent(ae){f.accent=ae,jt()},setGlass(ae){f.glass=ae,jt()},setPetRoster(ae){!Ti.includes(ae)||f.petRoster===ae||(f.petRoster=ae,jt({syncTheme:!1}))},setBrightness(ae){!zs.includes(ae)||f.brightness===ae||(f.brightness=ae,jt({syncTheme:!1}))},setSplash(ae){!SPLASH_MODES.includes(ae)||f.splash===ae||(f.splash=ae,jt({syncTheme:!1}))},setHeroSweep(ae){f.heroSweep!==ae&&(f.heroSweep=ae,jt({syncTheme:!1}))},setConvBg(ae){f.convBg!==ae&&(f.convBg=ae,jt({syncTheme:!1}))},setHeatmapCollapsed(ae){f.heatmapCollapsed!==ae&&(f.heatmapCollapsed=ae,jt({syncTheme:!1}))},sync:Pt,dispose(){G=!0,window.clearTimeout(qa),Q(),l?.removeEventListener?.("change",Xa),typeof document<"u"&&document.removeEventListener("click",Da,!0),la(),t.clear(),Ce("default"),Ze(),Se(mt())&&Je()}}}var ro={off:"transparent",auto:"linear-gradient(180deg,#ffffff,#eef4ff)","facet-noir":"#17181c","facet-charcoal":"linear-gradient(135deg,#2b2622,#3a332c)","facet-crystal":"linear-gradient(135deg,#f3f7ff,#e6eeff)","facet-alabaster":"linear-gradient(135deg,#f6f2ea,#efe9dd)"},gl={cobalt:"#3b82f6",iris:"#8a2334",amber:"#c2752f",mono:"#586174"};function bl(o){function f(){return o.createElement("svg",{className:"facet-chevron",viewBox:"1 1 14 14",width:14,height:14,fill:"none",strokeWidth:"1","aria-hidden":"true"},o.createElement("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"}))}function t(){return o.createElement("svg",{className:"facet-menu-check",viewBox:"0 0 16 16",width:14,height:14,fill:"none",strokeWidth:"1","aria-hidden":"true"},o.createElement("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"}))}function l({label:m,items:k,value:S,onChange:O,idBase:oe}){const[ce,se]=o.useState(!1),G=o.useRef(null),Q=o.useRef(null),$=k.find(ie=>ie.id===S)||k[0];return o.useEffect(()=>{if(!ce)return;const ie=Se=>{G.current&&!G.current.contains(Se.target)&&se(!1)},M=Se=>{Se.key==="Escape"&&(Se.preventDefault(),se(!1),Q.current?.focus?.({preventScroll:!0}))};return document.addEventListener("pointerdown",ie,!0),document.addEventListener("keydown",M),()=>{document.removeEventListener("pointerdown",ie,!0),document.removeEventListener("keydown",M)}},[ce]),o.createElement("div",{className:"facet-select-root",ref:G},o.createElement("button",{ref:Q,id:oe,type:"button",className:"facet-selector","aria-haspopup":"menu","aria-expanded":ce?"true":"false","aria-label":m,onClick:()=>se(ie=>!ie)},$?$.title:"",o.createElement(f)),ce?o.createElement("div",{className:"facet-menu",role:"menu","aria-label":m},k.map(ie=>o.createElement("button",{key:ie.id,type:"button",role:"menuitemradio","aria-checked":ie.id===S?"true":"false",disabled:ie.disabled===!0,className:"facet-menu-item"+(ie.id===S?" facet-menu-item-on":""),onClick:()=>{se(!1),Q.current?.focus?.({preventScroll:!0}),S!==ie.id&&ie.disabled!==!0&&O(ie.id)}},ie.preview?o.createElement("span",{className:"facet-menu-preview",style:{background:ie.preview},"aria-hidden":!0}):ie.dot?o.createElement("span",{className:"facet-menu-icon",style:{background:ie.dot},"aria-hidden":!0}):null,o.createElement("span",{className:"facet-menu-label"},ie.title),ie.id===S?o.createElement(t):null))):null)}return function({controller:m,t:k}){const[S,O]=o.useState(m.get());o.useEffect(()=>m.subscribe(()=>O(m.get())),[m]);const oe=o.useId(),ce=o.useId(),se=o.useId(),G=o.useId(),Q=o.useId(),$=o.useId(),spId=o.useId(),ie=[{id:"off",title:k("palette.off"),preview:ro.off},{id:"auto",title:k("auto"),preview:ro.auto}].concat(ms.map(me=>({id:me.id,title:k(me.id),preview:ro[me.id]}))),M=[{id:"auto",title:k("auto"),dot:null}].concat(or.map(me=>({id:me.id,title:k(me.id),dot:gl[me.id]}))),Se=(me,J,de)=>o.createElement("div",{className:"facet-row"},o.createElement("div",{className:"facet-row-text"},o.createElement("div",{className:"facet-title"},me),J?o.createElement("div",{className:"facet-hint"},J):null),o.createElement("div",{className:"facet-ctl"},de)),mt=(me,J,de,Ce)=>Se(me,J,o.createElement("button",{type:"button",className:"facet-switch-control",role:"switch","aria-checked":de,"aria-label":me,title:me,onClick:Ce},o.createElement("span",{className:"facet-switch-thumb","aria-hidden":!0})));return _useStyle(o,"settings",fl),o.createElement("div",{className:"facet-group"},Se(k("palette"),k("palette.hint"),o.createElement(l,{idBase:Q,label:k("palette"),value:S.palette,onChange:me=>m.setPalette(me),items:ie})),Se(k("autoPair"),k("autoPair.hint"),o.createElement(l,{idBase:oe,label:k("autoPair.aria"),value:S.autoPair,onChange:me=>m.setAutoPair(me),items:Bi.map(me=>({id:me,title:k("autoPair."+me)}))})),Se(k("accent"),k("accent.hint"),o.createElement(l,{idBase:ce,label:k("accent"),value:S.accent,onChange:me=>m.setAccent(me),items:M})),Se(k("glass"),k("glass.hint"),o.createElement(l,{idBase:se,label:k("glass"),value:S.glass,onChange:me=>m.setGlass(me),items:hs.map(me=>({id:me,title:k("glass."+me)}))})),Se(k("pet.roster"),k("pet.roster.hint"),o.createElement(l,{idBase:G,label:k("pet.roster"),value:S.petRoster,onChange:me=>m.setPetRoster(me),items:Ti.map(me=>({id:me,title:k("pet.roster."+me)}))})),Se(k("brightness"),k("brightness.hint"),o.createElement(l,{idBase:$,label:k("brightness"),value:S.brightness,onChange:me=>m.setBrightness(me),items:zs.map(me=>({id:me,title:k("brightness."+me)}))})),Se(k("splash"),k("splash.hint"),o.createElement(l,{idBase:spId,label:k("splash"),value:S.splash,onChange:me=>m.setSplash(me),items:SPLASH_MODES.map(me=>({id:me,title:k("splash."+me)}))})),mt(k("heroSweep.label"),k("heroSweep.label.hint"),S.heroSweep,()=>m.setHeroSweep(!m.get().heroSweep)),mt(k("convBg.label"),k("convBg.label.hint"),S.convBg,()=>m.setConvBg(!m.get().convBg)))}}var Wi=new Map;function Qs(o,f){const t=Wi.get(o);if(!(!t||t.size===0))for(const l of t)try{l(f)}catch{}}function pi(o,f){let t=Wi.get(o);return t||(t=new Set,Wi.set(o,t)),t.add(f),()=>{t.delete(f),t.size===0&&Wi.delete(o)}}function So(){if(typeof document>"u")return()=>{};const o=document.documentElement,f='[role="menu"],[role="listbox"],[data-radix-popper-content-wrapper]',t=new Map,l=new Map;let m=!1,k=!1,S=0,O=!1;const wb=()=>{if(!o)return;document.hidden||typeof document.hasFocus=="function"&&!document.hasFocus()?o.setAttribute("data-ag-cs-win-blur","1"):o.removeAttribute("data-ag-cs-win-blur")},onBl=()=>o?.setAttribute("data-ag-cs-win-blur","1"),onFo=()=>o?.removeAttribute("data-ag-cs-win-blur");const oe=$=>{if(!$||!$.isConnected||$.hasAttribute("hidden")||$.getAttribute("data-state")==="closed")return!1;const ie=$.style;if(ie&&(ie.display==="none"||ie.visibility==="hidden")||$.hasAttribute("data-radix-popper-content-wrapper")&&!$.matches('[role="menu"],[role="listbox"]')&&$.querySelector('[role="tooltip"]')&&!$.querySelector('[role="menu"],[role="listbox"]')||$.parentElement?.closest?.('[hidden],[data-state="closed"]'))return!1;const M=typeof window<"u"&&typeof window.getComputedStyle=="function"?window.getComputedStyle($):null;if(M&&(M.display==="none"||M.visibility==="hidden"))return!1;const Se=$.getBoundingClientRect();return Se.width>0&&Se.height>0},ce=()=>{if(O||!document.body)return;const $=[],ie=document.body.querySelectorAll(f);for(const J of ie)oe(J)&&$.push(J);const M=new Set,Se=new Set;for(const J of $){M.add(J);const de=J.closest("[data-radix-popper-content-wrapper]");de&&M.add(de);const Ce=J.parentElement;Ce&&Ce!==document.body&&Se.add(Ce)}for(const[J,de]of t)M.has(J)||(de.disconnect(),t.delete(J));for(const[J,de]of l)Se.has(J)||(de.disconnect(),l.delete(J));if(typeof MutationObserver=="function"){for(const J of M)if(!t.has(J)){const de=new MutationObserver(se);de.observe(J,{attributes:!0,attributeFilter:["hidden","data-state","style"]}),t.set(J,de)}for(const J of Se)if(!l.has(J)){const de=new MutationObserver(se);de.observe(J,{childList:!0}),l.set(J,de)}}const mt=$.length>0,me=$.some(J=>!J.closest("[data-composer-overlay]"));mt!==m&&(m=mt,o&&(mt?o.setAttribute("data-ag-pp-open","1"):o.removeAttribute("data-ag-pp-open")),Qs("menu-open",mt)),k!==me&&(k=me,o&&(me?o.setAttribute("data-ag-pp-pet-open","1"):o.removeAttribute("data-ag-pp-pet-open")))},se=()=>{O||S||(S=window.requestAnimationFrame(()=>{S=0,ce()}))},onKey=e=>{!m&&e&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&typeof e.key=="string"&&e.key.length===1&&e.key!=="/"&&e.key!=="@"&&e.key!=="#"||se()},G=typeof MutationObserver=="function"&&document.body?new MutationObserver(se):null;G&&G.observe(document.body,{childList:!0});const Q=[["pointerdown",se,!0],["click",se,!0],["keydown",onKey,!0],["focusin",se,!0]];for(const[$,ie,M]of Q)document.addEventListener($,ie,{capture:M,passive:!0});return wb(),window.addEventListener("blur",onBl),window.addEventListener("focus",onFo),document.addEventListener("visibilitychange",wb),ce(),()=>{O=!0,S&&window.cancelAnimationFrame(S),G?.disconnect();for(const $ of t.values())$.disconnect();t.clear();for(const $ of l.values())$.disconnect();l.clear();for(const[$,ie,M]of Q)document.removeEventListener($,ie,{capture:M});window.removeEventListener("blur",onBl),window.removeEventListener("focus",onFo),document.removeEventListener("visibilitychange",wb),o?.removeAttribute("data-ag-cs-win-blur"),m&&(m=!1,o?.removeAttribute("data-ag-pp-open"),Qs("menu-open",!1)),k&&(k=!1,o?.removeAttribute("data-ag-pp-pet-open"))}}var no=ci(Ei(),1),wl=`
.facet-pet-overlay {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  z-index: 22;
  visibility: hidden;
  pointer-events: none;
  overflow: visible;
  user-select: none;
}
/* \u521A\u6302\u8F7D\u65F6\u4E0D\u52A8\u753B\u4ECE\u539F\u70B9\u6ED1\u5230\u5E95\u5EA7\u6807\uFF0C\u9996\u6B21\u5B9A\u4F4D\u5B8C\u6210\u540E\u518D\u6062\u590D\u8FC7\u6E21\u3002 */
.facet-pet-overlay[data-facet-pet-arming] .facet-mascot-stage .ag-v2-mascot-actor,
.facet-pet-overlay[data-facet-pet-arming] .facet-mascot-stage .ag-v2-mini-crab-canvas {
  transition: none !important;
}
/* \u7A84\u7A97\u6216\u5F00\u542F\u53F3\u4FA7\u8FB9\u680F\u65F6\uFF0C\u4F1A\u8BDD\u9762\u677F\u5207\u6362\u4E3A\u6D6E\u5C42\uFF08z-index: 9\uFF09\uFF1B\u8BA9\u51FA\u5C42\u53E0\u9AD8\u5EA6\u4EE5\u514D\u50CF\u7D20\u4F19\u4F34\u906E\u6321\u6216\u62A2\u5360\u9762\u677F\u5E95\u90E8\u884C\u70B9\u51FB\u3002 */
[data-conversation-region="chat"]:has([data-session-panel="overlay"]) .facet-pet-overlay {
  z-index: 8;
}
.facet-mascot-stage {
  position: absolute;
  inset-inline: 0;
  bottom: -9px;
  width: auto;
  height: 84px;
  z-index: 22;
  pointer-events: none;
  user-select: none;
  overflow: visible;
}
/* Keep sprite effects and hit areas out of the queue, including during a drag. */
.facet-pet-overlay[data-facet-above-queue] {
  clip-path: inset(-100vh -100vw 0);
}
.facet-pet-overlay[data-facet-above-queue] .facet-mascot-stage {
  bottom: 6px;
}
.facet-mascot-stage .ag-v2-mascot-actor {
  position: absolute;
  inset: auto auto 0 0;
  width: 96px;
  height: 84px;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
  transition: transform .22s cubic-bezier(.22, 1, .36, 1);
  outline: 0;
}
.facet-mascot-stage .ag-v2-mascot-actor:is(:focus, :focus-visible) {
  outline: none !important;
  box-shadow: none !important;
}
.facet-mascot-stage .ag-v2-mascot-actor::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 5px;
  width: 44px;
  height: 8px;
  transform: translateX(-50%);
  border-radius: 999px;
  corner-shape: round;
  background: radial-gradient(50% 50% at 50% 50%, #0000006B, #00000029 58%, transparent);
  pointer-events: none;
  z-index: 0;
}
.facet-mascot-stage[data-facet-scheme="light"] .ag-v2-mascot-actor::after {
  background: radial-gradient(50% 50% at 50% 50%, rgb(15 23 42 / 0.24), rgb(15 23 42 / 0.08) 58%, transparent);
}
.facet-mascot-stage .ag-v2-mascot-actor:is(:active, [data-direct="1"]) {
  transition: none !important;
  will-change: transform;
}
.facet-mascot-stage .ag-v2-mascot-actor:is(:active, [data-direct="1"]) .ag-v2-mascot-canvas {
  will-change: transform;
}
.facet-mascot-stage .ag-v2-mascot-actor:is(:active, [data-dragging="1"]) {
  cursor: grabbing !important;
}
.facet-mascot-stage .ag-v2-mascot-canvas {
  position: relative;
  z-index: 1;
  width: 96px;
  height: 84px;
  display: block;
  image-rendering: pixelated;
  pointer-events: none;
}
.facet-mascot-stage .ag-v2-mini-pile {
  position: absolute;
  left: 12px;
  bottom: 1px;
  height: 32px;
  display: none;
  align-items: flex-end;
  pointer-events: none;
  z-index: 20;
}
.facet-mascot-stage .ag-v2-mini-crab-canvas {
  position: absolute;
  inset: auto auto 0 0;
  width: 40px;
  height: 32px;
  image-rendering: pixelated;
  pointer-events: none;
  transition: transform .1s linear;
}
.facet-mascot-stage .ag-v2-mini-crab-canvas:is(:active, [data-direct="1"]) {
  transition: none !important;
  will-change: transform;
}
.facet-mascot-stage .ag-v2-mini-crab-canvas:is(:active, [data-dragging="1"]) {
  cursor: grabbing !important;
}
.facet-mascot-stage[data-ag-mascot-peek="1"] {
  z-index: 8 !important;
  pointer-events: none !important;
  user-select: none !important;
  clip-path: inset(-48px -24px 8px -24px) !important;
}
.facet-mascot-stage[data-ag-mascot-peek="1"] .ag-v2-mascot-actor::after {
  opacity: 0 !important;
}
`;function yl(o){return o?.running===!0?"running":o?.promptError!=null||o?.lastAgentError!=null?"error":"idle"}function so(o){try{const f=o?.nodes?.values();if(!Array.isArray(f))return null;const t=f.findLast(l=>l?.kind==="assistant-step"&&l.data?.status==="running")?.data?.blocks;if(Array.isArray(t)){if(t.some(l=>l?.kind==="text"))return"streaming";if(t.some(l=>l?.kind==="tool-call"))return"tool";if(t.some(l=>l?.kind==="reasoning"))return"thinking"}if(f.some(l=>l?.kind==="tool-call"&&l.data?.root&&!("kind"in l.data.root))||Array.isArray(o?.legacy?.runningCalls)&&o.legacy.runningCalls.length>0)return"tool"}catch{}return null}var io=()=>null;function Bo(o){const f=o?.current;if(!f)return"deepseek";const t=Array.isArray(o.groups)?o.groups.find(k=>k?.id===f.provider):null,l=Array.isArray(t?.models)?t.models.find(k=>k?.id===f.model):null,m=`${f.provider||""} ${f.model||""} ${l?.name||""}`.toLowerCase();return/claude|anthropic|sonnet|opus|haiku/.test(m)?"claude":/gemini|google|gemma/.test(m)?"gemini":/gpt|openai|\bo1\b|\bo3\b|\bo4\b|codex/.test(m)?"gpt":"deepseek"}var vl='button, [role="button"], a, label, input:not([type="hidden"]), select, [role="checkbox"], [role="switch"]',ei=".facet-pet-overlay, .facet-rim-frame, .facet-hero-bg, .facet-heatmap-dock",oo=28;function Pi(o,f=[],t=0){if(!o||t>5)return f;for(const l of Array.from(o.children)){if(!(l instanceof Element))continue;const m=l.getBoundingClientRect();if(m.width>0&&m.height>0){f.push({el:l,rect:m});continue}l.childElementCount>0&&(window.getComputedStyle(l).display==="contents"||l.hasAttribute("data-slot")||l.hasAttribute("data-slot-item"))&&Pi(l,f,t+1)}return f}function To(o,f,t){if(!o||!f||!t)return{top:null,elements:[]};const l=new Set,m=[],k=(se,G)=>{!se||l.has(se)||!G||G.width<=0||G.height<=0||G.bottom>t.top+12||se.closest(ei)||(l.add(se),m.push({el:se,rect:G}))};for(const se of Array.from(o.querySelectorAll('[data-slot="conversation.input.dock"]')))for(const G of Pi(se))k(G.el,G.rect);const S=f.parentElement;if(S)for(const se of Array.from(S.children)){if(se===f)break;if(!(se instanceof Element))continue;const G=se.getBoundingClientRect();k(se,G)}for(const se of Array.from(o.querySelectorAll('[data-queue-dock], [data-testid="todo-panel"]')))k(se,se.getBoundingClientRect());const O=f.querySelector("[data-composer-overlay]");if(O)for(const se of Array.from(O.querySelectorAll('[data-menu-material],[role="listbox"],[role="dialog"],[data-radix-popper-content-wrapper],[data-state="open"]')))k(se,se.getBoundingClientRect());let oe=null;const ce=[];for(const{el:se,rect:G}of m)oe=oe===null?G.top:Math.min(oe,G.top),ce.push(se);return{top:oe,elements:ce}}function lo(o,f,t){const l={rowEl:null,rowTop:null,leftReserve:0,rightReserve:0,hasRightOptions:!1};if(!o||!f||f.width<220||o.getAttribute("data-content-phase")!=="hero")return l;const m=o.querySelector('[data-slot="conversation.composer.bar"]'),k=m?.parentElement;if(!k)return l;let S=null,O=null;for(const M of Array.from(k.children)){if(M===m||M.getAttribute?.("data-slot")==="conversation.input.dock"||M.querySelector?.('[data-slot="conversation.hero.brand.mark"]'))continue;const Se=M.getBoundingClientRect();if(Se.width<=0||Se.height<=0||Se.height>96)continue;const mt=t-Se.bottom;if(!(mt<-16||mt>56)){S=M,O=Se;break}}if(!S||!O)return l;const oe=M=>M.width>0&&M.height>0&&M.top>=O.top-10&&M.bottom<=O.bottom+10;let ce=f.left,se=null,G=null;const Q=S.querySelector('[data-slot="conversation.hero.options"]');if(Q)for(const{rect:M}of Pi(Q))oe(M)&&(se=se===null?M.left:Math.min(se,M.left),G=G===null?M.top:Math.min(G,M.top));for(const M of Array.from(S.querySelectorAll(vl))){if(Q&&Q.contains(M))continue;const Se=M.getBoundingClientRect();if(oe(Se)){if(Se.left-f.left>f.width*.62){se=se===null?Se.left:Math.min(se,Se.left),G=G===null?Se.top:Math.min(G,Se.top);continue}Se.right>ce&&(ce=Se.right)}}const $=ce>f.left?Math.max(0,Math.ceil(ce-f.left+oo)):0,ie=se!==null&&se<f.right?Math.max(0,Math.ceil(f.right-se+oo)):0;return{rowEl:S,rowTop:G!==null?Math.min(O.top,G):O.top,leftReserve:$,rightReserve:ie,hasRightOptions:se!==null}}var Ro=["\u56DE\u5230\u5E95\u90E8","Back to bottom","\u6700\u4E0B\u90E8\u3078\u623B\u308B","Volver al fondo","Retour en bas","Zur\xFCck nach unten","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043D\u0438\u0437\u0443","De volta ao fundo"];function Po(o,f){if(!o||!f||o.getAttribute("data-content-phase")==="hero")return 0;let t=o.querySelector('[class*="toBottomSlot"] > button');if(!(t instanceof Element)){t=null;for(const S of Array.from(o.querySelectorAll("button[aria-label]")))if(!S.closest("[data-chat-flow]")&&Ro.includes(S.getAttribute("aria-label")||"")){t=S;break}}if(!t||!t.isConnected)return 0;const l=window.getComputedStyle(t);if(l.display==="none"||l.visibility==="hidden")return 0;let m=t.getBoundingClientRect();if(m.width<=0||m.height<=0){const S=t.closest('[class*="toBottomSlot"]');S instanceof Element&&(m=S.getBoundingClientRect())}const k=m.width>0?Math.ceil(f.right-m.left+oo):0;return k>0?k:80}function No(o){const f=o.createElement;class t extends o.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?null:this.props.children}}function l({controller:m,t:k}){const S=o.useSyncExternalStore(m.subscribe,()=>m.get().petRoster!=="none"&&m.isFacetActive()),O=o.useSyncExternalStore(m.subscribe,()=>m.get().petRoster),oe=o.useSyncExternalStore(m.subscribe,()=>m.getColorScheme()),ce=o.useSyncExternalStore(m.subscribe,()=>m.get().accent),se=o.useSyncExternalStore(m.subscribe,()=>m.getResolvedPalette()),[G,Q]=o.useState({state:"idle",camp:"deepseek"}),$=o.useRef(null),ie=o.useRef(null),M=o.useRef(null),Se=o.useRef(null),mt=o.useRef(!1),me=o.useRef({roster:O,camp:"deepseek"});me.current.roster=O;const J=se==="facet-charcoal"||se==="facet-alabaster"?"warm":"default",de=G.state,Ce=G.camp,he=de==="thinking"||de==="tool"||de==="streaming"||de==="waiting",be=de==="error",lt=de==="thinking"?3:de==="tool"?2:1;return o.useEffect(()=>{if(!S)return;const Je=$.current,we=ie.current;if(!Je||!we||typeof no.default?.mountDualMascotStage!="function")return;const Ze=Je.closest('[data-conversation-region="chat"]');if(Ze?.getAttribute("data-conversation-variant")==="embedded")return;let Ye=!1,Pt=0,jt=0,Ht=0,qa=null,Xa=[],Da="",ja="",la="",ae="",At=null,Be=-1,et=-1,ca=-1;const zt=(...Ne)=>{if(!ze)return;const _e=Ne.filter(Boolean);for(const ht of Xa)_e.includes(ht)||ze.unobserve(ht);for(const ht of _e)Xa.includes(ht)||ze.observe(ht);Xa=_e},lr=()=>{if(Pt=0,Ye||!Je.isConnected)return{leftReserve:0,rightReserve:0,toBottomReserve:0};const Ne=Ze?.querySelector("[data-composer-card]"),_e=Ne?.closest("[data-composer-seat]"),ht=Je.offsetParent,ka=Ze?.getAttribute("data-content-phase")==="settling",ft=!Ne||window.getComputedStyle(Ne).visibility==="hidden";if(!Ne||!ht||ka||ft)return zt(_e,Ne),Da!=="hidden"&&(Da="hidden",Je.style.visibility="hidden"),{leftReserve:0,rightReserve:0,toBottomReserve:0};const qt=Ne.getBoundingClientRect();if(qt.width<120||qt.height<24)return zt(_e,Ne),Da!=="hidden"&&(Da="hidden",Je.style.visibility="hidden"),{leftReserve:0,rightReserve:0,toBottomReserve:0};const Wa=ht.getBoundingClientRect(),tn=To(_e,Ne,qt),wr=tn.top!==null,rr=wr?Math.min(qt.top,tn.top):qt.top,le=lo(Ze,qt,rr);zt(_e,Ne,le.rowEl,...tn.elements);const ct=me.current.roster==="crab"?176:248,We=qt.width-le.leftReserve-le.rightReserve;let Mt=rr,ma=wr,La=0,Fa=0;le.rowEl&&(wr&&le.rowTop!==null&&rr-le.rowTop<64&&We<ct||le.hasRightOptions&&We<ct||!le.hasRightOptions&&le.leftReserve>0&&qt.width-le.leftReserve<ct?(Mt=Math.min(Mt,le.rowTop),ma=!0):(La=le.leftReserve,Fa=le.rightReserve));const pa=`${(qt.left-Wa.left).toFixed(1)}px`,Ia=`${(Mt-Wa.top).toFixed(1)}px`,Br=`${qt.width.toFixed(1)}px`;Da!=="visible"&&(Da="visible",Je.style.visibility="visible"),pa!==ja&&(ja=pa,Je.style.left=pa),Ia!==la&&(la=Ia,Je.style.top=Ia),Br!==ae&&(ae=Br,Je.style.width=Br),ma!==At&&(At=ma,Je.toggleAttribute("data-facet-above-queue",ma));const ha=Po(Ze,qt);return M.current&&(La!==Be||Fa!==et||ha!==ca)&&(Be=La,et=Fa,ca=ha,M.current.setState?.({leftReserveWidth:La,rightReserveWidth:Fa,toBottomReserveWidth:ha})),{leftReserve:La,rightReserve:Fa,toBottomReserve:ha}},Ot=()=>{!Ye&&!Pt&&(Pt=window.requestAnimationFrame(lr))};Se.current=Ot;const ze=typeof ResizeObserver=="function"?new ResizeObserver(Ot):null;Ze&&ze?.observe(Ze);const it=lr(),Sa=no.default.mountDualMascotStage(we,{mascot:me.current.roster||"quad",camp:me.current.camp||"deepseek",streaming:!1,hasError:!1,leftReserveWidth:it.leftReserve,rightReserveWidth:it.rightReserve,toBottomReserveWidth:it.toBottomReserve});M.current=Sa,Ot(),jt=window.requestAnimationFrame(()=>{Ht=window.requestAnimationFrame(()=>{jt=0,Ht=0,Je.removeAttribute("data-facet-pet-arming")})});const Ua=()=>{if(Ze?.getAttribute("data-content-phase")!=="hero"&&ca<=0&&!Ze?.querySelector('[class*="toBottomSlot"] > button'))return;Ot()},Ba=()=>{const Ne=Ze?.querySelector("[data-conversation-scroll]")||null;Ne!==qa&&(qa?.removeEventListener("scroll",Ua),qa=Ne,qa?.addEventListener("scroll",Ua,{passive:!0}))};Ba();let St=null;Ze&&typeof MutationObserver=="function"&&(St=new MutationObserver(Ne=>{Ne.some(_e=>{const ht=_e.target instanceof Element?_e.target:_e.target?.parentElement;return!ht||!ht.closest(ei)&&!ht.closest("[data-chat-flow]")&&!(_e.type==="attributes"&&(_e.attributeName==="style"||_e.attributeName==="class")&&ht.closest("[data-composer-card]")&&!ht.hasAttribute("data-composer-card"))})&&(Ba(),Ot())}),St.observe(Ze,{attributes:!0,attributeFilter:["data-content-phase","hidden","style","class"],childList:!0,subtree:!0}));const U=Ne=>{const _e=Ne.target instanceof Element?Ne.target:Ne.target?.parentElement;(!_e||!_e.closest(ei)&&(!_e.closest("[data-composer-card]")||_e.hasAttribute("data-composer-card")))&&Ot()},pe=Ne=>{const _e=Ne.target;if(!(_e instanceof Element)||!_e.closest("[data-composer-card]"))return;const ht=typeof _e.value=="string"?_e.value:_e.textContent||"";M.current?.onUserType?.(ht)},Oe=Ne=>{if(Ne.key!=="Enter"||Ne.shiftKey||Ne.metaKey||Ne.ctrlKey||Ne.altKey||Ne.isComposing)return;const _e=Ne.target;if(!(_e instanceof Element)||!_e.closest("[data-composer-card]"))return;const ht=(typeof _e.value=="string"?_e.value:_e.textContent||"").trim();if(ht)if(ht.startsWith("/")){const ka=ht.slice(1).split(/\s+/)[0];M.current?.notify?.("slash-cmd",{cmd:ka})}else M.current?.notify?.("send")};Ze?.addEventListener("input",pe,!0),Ze?.addEventListener("keydown",Oe,!0),window.addEventListener("resize",Ot,{passive:!0}),Ze?.addEventListener("transitionend",U,!0);const Ft=Ne=>{const _e=Ne?.sessionId;if(_e==null||_e==="")return!0;const ht=Ze?.getAttribute("data-conversation-session");return!ht||_e===ht},ot=[pi("pet-session",Ne=>{!Ne||!Ft(Ne)||Q(_e=>_e.state===Ne.state&&_e.camp===Ne.camp?_e:{state:Ne.state||"idle",camp:Ne.camp||"deepseek"})}),pi("ripple",Ne=>{const _e=M.current;if(!_e||!we.isConnected)return;const ht=Number(Ne?.x);if(!Number.isFinite(ht))return;const ka=we.getBoundingClientRect();_e.notify("ripple",{x:ht-ka.left})}),pi("composer-rim",Ne=>{M.current?.setRimLight?.(Ne||null)}),pi("model-shift",Ne=>{Ft(Ne)&&M.current?.notify?.("model-shift")})];return()=>{Ye=!0,Pt&&window.cancelAnimationFrame(Pt),jt&&window.cancelAnimationFrame(jt),Ht&&window.cancelAnimationFrame(Ht),ze?.disconnect(),St?.disconnect(),qa?.removeEventListener("scroll",Ua),Ze?.removeEventListener("input",pe,!0),Ze?.removeEventListener("keydown",Oe,!0),Ze?.removeEventListener("transitionend",U,!0),window.removeEventListener("resize",Ot),ot.forEach(Ne=>Ne()),Se.current=null,M.current=null,Sa?.dispose?.()}},[S]),o.useEffect(()=>{const Je=M.current;Je&&(Je.setState({mascot:O||"quad",camp:Ce||"deepseek",streaming:he,streamTier:lt,hasError:be}),Se.current?.(),mt.current&&!he&&Je.notify("streamDone",{error:be}),mt.current=he)},[O,Ce,he,lt,be]),o.useEffect(()=>{M.current?.refreshTheme?.()},[oe,ce,J]),_useStyle(o,"pet-stage",wl),S?f("div",{ref:$,className:"facet-pet-overlay","data-facet-pet-overlay":"1","data-facet-pet-arming":"1","data-state":de},f("div",{ref:ie,className:"facet-mascot-stage ag-cs-dual-stage","data-facet-scheme":oe,"data-facet-accent":ce,"data-facet-palette":J,"aria-label":k("pet.roster")})):null}return function({controller:m,t:k}){return f(t,null,f(l,{controller:m,t:k}))}}function xl(o){const f=o.createElement;class t extends o.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?null:this.props.children}}function l({useSession:m,useChat:k,ctx:S,sessionId:O}){const oe=m(yl)??"idle",ce=k(oe==="running"?so:io),se=oe==="running"?ce??"waiting":oe,[G,Q]=o.useState("deepseek");return o.useEffect(()=>{const $=S?.get?.("modelDirectories");if(!$||O===void 0){Q("deepseek");return}let ie;try{ie=$.directoryFor(O)}catch{Q("deepseek");return}let M=null;const Se=()=>{let me=null;try{me=ie.store.getSnapshot(),Q(Bo(me))}catch{Q("deepseek")}const J=me?.current,de=J?`${J.provider??""}:${J.model??""}`:null;M!==null&&de!==null&&de!==M&&Qs("model-shift",{modelId:J?.model??J?.id,sessionId:O}),M=de};Se();const mt=ie.store.subscribe(Se);return()=>{typeof mt=="function"&&mt()}},[S,O]),o.useEffect(()=>{Qs("pet-session",{sessionId:O,state:se,camp:G})},[O,se,G]),o.useEffect(()=>()=>{Qs("pet-session",{sessionId:O,state:"idle",camp:"deepseek"})},[O]),null}return function({controller:m,ctx:k,sessionId:S,useSession:O,useChat:oe}){if(o.useSyncExternalStore(m.subscribe,()=>m.get().petRoster==="none")||typeof O!="function")return null;const ce=typeof oe=="function";return f(t,{key:`${S??""}:${ce}`},f(l,{useSession:O,useChat:ce?oe:io,ctx:k,sessionId:S}))}}var fi=ci(Ai(),1),Lo=1600,Ii=1200,co=480,uo=1e3/30,Yl=1e9,Ni=fi.default.RIPPLE.cellWidth,Li=fi.default.RIPPLE.cellHeight,Mo=[".facet-hero-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;contain:strict;isolation:isolate}",".facet-hero-glow{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:0}",".facet-hero-canvas{position:relative;display:block;pointer-events:none;z-index:1}",".facet-hero-bg>.facet-hero-glow,.facet-hero-bg>.facet-hero-canvas{transition:filter 180ms ease}",'.facet-hero-bg[data-facet-workspace-field][data-facet-field-mode="static"]::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:#fff;opacity:0;transition:opacity 180ms ease}','html[data-ag-prism-bright="bright"] .facet-hero-bg>.facet-hero-glow,html[data-ag-prism-bright="bright"] .facet-hero-bg>.facet-hero-canvas,html[data-ag-prism-bright="bright"] [data-conversation-region="chat"]::before,html[data-ag-prism-bright="bright"] [data-conversation-region="chat"]::after{filter:brightness(1.16)}','html[data-ag-prism-bright="high"] .facet-hero-bg>.facet-hero-glow,html[data-ag-prism-bright="high"] .facet-hero-bg>.facet-hero-canvas,html[data-ag-prism-bright="high"] [data-conversation-region="chat"]::before,html[data-ag-prism-bright="high"] [data-conversation-region="chat"]::after{filter:brightness(1.32)}','html[data-ag-prism-bright="bright"] .facet-hero-bg[data-facet-workspace-field][data-facet-field-mode="static"]::after{opacity:.06}','html[data-ag-prism-bright="high"] .facet-hero-bg[data-facet-workspace-field][data-facet-field-mode="static"]::after{opacity:.13}','@media (prefers-reduced-motion:reduce){.facet-hero-bg[data-facet-workspace-field][data-facet-field-mode="static"]::after,.facet-hero-bg>.facet-hero-glow,.facet-hero-bg>.facet-hero-canvas{transition:none}}','[data-phase="active"]> .facet-hero-bg,[data-phase="settling"]> .facet-hero-bg{z-index:0}','[data-phase="active"]:has(> .facet-hero-bg)> :not(.facet-hero-bg),[data-phase="settling"]:has(> .facet-hero-bg)> :not(.facet-hero-bg){position:relative}','[data-phase="active"]:has(> .facet-hero-bg) [data-slot="conversation.header"]> *,[data-phase="settling"]:has(> .facet-hero-bg) [data-slot="conversation.header"]> *{position:relative}','[data-phase="active"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="active"] [data-composer-seat][data-conversation-region="composer"],[data-phase="settling"]:has(> .facet-hero-bg) [data-conversation-region="chat"][data-content-phase="settling"] [data-composer-seat][data-conversation-region="composer"]{background:transparent}',"@media (prefers-reduced-transparency:reduce){.facet-hero-bg{opacity:.72}}"].join(""),Mi=(o,f,t)=>Math.max(f,Math.min(t,o));function kl(o,f){return f==="cobalt"||f==="iris"||f==="amber"||f==="mono"?f:o==="facet-charcoal"||o==="facet-alabaster"?"warm":"cobalt"}function $i(o,f,t){const l=t!=="light",m=kl(o,f);let k=l?[146,148,156]:[85,102,130],S=l?[214,218,228]:[37,99,235];o==="facet-charcoal"?(k=[180,174,162],S=[217,119,87]):o==="facet-alabaster"&&(k=[102,92,78],S=[194,89,52]),m==="cobalt"?S=l?[102,157,246]:[37,99,235]:f==="iris"?S=l?[174,58,73]:[118,26,38]:f==="amber"?S=l?[242,184,75]:[217,119,6]:f==="mono"&&(S=l?[203,213,225]:[51,65,85]);let O="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";try{const oe=(document.body?window.getComputedStyle(document.body):null)?.getPropertyValue("--ds-font-family-code")?.trim();oe&&(O=oe)}catch{}return{ink:k,wave:S,dark:l,spectrum:m,fontFamily:O}}const po=new WeakMap;function $o(o){let f=po.get(o);return f||(f={owner:null,locals:new Set},po.set(o,f)),f}function Fl(o,f){const t=$o(o.ownerDocument),l={...f};let m=null,k=!1;const S=()=>{try{k||(t.owner?.claimed?m&&(m.dispose(),m=null):!m&&o.isConnected&&(m=b(o,l)))}catch(__flErr){try{m?.dispose()}catch{}m=null;try{console.warn("[prism-ledger] local wave field error:",__flErr)}catch{}}},O=()=>m,oe={dispose(){k=!0,t.locals.delete(S),m?.dispose(),m=null,t.owner?.wake()},updateTheme(ce,se,G,Q){l.palette=ce,l.accent=se,l.scheme=G,m?.updateTheme(ce,se,G,Q)},refreshCalmZones(){(m||t.owner?.driver)?.refreshCalmZones()},setMotionPaused(ce){(m||t.owner?.driver)?.setMotionPaused?.(ce)}};for(const ce of["onPointerEnter","onPointerMove","onPointerLeave","onPointerDown","onInteraction"])oe[ce]=(...se)=>O()?.[ce](...se);return t.locals.add(S),t.owner?.wake(),S(),oe}function El(o){const f=o.defaultView,t=f?.navigator?.windowControlsOverlay;if(!t||!o.documentElement.hasAttribute("data-windows-titlebar"))return null;const l=f.matchMedia("(prefers-reduced-transparency: reduce), (forced-colors: active)"),m="data-facet-caption-probe",k=':scope > span:empty:not([class]):not([id])[style*="--dsw-specific-sidebar-fill"][style*="--dsw-alias-label-primary"]',S=Q=>Q?.localName==="span"&&Q.style.length===5&&Q.style.position==="fixed"&&Q.style.visibility==="hidden"&&Q.style.pointerEvents==="none"&&Q.style.backgroundColor==="var(--dsw-specific-sidebar-fill)"&&Q.style.color==="var(--dsw-alias-label-primary)";let O=null,oe=null;const ce=()=>{O?.removeAttribute(m),oe?.remove(),O=oe=null},se=()=>{const Q=t.visible&&!l.matches?Array.from(o.body.querySelectorAll(k)).filter(S):[],$=Q.length===1?Q[0]:null;$!==O&&(ce(),$&&(O=$,$.setAttribute(m,""),oe=o.createElement("style"),oe.textContent="html[data-windows-titlebar] body>span["+m+"]{--dsw-specific-sidebar-fill:transparent}",o.head.append(oe)))},G=new MutationObserver(Q=>{for(const $ of Q)for(const ie of[...$.addedNodes,...$.removedNodes])if(ie===O||S(ie)){se();return}});return G.observe(o.body,{childList:!0}),l.addEventListener("change",se),t.addEventListener("geometrychange",se),se(),()=>{G.disconnect(),l.removeEventListener("change",se),t.removeEventListener("geometrychange",se),ce()}}function Oo(o){return["left","top","right"].map(f=>{const t=o.createElement("div");return t.className="facet-workspace-glass",t.dataset.facetGlassPart=f,t.setAttribute("aria-hidden","true"),t})}function Al(o,f){const t=o.ownerDocument,l=o.closest("[data-shell-overlay]"),m=l?.parentElement,k=m?.querySelector(":scope > [data-rightbar-col]"),S=k?.previousElementSibling,O=S?.previousElementSibling,oe=S?.firstElementChild;if(!m||!O||!oe||!m.querySelector(":scope > [data-shell-bottom]"))return()=>{};const ce=$o(t);if(ce.owner)return()=>{};Kn();let se=!1,G=0,Q="",$="",ie="",M="",Se="",mt=0,me=-1,J=-1,de=-1,Ce=null,he=!1,be=!1,lt=!1,Je=null;const we={claimed:!1,driver:null,wake:()=>{!se&&!G&&(G=requestAnimationFrame(()=>{G=0,Ht()}))}},Ze=()=>ce.locals.forEach(ze=>ze());function Ye(){if(S.querySelector("[data-global-panel]"))return null;const ze=Array.from(S.querySelectorAll('[data-conversation-region="chat"]')).find(Sa=>!Sa.closest('[hidden],[aria-hidden="true"],[data-rightbar-col]'));if(ze)return{chat:ze,phase:ze.dataset.contentPhase||ze.closest("[data-phase]")?.dataset.phase};const it=S.querySelector('[data-facet-scene], [data-phase="hero"]:not([contenteditable]):not(textarea):not(input)');return it&&!it.closest('[hidden],[aria-hidden="true"]')?{chat:null,phase:it.dataset.facetScene||it.dataset.phase}:null}function Pt(){if(!be||!we.driver)return;const ze=m.getBoundingClientRect(),it=S.getBoundingClientRect();if(!ze.width||!ze.height)return;const Sa=Math.max(0,it.left-ze.left),Ua=Math.max(0,it.top-ze.top),Ba=Math.max(0,it.width),St=Math.max(0,it.height);(me!==ze.width||J!==Sa||de!==Ua)&&(mt=parseFloat(getComputedStyle(S).borderTopLeftRadius)||0,me=ze.width,J=Sa,de=Ua);const U=ht=>Math.round(ht*100)/100,pe=U(Math.min(Ba/2,St/2,mt)),Oe=U(Sa+pe),Ft=U(Sa+Ba),ot=U(Ua),Ne=we.driver.field.style;we.driver.refreshCalmZones(),Oe!==$&&($=Oe,Ne.setProperty("--facet-cut-left",Oe+"px")),Ft!==ie&&(ie=Ft,Ne.setProperty("--facet-cut-right",Ft+"px")),ot!==M&&(M=ot,Ne.setProperty("--facet-cut-top",ot+"px"));const _e=pe>0?'path(evenodd,"M0 0H'+Oe+"V"+U(ze.height)+"H0Z M"+Oe+" "+ot+"V"+U(Ua+St)+"H"+U(Sa)+"V"+U(Ua+pe)+"A"+pe+" "+pe+" 0 0 1 "+Oe+" "+ot+'Z")':"none";_e!==Se&&(Se=_e,Ne.setProperty("--facet-cut-notch",_e))}function jt(){be&&(be=!1,m.removeAttribute("data-facet-workspace"),O.removeAttribute("data-facet-shell-region"),S.removeAttribute("data-facet-shell-region"),we.driver?.dispose(),we.driver=null,$="",ie="",M="",Se="",me=-1,Q="",Je?.(),Je=null)}function Ht(){try{if(se)return;const ze=f.get(),it=f.getResolvedPalette(),Sa=ze.glass!=="off"&&ms.some(Ft=>Ft.id===it),Ua=Ye();Ce=Ua?.chat||null,Sa!==we.claimed&&(we.claimed=Sa,Sa&&Ze());const Ba=he,St=!!(Ua?.phase==="hero"?ze.heroSweep:ze.convBg);if(he=!!(Ua?.phase==="hero"&&St),!Sa){jt(),Ze();return}be&&lt!==St&&jt();const U=ze.accent,pe=f.getColorScheme(),Oe=[it,U,pe].join(":");if(be)Q!==Oe&&we.driver.updateTheme(it,U,pe,!!Q);else{let Ft;if(St)Ft=b(o,{palette:it,accent:U,scheme:pe,mount:m,scene:()=>Ce,homeOptics:()=>he});else{const ot=t.createElement("div");ot.className="facet-hero-bg",ot.dataset.facetWorkspaceField="",ot.setAttribute("aria-hidden","true"),ot.append(...Oo(t)),m.append(ot),Ft={field:ot,dispose:()=>ot.remove(),refreshCalmZones:()=>{},updateTheme:()=>{}}}if(lt=St,Ft.field&&(Ft.field.dataset.facetFieldMode=St?"animated":"static"),!Ft.field){we.claimed=!1,Ze();return}we.driver=Ft,be=!0,O.dataset.facetShellRegion="left",S.dataset.facetShellRegion="center",m.dataset.facetWorkspace="",Je=El(t),Pt()}we.driver.field.toggleAttribute("data-facet-home-optics",he),Q&&Ba!==he&&we.driver.refreshScene?.(),Q=Oe}catch(__bgErr){try{if(be)jt()}catch{}try{for(const __el of m.querySelectorAll(":scope > [data-facet-workspace-field]")){if(!we.driver||__el!==we.driver.field){try{__el.remove()}catch{}}}}catch{}try{if(we.driver){try{we.driver.dispose()}catch{}we.driver=null}}catch{}we.claimed=!1,we.__bgFail=!0,be=!1,lt=!1;m.removeAttribute("data-facet-workspace"),O.removeAttribute("data-facet-shell-region"),S.removeAttribute("data-facet-shell-region");try{Ze()}catch{}try{const __nw=performance.now();if(__nw-(we.__lastBgRetry||0)>3000){we.__lastBgRetry=__nw,we.wake()}}catch{}try{console.warn("[prism-ledger] workspace wave field error recovered:",__bgErr)}catch{}}}const la=[["pointerenter",ze=>we.driver?.onPointerEnter?.(ze.clientX,ze.clientY)],["pointermove",ze=>we.driver?.onPointerMove?.(ze.clientX,ze.clientY)],["pointerleave",()=>we.driver?.onPointerLeave?.()],["pointerdown",ze=>{we.driver?.onPointerDown&&(ze.button!==0||ze.target?.closest?.(Fn+", [data-window-drag], [data-dockkit-divider]")?we.driver.onInteraction():we.driver.onPointerDown(ze.clientX,ze.clientY))}]];la.forEach(([ze,it])=>m.addEventListener(ze,it,{passive:!0}));let et=0,ca=0,ptRaf=0;const PtSoon=()=>{!se&&!ptRaf&&(ptRaf=requestAnimationFrame(()=>{ptRaf=0,Pt()}))};const ae=new ResizeObserver(PtSoon);ae.observe(m),ae.observe(S),ae.observe(O),ae.observe(k);const At=new MutationObserver(we.wake);At.observe(S,{childList:!0}),oe!==S&&At.observe(oe,{childList:!0});const Be=new MutationObserver(we.wake);Be.observe(S,{attributes:!0,subtree:!0,attributeFilter:["data-phase","data-content-phase","data-global-panel","data-facet-scene","hidden"]});const zt=()=>{et=0,!se&&(we.driver?.refreshCalmZones?.(),performance.now()<ca&&(et=requestAnimationFrame(zt)))},lr=new MutationObserver(()=>{se||!S.querySelector("[data-session-panel-moving]")||(ca=performance.now()+260,et||(et=requestAnimationFrame(zt)))});lr.observe(S,{attributes:!0,subtree:!0,attributeFilter:["data-session-panel-moving"]}),t.defaultView.addEventListener("resize",PtSoon,{passive:!0}),ce.owner=we;const Ot=f.subscribe(we.wake);return Ht(),()=>{se=!0,G&&cancelAnimationFrame(G),et&&cancelAnimationFrame(et),ptRaf&&cancelAnimationFrame(ptRaf),Ot(),At.disconnect(),Be.disconnect(),lr.disconnect(),ae.disconnect(),la.forEach(([ze,it])=>m.removeEventListener(ze,it)),jt(),t.defaultView.removeEventListener("resize",PtSoon),ce.owner=null,Ze()}}function c(o){return function({controller:t}){const l=o.useRef(null);return o.useLayoutEffect(()=>l.current?Al(l.current,t):void 0,[t]),_useStyle(o,"hero-bg",Mo),o.createElement("span",{ref:l,hidden:!0,"aria-hidden":!0})}}function b(o,f){const t=o.ownerDocument||document,l=t.defaultView||window,m=f.mount||o.closest('[data-phase="hero"],[data-phase="active"],[data-phase="settling"]');if(!m)return{dispose(){},updateTheme(){},refreshCalmZones(){},onPointerEnter(){},onPointerMove(){},onPointerLeave(){},onInteraction(){},onPointerDown(){}};const k=t.createElement("div");k.className="facet-hero-bg",k.setAttribute("aria-hidden","true");const S=t.createElement("canvas");S.className="facet-hero-glow",S.setAttribute("aria-hidden","true");const O=t.createElement("canvas");O.className="facet-hero-canvas",O.setAttribute("aria-hidden","true"),k.appendChild(S),k.appendChild(O),f.mount?(k.dataset.facetWorkspaceField="",k.append(...Oo(t)),m.append(k)):m.prepend(k);let oe=!1,ce=!0,se=!1,G=!!t.documentElement?.hasAttribute?.("data-ag-pp-open"),mp=!1,scrUntil=0,scrT=0,rszT=0,rszLast=0,dprM=1,emaDt=16.7,slowN=0,dprDropAt=0,dprDirty=!1,Q="",$="",ie="",M=f.palette,Se=f.accent,mt=f.scheme,me=$i(M,Se,mt),J=0,de=0,Ce=0,he=0,be=1,lt=.86,Je=null,we=null,Ze=null,Ye=0,Pt=performance.now(),jt=Pt,Ht=Pt,qa=0,Xa=Pt,Da=0,ja=Pt,la=!1,ae=!0,At=Pt,Be=null,et=null,ca=0,zt=0,lr=0,Ot=null,ze=0;const it={x:0,y:0,active:!1,f:0},Sa={x:0,y:0,radius:230,strength:0,active:!1},Ua={reach:.47,strength:1},Ba={ink:me.ink,wave:me.wave,dark:me.dark,fontFamily:me.fontFamily,spectrum:me.spectrum,ambientIntensity:1,prismStrength:1,aura:Sa,auraPhase:0,alphaScale:1,nebulaLiftScale:1,auraLiftScale:1},St={dark:me.dark,still:!1,strength:1,reach:.47,ambientIntensity:1,spectrum:me.spectrum},U=typeof l.matchMedia=="function"?l.matchMedia("(prefers-reduced-motion: reduce)"):null,pe=()=>!!U?.matches;function Oe(Ue,Nt){const Ct=Ue?"true":"false",Dt=we?.mode||"none";Ct!==Q&&(Q=Ct,O.setAttribute("data-running",Ct)),Nt!==$&&($=Nt,O.setAttribute("data-phase",Nt)),Dt!==ie&&(ie=Dt,O.setAttribute("data-facet-hero-gl",Dt))}function Ft(){const Ue=l.devicePixelRatio||1;return Math.min(Ue,2)}function ot(){const Ue=l.devicePixelRatio||1;return fi.default.resolveHorizonDpr(Ue,.86*dprM)}function Ne(){if(!we||typeof we.setCalmZones!="function")return;const Ue=O.getBoundingClientRect();if(!Ue||Ue.width<=0||Ue.height<=0)return;Ot=Ue,ze=performance.now();const Nt=[],Ct=f.mount?f.scene():k.closest(".facet-hero-stage")||k.closest('[data-conversation-region="chat"]')||k.parentElement?.querySelector?.('[data-conversation-region="chat"]');if(Ct){const Dt=Ct.querySelector(".facet-heatmap-card");if(Dt){const ya=Dt.getBoundingClientRect();ya.width>0&&ya.height>0&&Nt.push({x:ya.left-Ue.left-18,y:ya.top-Ue.top-14,w:ya.width+36,h:ya.height+28,alpha:.28,feather:38})}const ia=Ct.querySelector('[data-composer-seat] :has(> [data-slot="conversation.composer.bar"]) > :first-child:not([data-slot="conversation.composer.bar"])'),Ta=ia?.firstElementChild||ia;if(Ta&&!Ta.hasAttribute("data-composer-card")){const ya=Ta.getBoundingClientRect();ya.width>0&&ya.height>0&&ya.height<180&&Nt.push({x:ya.left-Ue.left-28,y:ya.top-Ue.top-12,w:ya.width+56,h:ya.height+24,alpha:.42,feather:36})}}we.setCalmZones(Nt)}function _e(){if(!(Ze&&!Ze.isContextLost?.())){try{Ze?.dispose?.(!1)}catch{}Ze=fi.default.mountBrandHorizonGlow(S,{width:Math.max(1,J),height:Math.max(1,de),dpr:lt,reach:.47,spectrum:me.spectrum})}}function ht(Ue=!1){if(oe)return;const Nt=k.parentElement||k,Ct=Math.max(0,Math.round(Nt.clientWidth||k.clientWidth||0)),Dt=Math.max(0,Math.round(Nt.clientHeight||k.clientHeight||0));if(Ct<=0||Dt<=0)return;const ia=Ft(),Ta=ot(),ya=Math.max(1,Math.ceil(Ct/Ni)),d=Math.max(1,Math.ceil(Dt/Li)),w=Ct!==J||Dt!==de||ia!==be||ya!==Ce||d!==he;if(J=Ct,de=Dt,be=ia,lt=Ta,_e(),Ze?.resize?.(J,de,lt),!we||we.isContextLost?.()||w){Ce=ya,he=d;const R=Math.max(1,Math.round(Ce*Ni*be)),u=Math.max(1,Math.round(he*Li*be));O.width=R,O.height=u,O.style.width=`${Ce*Ni}px`,O.style.height=`${he*Li}px`,Je=fi.default.createWaveField(Ce,he);if(we&&!we.isContextLost?.()&&typeof we.resize=="function"&&we.mode!=="none")we.resize(Ce,he,Je,be);else{try{we?.dispose?.(!1)}catch{}we=fi.default.createGlyphField(O,Ce,he,Je,{})}Ue&&!pe()&&(At=performance.now(),we?.triggerTideSwell?.())}Ot=null,Ne(),ae=!0,Ze?.invalidate?.(),we?.invalidate?.()}const spAct=()=>t.documentElement?.getAttribute?.("data-dsh-prism-splash")==="1";function isYield(){const de_=t.documentElement;return mp||de_?.getAttribute?.("data-facet-mascot-drag")==="1"||de_?.getAttribute?.("data-facet-resizing")==="1"||spAct()||performance.now()<scrUntil}function ka(){return!oe&&!t.hidden&&ce&&!se&&!G&&!isYield()&&!pe()}function ft(Ue){const Nt=it.active&&it.f>.005&&!pe();return Sa.x=Nt?it.x:0,Sa.y=Nt?it.y:0,Sa.radius=230,Sa.strength=Nt?it.f:0,Sa.active=Nt,Ba.ink=me.ink,Ba.wave=me.wave,Ba.dark=me.dark,Ba.fontFamily=me.fontFamily,Ba.spectrum=me.spectrum,Ba.prismStrength=me.spectrum==="mono"?.55:1,Ba.aura=Sa,Ba.auraPhase=Ue*6e-4,Ba}function qt(Ue="idle"){Ye!==0&&(l.cancelAnimationFrame(Ye),Ye=0),la=!0,Oe(!1,Ue)}function Wa(Ue,Nt=!1){if(oe||t.hidden||J<=0||de<=0)return!1;const Ct=Nt?0:la?Math.min(16,Math.max(0,Ue-Ht)):Mi(Ue-Ht,0,50);Ht=Ue,la=!1,ja+=Ct,Je&&!Nt&&Je.advance(Mi(Ct/1e3,0,.05),12);const Dt=At>0?Ue-At:-1,ia=!Nt&&Dt>=0&&Dt<co;if(At>0&&!ia)At=0,Ua.reach=.47,Ua.strength=1,ae=!0;else if(ia){const ya=1-Math.pow(1-Mi(Dt/co,0,1),2.2);Ua.reach=+(.2+.27*ya).toFixed(4),Ua.strength=+(.32+.68*ya).toFixed(4)}if(!Nt&&it.active&&ca>0){const ya=Math.max(0,Ue-ca);if(ya>=Ii)it.active=!1,it.f=0,ae=!0;else{const d=ya<=750?1:(Ii-ya)/450,w=d*d*(3-2*d),R=zt&&Ue-zt<180?Mi((Ue-zt)/180,.12,1):1;it.f=w*R}}else Nt&&(it.active=!1,it.f=0);const Ta=ft(ja);return St.dark=Ta.dark,St.still=Nt,St.strength=ia?Ua.strength:1,St.reach=Ua.reach,St.ambientIntensity=1,St.spectrum=me.spectrum,Ze?.draw?.(ja,St),we?.draw?.(ja,Ta,Nt),qa=Ue,ae=!1,!0}function tn(Ue){const Nt=!!(Je?.active?.()||we?.busy?.()),Ct=it.active&&ca>0&&Ue-ca<Ii,Dt=Ue-Pt<Lo,ia=At>0&&Ue-At<co;return Nt||Ct||Dt||ia}function wr(Ue){if(Ye=0,!ka()){qt(pe()?"static":"idle"),pe()&&!t.hidden&&ce&&Wa(Ue,!0);return}const rawDt=Ue-Xa,Nt=Mi(rawDt,0,50);Xa=Ue;const Ct=tn(Ue);if(!Ct&&Ue-jt>=Yl){qt("idle");return}const is2d=we?.mode==="2d"||Ze?.mode==="2d",tMs=Ct?1e3/60:is2d?50:uo;if(!ae&&qa>0){if(Da+=Nt,Da<tMs-1.5){Ye=l.requestAnimationFrame(wr);return}Da=Math.max(0,Math.min(Nt,Da-tMs))}else Da=0;if(Ct&&!ae&&rawDt>0&&rawDt<120){emaDt=emaDt*.9+rawDt*.1;if(emaDt>36){++slowN>=25&&dprM>.8&&(dprM=.78,dprDropAt=Ue,dprDirty=!0,slowN=0)}else{slowN=0;dprM<1&&Ue-dprDropAt>15e3&&emaDt<22&&(dprM=1,dprDirty=!0)}}else if(!Ct&&dprDirty){dprDirty=!1;const Nt_=ot();Nt_!==lt&&(lt=Nt_,Ze?.resize?.(J,de,lt),Ze?.invalidate?.())}Wa(Ue,!1),Oe(!0,Ct?"active":"ambient"),Ye=l.requestAnimationFrame(wr)}function rr(Ue=!1){if(!oe){if(!ka()){pe()&&!t.hidden&&ce?(Wa(performance.now(),!0),Oe(!1,"static")):qt("idle");return}if(Ue){Ye!==0&&(l.cancelAnimationFrame(Ye),Ye=0),ae=!0;const Nt=performance.now();Xa=Nt,Da=0,Wa(Nt,!1),Oe(!0,tn(Nt)?"active":"ambient"),Ye=l.requestAnimationFrame(wr);return}Ye===0&&(Ht=performance.now(),Xa=Ht,Da=0,Oe(!0,tn(Ht)?"active":"ambient"),Ye=l.requestAnimationFrame(wr))}}function le(Ue=performance.now()){jt=Ue}function ct(Ue){return(!Ot||Ue-ze>1200)&&(Ot=O.getBoundingClientRect(),ze=Ue),Ot}function We(Ue,Nt){if(oe||pe())return;const Ct=performance.now();if(le(Ct),Number.isFinite(Ue)&&Number.isFinite(Nt)){const Dt=ct(Ct);if(Dt&&Dt.width>0&&Dt.height>0){const ia=Ue-Dt.left,Ta=Nt-Dt.top;ia>=0&&Ta>=0&&ia<=Dt.width&&Ta<=Dt.height&&((!it.active||la)&&(zt=Ct),it.x=ia,it.y=Ta,it.active=!0,ca=Ct,Be=ia,et=Ta)}}rr()}function Mt(Ue,Nt){if(oe||pe()||!Je)return;const Ct=performance.now();le(Ct);const Dt=ct(Ct);if(!Dt||Dt.width<=0||Dt.height<=0)return;const ia=Ue-Dt.left,Ta=Nt-Dt.top;if(ia<0||Ta<0||ia>Dt.width||Ta>Dt.height){Be=et=null,lr=0,it.active&&(it.active=!1,ae=!0,rr());return}if(Be!==null&&et!==null){const ya=Math.hypot(ia-Be,Ta-et),d=Math.max(.004,(Ct-ca)/1e3),w=ya/d;if(w>=220){if(lr+=ya,lr>=42){lr=Math.min(20,lr-42);const R=Mi((w-220)/1800,.05,1);Je.skimmer(Math.floor(ia/Ni),Math.floor(Ta/Li),R)}}else lr*=.85}Be=ia,et=Ta,ca=Ct,(!it.active||la)&&(zt=Ct),it.x=ia,it.y=Ta,it.active=!0,la&&(Ht=Ct),rr()}function ma(){Be=et=null,lr=0,it.active&&(it.active=!1,ae=!0,rr())}function La(Ue,Nt){if(oe||pe()||!Je)return;const Ct=performance.now();le(Ct);const Dt=ct(Ct);if(!Dt||Dt.width<=0||Dt.height<=0)return;const ia=Ue-Dt.left,Ta=Nt-Dt.top;ia<0||Ta<0||ia>Dt.width||Ta>Dt.height||(la&&(Ht=Ct),Je.disturb(Math.floor(ia/Ni),Math.floor(Ta/Li)),we?.invalidate?.(),Qs("ripple",{x:Ue}),rr())}function Fa(){oe||pe()||(le(),rr())}function pa(){oe||le()}function Ia(){t.hidden||!ce||se||G||isYield()?qt("idle"):ka()?(le(),ht(!1),rr(!0)):pe()&&!t.hidden&&ce&&Wa(performance.now(),!0)}function Br(){se=!0,qt("idle")}function ha(){se=!1,Ia()}function fr(){pe()?(qt("static"),!t.hidden&&ce&&Wa(performance.now(),!0)):(le(),rr(!0))}function Mr(){oe||(me=$i(M,Se,mt),Ze?.invalidate?.(),we?.invalidate?.(),ae=!0,Ye===0&&Wa(performance.now(),pe()))}const onRsz=()=>{if(oe||spAct())return;const now=performance.now(),isDrag=t.documentElement?.getAttribute?.("data-facet-resizing")==="1";if(isDrag||now-rszLast<220){rszT&&l.clearTimeout(rszT),rszT=l.setTimeout(()=>{rszT=0,rszLast=performance.now(),!oe&&(ht(!1),ka()?rr(!0):!t.hidden&&ce&&Wa(performance.now(),!0))},110);return}rszLast=now,ht(!1),ka()?rr(!0):!t.hidden&&ce&&Wa(performance.now(),!0)},onScr=Ue=>{if(oe||f.homeOptics?.())return;const tg=Ue.target;if(!(tg instanceof Element&&tg.matches?.("[data-conversation-scroll]")||tg?.closest?.("[data-conversation-scroll]")))return;scrUntil=performance.now()+140,Ye!==0&&qt("idle"),scrT&&l.clearTimeout(scrT),scrT=l.setTimeout(()=>{scrT=0,!oe&&performance.now()>=scrUntil&&Ia()},150)},an=new ResizeObserver(onRsz),Hr=new IntersectionObserver(([Ue])=>{ce=Ue?.isIntersecting??!0,Ia()});an.observe(k),Hr.observe(k),t.addEventListener("visibilitychange",Ia),t.addEventListener("keydown",pa,{passive:!0}),m.addEventListener("scroll",onScr,{passive:!0,capture:!0}),l.addEventListener("blur",Br),l.addEventListener("focus",ha),U?.addEventListener?.("change",fr);const warmField=()=>{if(!oe&&!we&&!Ze&&spAct()){ht(!1);if(!pe()){Wa(performance.now(),!0)}}};l.addEventListener("dsh-prism-splash:warm",warmField);const onSpH=()=>{if(oe)return;if(!we||!Ze){ht(!0);if(!pe())Wa(performance.now(),true)}Ia()};;l.addEventListener("dsh-prism-splash:handoff",onSpH);const Gr=pi("menu-open",Ue=>{G=!!Ue,Ia()}),Zr=new MutationObserver(muts=>{if(oe)return;let th=!1,yd=!1,sw=!1;for(const mu of muts){const an_=mu.attributeName;an_==="data-dsh-prism-splash"?(yd=!0,sw=!0):an_==="data-facet-mascot-drag"||an_==="data-facet-resizing"?yd=!0:th=!0}th&&Mr(),sw&&!spAct()&&!we&&!Ze&&ht(!0),yd&&(!sw||!Ye)&&Ia()});return t.body&&Zr.observe(t.body,{attributes:!0,attributeFilter:["data-ds-dark-theme","style"]}),t.documentElement&&Zr.observe(t.documentElement,{attributes:!0,attributeFilter:["style","data-ds-theme-source","data-facet-mascot-drag","data-facet-resizing","data-dsh-prism-splash"]}),spAct()?Oe(!1,"idle"):(ht(!0),ka()?rr(!0):(Wa(performance.now(),!0),Oe(!1,pe()?"static":"idle"))),{field:k,onPointerEnter:We,onPointerMove:Mt,onPointerLeave:ma,onPointerDown:La,onInteraction:Fa,refreshCalmZones:Ne,setMotionPaused(Ue){const v=!!Ue;mp!==v&&(mp=v,Ia())},refreshScene(){if(!Ye&&!t.hidden&&ce&&!se&&!G&&!isYield()){const Ue=la;Ze?.invalidate?.(),Wa(performance.now(),pe()),la=Ue}},updateTheme(Ue,Nt,Ct,Dt){if(M=Ue,Se=Nt,mt=Ct,me=$i(M,Se,mt),Ze?.invalidate?.(),we?.invalidate?.(),ae=!0,Dt&&ka()){const ia=performance.now();Pt=ia,At=ia,le(ia),we?.triggerTideSwell?.(),rr(!0)}else Ye===0&&Wa(performance.now(),pe())},dispose(){oe=!0,rszT&&(l.clearTimeout(rszT),rszT=0),scrT&&(l.clearTimeout(scrT),scrT=0),Gr(),l.removeEventListener("dsh-prism-splash:warm",warmField),l.removeEventListener("dsh-prism-splash:handoff",onSpH),qt("idle"),an.disconnect(),Hr.disconnect(),Zr.disconnect(),t.removeEventListener("visibilitychange",Ia),t.removeEventListener("keydown",pa),m.removeEventListener("scroll",onScr,!0),l.removeEventListener("blur",Br),l.removeEventListener("focus",ha),U?.removeEventListener?.("change",fr);try{we?.dispose?.(!1)}catch{}try{Ze?.dispose?.(!1)}catch{}we=null,Ze=null,Je=null,k.remove()}}}function T(o){const f=o.createElement;return function({palette:t,accent:l,scheme:m,glass:k,handleRef:S}){const O=o.useRef(null),oe=o.useRef(null),ce=o.useRef(`${t}:${l}:${m}`);return o.useEffect(()=>{const se=O.current;if(!se)return;const G=Fl(se,{palette:t,accent:l,scheme:m});return oe.current=G,S&&(S.current=G),()=>{S&&S.current===G&&(S.current=null),oe.current=null,G.dispose()}},[]),o.useEffect(()=>{const se=oe.current;if(!se)return;const G=`${t}:${l}:${m}`,Q=ce.current!==G;ce.current=G;const $=requestAnimationFrame(()=>{se.updateTheme(t,l,m,Q)});return()=>cancelAnimationFrame($)},[t,l,m,k]),_useStyle(o,"hero-bg",Mo),f("div",{ref:O,style:{display:"contents"},"aria-hidden":!0})}}var L={warm:{dark:[[0,"rgba(255,246,238,.95)"],[.26,"#F6BD60"],[.54,"#F0A37E"],[.82,"#D97757"],[1,"rgba(217,119,87,0)"]],light:[[0,"#9A3412"],[.34,"#C25934"],[.68,"#D97757"],[.9,"#D97706"],[1,"rgba(217,119,6,0)"]]},cobalt:{dark:[[0,"rgba(240,249,255,.96)"],[.26,"#7CE2FF"],[.56,"#4285F4"],[.86,"#1B49B2"],[1,"rgba(27,73,178,0)"]],light:[[0,"#1D4ED8"],[.35,"#2563EB"],[.7,"#0284C7"],[.92,"#38BDF8"],[1,"rgba(56,189,248,0)"]]},iris:{dark:[[0,"rgba(250,226,230,.90)"],[.26,"#D4939D"],[.56,"#AE3A49"],[.86,"#741A27"],[1,"rgba(116,26,39,0)"]],light:[[0,"#5C0F1B"],[.36,"#7D1E2C"],[.7,"#9B2E3D"],[.92,"#B74151"],[1,"rgba(183,65,81,0)"]]},amber:{dark:[[0,"rgba(255,251,235,.95)"],[.26,"#FDE68A"],[.56,"#F2B84B"],[.86,"#D97706"],[1,"rgba(217,119,6,0)"]],light:[[0,"#92400E"],[.36,"#B45309"],[.7,"#D97706"],[.92,"#F59E0B"],[1,"rgba(245,158,11,0)"]]},mono:{dark:[[0,"rgba(248,250,252,.92)"],[.28,"#E2E8F0"],[.6,"#94A3B8"],[.88,"#64748B"],[1,"rgba(100,116,139,0)"]],light:[[0,"#1E293B"],[.36,"#334155"],[.7,"#64748B"],[.92,"#94A3B8"],[1,"rgba(148,163,184,0)"]]}},V=`
.facet-rim-frame {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 12;
  box-sizing: border-box;
  padding: 1px;
  pointer-events: none;
  overflow: hidden;
  isolation: isolate;
  will-change: opacity;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) border-box;
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) border-box;
  mask-composite: exclude;
}
.facet-rim-frame[data-facet-optical-band] {
  padding: 0;
  border-radius: 0 !important;
  overflow: visible;
  -webkit-mask: none;
  mask: none;
  clip-path: var(--facet-rim-cut);
}
.facet-rim-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  display: block;
  margin: 0;
  padding: 0;
  border: 0;
}
`,ge=["aside",'[role="tree"]','[role="menu"]','[role="listbox"]',"div.KGxpjW_card",".nAwbUW_panel",".KrldvW_surface",".KNiR_a_frame",'[role="dialog"]','[data-shortcut-modal="sidebar"]',"[data-sidebar-scrollport]","[data-sidebar-list-area]","[data-sidebar-mask]",'[data-slot="sidebar"]',"[data-sidebar-right-panel]","[data-dockkit-host]","[data-dockkit-pane]","[data-dockkit-float]","[data-session-panel]","[data-model-menu]"].join(", ");function fe(o,f){return f==="cobalt"||f==="iris"||f==="amber"||f==="mono"?f:o==="facet-charcoal"||o==="facet-alabaster"?"warm":"cobalt"}function He(o,f,t){const l=L[f]||L.cobalt;for(const[m,k]of l[t?"dark":"light"])o.addColorStop(m,k);return o}function wt(o,f=14){const t=[f,f,f,f];if(!o||typeof window>"u"||typeof window.getComputedStyle!="function")return{values:t,css:`${f}px`};try{const l=window.getComputedStyle(o),m=ce=>{const se=parseFloat(l[ce]||"");return Number.isFinite(se)&&se>=0?se:f},k=m("borderTopLeftRadius"),S=m("borderTopRightRadius"),O=m("borderBottomRightRadius"),oe=m("borderBottomLeftRadius");return{values:[k,S,O,oe],css:`${k}px ${S}px ${O}px ${oe}px`}}catch{return{values:t,css:`${f}px`}}}function Gt(){if(typeof document>"u")return!1;const o=document.documentElement;return o?.getAttribute("data-facet-mascot-drag")==="1"||o?.getAttribute("data-facet-resizing")==="1"}function Ke(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Xe(o){o&&((o.width||o.height)&&(o.width=0,o.height=0),o.style&&(o.style.display="none"))}function Ge(o){if(!globalThis.CSS?.supports?.("clip-path",'path(evenodd,"M0 0H10V10Z")'))return null;const f=["TopLeft","TopRight","BottomRight","BottomLeft"];let t="",l=null;function m(){t="",o.removeAttribute("data-facet-optical-band"),o.style.removeProperty("--facet-rim-cut"),l&&(l.removeAttribute("data-facet-composer-band"),l.style.removeProperty("--facet-rim-cut"),l=null)}function k(S,O,oe,ce){S!==l&&(m(),l=S);const se=f.map(he=>O["border"+he+"Radius"]),G=f.map(he=>O["corner"+he+"Shape"]||"round"),Q=[oe,ce,...se,...G].join("|");if(Q===t)return;const $=G.map(he=>he==="round"?2:he==="squircle"?4:/^superellipse\([0-9.+-]+\)$/.test(he)?2**parseFloat(he.slice(he.indexOf("(")+1)):NaN),ie=(he,be)=>he.endsWith("%")?parseFloat(he)*be/100:parseFloat(he),M=se.map(he=>{let[be,lt=be]=he.split(/\s+/);return[ie(be,oe),ie(lt,ce)]});if($.some(he=>!Number.isFinite(he)||he<1.5||he>5)||M.flat().some(he=>!Number.isFinite(he)||he<0)){m(),t=Q;return}const Se=Math.min(1,oe/(M[0][0]+M[1][0]),oe/(M[2][0]+M[3][0]),ce/(M[0][1]+M[3][1]),ce/(M[1][1]+M[2][1])),mt=[],me=[],J=1;for(let he=0;he<4;he++){const be=M[he][0]*Se,lt=M[he][1]*Se,Je=$[he],we=he===1||he===2,Ze=he>=2;if(Math.min(be,lt)<J){mt.push([we?oe:0,Ze?ce:0]),me.push([we?oe-J:J,Ze?ce-J:J]);continue}const Ye=we?oe-be:be,Pt=Ze?ce-lt:lt,jt=Math.ceil(Math.min(64,Math.max(10,Math.sqrt(Math.max(be,lt))*3)));for(let Ht=0;Ht<=jt;Ht++){const qa=Math.PI+(he+Ht/jt)*Math.PI/2,Xa=Math.cos(qa),Da=Math.sin(qa),ja=Math.sign(Xa)*Math.pow(Math.abs(Xa)<1e-12?0:Math.abs(Xa),2/Je),la=Math.sign(Da)*Math.pow(Math.abs(Da)<1e-12?0:Math.abs(Da),2/Je),ae=Math.sign(ja)*Math.abs(ja)**(Je-1)/be,At=Math.sign(la)*Math.abs(la)**(Je-1)/lt,Be=Math.hypot(ae,At),et=Ye+be*ja,ca=Pt+lt*la;mt.push([et,ca]),me.push([et-J*ae/Be,ca-J*At/Be])}}const de=he=>he.map(([be,lt],Je)=>(Je?"L":"M")+be.toFixed(3)+" "+lt.toFixed(3)).join("")+"Z",Ce='path(evenodd,"'+de(mt)+de(me)+'")';o.style.setProperty("--facet-rim-cut",Ce),S.style.setProperty("--facet-rim-cut",Ce),S.setAttribute("data-facet-composer-band",""),o.setAttribute("data-facet-optical-band",""),t=Q}return{update:k,reset:m}}function Et(o){const f=o.createElement;return function({controller:t}){const l=o.useSyncExternalStore(t.subscribe,()=>t.isFacetActive()),m=o.useSyncExternalStore(t.subscribe,()=>t.get().glass),k=o.useSyncExternalStore(t.subscribe,()=>t.getColorScheme()),S=o.useSyncExternalStore(t.subscribe,()=>t.get().accent),O=o.useSyncExternalStore(t.subscribe,()=>t.getResolvedPalette()),oe=o.useSyncExternalStore(t.subscribe,()=>t.get().radius),ce=o.useRef(null),se=o.useRef(null),G=o.useRef(null),Q=o.useRef({scheme:k,accent:S,palette:O,glass:m,radius:oe});return Q.current={scheme:k,accent:S,palette:O,glass:m,radius:oe},o.useEffect(()=>{if(!l||m==="off")return;const $=ce.current,ie=se.current;if(!$||!ie||typeof window>"u")return;const M=typeof ie.getContext=="function"?ie.getContext("2d"):null;if(!M||typeof M.createRadialGradient!="function")return;const Se=$.closest('[data-conversation-region="chat"]');if(Se?.getAttribute("data-conversation-variant")==="embedded")return;const mt=m==="strong"?Ge($):null,_spC=new Map,_getSp=(tn,ld)=>{const k=tn+":"+ld;let sp=_spC.get(k);if(sp)return sp;const cv=$.ownerDocument.createElement("canvas");cv.width=cv.height=256;const cx=cv.getContext("2d");if(cx){const g=He(cx.createRadialGradient(128,128,0,128,128,128),tn,ld);cx.fillStyle=g,cx.fillRect(0,0,256,256)}_spC.set(k,cv);return cv};let me=!1,J=0,de=0,Ce=0,he=0,be=0,lt=!0,Je=!1,we=null,Ze=null,Ye=null,Pt=null,jt="",Ht="",qa=-9999,Xa=-9999,Da="0",ja=null,la="",ae="",At="",Be="",_lTg=null,_lBl=!1;const et={x:-9999,y:-9999},ca=ft=>{const qt=!!(ft&&ft.strength>.015),Wa=qt?`1|${Math.round(ft.localX/24)}|${Math.round(ft.strength*6)}|${ft.toneKey}|${ft.dark?1:0}`:"0";Wa!==Da&&(Da=Wa,Qs("composer-rim",qt?{active:!0,...ft}:{active:!1,localX:-9999,strength:0,toneKey:"cobalt",dark:!0}))},zt=()=>{ie.width>0&&ie.height>0&&M.clearRect(0,0,ie.width,ie.height),de=Ce=he=be=0},lr=()=>{$.style.display="none",Xe(ie)},Ot=(ft=!1)=>{if(ft){Ht="",!lt&&zt(),$.style.opacity!=="0"&&($.style.opacity="0"),lt=!0,ca(null),lr();return}!lt&&zt(),$.style.opacity!=="0"&&($.style.opacity="0"),lt=!0,ca(null)},ze=ft=>{if(!Pt)return;const qt=ft?.closest("[data-composer-seat]")||null;qt!==Ze&&(Ze&&Pt.unobserve(Ze),Ze=qt,Ze&&Pt.observe(Ze))},it=()=>{if(we&&we.isConnected)return ze(we),we;const ft=we;return we=Se?.querySelector("[data-composer-card]")||null,Pt&&ft!==we&&(ft&&Pt.unobserve(ft),we&&Pt.observe(we)),ze(we),we},Sa=()=>$.style.display!=="none"&&$.offsetParent||$.closest('.facet-hero-stage[data-facet-studio="1"]')||Se,Ua=()=>{const ft=it(),qt=Sa();if(!ft||!qt||!$.isConnected||Se?.getAttribute("data-content-phase")==="settling")return Ye=null,!1;ft!==ja&&(ja=ft,jt="");const Wa=window.getComputedStyle(ft);if(Wa.visibility==="hidden"||Wa.display==="none")return Ye=null,!1;const tn=qt.getBoundingClientRect(),wr=ft.getBoundingClientRect();if(wr.width<12||wr.height<12)return Ye=null,!1;if(Ye=wr,mt?.update(ft,Wa,wr.width,wr.height),!jt){const Mt=wt(ft,28).css;jt=Mt,$.style.borderRadius!==Mt&&($.style.borderRadius=Mt)}const rr=`${(wr.left-tn.left).toFixed(1)}px`,le=`${(wr.top-tn.top).toFixed(1)}px`,ct=`${wr.width.toFixed(1)}px`,We=`${wr.height.toFixed(1)}px`;return rr!==la&&(la=rr,$.style.left=rr),le!==ae&&(ae=le,$.style.top=le),ct!==At&&(At=ct,$.style.width=ct),We!==Be&&(Be=We,$.style.height=We),!0},Ba=()=>{if(J=0,me)return;if(document.hidden||Je||Ke()||Gt()){Ot(document.hidden);return}if(et.x<-1e3){Ot(!1);return}if(!Ye&&!Ua()||!Ye){Ot(!0);return}const ft=280;if(!(et.x>=Ye.left-ft&&et.x<=Ye.right+ft&&et.y>=Ye.top-ft&&et.y<=Ye.bottom+ft)){Ot(!1);return}const{scheme:qt,accent:Wa,palette:tn,glass:wr,radius:rr}=Q.current,le=qt!=="light",ct=fe(tn,Wa),We=Math.max(0,Math.min(1,(wr==="strong"?1:.9)*(ct==="mono"?.62:1))),Mt=et.x-Ye.left,ma=et.y-Ye.top,La=Math.abs(ma)<220?We*(1-Math.abs(ma)/220):0;ca({localX:Mt,strength:La,toneKey:ct,dark:le});const Fa=.5,pa=Math.max(4,Math.round(Ye.width*Fa)),Ia=Math.max(4,Math.round(Ye.height*Fa)),Br=`${pa}|${Ia}|${jt}|${rr}|${le?1:0}|${ct}|${We.toFixed(3)}`;if(!lt&&$.style.display!=="none"&&$.style.opacity==="1"&&ie.style.display!=="none"&&ie.width===pa&&ie.height===Ia&&Ht===Br&&Math.abs(Mt-qa)<.5&&Math.abs(ma-Xa)<.5)return;$.style.display==="none"&&($.style.display=""),$.style.opacity!=="1"&&($.style.opacity="1"),ie.style.display==="none"&&(ie.style.display=""),(ie.width!==pa||ie.height!==Ia)&&(ie.width=pa,ie.height=Ia,de=Ce=he=be=0),lt=!1,Ht=Br,qa=Mt,Xa=ma,he>de&&be>Ce&&(M.clearRect(de,Ce,he-de,be-Ce),de=Ce=he=be=0);const ha=Mt*Fa,fr=ma*Fa,Mr=240*Fa,an=Math.max(0,Math.floor(ha-Mr)),Hr=Math.max(0,Math.floor(fr-Mr)),Gr=Math.min(pa,Math.ceil(ha+Mr)),Zr=Math.min(Ia,Math.ceil(fr+Mr));if(Gr<=an||Zr<=Hr)return;const sp=_getSp(ct,le);M.save(),M.globalAlpha=We,M.drawImage(sp,ha-Mr,fr-Mr,Mr*2,Mr*2),M.restore(),de=an,Ce=Hr,he=Gr,be=Zr},St=()=>{!me&&!J&&(J=window.requestAnimationFrame(Ba))},U=()=>{if(!mt)return;const ft=it(),qt=ft?.getBoundingClientRect();ft&&qt.width>=12&&qt.height>=12?mt.update(ft,window.getComputedStyle(ft),qt.width,qt.height):mt.reset()};G.current=()=>{Ye=null,jt="",lt?U():St()};const pe=ft=>{if(me||document.hidden)return;Je=!1;const qt=ft.target;let bl=_lBl;if(qt!==_lTg){_lTg=qt,bl=_lBl=qt instanceof Element&&!!qt.closest(ge)}if(bl){et.x=et.y=-9999,lt||St();return}et.x=ft.clientX,et.y=ft.clientY,!(lt&&Ye&&(et.x<Ye.left-280||et.x>Ye.right+280||et.y<Ye.top-280||et.y>Ye.bottom+280))&&St()},Oe=()=>{et.x=et.y=-9999,lt||St()},Ft=()=>{Je=!0,Ot(!1)},ot=()=>{Je=!1},Ne=()=>{document.hidden&&Ot(!0)},_e=ft=>{if(ft&&ft.type==="scroll"&&ft.target instanceof Node&&we&&!ft.target.contains(we))return;Ye=null,lt||St()},ht=()=>{Ye=null,jt="",lt?U():St()};mt&&(U(),Se?.addEventListener("focusin",U,!0),Se?.addEventListener("transitionend",U,!0)),typeof ResizeObserver=="function"&&(Pt=new ResizeObserver(ht),Se&&Pt.observe(Se),it());let ka=null;return Se&&typeof MutationObserver=="function"&&(ka=new MutationObserver(_e),ka.observe(Se,{attributes:!0,attributeFilter:["data-content-phase"]})),window.addEventListener("pointermove",pe,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",Oe),window.addEventListener("blur",Ft),window.addEventListener("focus",ot),document.addEventListener("visibilitychange",Ne),window.addEventListener("resize",ht,{passive:!0}),window.addEventListener("scroll",_e,{passive:!0,capture:!0}),Se?.addEventListener("transitionend",_e,!0),()=>{me=!0,G.current=null,J&&window.cancelAnimationFrame(J),Pt?.disconnect(),ka?.disconnect(),window.removeEventListener("pointermove",pe,!0),document.documentElement.removeEventListener("pointerleave",Oe),window.removeEventListener("blur",Ft),window.removeEventListener("focus",ot),document.removeEventListener("visibilitychange",Ne),window.removeEventListener("resize",ht),window.removeEventListener("scroll",_e,!0),Se?.removeEventListener("transitionend",_e,!0),Se?.removeEventListener("focusin",U,!0),Se?.removeEventListener("transitionend",U,!0),mt?.reset(),ca(null),lr();for(const sp of _spC.values())sp.width=sp.height=0;_spC.clear()}},[l,m]),o.useEffect(()=>{G.current?.()},[oe,k,S,O,m]),_useStyle(o,"rim-frame",V),!l||m==="off"?null:f("div",{ref:ce,className:"facet-rim-frame","data-facet-rim-frame":"1",style:{display:"none"},"aria-hidden":!0},f("canvas",{ref:se,className:"facet-rim-canvas","data-facet-rim-canvas":"1",width:0,height:0,style:{display:"none"},"aria-hidden":!0}))}}var je="(max-height: 660px)",Ka=`
.facet-hero-stage {
  --facet-hero-display: contents;
}

/* \u4FDD\u6301\u5BBF\u4E3B\u65B0\u5EFA\u4F1A\u8BDD\u5E03\u5C40\uFF1AHeroStage \u53EA\u900F\u4F20\uFF0C\u4E0D\u6539\u5199\u8F93\u5165\u6846\u4F4D\u7F6E\u3002 */
.facet-heatmap-dock {
  position: absolute;
  top: var(--facet-heatmap-top, 72px);
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  justify-content: center;
  pointer-events: none;
  will-change: transform;
}

.facet-heatmap-dock[data-aligned="1"] {
  left: var(--facet-col-left, 0px);
  right: auto;
  display: block;
}

.facet-heatmap-column {
  box-sizing: border-box;
  width: var(--facet-col-w, min(920px, calc(100% - 32px)));
  border-radius: var(--facet-composer-radius, var(--dsw-radius-panel, 20px));
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.facet-heatmap-card {
  position: relative;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
  padding: 0;
  overflow: visible;
  /* \u5BF9\u9F50\u5B98\u65B9\u8F93\u5165\u6846\uFF08InputBar .card\uFF09\uFF1A\u65E0\u63CF\u8FB9\u9AD8\u5149\u3001\u65E0\u6BDB\u73BB\u7483\uFF1B\u63CF\u8FB9\u8D70 elevation \u7EC6\u7EBF\uFF0C\u8868\u9762\u7528\u8F93\u5165\u6846\u5B9E\u8272\uFF0C\u9634\u5F71\u7528 soft \u5C42\u7EA7\uFF1B\u5C55\u5F00\u6001\u7EE7\u627F\u5B98\u65B9 squircle \u66F2\u7387\u4E0E\u7CBE\u786E\u5706\u89D2\u3002 */
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l2);
  border-radius: var(--facet-composer-radius, var(--dsw-radius-panel, 20px));
  transform: translateZ(0);
  background: var(--dsw-specific-input-major);
  box-shadow: var(--dsw-elevation-soft);
  color: var(--dsw-alias-label-primary);
  font-size: 11px;
  line-height: 16px;
  /* \u51E0\u4F55\u4E0E\u900F\u660E\u5EA6\u7531\u539F\u751F WAAPI \u5408\u6210\u5C42\u52A8\u753B\u9A71\u52A8\uFF08\u89C1 HeatmapInner\uFF09\uFF0C\u6B64\u5904\u4EC5\u4FDD\u7559\u4E3B\u9898\u5207\u6362\u7684\u5E95\u8272/\u9634\u5F71\u7F13\u52A8\u3002 */
  transition:
    background-color .24s ease,
    box-shadow .24s ease;
}

/* \u6298\u53E0\u80F6\u56CA\uFF1A36px \u9AD8\u914D\u7CBE\u786E 18px \u771F\u5706\u534A\u5706\u7AEF\uFF08\u4E0E 26px \u6309\u94AE + 5px \u8FB9\u8DDD\u540C\u5FC3\u5706\u5BF9\u9F50\uFF09\uFF0C\u5C55\u5F00\u6001\u5E73\u6ED1\u8854\u63A5\u5B98\u65B9\u8F93\u5165\u6846\u5706\u89D2\u4E0E squircle \u66F2\u7387\u3002 */
.facet-heatmap-card[data-collapsed="true"] {
  width: fit-content;
  height: 36px;
  border-radius: 18px;
  corner-shape: round;
  overflow: hidden;
  cursor: pointer;
}
.facet-heatmap-card[data-collapsed="true"]:not([data-animating="true"]) {
  max-width: min(520px, 100%);
}
.facet-heatmap-card[data-animating="true"] {
  max-width: none;
  overflow: hidden;
}
.facet-heatmap-card[data-animating="true"] :is(.facet-heatmap-well-clip,.facet-heatmap-stats,.facet-heatmap-mini,.facet-heatmap-controls,.facet-heatmap-toggle svg) {
  will-change: transform, opacity;
}

.facet-heatmap-head {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  height: 36px;
  margin-top: 0;
  padding: 0 42px 0 16px;
  min-width: 0;
  width: 100%;
  flex: none;
}
.facet-heatmap-card[data-collapsed="true"] .facet-heatmap-head {
  padding: 0 39px 0 16px;
}

.facet-heatmap-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  font-size: 12px;
  line-height: 1;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.facet-heatmap-controls {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  flex: none;
}
.facet-heatmap-card[data-collapsed="true"] .facet-heatmap-controls {
  right: 5px;
}

/* \u6298\u53E0\u6001\u4E13\u5C5E\u4FE1\u606F\uFF1A\u4FDD\u6301\u56FA\u6709\u5BBD\u5EA6\u4E0E\u5E38\u9A7B\u5408\u6210\u5C42\uFF0C\u4E0D\u88C1\u5207\u5B57\u7B26\u3001\u4E0D\u7528 blur\uFF0C\u7531 WAAPI \u505A\u7EAF\u51C0\u900F\u660E + \u8F7B\u4F4D\u79FB\u52A8\u753B\u3002 */
.facet-heatmap-stats {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 12px;
  flex: 0 0 auto;
  opacity: 1;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  font-size: 12px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  transform: translateZ(0);
}
.facet-heatmap-stats > * {
  flex: none;
}
.facet-heatmap-stats strong {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

.facet-heatmap-mini {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 10px;
  flex: 0 0 auto;
  opacity: 1;
  transform: translateZ(0);
}
.facet-heatmap-mini > * {
  flex: none;
}

.facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-stats,
.facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-mini {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.facet-heatmap-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  flex: none;
  transition:
    color .18s ease,
    background-color .18s ease,
    transform .18s ease;
}

/* \u987A\u5411\u7BAD\u5934\uFF1A\u6298\u53E0\u6001\u671D\u4E0B \u2304\uFF08\u6697\u793A\u5411\u4E0B\u5C55\u5F00\uFF09\uFF0C\u5C55\u5F00\u6001\u65CB\u81F3\u671D\u4E0A \u2303\uFF08\u6697\u793A\u5411\u4E0A\u6536\u8D77\uFF09\u3002 */
.facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-toggle svg {
  transform: rotate(180deg);
}

.facet-heatmap-toggle:hover,
.facet-heatmap-card[data-collapsed="true"]:hover .facet-heatmap-toggle {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.facet-heatmap-toggle:active {
  transform: scale(.92);
}

.facet-heatmap-toggle:focus-visible {
  outline: 1.5px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}

/* \u9501\u5B9A\u6EE1\u5BBD\u5149\u5708\u753B\u5E03\uFF1A\u5C55\u5F00\u65F6\u5F85\u5916\u6846\u5148\u8212\u5C55\u540E\u518D\u67D4\u987A\u7F29\u653E\u6D6E\u73B0\uFF0C\u56DE\u7F29\u65F6\u5148\u5B8C\u5168\u6DE1\u51FA\u518D\u6536\u7A84\uFF0C\u5F7B\u5E95\u6D88\u9664\u5DE6\u53F3\u786C\u88C1\u4E0E\u6324\u538B\u611F\u3002 */
.facet-heatmap-well-wrap {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  margin-top: 0;
  padding: 0 16px 14px;
  min-width: 0;
  overflow: visible;
}
.facet-heatmap-card[data-collapsed="true"] .facet-heatmap-well-wrap {
  height: 0;
  padding: 0;
  overflow: hidden;
  contain: inline-size;
  pointer-events: none;
}
.facet-heatmap-card[data-animating="true"] .facet-heatmap-well-wrap {
  padding: 0;
  overflow: hidden;
  contain: inline-size;
}
.facet-heatmap-well-clip {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  padding-top: 2px;
  opacity: 1;
  transform: translateZ(0);
  transform-origin: top center;
}
.facet-heatmap-card[data-collapsed="true"]:not([data-animating="true"]) .facet-heatmap-well-clip {
  opacity: 0;
}

.facet-heatmap-well {
  box-sizing: border-box;
  contain: layout style paint;
  padding: 6px 10px 7px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-border-l1) 88%, transparent);
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 38%, transparent);
}

.facet-heatmap-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}

.facet-heatmap-body::-webkit-scrollbar {
  display: none;
}

@media (max-height: 660px) {
  .facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-head {
    padding: 0 38px 0 12px;
  }
  .facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-controls {
    right: 6px;
  }
  .facet-heatmap-card[data-collapsed="false"]:not([data-animating="true"]) .facet-heatmap-well-wrap {
    padding: 0 12px 10px;
  }
  .facet-heatmap-card .facet-heatmap-well-clip {
    padding-top: 0;
  }
  .facet-heatmap-card .facet-heatmap-well {
    padding: 5px 8px 6px;
  }
}
`;function Kt(o,f){const t=o.createElement,l=16,m=J=>String(J).padStart(2,"0"),k=()=>({input:0,output:0,cacheRead:0,cacheWrite:0,total:0,calls:0});function S(J){const de=k();if(!J||typeof J!="object")return de;for(const Ce of Object.keys(de)){const he=J[Ce];Number.isFinite(he)&&he>0&&(de[Ce]=he)}return de}function O(J,de){if(!(J>0)||!(de>0))return 0;const Ce=J/de;return Ce>=.85?4:Ce>=.5?3:Ce>=.2?2:1}function oe(J){return`ts-cell-paint ts-cell-paint-l${Math.max(0,Math.min(4,J|0))}`}function ce(J){return`${J.getFullYear()}-${m(J.getMonth()+1)}-${m(J.getDate())}`}function se(J){const de=new Map;for(const lt of J)typeof lt?.date=="string"&&de.set(lt.date,lt);const Ce=new Date;Ce.setHours(0,0,0,0);const he=new Date(Ce);he.setDate(Ce.getDate()-(Ce.getDay()+6)%7);const be=new Date(he);return be.setDate(he.getDate()-(l-1)*7),{byDate:de,today:Ce,firstMonday:be,weeks:l}}function G(J,de){const{byDate:Ce,today:he,firstMonday:be,weeks:lt}=J,Je=[],we=[];for(let Ze=0;Ze<lt;Ze+=1){const Ye=new Date(be);Ye.setDate(be.getDate()+Ze*7),(Ze===0||Ye.getDate()<=7)&&we.push({index:Ze,label:de(Ye.getMonth()+1)});const Pt=[];for(let jt=0;jt<7;jt+=1){const Ht=new Date(Ye);Ht.setDate(Ye.getDate()+jt);const qa=ce(Ht),Xa=Ht.getTime()>he.getTime();Pt.push({key:qa,future:Xa,label:`${Ht.getMonth()+1}/${m(Ht.getDate())}`,day:Xa?void 0:Ce.get(qa)})}Je.push(Pt)}return we.length>=2&&we[0].index===0&&we[1].index===1&&we.shift(),{columns:Je,months:we,weeks:lt}}const Q=["","K","M","B","T"];function $(J){const de=Math.abs(J)>=100?0:1;return J.toFixed(de).replace(/\.0$/,"")}function ie(J){const de=Number.isFinite(J)?J:0;if(de<=0)return"0";if(de<1e3)return String(Math.round(de));let Ce=de,he=0;for(;Ce>=1e3&&he<Q.length-1;)Ce/=1e3,he+=1;let be=$(Ce);return be==="1000"&&he<Q.length-1&&(Ce/=1e3,he+=1,be=$(Ce)),`${be}${Q[he]}`}function M(J){return(Number.isFinite(J)?Math.round(J):0).toLocaleString()}const Se=`
/* \u8F93\u5165\u6846\u4E0B\u65B9\u7684\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE\uFF1A16 \u5468 \xD7 7 \u884C\u7684\u5706\u6DA6\u84DD\u8272\u5757\uFF0C\u4E0E\u7528\u91CF\u89C6\u56FE\u5171\u7528\u8272\u9636\u3002 */
.facet-heatmap-card .hero-heat { display: flex; flex-direction: column; gap: 5px; }
.facet-heatmap-card .hero-months { display: grid; gap: 4px; margin-left: 26px; height: 13px; font-size: 10px; line-height: 13px; color: var(--dsw-alias-label-tertiary); user-select: none; }
.facet-heatmap-card .hero-months span { white-space: nowrap; overflow: visible; }
.facet-heatmap-card .ts-heat { position: relative; display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 8px; align-items: stretch; }
.facet-heatmap-card .ts-weekdays { display: grid; grid-template-rows: repeat(7, minmax(0, 1fr)); gap: 4px; font-size: 10px; line-height: 1; color: var(--dsw-alias-label-tertiary); align-items: center; user-select: none; }
.facet-heatmap-card .ts-grid { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; min-width: 0; }
.facet-heatmap-card .ts-col { display: grid; grid-template-rows: repeat(7, auto); gap: 4px; }
.facet-heatmap-card .ts-cell { width: 100%; height: 13px; aspect-ratio: auto; border-radius: 4.5px; padding: 0; border: 0; outline: none; box-shadow: none; transition: transform 140ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity 160ms ease, filter 140ms ease, background 140ms ease; }
.facet-heatmap-card .ts-cell:hover:not(:disabled),
.facet-heatmap-card .ts-cell:focus-visible:not(:disabled),
.facet-heatmap-card .ts-cell.ts-cell-selected,
.facet-heatmap-card .ts-cell.ts-cell-selected:hover:not(:disabled) { opacity: 1; transform: scale(1.05); filter: brightness(1.08); outline: none; box-shadow: none; z-index: 3; }
.facet-heatmap-card .ts-cell:active:not(:disabled) { transform: scale(0.96); box-shadow: none; }
.facet-heatmap-card .ts-grid-has-sel .ts-cell:not(.ts-cell-selected):not(.ts-cell-future) { opacity: 0.36; filter: none; }
.facet-heatmap-card .ts-grid-has-sel .ts-cell-future:not(.ts-cell-selected) { opacity: 0.14; }
body[data-ds-dark-theme] .facet-heatmap-card .ts-cell.ts-cell-paint-l0.ts-cell-selected { background: rgba(255, 255, 255, 0.22); }
body:not([data-ds-dark-theme]) .facet-heatmap-card .ts-cell.ts-cell-paint-l0.ts-cell-selected { background: #d0d9e8; }
.facet-heatmap-card .hero-mini-cell { display: inline-block; width: 8px; height: 8px; border-radius: 3px; border: 0; }
.facet-heatmap-card .hero-mini-cell.ts-cell-paint { background: var(--ts-heat-fill); box-shadow: none; }
/* \u539F\u751F\u7A3F\u56DB\u6863\u84DD\u9636\uFF1A\u6D45\u8272 l1 #D6E4FF / l2 #9DB9FF / l3 #5E86FF / l4 #3358E0\uFF0C\u6DF1\u8272\u964D\u4EAE\u5EA6\u5BF9\u5E94\u540C\u8272\u76F8 */
body:not([data-ds-dark-theme]) .facet-heatmap-card .ts-cell.ts-cell-paint-l1 { background: #D6E4FF; }
body:not([data-ds-dark-theme]) .facet-heatmap-card .ts-cell.ts-cell-paint-l2 { background: #9DB9FF; }
body:not([data-ds-dark-theme]) .facet-heatmap-card .ts-cell.ts-cell-paint-l3 { background: #5E86FF; }
body:not([data-ds-dark-theme]) .facet-heatmap-card .ts-cell.ts-cell-paint-l4 { background: #3358E0; }
body[data-ds-dark-theme] .facet-heatmap-card .ts-cell.ts-cell-paint-l1 { background: #22365C; }
body[data-ds-dark-theme] .facet-heatmap-card .ts-cell.ts-cell-paint-l2 { background: #314F8F; }
body[data-ds-dark-theme] .facet-heatmap-card .ts-cell.ts-cell-paint-l3 { background: #4F79E0; }
body[data-ds-dark-theme] .facet-heatmap-card .ts-cell.ts-cell-paint-l4 { background: #7FA2FF; }
:where(.facet-hero-tip) { position: fixed; z-index: 90; transform: translate(-50%, -100%); min-width: 172px; padding: 8px 11px 9px; border-radius: var(--dsw-radius-lg, 13px); pointer-events: none; background: var(--dsw-menu-surface-fill, var(--dsw-alias-tooltip-bg, #23232A)); -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, none); backdrop-filter: var(--dsw-menu-backdrop-filter, none); --dsw-elevation-stroke-color: var(--dsw-alias-border-l1, rgb(255 255 255 / 0.14)); border: 0; box-shadow: var(--dsw-elevation-prominent, 0 10px 24px -6px rgb(0 0 0 / 0.42)); color: var(--dsw-alias-hovercard-label-primary, #FFFFFF); font-size: 11px; line-height: 15px; font-variant-numeric: tabular-nums; }
.facet-hero-tip-head { font-size: 10.5px; opacity: 0.68; }
.facet-hero-tip-total { display: flex; align-items: baseline; gap: 5px; margin: 2px 0 5px; font-size: 17px; font-weight: 650; letter-spacing: -0.02em; }
.facet-hero-tip-total span { font-size: 10.5px; font-weight: 500; letter-spacing: 0; opacity: 0.68; }
.facet-hero-tip-rows { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 10px; opacity: 0.82; }
.facet-hero-tip-muted { opacity: 0.62; }
.facet-heatmap-card .ts-legend-item { color: var(--dsw-alias-label-tertiary); }
`;class mt extends o.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?null:this.props.children}}function me({collapsePreference:J,onToggleCollapse:de,onMotionStart:CeS,onMotionEnd:Ce,t:he}){const be=o.useSyncExternalStore(Fs.subscribeHeatmap,Fs.getSnapshot,Fs.getSnapshot),[lt,Je]=o.useState(null),[we,Ze]=o.useState(()=>window.matchMedia(je).matches),Ye=o.useRef(null),Pt=o.useRef(null),jt=o.useRef(null),Ht=o.useRef(null),qa=o.useRef(null),Xa=o.useRef(null),Da=o.useRef(null),ja=o.useRef(null),la=o.useRef(null),ae=o.useRef(null),AtS=o.useRef(CeS),At=o.useRef(Ce);AtS.current=CeS,At.current=Ce;const Be=J??we,et=o.useRef(Be),ca=o.useRef([]),zt=o.useRef(!1),lr=o.useRef(0),Ot=o.useCallback(()=>{for(const le of ca.current)try{le.cancel()}catch{}ca.current=[],zt.current=!1},[]),ze=o.useCallback(()=>{const le=Pt.current,ct=jt.current,We=Da.current,Mt=la.current,ma=ae.current;le&&(le.removeAttribute("data-animating"),le.style.width="",le.style.height="",le.style.borderRadius="",le.style.overflow="",ct&&(ct.style.paddingLeft=""),We&&(We.style.right="",We.style.transform=""),Mt&&(Mt.style.height="",Mt.style.padding="",Mt.style.overflow="",Mt.style.contain=""),ma&&(ma.style.width="",ma.style.left=""))},[]),it=o.useCallback(()=>{const le=Pt.current,ct=le?.parentElement,We=Ht.current,Mt=qa.current,ma=Xa.current,La=ae.current;if(!le||!ct||!La)return null;const Fa=ct.getBoundingClientRect().width;if(!(Fa>0))return null;const pa=window.matchMedia&&window.matchMedia(je).matches,Ia=pa?12:16,Br=pa?10:14,ha=pa?6:10,fr=Math.max(200,Fa-Ia*2),Mr=La.style.width;La.style.width=`${fr}px`;const an=La.getBoundingClientRect().height||148;zt.current||(La.style.width=Mr);const Hr=36,Gr=18,Zr=an+Br,Ue=Hr+Zr,Nt=window.getComputedStyle(ct),Ct=parseFloat(Nt.borderTopLeftRadius),Dt=Number.isFinite(Ct)&&Ct>0?Math.min(Ct,Ue/2):20,ia=Sa(ct,1),Ta=Math.abs(ia-1)>.05&&typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("corner-shape","superellipse(1.5)");let ya=Math.min(Fa,340);if(We&&Mt&&ma){const d=16+We.getBoundingClientRect().width+12+Mt.getBoundingClientRect().width+10+ma.getBoundingClientRect().width+39;ya=Math.min(Fa,Math.min(520,d))}return{pillW:ya,pillH:Hr,pillR:Gr,expW:Fa,expH:Ue,expR:Dt,expCornerK:ia,canMorphCorner:Ta,expWellH:Zr,padX:Ia,toggleRightExp:ha,wellW:fr}},[]),Sa=(le,ct)=>{if(!le)return ct;const We=window.getComputedStyle(le).getPropertyValue("corner-shape").trim();if(!We)return ct;if(/squircle/i.test(We))return 2;if(/round/i.test(We))return 1;const Mt=We.match(/superellipse\(\s*([0-9.+-]+)\s*\)/i);return Mt&&Number.isFinite(parseFloat(Mt[1]))?parseFloat(Mt[1]):ct},Ua=(le,ct)=>{if(!le)return ct;const We=window.getComputedStyle(le).transform;if(!We||We==="none")return ct;try{const Mt=new DOMMatrix(We);let ma=Math.atan2(Mt.b,Mt.a)*(180/Math.PI);return ma<0&&(ma+=360),Math.max(0,Math.min(180,ma))}catch{return ct}};o.useLayoutEffect(()=>{const le=Pt.current,ct=jt.current,We=qa.current,Mt=Xa.current,ma=Da.current,La=ja.current,Fa=la.current,pa=ae.current,Ia=et.current;if(et.current=Be,!le||!ct||!Fa||!pa)return;if(Ia===Be){Ot(),ze();return}const Br=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ha=typeof le.animate=="function",fr=zt.current;let Mr=0,an=0,Hr=0,Gr=Be?2:1,Zr=0,Ue=0,Nt=16,Ct=Be?0:1,Dt=Be?1:0,ia=Be?180:0,Ta=Be?1:.9,ya=Be?0:-6;if(fr){const re=window.getComputedStyle(le),Ee=le.getBoundingClientRect();Mr=Ee.width,an=Ee.height,Hr=parseFloat(re.borderTopLeftRadius)||(Be?20:18),Gr=Sa(le,Gr),Zr=Fa.getBoundingClientRect().height,Ue=ma?Math.max(0,Ee.right-ma.getBoundingClientRect().right):(Be?10:5),Nt=parseFloat(window.getComputedStyle(ct).paddingLeft)||16,Ct=We?parseFloat(window.getComputedStyle(We).opacity)||0:Ct,Dt=parseFloat(window.getComputedStyle(pa).opacity)||0,ia=Ua(La,ia);const Fe=window.getComputedStyle(pa).transform;if(Fe&&Fe!=="none")try{const n=new DOMMatrix(Fe);Number.isFinite(n.a)&&n.a>0&&(Ta=n.a),Number.isFinite(n.f)&&(ya=n.f)}catch{}}Ot();const d=!Br&&ha?it():null;if(!d){ze(),At.current?.();return}fr||(Be?(Mr=d.expW,an=d.expH,Hr=d.expR,Gr=d.expCornerK,Zr=d.expWellH,Ue=d.toggleRightExp,Nt=d.padX,Ct=0,Dt=1,ia=180,Ta=1,ya=0):(Mr=d.pillW,an=d.pillH,Hr=d.pillR,Gr=1,Zr=0,Ue=5,Nt=16,Ct=1,Dt=0,ia=0,Ta=.9,ya=-6)),le.setAttribute("data-animating","true"),AtS.current?.(),pa.style.width=`${d.wellW}px`,pa.style.left="50%";const w=[],R="cubic-bezier(0.25, 0.1, 0.2, 1)",u="cubic-bezier(0.36, 0.04, 0.2, 1)",ee="cubic-bezier(0.25, 0.1, 0.25, 1)",P="cubic-bezier(0.4, 0, 1, 1)";if(Be){w.push(pa.animate([{opacity:Dt,transform:`translate3d(-50%, ${ya}px, 0) scale(${Ta})`},{opacity:0,transform:"translate3d(-50%, -5px, 0) scale(0.94)"}],{duration:75,easing:P,fill:"forwards"}),le.animate([{height:`${an}px`},{height:`${d.pillH}px`}],{duration:245,easing:u,fill:"forwards"}),Fa.animate([{height:`${Zr}px`},{height:"0px"}],{duration:245,easing:u,fill:"forwards"}),le.animate([{width:`${Mr}px`},{width:`${d.pillW}px`}],{delay:65,duration:225,easing:u,fill:"both"}),le.animate([{borderRadius:`${Hr}px`},{borderRadius:`${d.pillR}px`}],{delay:55,duration:235,easing:u,fill:"both"})),d.canMorphCorner&&w.push(le.animate([{cornerShape:`superellipse(${Gr})`},{cornerShape:"superellipse(1)"}],{delay:20,duration:260,easing:u,fill:"both"})),Math.abs(Nt-16)>.1&&w.push(ct.animate([{paddingLeft:`${Nt}px`},{paddingLeft:"16px"}],{delay:65,duration:225,easing:u,fill:"both"})),ma&&w.push(ma.animate([{transform:`translate3d(${5-Ue}px, -50%, 0)`},{transform:"translate3d(0px, -50%, 0)"}],{delay:65,duration:225,easing:u,fill:"both"})),La&&w.push(La.animate([{transform:`rotate(${ia}deg)`},{transform:"rotate(0deg)"}],{duration:260,easing:u,fill:"forwards"}));for(const re of[We,Mt])re&&w.push(re.animate([{opacity:Ct,transform:"translate3d(0, 3px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{delay:165,duration:125,easing:ee,fill:"both"}))}else{w.push(le.animate([{width:`${Mr}px`},{width:`${d.expW}px`}],{duration:300,easing:R,fill:"forwards"}),le.animate([{height:`${an}px`},{height:`${d.expH}px`}],{duration:360,easing:R,fill:"forwards"}),le.animate([{borderRadius:`${Hr}px`},{borderRadius:`${d.expR}px`}],{duration:320,easing:R,fill:"forwards"}),Fa.animate([{height:`${Zr}px`},{height:`${d.expWellH}px`}],{duration:360,easing:R,fill:"forwards"}),pa.animate([{opacity:Dt},{opacity:1}],{delay:Dt>.05?0:150,duration:210,easing:ee,fill:"both"}),pa.animate([{transform:`translate3d(-50%, ${ya}px, 0) scale(${Ta})`},{transform:"translate3d(-50%, 0px, 0) scale(1)"}],{delay:Dt>.05?0:135,duration:225,easing:R,fill:"both"})),d.canMorphCorner&&w.push(le.animate([{cornerShape:`superellipse(${Gr})`},{cornerShape:`superellipse(${d.expCornerK})`}],{duration:320,easing:R,fill:"forwards"})),Math.abs(Nt-d.padX)>.1&&w.push(ct.animate([{paddingLeft:`${Nt}px`},{paddingLeft:`${d.padX}px`}],{duration:300,easing:R,fill:"forwards"})),ma&&w.push(ma.animate([{transform:`translate3d(${d.toggleRightExp-Ue}px, -50%, 0)`},{transform:"translate3d(0px, -50%, 0)"}],{duration:300,easing:R,fill:"forwards"})),La&&w.push(La.animate([{transform:`rotate(${ia}deg)`},{transform:"rotate(180deg)"}],{duration:320,easing:R,fill:"forwards"}));for(const re of[We,Mt])re&&w.push(re.animate([{opacity:Ct,transform:"translate3d(0, 0, 0)"},{opacity:0,transform:"translate3d(0, -3px, 0)"}],{duration:105,easing:P,fill:"forwards"}))}ca.current=w,zt.current=!0;const j=++lr.current;Promise.allSettled(w.map(re=>re.finished)).then(()=>{lr.current===j&&(ze(),Ot(),At.current?.())})},[Be,Ot,ze,it]),o.useEffect(()=>()=>{const was=zt.current;lr.current+=1,Ot(),was&&At.current?.()},[Ot]);const Ba=/[\u4e00-\u9fff]/.test(he("heatmap.title"));o.useLayoutEffect(()=>{const le=Ye.current,ct=Pt.current,We=le?.closest(".facet-hero-stage");if(!le||!ct||!We)return;const Mt=We.querySelector("[data-conversation-scroll]"),ma=16;let La=0;const Fa=()=>{const Br=(le.offsetParent||We.parentElement||We).getBoundingClientRect();if(!(Br.width>0))return;const ha=We.querySelector("[data-composer-card]");if(!ha)return;const fr=ha.getBoundingClientRect();if(!(fr.width>=240)||!(fr.height>0))return;le.style.setProperty("--facet-col-w",`${Math.round(fr.width)}px`),le.style.setProperty("--facet-col-left",`${Math.max(0,fr.left-Br.left).toFixed(1)}px`),le.style.setProperty("--facet-heatmap-top",`${Math.max(0,Math.round(fr.bottom-Br.top+ma))}px`);const Mr=parseFloat(window.getComputedStyle(ha).borderTopLeftRadius);Number.isFinite(Mr)&&Mr>0&&le.style.setProperty("--facet-composer-radius",`${Mr}px`),le.setAttribute("data-aligned","1")},pa=()=>{La||(La=window.requestAnimationFrame(()=>{La=0,Fa()}))};Fa();let Ia=null;if(typeof ResizeObserver=="function"){Ia=new ResizeObserver(Fa),Mt&&Ia.observe(Mt);const Br=We.querySelector("[data-composer-card]");if(Br){Ia.observe(Br);const ha=Br.closest("[data-composer-seat]");ha&&Ia.observe(ha)}}return Mt?.addEventListener("scroll",pa,{passive:!0}),window.addEventListener("resize",Fa,{passive:!0}),We.addEventListener("transitionend",pa,!0),()=>{La&&window.cancelAnimationFrame(La),Ia?.disconnect(),Mt?.removeEventListener("scroll",pa),window.removeEventListener("resize",Fa),We.removeEventListener("transitionend",pa,!0),le.removeAttribute("data-aligned"),le.style.removeProperty("--facet-col-w"),le.style.removeProperty("--facet-col-left"),le.style.removeProperty("--facet-heatmap-top"),le.style.removeProperty("--facet-composer-radius")}},[]),o.useEffect(()=>{if(J!==null)return;const le=window.matchMedia(je),ct=()=>Ze(le.matches);return ct(),le.addEventListener("change",ct),()=>le.removeEventListener("change",ct)},[J]);const St=o.useMemo(()=>Array.isArray(be?.data?.days)?be.data.days:[],[be?.data?.days]),U=Number(be?.data?.today?.total)||0,{ot,Ne,wr,tn,cellByKey,monthByCol}=o.useMemo(()=>{const pe=se(St),Oe=ce(pe.firstMonday),Ft=ce(pe.today);let ot=0;for(const le of St){if(typeof le?.date!="string"||le.date<Oe||le.date>Ft)continue;const ct=S(le).total;ct>ot&&(ot=ct)}const Ne=G(pe,le=>Ba?`${le}\u6708`:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][le-1]),cellByKey=new Map;for(const col of Ne.columns)for(const cell of col)!cell.future&&cellByKey.set(cell.key,cell);const monthByCol=new Map;for(const m_ of Ne.months)monthByCol.set(m_.index,m_.label);const tn=Ft,wr=[];for(let le=6;le>=0;le-=1){const ct=new Date(pe.today);ct.setDate(ct.getDate()-le);const We=ce(ct),Mt=pe.byDate.get(We),ma=S(Mt);wr.push({key:We,level:O(ma.total,ot)})}return{ot,Ne,wr,tn,cellByKey,monthByCol}},[St,Ba]),_e=Ba?{title:"\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE",unit:"tokens",input:"\u8F93\u5165",output:"\u8F93\u51FA",cacheRead:"\u7F13\u5B58\u8BFB\u53D6",calls:"\u8C03\u7528",empty:"\u5F53\u5929\u6CA1\u6709\u7528\u91CF\u8BB0\u5F55"}:{title:"Daily usage heatmap",unit:"tokens",input:"In",output:"Out",cacheRead:"Cache",calls:"Calls",empty:"No usage recorded that day"},ht=Ba?["\u4E00","","\u4E09","","\u4E94","",""]:["M","","W","","F","",""],ka=lt?cellByKey.get(lt.key)||null:null,ft=ka?S(ka.day):null,qt=ft?ft.total:0,Wa=(le,ct)=>{if(Be||zt.current||!ct)return;const We=ct.getBoundingClientRect(),Mt=We.left+We.width/2,ma=Math.min(Math.max(Mt,100),Math.max(100,window.innerWidth-100)),La=We.top-8;Je({key:le.key,left:ma,top:La})};const rr=ka&&ft?t("div",{className:"facet-hero-tip",role:"tooltip",style:{left:`${lt.left}px`,top:`${lt.top}px`}},t("div",{className:"facet-hero-tip-head"},ka.label),t("div",{className:"facet-hero-tip-total"},ie(qt),t("span",null,_e.unit)),ft.total>0?t("div",{className:"facet-hero-tip-rows"},t("span",null,`${_e.input} ${ie(ft.input)}`),t("span",null,`${_e.output} ${ie(ft.output)}`),t("span",null,`${_e.cacheRead} ${ie(ft.cacheRead)}`),t("span",null,`${_e.calls} ${M(ft.calls)}`)):t("div",{className:"facet-hero-tip-muted"},_e.empty)):null;const _hS=lt!==null;return o.useEffect(()=>{if(!_hS)return;const le=()=>Je(null);return window.addEventListener("scroll",le,!0),window.addEventListener("resize",le),()=>{window.removeEventListener("scroll",le,!0),window.removeEventListener("resize",le)}},[_hS]),_useStyle(o,"heatmap-card",Ka+Se),t("div",{ref:Ye,className:"facet-heatmap-dock"},t("div",{className:"facet-heatmap-column"},t("section",{ref:Pt,className:"facet-heatmap-card","data-facet-heatmap":"","data-auth":"prism-ledger","data-collapsed":Be?"true":"false","aria-label":_e.title,onPointerDown:le=>le.stopPropagation(),onClick:le=>{le.stopPropagation(),Be&&(Je(null),de(!1))}},t("div",{ref:jt,className:"facet-heatmap-head"},t("span",{ref:Ht,className:"facet-heatmap-title"},_e.title),t("span",{ref:qa,className:"facet-heatmap-stats","aria-hidden":Be?void 0:"true"},Ba?t(o.Fragment,null,t("span",{className:"facet-heatmap-stats-label"},"\u4ECA\u65E5\u7528\u91CF"),t("strong",null,ie(U))):t(o.Fragment,null,t("strong",null,ie(U)),t("span",{className:"facet-heatmap-stats-label"},"today"))),t("span",{ref:Xa,className:"facet-heatmap-mini","aria-hidden":!0},wr.map(le=>t("span",{key:le.key,className:`hero-mini-cell ${oe(le.level)}`}))),t("div",{ref:Da,className:"facet-heatmap-controls"},t("button",{type:"button",className:"facet-heatmap-toggle","aria-expanded":!Be,"aria-label":he(Be?"heatmap.expand":"heatmap.collapse"),title:he(Be?"heatmap.expand":"heatmap.collapse"),onClick:le=>{le.stopPropagation(),Je(null),de(!Be)}},t("svg",{ref:ja,width:12,height:12,viewBox:"0 0 12 12",fill:"none","aria-hidden":!0},t("path",{d:"M3 4.5L6 7.5L9 4.5",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}))))),t("div",{ref:la,className:"facet-heatmap-well-wrap","aria-hidden":Be?"true":void 0,inert:Be?"":void 0},t("div",{ref:ae,className:"facet-heatmap-well-clip"},t("div",{className:"facet-heatmap-well"},t("div",{className:"facet-heatmap-body",onScroll:()=>Je(null)},t("div",{className:"hero-heat"},t("div",{className:"hero-months",style:{gridTemplateColumns:`repeat(${Ne.weeks}, minmax(0, 1fr))`},"aria-hidden":!0},Ne.columns.map((le,ct)=>t("span",{key:`m${ct}`},monthByCol.get(ct)||""))),t("div",{className:"ts-heat",onMouseLeave:()=>Je(null)},t("div",{className:"ts-weekdays","aria-hidden":!0},ht.map((le,ct)=>t("span",{key:`w${ct}`},le))),t("div",{className:lt?"ts-grid ts-grid-has-sel":"ts-grid",role:"group","aria-label":_e.title},Ne.columns.map((le,ct)=>t("div",{key:`c${ct}`,className:"ts-col"},le.map(We=>{const Mt=We.day===void 0?void 0:S(We.day),ma=Mt===void 0?0:Mt.total,La=We.future?0:O(ma,ot),Fa=`${ie(ma)} ${_e.unit}`;return t("button",{key:We.key,type:"button",className:`ts-cell ${oe(La)}${We.future?" ts-cell-future":""}${We.key===tn?" facet-heatmap-today":""}${lt?.key===We.key?" ts-cell-selected":""}`,disabled:We.future,"data-level":String(La),"data-date":We.key,tabIndex:We.key===(lt?.key??tn)?0:-1,"aria-label":`${We.key} \xB7 ${Fa}`,onClick:We.future?void 0:pa=>Wa(We,pa.currentTarget),onMouseEnter:We.future?void 0:pa=>Wa(We,pa.currentTarget),onFocus:We.future?void 0:pa=>Wa(We,pa.currentTarget),onBlur:()=>Je(pa=>pa?.key===We.key?null:pa)})})))))))))),rr&&(f?.createPortal&&typeof document<"u"?f.createPortal(rr,document.body):rr))))}return function({collapsePreference:J,onToggleCollapse:de,onMotionStart:CeS,onMotionEnd:Ce,t:he}){return t(mt,null,t(me,{collapsePreference:J,onToggleCollapse:de,onMotionStart:CeS,onMotionEnd:Ce,t:he}))}}var Jt=Eo("react"),pn="dsh-prism-ledger",On="conversation.input.dock",Fn='button,a,input,textarea,select,label,[contenteditable],[role="button"],[role="checkbox"],[role="switch"],[role="tab"],[role="combobox"],[role="dialog"],[role="menu"],[role="listbox"],[data-composer-card],[data-facet-heatmap],.ag-v2-mascot-actor,.ag-v2-mini-crab-canvas,.facet-pet-overlay',Qt=bl(Jt),ar=No(Jt),Lt=xl(Jt),Wt=T(Jt),sa=Kt(Jt,Eo("react-dom")),Ca=Et(Jt);function Lr(o){const f=o?.closest?.("[data-conversation-content]");if(!f)return;const t=(k,S,O)=>{if(!(O>0))return;const oe=Number.parseFloat(k.style.getPropertyValue(S));Number.isFinite(oe)&&Math.abs(oe-O)<.5||k.style.setProperty(S,`${O}px`)},l=f.offsetWidth;if(l>0){t(f,"--dsh-conversation-column-width",l);let k=null;try{const S=window.localStorage.getItem("dsh.conversation.contentWidth");if(S!==null){const O=Number(S);Number.isFinite(O)&&O>0&&(k=O)}}catch{}if(k!==null&&!f.style.getPropertyValue("--dsh-chat-user-width")){const S=Math.max(640,l-176),O=Math.min(Math.max(k,640),S);f.style.setProperty("--dsh-chat-user-width",`${O}px`)}}const m=f.querySelector("[data-conversation-scroll]");if(m){t(f,"--dsh-conversation-viewport-width",m.clientWidth);const k=m.querySelector("[data-composer-seat]");k&&t(m,"--dsh-composer-height",k.offsetHeight),t(m,"--dsh-conversation-viewport-height",m.clientHeight)}}function da({hero:o,children:f,controller:t,t:l}){const m=Jt.useSyncExternalStore(t.subscribe,()=>t.get().heroSweep),k=Jt.useSyncExternalStore(t.subscribe,()=>t.get().convBg),S=Jt.useSyncExternalStore(Fi.subscribe,Fi.get),O=Jt.useSyncExternalStore(t.subscribe,()=>t.get().heatmapCollapsed),oe=Jt.useSyncExternalStore(t.subscribe,()=>t.getResolvedPalette()),ce=Jt.useSyncExternalStore(t.subscribe,()=>t.get().accent),se=Jt.useSyncExternalStore(t.subscribe,()=>t.get().glass),G=Jt.useSyncExternalStore(t.subscribe,()=>t.getColorScheme()),Q=oe!=="off",$=(o?m:k)&&Q,ie=Jt.useRef(null),M=Jt.useRef(null);Jt.useLayoutEffect(()=>{const de=M.current,Ce=de?.closest?.("[data-conversation-content]");Lr(de);const he=Ce&&Ce.offsetWidth<=0?window.requestAnimationFrame(()=>Lr(de)):0,be=de&&po.get(de.ownerDocument)?.owner;return be?.wake(),()=>{he&&window.cancelAnimationFrame(he),be?.wake()}},[o]),Jt.useEffect(()=>{if(!$)return;const de=window.requestAnimationFrame(()=>{ie.current?.refreshCalmZones?.()});return()=>window.cancelAnimationFrame(de)},[$,S,O]),Jt.useEffect(()=>{o&&Fi.ping()},[o]);const Se=Jt.useCallback(de=>{$&&ie.current?.onPointerEnter(de.clientX,de.clientY)},[$]),mt=Jt.useCallback(de=>{$&&ie.current?.onPointerMove(de.clientX,de.clientY)},[$]),me=Jt.useCallback(()=>{$&&ie.current?.onPointerLeave()},[$]),J=Jt.useCallback(de=>{if(!$)return;if(de.button!==0){ie.current?.onInteraction();return}const Ce=de.target;if(Ce instanceof Element&&Ce.closest(Fn)){ie.current?.onInteraction();return}ie.current?.onPointerDown(de.clientX,de.clientY)},[$]);return Jt.createElement("div",{className:"facet-hero-stage",ref:M,"data-facet-scene":o?"hero":"active",style:{display:"var(--facet-hero-display, contents)"},onPointerEnter:Se,onPointerMove:mt,onPointerLeave:me,onPointerDown:J},$?Jt.createElement(Wt,{palette:oe,accent:ce,scheme:G,glass:se,handleRef:ie}):null,o&&S?Jt.createElement(sa,{collapsePreference:O,onToggleCollapse:t.setHeatmapCollapsed,onMotionStart:()=>ie.current?.setMotionPaused?.(!0),onMotionEnd:()=>{ie.current?.setMotionPaused?.(!1),ie.current?.refreshCalmZones?.()},scheme:G,glass:se,t:l}):null,Jt.createElement(Ca,{controller:t}),Jt.createElement(ar,{controller:t,t:l}),f)}var It={inject:["theme","slots","locale"],apply(o){let f;o.effect(()=>{const l=[],m=()=>{try{f?.dispose()}finally{l.reverse().forEach(k=>k())}};try{for(const k of ms)l.push(o.theme.register(k));return f=Pn(o),f.sync(),m}catch(k){throw m(),k}});const t=hl(o);o.effect(()=>o.locale.register(pn,Xi)),o.effect(()=>So()),o.effect(()=>()=>window.__dshPrismSplashDispose?.()),Zc({controller:f,t,React2:Jt,HeroStage:da,Workspace:c(Jt)}),o.slots.inject(On,()=>{let l;const m=()=>{f.get().petRoster!=="none"&&f.isFacetActive()?l??=o.slots.register({name:On,id:"facet-pixel-pet",order:50,locale:pn},S=>Jt.createElement(Lt,{...S,ctx:o,controller:f})):(l?.(),l=void 0)};m();const k=f.subscribe(m);return()=>{k(),l?.()}}),o.slots.inject("settings.general.group",()=>o.slots.register({name:"settings.general.group",id:"dsh-prism-skin",order:15,label:()=>t("title"),locale:pn},l=>Jt.createElement(Qt,{controller:f,t:typeof l.t=="function"?l.t:t})))}};return It})(),Ao=null,Gc=(ke,Na)=>{const v=Na.React2,zr=Na.HeroStage,en=Na.controller,xn=Na.t,kn=Na.Workspace;ke.slots.inject("shell.overlay",()=>ke.slots.register({name:"shell.overlay",id:"facet-workspace-field",locale:"dsh-prism-ledger",order:0},()=>v.createElement(kn,{controller:en}))),ke.slots.inject("conversation.hero.frame",()=>ke.slots.register({name:"conversation.hero.frame",id:"facet-hero-stage",locale:"dsh-prism-ledger",order:10},on=>v.createElement(zr,{...on,controller:en,t:typeof on.t=="function"?on.t:xn})))};let Zc=ke=>{Ao=ke};var Vc=(function(){return{name:"dsh-prism-ledger-heatmap",inject:["slots"],apply(ke){ke.effect(()=>{const Na=setInterval(()=>{!Ao||!Ao.controller||(clearInterval(Na),Gc(ke,Ao))},50);return()=>{clearInterval(Na)}}),ke.effect(()=>{Fi.ping();const Na=[400,900].map(en=>window.setTimeout(Fi.ping,en)),v=()=>Fi.ping(),zr=window.setInterval(Fi.ping,6e4);return window.addEventListener("focus",v),window.addEventListener("popstate",v),document.addEventListener("visibilitychange",v),()=>{window.clearInterval(zr),Na.forEach(en=>window.clearTimeout(en)),window.removeEventListener("focus",v),window.removeEventListener("popstate",v),document.removeEventListener("visibilitychange",v)}})}}})(),Jc=(function(){const ke=Eo("react"),Na=Eo("react-dom"),v=ke.createElement,zr="dsh-prism-ledger.spend",en="dsh-prism-ledger#prism-ledger",xn="dsh-prism-ledger#prism-ledger-ledger",kn="dsh-prism-ledger.spend",ci={zh:{nav:"\u6D88\u8017",rowConfigNote:"\u5728\u300C\u8BBE\u7F6E \u2192 \u8D26\u53F7\u4E0E\u4F59\u989D\u300D\u4E2D\u67E5\u770B\u7528\u91CF\u7EDF\u8BA1\u548C\u4F4E\u4F59\u989D\u63D0\u9192\uFF1B\u4E0B\u65B9\u53EF\u5F00\u5173\u5361\u7247\u6309\u538B\u503E\u659C\u3002",usageCard:"\u7528\u91CF\u7EDF\u8BA1",totalUsage:"\u7D2F\u8BA1\u7528\u91CF",lowReminder:"\u4F4E\u4F59\u989D\u63D0\u9192",prismRowConfigNote:"\u914D\u8272\u3001\u5F3A\u8C03\u8272\u3001\u5149\u5B66\u78E8\u7802\u548C\u4F19\u4F34\u9635\u5BB9\u5728\u300C\u8BBE\u7F6E \u2192 \u901A\u7528\u8BBE\u7F6E \u2192 \u76AE\u80A4\u300D\u4E2D\u8C03\u6574\u3002",title:"\u6D88\u8017",today:"\u4ECA\u65E5\u7528\u91CF",tokens:"tokens",range7:"\u8FD1 7 \u5929",range30:"\u8FD1 30 \u5929",avgDaily:"\u65E5\u5747\u7528\u91CF",cacheHitShort:"\u7F13\u5B58\u547D\u4E2D",compositionOn:"\u7528\u91CF\u6784\u6210\uFF08{day}\uFF09",compositionPlain:"\u7528\u91CF\u6784\u6210",todayShort:"\u4ECA\u65E5",trendTitle:"14 \u5929\u8D8B\u52BF",heatmap:"\u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE",inputTokens:"\u8F93\u5165",outputTokens:"\u8F93\u51FA",cacheRead:"\u7F13\u5B58\u8BFB\u53D6",cacheWrite:"\u7F13\u5B58\u5199\u5165",streakDays:"\u8FDE\u7EED\u5929\u6570",calls:"\u8BF7\u6C42\u6570",empty:"\u8FD8\u6CA1\u6709\u53EF\u7EDF\u8BA1\u7684\u7528\u91CF\u8BB0\u5F55\uFF0C\u5F00\u59CB\u4E00\u6B21\u5BF9\u8BDD\u5373\u53EF\u3002",loading:"\u6B63\u5728\u7EDF\u8BA1\u672C\u673A\u7684\u4F1A\u8BDD\u65E5\u5FD7\u2026",loadFailed:"\u52A0\u8F7D\u5931\u8D25\uFF1A",incompleteWarning:"\u6709 {n} \u4E2A\u4F1A\u8BDD\u8BFB\u53D6\u5931\u8D25\uFF0C\u7EDF\u8BA1\u53EF\u80FD\u4E0D\u5B8C\u6574\uFF1B\u7A0D\u540E\u4F1A\u81EA\u52A8\u91CD\u8BD5\u3002",retry:"\u91CD\u8BD5",noUsageThatDay:"\u5F53\u5929\u6CA1\u6709\u7528\u91CF\u8BB0\u5F55",weekdayMon:"\u4E00",weekdayWed:"\u4E09",weekdayFri:"\u4E94",weekdaySun:"\u65E5",balanceTitle:"\u4F59\u989D\u4E0E\u5CF0\u8C37",bonusBalance:"\u8D60\u91D1",balanceLoading:"\u52A0\u8F7D\u4E2D\u2026",balanceSignedOut:"\u767B\u5F55\u540E\u663E\u793A\u4F59\u989D",balanceUnavailable:"\u524D\u5F80\u5F00\u653E\u5E73\u53F0\u67E5\u770B",peak:"\u9AD8\u5CF0",offPeak:"\u4F4E\u8C37",peakShort:"\u5CF0",offPeakShort:"\u8C37",peakDiscount:"\u4F4E\u8C37 50%",peakUntilPeak:"\u9884\u8BA1 {span}\u540E\u8F6C\u9AD8\u5CF0",peakUntilOff:"\u9884\u8BA1 {span}\u540E\u8F6C\u4F4E\u8C37",unitMinute:"\u5206\u949F",unitHour:"\u5C0F\u65F6",unitDay:"\u5929",peakWeekendOff:"\u5468\u672B",peakHolidayOff:"\u8282\u5047\u65E5",peakStripHead:"\u5CF0\u8C37 \xB7 \u5317\u4EAC\u65F6\u95F4 \xB7 \u4ECA\u5929 00:00\u201324:00",lowBalanceTitle:"\u4F59\u989D\u504F\u4F4E",lowBalanceBody:"\u5F53\u524D {balance}\uFF0C\u4F4E\u4E8E\u8BBE\u5B9A\u7684 {threshold}\u3002",lowBalanceTopUp:"\u5145\u503C",lowBalanceDismiss:"\u77E5\u9053\u4E86",effectsTitle:"\u754C\u9762\u6548\u679C",effectsPress:"\u5361\u7247\u6309\u538B\u503E\u659C",effectsPressHint:"\u9F20\u6807\u538B\u5230\u5361\u7247\u89D2\u843D\u65F6\u90A3\u4E00\u89D2\u5411\u5185\u6C89",lowThresholdLabel:"\u6700\u4F4E\u4F59\u989D",lowThresholdHint:"\u4F59\u989D\u4F4E\u4E8E\u6B64\u503C\u65F6\u63D0\u9192\uFF1B0 \u5173\u95ED",lowThresholdOff:"\u5173\u95ED",peakWindowsHint:"\u9AD8\u5CF0 09:00\u201312:00\u300114:00\u201318:00",monthLabel:"{m}\u6708",renderFailed:"\u7528\u91CF\u89C6\u56FE\u6E32\u67D3\u5931\u8D25\uFF1A{msg}",metricTotal:"\u603B\u7528\u91CF",metricOutput:"\u8F93\u51FA",metricCache:"\u7F13\u5B58",metricCalls:"\u8BF7\u6C42"},en:{nav:"Spend",rowConfigNote:"Usage statistics and the low-balance reminder live under Settings \u2192 Account & balance; toggle card press tilt below.",usageCard:"Usage",totalUsage:"Total usage",lowReminder:"Low-balance reminder",prismRowConfigNote:"Palette, accent, optical glass and companions live under Settings \u2192 General \u2192 Skin.",title:"Spend",today:"Today",tokens:"tokens",range7:"7 days",range30:"30 days",avgDaily:"Daily average",cacheHitShort:"Cache hit",compositionOn:"Composition ({day})",compositionPlain:"Composition",todayShort:"Today",trendTitle:"14-day trend",heatmap:"Daily usage heatmap",inputTokens:"Input",outputTokens:"Output",cacheRead:"Cache read",cacheWrite:"Cache write",streakDays:"Day streak",calls:"Requests",empty:"No usage recorded yet \u2014 start a conversation first.",loading:"Folding local session logs\u2026",loadFailed:"Failed to load: ",incompleteWarning:"{n} session(s) could not be read; totals may be incomplete and will retry automatically.",retry:"Retry",noUsageThatDay:"No usage recorded that day",weekdayMon:"Mon",weekdayWed:"Wed",weekdayFri:"Fri",weekdaySun:"Sun",balanceTitle:"Balance & peak hours",bonusBalance:"Granted",balanceLoading:"Loading\u2026",balanceSignedOut:"Sign in to view balance",balanceUnavailable:"View on Platform",peak:"Peak",offPeak:"Off-peak",peakShort:"Peak",offPeakShort:"Off",peakDiscount:"Off-peak 50%",peakUntilPeak:"peak in {span}",peakUntilOff:"off-peak in {span}",unitMinute:"min",unitHour:"h",unitDay:"d",peakWeekendOff:"weekend",peakHolidayOff:"holiday",peakStripHead:"Peak hours \xB7 Beijing time \xB7 today 00:00\u201324:00",lowBalanceTitle:"Low balance",lowBalanceBody:"Currently {balance}, below your {threshold} threshold.",lowBalanceTopUp:"Top up",lowBalanceDismiss:"Got it",effectsTitle:"Motion",effectsPress:"Card press tilt",effectsPressHint:"The corner under the pointer sinks into the screen",lowThresholdLabel:"Minimum balance",lowThresholdHint:"Warn below this value; 0 turns it off",lowThresholdOff:"off",peakWindowsHint:"peak 09:00\u201312:00, 14:00\u201318:00",monthLabel:"{m}",renderFailed:"Usage view failed to render: {msg}",metricTotal:"All",metricOutput:"Output",metricCache:"Cache",metricCalls:"Calls"}},Ei=`
/* ==========================================================================
   \u7528\u91CF\u89C6\u56FE\uFF08Token Spend\uFF09\u6837\u5F0F
   - \u9876\u680F / \u884C\u914D\u7F6E\u9875\u5F00\u5173 / \u5E95\u90E8\u4F59\u989D\u5361\u7247 / \u4FA7\u680F\u4F59\u989D\u4E0E 24h \u5CF0\u8C37\u6761
   - \u4E3B\u533A\u5361\u7247\uFF1A\u4ECA\u65E5\u7528\u91CF\u3001\u6307\u6807\u7816\u3001\u6BCF\u65E5\u70ED\u529B\u56FE\u3001\u7528\u91CF\u6784\u6210 + 14 \u5929\u8D8B\u52BF\u3001\u5F53\u5929\u660E\u7EC6
   \u53CC\u4E3B\u9898\uFF1A\u6DF1\u8272\u4E3A\u9ED8\u8BA4\uFF1B\u6D45\u8272\u7531 body:not([data-ds-dark-theme]) \u8986\u76D6\u3002
   ========================================================================== */

/* ---------- \u4E3B\u9898\u53D8\u91CF ---------- */
.ts-page,
body[data-ds-dark-theme] .ts-page {
  --ts-divider: rgba(255, 255, 255, 0.085);
  --ts-surface-subtle: rgba(255, 255, 255, 0.045);
  --ts-blue: #4da3ff;
  --ts-amber: #ff9f0a;
  --ts-amber-soft: rgba(255, 159, 10, 0.16);
  --ts-red: #ff453a;
  --ts-red-soft: rgba(255, 69, 58, 0.16);
  --ts-tile-bg: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));
  --ts-card-border: var(--dsw-alias-settings-card-stroke, rgba(255, 255, 255, 0.2));
  --ts-row-border: rgba(255, 255, 255, 0.085);
  --ts-seg-bg: rgba(255, 255, 255, 0.08);
  --ts-seg-on-bg: rgba(255, 255, 255, 0.20);
  --ts-chip-hover: rgba(255, 255, 255, 0.08);
  --ts-trend-bg: #24345c;
  --ts-trend-hi: #5e86ff;
}
body:not([data-ds-dark-theme]) .ts-page {
  --ts-divider: rgba(15, 23, 42, 0.075);
  --ts-surface-subtle: rgba(15, 23, 42, 0.032);
  --ts-blue: #007aff;
  --ts-amber: #ff9500;
  --ts-amber-soft: rgba(255, 149, 0, 0.13);
  --ts-red: #ff3b30;
  --ts-red-soft: rgba(255, 59, 48, 0.11);
  --ts-tile-bg: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));
  --ts-card-border: var(--dsw-alias-settings-card-stroke, #cfd3d6);
  --ts-row-border: #ebeef2;
  --ts-seg-bg: #ebeef2;
  --ts-seg-on-bg: #ffffff;
  --ts-chip-hover: #ebeef2;
  --ts-trend-bg: #d6e4ff;
  --ts-trend-hi: #4d6bfe;
}

/* ---------- \u52A8\u753B\u5173\u952E\u5E27 ---------- */
@keyframes ts-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* \u7FFB\u9875\u6570\u5B57\uFF1A\u65E7\u5B57\u7B26\u5411\u4E0A\u63A8\u51FA\u3001\u65B0\u5B57\u7B26\u4ECE\u4E0B\u65B9\u9876\u8FDB\uFF0C\u53EA\u6709\u53D8\u5316\u7684\u90A3\u4E00\u4F4D\u52A8\u3002
   \u4F4D\u79FB\u662F 115% \u800C\u4E0D\u662F 100%\uFF1A\u5B57\u5F62\u58A8\u8FF9\u6BD4\u884C\u76D2\u9AD8\uFF0834px \u5B57\u53F7\u4E0B\u58A8\u8FF9 44px\u3001\u884C\u76D2
   39.44px\uFF09\uFF0C\u53EA\u632A 100% \u4F1A\u5728\u7A97\u53E3\u8FB9\u7F18\u7559\u4E0B\u4E00\u5C0F\u622A\u65E7\u6570\u5B57\u3002 */
@keyframes ts-flip-up {
  from { transform: translateY(0); }
  to { transform: translateY(-115%); }
}
@keyframes ts-flip-in {
  from { transform: translateY(115%); }
  to { transform: translateY(0); }
}
/* \u4F4D\u6570\u53D8\u5C11\u65F6\uFF0C\u5DE6\u4FA7\u591A\u51FA\u6765\u7684\u8865\u4F4D\u683C\u548C\u7FFB\u9875\u540C\u6B65\u6536\u5BBD\uFF0C\u6570\u5B57\u5728\u53D8\u5316\u8FC7\u7A0B\u4E2D\u8FDE\u7EED\u6ED1\u5230\u5BF9\u9F50\u4F4D\u7F6E\u3002 */
@keyframes ts-flip-collapse {
  from { width: 1ch; }
  to { width: 0; }
}
/* \u6D6E\u5C42\u8FDB/\u9000\u573A\u5171\u7528\u7684\u4E00\u7EC4\u52A8\u753B\uFF1A\u53EA\u52A8 opacity \u4E0E\u72EC\u7ACB\u7684 scale \u5C5E\u6027\uFF0C\u4E0D\u78B0 transform\u3002
   \u8FD9\u6837\u5E26 transform: translateX(-50%) \u7684\u6D6E\u5C42\uFF08.ts-tip\uFF09\u548C\u666E\u901A\u6D6E\u5C42\u90FD\u80FD\u76F4\u63A5\u5957\u7528\uFF0C
   \u4E0D\u4F1A\u4E92\u76F8\u8986\u76D6\u3002\u65F6\u95F4\u90FD\u63A7\u5236\u5728 140\u2013200ms\uFF1A\u591F\u770B\u5230\u300C\u6D6E\u8D77\u300D\uFF0C\u53C8\u4E0D\u62D6\u6C93\u3002 */
@keyframes ts-float-in {
  from { opacity: 0; scale: 0.96; }
  to { opacity: 1; scale: 1; }
}
@keyframes ts-float-out {
  from { opacity: 1; scale: 1; }
  to { opacity: 0; scale: 0.97; }
}

/* ---------- \u9875\u9762\u9AA8\u67B6\u4E0E\u6807\u9898\u680F ---------- */
.ts-page {
  container-type: inline-size;
  container-name: ts-page;
  display: flex;
  flex-direction: column;
  gap: 14px;
  
  padding: 0 4px 32px;
  color: var(--dsw-alias-label-primary);
}
/* Cards and controls use the ledger typography; keep heading exclusion for compatibility. */
.ts-page > :not(.ts-head) {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* \u5BBF\u4E3B\u4E3B\u9898\u82E5\u5168\u5C40\u8BBE\u4E86 corner-shape: squircle\uFF0C\u663E\u5F0F\u4FDD\u4F4F\u771F\u5706\u5F62\u548C\u771F\u80F6\u56CA\u5F62 */
.ts-trend-col,
.ts-trend-bar,
.ts-tl-cell,
.ts-tl-mark,
.tsb-badge::before,
.tsb-dot,
.tsb-low-action {
  corner-shape: round;
}

/* \u884C\u9AD8\u5199\u5728\u5BB9\u5668\u4E0A\uFF0C\u9759\u6001\u5B57\u7B26\u4E0E\u7FFB\u9875\u7A97\u53E3\u5171\u7528\u540C\u4E00\u5957\u884C\u76D2\uFF0C\u57FA\u7EBF\u624D\u5BF9\u5F97\u9F50\u3002
   \u7A97\u53E3\u4E0D\u80FD\u52A0 padding\uFF1A\u7EDD\u5BF9\u5B9A\u4F4D\u7684\u65E7\u5B57\u7B26\u4EE5 padding box \u5B9A\u4F4D\u3001\u65B0\u5B57\u7B26\u4EE5 content box
   \u5B9A\u4F4D\uFF0C\u4E00\u65E6\u6709 padding \u4E24\u8005\u5C31\u4F1A\u9519\u5F00\u51E0\u5341\u5206\u4E4B\u4E00 em\u3002 */
.ts-flip { display: inline-flex; align-items: baseline; font-variant-numeric: tabular-nums; line-height: 1.16; }
.ts-flip-static { display: inline-block; }
.ts-flip-cell {
  position: relative;
  display: inline-block;
  min-width: 0;
  /* \u7528 clip-path \u4EE3\u66FF overflow:hidden\uFF1Aoverflow \u4F1A\u628A inline-block \u7684\u57FA\u7EBF\u6539\u6210
     \u5E95\u8FB9\uFF0C\u548C\u9759\u6001\u5B57\u7B26\u6DF7\u6392\u65F6\u6574\u4E32\u6570\u5B57\u4F1A\u4E0A\u4E0B\u9519 1px\uFF1Bclip-path \u53EA\u88C1\u5207\u4E0D\u6539\u57FA\u7EBF\u3002 */
  clip-path: inset(0);
}
.ts-flip-out,
.ts-flip-in { display: block; }
/* \u65B0\u5B57\u7B26\u7559\u5728\u6B63\u5E38\u6D41\u91CC\uFF0C\u7A97\u53E3\u5BBD\u5EA6\u7531\u5B83\u51B3\u5B9A\uFF1B\u65E7\u5B57\u7B26\u7EDD\u5BF9\u5B9A\u4F4D\u76D6\u5728\u4E0A\u9762\u5F80\u4E0A\u6ED1\u3002
   fill-mode \u5FC5\u987B\u662F forwards\uFF1A\u52A8\u753B\u7ED3\u675F\u540E\u65E7\u5B57\u7B26\u8981\u505C\u5728\u7A97\u53E3\u5916\uFF0C\u5426\u5219\u5B83\u4F1A\u5F39\u56DE\u539F\u4F4D
   \u6C38\u4E45\u76D6\u4F4F\u65B0\u6570\u5B57\u3002 */
.ts-flip-in { will-change: transform; animation: ts-flip-in 260ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
.ts-flip-out {
  position: absolute;
  inset: 0;
  will-change: transform;
  animation: ts-flip-up 260ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
}
.ts-flip-cell-collapse {
  animation: ts-flip-collapse 260ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
}
/* \u8865\u4F4D\u683C\u6536\u5BBD\u65F6\u4FDD\u6301\u65E7\u5B57\u7B26\u81EA\u8EAB\u5BBD\u5EA6\uFF0C\u53EA\u7531\u7236\u7EA7\u88C1\u526A\u7A97\u53E3\u6536\u6389\uFF0C\u907F\u514D\u65E7\u6570\u5B57\u88AB\u6A2A\u5411\u6324\u6241\u3002 */
.ts-flip-cell-collapse .ts-flip-out {
  right: auto;
  width: 1ch;
}
@media (prefers-reduced-motion: reduce) {
  .ts-flip-in, .ts-flip-out, .ts-flip-cell-collapse { animation: none; }
  .ts-flip-out { display: none; }
  .ts-flip-in { position: static; }
  .ts-flip-cell-collapse { width: 0; }
}

/* Plugin configuration panel. */

.ts-config-note { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-secondary); }
.ts-config-page { display: flex; flex-direction: column; gap: 16px; }
.ts-config-group { display: flex; flex-direction: column; gap: 10px; margin: 0; }
.ts-config-group-title { margin: 0; font-size: 13px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.ts-config-card { padding: 0 16px; border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2)); border-radius: var(--dsw-radius-xl, 20px); background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2)); }
.ts-config-row { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 16px 0; }
.ts-config-row-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
.ts-config-row-title { font-size: 14px; line-height: 22px; font-weight: 400; color: var(--dsw-alias-label-primary); }
.ts-config-row-desc { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }

/* DSH \u539F\u751F\u540C\u6B3E\u5F00\u5173\uFF1A\u4E0E\u5B98\u65B9\u8BBE\u7F6E\u91CC\u7684 Switch \u5C3A\u5BF8/\u914D\u8272\u4E00\u81F4 */
.ts-toggle {
  box-sizing: border-box;
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
  transition: background-color 120ms ease;
}
.ts-toggle.ts-toggle-on { background: var(--dsw-alias-brand-primary); }
.ts-toggle:disabled { cursor: default; opacity: .5; }
.ts-toggle-knob {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform 120ms ease;
}
.ts-toggle:not(.ts-toggle-on) .ts-toggle-knob { background: var(--dsw-alias-switch-thumb); }
.ts-toggle.ts-toggle-on .ts-toggle-knob { transform: translateX(16px); }
.ts-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .ts-toggle, .ts-toggle-knob { transition: none; }
}

/* ---------- \u5361\u7247\u57FA\u7840 ---------- */
/* \u539F\u751F\u767D\u5E95 + 0.5px \u5B98\u65B9\u63CF\u8FB9 + \u6781\u6D45\u6295\u5F71\uFF08\u4E0D\u8D70\u6BDB\u73BB\u7483\uFF09 */
.ts-card {
  position: relative;
  border-radius: var(--dsw-radius-xl, 20px);
  overflow: hidden;
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2, #fff));
  border: 0.5px solid var(--ts-card-border, #cfd3d6);
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.03);
  transition: border-color 180ms ease;
}
body[data-ds-dark-theme] .ts-card {
  box-shadow: none;
}
/*
 * \u5361\u7247\u6309\u538B\u503E\u659C\uFF1A\u6307\u9488\u538B\u5728\u54EA\u4E00\u89D2\uFF0C\u90A3\u4E00\u89D2\u5C31\u5411\u5C4F\u5E55\u91CC\u6C89\u3002
 *
 * --ts-tilt-x / --ts-tilt-y  \u7531 JS \u7B97\u597D\u7684 rotateX / rotateY \u89D2\u5EA6
 * --ts-sink                  \u9884\u4E58\u597D\u7684\u7F29\u653E\u7CFB\u6570\uFF08scale(calc()) \u5728 Chromium \u91CC
 *                            \u89E3\u6790\u4E0D\u51FA\u6765\uFF0C\u4F1A\u9759\u9ED8\u9000\u5316\u6210\u5355\u4F4D\u77E9\u9635\uFF09
 *
 * \u7528 perspective + rotateX/Y \u505A\u771F 3D \u503E\u659C\uFF0C\u6CA1\u6709\u53E0\u52A0\u4EFB\u4F55\u5149\u6591\u6216\u6E10\u53D8\u2014\u2014\u89C2\u611F\u6765\u81EA
 * \u51E0\u4F55\u672C\u8EAB\u3002transform-origin \u53D6\u4E2D\u5FC3\uFF0C\u538B\u5DE6\u4E0A\u89D2\u65F6\u5DE6\u4E0A\u89D2\u540E\u6C89\u3001\u53F3\u4E0B\u89D2\u5FAE\u7FD8\u3002
 * \u53EA\u52A8 transform\uFF0C\u4E0D\u6539\u5C3A\u5BF8\uFF0C\u5468\u56F4\u5185\u5BB9\u4E0D\u4F1A\u8DF3\u52A8\u3002
 */
.ts-card.ts-card-pressed,
.ts-tile.ts-card-pressed,
.ts-comp-tile.ts-card-pressed {
  transform:
    perspective(900px)
    rotateX(var(--ts-tilt-x, 0deg))
    rotateY(var(--ts-tilt-y, 0deg))
    scale(var(--ts-sink, 1));
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .ts-card.ts-card-pressed,
  .ts-tile.ts-card-pressed,
  .ts-comp-tile.ts-card-pressed { transform: none; }
}

/* \u901A\u7528\u5361\u7247\u5934 */
.ts-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 18px 20px 12px;
}
.ts-card-title {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary);
}

/* ---------- \u5206\u6BB5\u80F6\u56CA\uFF1A12px \u8F68\u9053 + 8px \u9009\u4E2D\u5757\uFF0C\u6307\u793A\u5668\u8DDF\u968F ---------- */
.ts-seg {
  position: relative;
  contain: layout style;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 12px;
  border: 0;
  background: var(--ts-seg-bg);
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
/*
 * \u8DDF\u968F\u5F0F\u6307\u793A\u5668\uFF1A\u4E00\u4E2A\u7EDD\u5BF9\u5B9A\u4F4D\u7684\u6ED1\u5757\uFF0C\u4F4D\u7F6E\u548C\u5BBD\u5EA6\u7531 JS \u6309\u5F53\u524D\u9009\u4E2D\u9879\u91CF\u51FA\u6765\u5199\u8FDB
 * --ts-seg-x / --ts-seg-w\u3002\u62D6\u52A8\u65F6\u5B83\u8DDF\u7740\u6307\u9488\u8D70\u5E76\u6309\u62D6\u52A8\u65B9\u5411\u62C9\u4F38\uFF08--ts-seg-scale\uFF09\uFF0C
 * \u677E\u624B\u5438\u9644\u5230\u6700\u8FD1\u4E00\u9879\u3002\u9009\u4E2D\u6001\u4E0D\u518D\u7531\u6309\u94AE\u80CC\u666F\u8868\u8FBE\uFF0C\u6240\u4EE5\u6309\u94AE\u81EA\u5DF1\u4FDD\u6301\u900F\u660E\u3002
 */
.ts-seg-indicator {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  box-sizing: border-box;
  width: var(--ts-seg-w, 0px);
  /*
   * \u4F4D\u7F6E\u548C\u5F62\u53D8\u5FC5\u987B\u5206\u6210\u4E24\u4E2A\u5C5E\u6027\uFF1A
   *   translate \u2192 \u4F4D\u7F6E\uFF08\u70B9\u51FB\u65F6\u7531 CSS \u8FC7\u6E21\u6ED1\u884C\uFF1B\u62D6\u62FD\u65F6\u7531 JS \u9010\u5E27\u5199\uFF09
   *   transform \u2192 \u53EA\u6709 scaleX\uFF08\u62D6\u52A8\u4E0E\u56DE\u5F39\u65F6\u7531 JS \u9010\u5E27\u5199\uFF0C\u4E0D\u5E26\u8FC7\u6E21\uFF09
   * \u5199\u5728\u4E00\u8D77\u7684\u8BDD\uFF0CJS \u6BCF\u5E27\u6539 scaleX \u4F1A\u8BA9\u6574\u6761 transform \u8FC7\u6E21\u91CD\u65B0\u5F00\u59CB\uFF0C\u4F4D\u79FB\u8DDF\u7740\u6296\u3002
   */
  translate: var(--ts-seg-x, 0px) 0;
  transform: scaleX(var(--ts-seg-scale, 1));
  transform-origin: 50% 50%;
  border-radius: 8px;
  border: 1px solid transparent;
  background: var(--ts-seg-on-bg);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.10);
  pointer-events: none;
  transition: none;
  will-change: translate, transform;
}
/*
 * \u70B9\u51FB\u5207\u6362\uFF08\u4E0D\u662F\u62D6\u52A8\uFF09\u65F6\u7ED9\u4E00\u6BB5\u514B\u5236\u7684\u6ED1\u884C\uFF1A\u8F7B\u5FAE\u7684\u8FC7\u51B2\u968F\u540E\u6536\u4F4F\uFF0C
 * \u957F\u5EA6\u7565\u957F\u4E8E\u89E6\u6478\u60EF\u6027\uFF0C\u4E0D\u62A2\u5185\u5BB9\u672C\u8EAB\u7684\u8282\u594F\u3002
 */
.ts-seg-glide .ts-seg-indicator {
  transition:
    translate 280ms cubic-bezier(0.32, 1.12, 0.36, 1),
    width 280ms cubic-bezier(0.32, 1.12, 0.36, 1),
    transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
@media (prefers-reduced-motion: reduce) {
  .ts-seg-glide .ts-seg-indicator { transition: none; }
}
.ts-seg-btn {
  position: relative;
  z-index: 1;
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 13px;
  line-height: 1.4;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color 160ms ease;
}
.ts-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.ts-seg-btn:focus-visible { outline: 2px solid var(--ts-trend-hi, #4d6bfe); outline-offset: 1px; }
.ts-seg-btn-on { color: var(--dsw-alias-label-primary); font-weight: 600; }

/* ---------- \u4E94\u5757\u6307\u6807\u7816 ---------- */

.ts-tile {
  min-width: 0;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--ts-tile-bg);
  border: 0.5px solid var(--ts-card-border, #cfd3d6);
}
.ts-tile em { display: block; font-style: normal; font-size: 12.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.ts-tile b {
  display: block;
  margin-top: 4px;
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.01em;
  line-height: 1.25;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ---------- \u6BCF\u65E5\u7528\u91CF\u70ED\u529B\u56FE\uFF08\u6241\u5E73\u8272\u5757\uFF0C\u94FA\u6EE1\u5361\u7247\u5BBD\u5EA6\uFF09 ---------- */
.ts-heat-card { position: relative; }
.ts-months {
  display: grid;
  gap: 4px;
  margin: 0 0 6px 24px;
  height: 14px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
}
.ts-month { white-space: nowrap; }
.ts-heat-body { padding: 0 20px 0; }
.ts-heat {
  position: relative;
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  gap: 8px;
  align-items: stretch;
}
.ts-weekdays {
  display: grid;
  grid-template-rows: repeat(7, minmax(0, 1fr));
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  height: 100%;
}
.ts-grid {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 4px;
}
.ts-col {
  display: grid;
  grid-template-rows: repeat(7, auto);
  gap: 4px;
}
.ts-cell {
  position: relative;
  color: var(--dsw-alias-label-primary);
  width: 100%;
  height: 14px;
  border-radius: 4.5px;
  border: 0;
  padding: 0;
  cursor: pointer;
  transition: transform 140ms cubic-bezier(0.25, 0.1, 0.25, 1), background 140ms ease, opacity 160ms ease, box-shadow 140ms ease;
}
/* \u60AC\u505C/\u805A\u7126/\u9009\u4E2D\u7EDF\u4E00\u4F7F\u7528\u65E0\u8FB9\u6846\u805A\u5149\u706F\u538B\u6697\uFF0C\u53BB\u9664\u5916\u5708\u767D\u8272\u4E0E\u5F69\u8272\u63CF\u8FB9\u4EE5\u514D\u88AB\u8FB9\u7F18\u622A\u65AD */
.ts-cell:hover:not(:disabled) {
  transform: translateY(-1px) scale(1.04);
  filter: brightness(1.08);
  z-index: 2;
  box-shadow: var(--ts-heat-shadow);
}
.ts-cell:active:not(:disabled) { transform: scale(0.95); }
.ts-cell:disabled { cursor: default; }
.ts-cell-future { opacity: 0.28; }
.ts-cell:focus-visible { outline: none; box-shadow: var(--ts-heat-shadow); filter: brightness(1.08); transform: scale(1.05); z-index: 3; }
.ts-grid:not(.ts-grid-has-sel):has(.ts-cell:hover:not(:disabled)) .ts-cell:not(:hover):not(.ts-cell-future),
.ts-grid:not(.ts-grid-has-sel):has(.ts-cell:focus-visible:not(:disabled)) .ts-cell:not(:focus-visible):not(.ts-cell-future) {
  opacity: 0.38;
  filter: none;
}
.ts-grid:not(.ts-grid-has-sel):has(.ts-cell:hover:not(:disabled)) .ts-cell-future:not(:hover),
.ts-grid:not(.ts-grid-has-sel):has(.ts-cell:focus-visible:not(:disabled)) .ts-cell-future:not(:focus-visible) {
  opacity: 0.14;
}

/* \u70ED\u529B\u6D82\u88C5\uFF1A\u586B\u5145\u7528\u5BF9\u9F50\u8BBE\u8BA1\u7A3F\u7684\u84DD\u8272\u9636\uFF1B\u6D45\u8272\u4FDD\u7559\u9876\u90E8\u9AD8\u5149\u4E0E\u6DE1\u84DD\u6295\u5F71\uFF0C\u6DF1\u8272\u4E0D\u52A0\u6295\u5F71 */
.ts-cell-paint {
  --ts-heat-fill: rgba(255, 255, 255, 0.06);
  --ts-heat-shadow: none;
  background: var(--ts-heat-fill);
  box-shadow: var(--ts-heat-shadow);
}
.ts-cell-paint-l1 { --ts-heat-fill: #22365c; }
.ts-cell-paint-l2 { --ts-heat-fill: #314f8f; }
.ts-cell-paint-l3 { --ts-heat-fill: #4f79e0; }
.ts-cell-paint-l4 { --ts-heat-fill: #7fa2ff; }
body:not([data-ds-dark-theme]) .ts-cell-paint {
  --ts-heat-fill: #f0f2f5;
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72), inset 0 -1px 0 rgba(15, 23, 42, 0.04);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l1 {
  --ts-heat-fill: #d6e4ff;
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.58), 0 1px 2px rgba(29, 95, 209, 0.09);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l2 {
  --ts-heat-fill: #9db9ff;
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 2px rgba(29, 95, 209, 0.14);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l3 {
  --ts-heat-fill: #5e86ff;
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 1px 3px rgba(29, 95, 209, 0.20);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l4 {
  --ts-heat-fill: #3358e0;
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 1px 4px rgba(23, 78, 173, 0.28);
}

/* \u9009\u4E2D\u6001\uFF1A\u65E0\u65B9\u6846\u65E0\u5916\u63CF\u8FB9\uFF0C\u76F4\u63A5\u538B\u6697\u5176\u4F59\u8272\u5757\u7A81\u51FA\u5F53\u524D\u683C\uFF08\u805A\u5149\u706F\u805A\u7126\uFF09 */
.ts-grid-has-sel .ts-cell:not(.ts-cell-selected):not(.ts-cell-future) {
  opacity: 0.38;
  filter: none;
}
.ts-grid-has-sel .ts-cell-future:not(.ts-cell-selected) {
  opacity: 0.14;
}
.ts-grid-has-sel .ts-cell:not(.ts-cell-selected):hover:not(:disabled) {
  opacity: 0.88;
  filter: none;
  transform: translateY(-1px) scale(1.04);
  z-index: 2;
  box-shadow: var(--ts-heat-shadow);
}
.ts-cell.ts-cell-selected,
.ts-cell.ts-cell-selected:hover:not(:disabled),
.ts-cell.ts-cell-selected:active:not(:disabled) {
  opacity: 1;
  outline: none;
  z-index: 3;
  transform: scale(1.05);
  filter: brightness(1.08);
  box-shadow: var(--ts-heat-shadow);
}
/* \u9009\u4E2D\u6216\u60AC\u505C\u65E0\u7528\u91CF\u7684\u7A7A\u683C\u5B50\u65F6\u5FAE\u63D0\u5E95\u8272\uFF0C\u786E\u4FDD\u5728\u538B\u6697\u90BB\u683C\u540E\u4E00\u773C\u8BA4\u51FA */
.ts-cell.ts-cell-paint-l0:is(.ts-cell-selected, :hover:not(:disabled)) { --ts-heat-fill: rgba(255, 255, 255, 0.22); }
body:not([data-ds-dark-theme]) .ts-cell.ts-cell-paint-l0:is(.ts-cell-selected, :hover:not(:disabled)) { --ts-heat-fill: #d0d9e8; }
.ts-cell.ts-cell-selected:focus-visible { outline: none; }

.ts-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

/* \u70ED\u529B\u56FE\u60AC\u505C\u6D6E\u7A97\uFF08\u9875\u5185\u7EDD\u5BF9\u5B9A\u4F4D\uFF09 */
.ts-tip {
  position: absolute;
  z-index: 6;
  width: 204px;
  padding: 10px 12px;
  border-radius: 14px;
  pointer-events: none;
  transform: translateX(-50%);
  box-sizing: border-box;
  /* Compatibility tooltip: retain opacity and scale independently from its centering transform. */
  animation: ts-float-in 180ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
  transform-origin: 50% 100%;
  background: var(--dsw-alias-bg-layer-1, #fff);
  border: 0;
  box-shadow: 0 8px 24px rgba(16, 24, 40, 0.10), 0 2px 6px rgba(16, 24, 40, 0.05);
}
body[data-ds-dark-theme] .ts-tip { box-shadow: 0 12px 30px rgba(0, 0, 0, 0.46); }

@media (prefers-reduced-motion: reduce) {
  .ts-tip{ animation: none; }
}
.ts-tip::before, .ts-tip::after { content: none !important; display: none !important; }

/* Account usage composition and 14-day trend. */

.ts-trend-card {
  display: flex;
  flex-direction: column;
  padding: 0 0 18px;
}
.ts-comp-tiles { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; padding: 4px 20px 0; }
.ts-comp-tile { min-width: 0; padding: 10px 12px; border-radius: var(--dsw-radius-lg, 16px); background: var(--ts-tile-bg); }
.ts-comp-tile em { display: block; font-style: normal; font-size: 12px; line-height: 1.35; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ts-comp-tile b {
  display: block;
  margin-top: 3px;
  font-size: 16px;
  font-weight: 650;
  line-height: 1.25;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* \u96F6\u503C\u6784\u6210\u7816\u964D\u6743 */
.ts-comp-tile-zero b { color: var(--dsw-alias-label-tertiary); }

.ts-trend-bars {
  display: grid;
  grid-template-columns: repeat(14, minmax(0, 1fr));
  align-items: end;
  gap: 8px;
  height: 104px;
  padding: 0 20px;
}
.ts-trend-col {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  cursor: pointer;
}
.ts-trend-col:focus-visible {
  outline: 2px solid var(--ts-trend-hi, #4d6bfe);
  outline-offset: 3px;
  border-radius: 8px;
  z-index: 1;
}
.ts-trend-bar {
  width: 100%;
  max-width: none;
  min-height: 5px;
  border-radius: 6px 6px 4px 4px;
  background: var(--ts-trend-bg);
  box-shadow: none;
  transform-origin: 50% 100%;
  transition: background 160ms ease, filter 140ms ease, transform 150ms cubic-bezier(0.25, 0.1, 0.25, 1);
}
/* hover \u53EA\u505A\u6781\u8F7B\u7684\u62AC\u5347\uFF0C\u4E0D\u5E26\u4EAE\u5EA6\u6EE4\u955C */
.ts-trend-col:hover .ts-trend-bar { transform: scaleY(1.035); filter: none; }
.ts-trend-col-on .ts-trend-bar { background: var(--ts-trend-hi) !important; box-shadow: none; }
/* \u96F6\u7528\u91CF\u65E5\uFF1A\u8D8B\u52BF\u67F1\u8D70\u4E2D\u6027\u7070\u8F68\uFF08\u9009\u4E2D/\u5CF0\u503C\u4ECD\u7528\u5F3A\u8C03\u84DD\uFF09 */
.ts-trend-col-empty:not(.ts-trend-col-on) .ts-trend-bar { background: var(--ts-row-border, #ebeef2); }
.ts-trend-xl { display: flex; gap: 8px; padding: 6px 20px 0; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.ts-trend-xl span { flex: 1; text-align: center; font-variant-numeric: tabular-nums; }

/* ---------- \u4FA7\u680F\u300C\u4F59\u989D + \u5CF0\u8C37\u300D\uFF1A\u65E0\u5916\u58F3\u6781\u7B80\u6D41\u5F0F ---------- */
.tsb { display: flex; flex-direction: column; gap: 3px; width: 100%; box-sizing: border-box; padding: 6px 8px 6px; background: transparent; border: 0; border-radius: 0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.tsb-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.tsb-amount { font-size: 15px; font-weight: 650; letter-spacing: -0.025em; line-height: 1.15; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.tsb-bonus { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.tsb-muted { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
.tsb-spacer { flex: 1; min-width: 0; }
.tsb-badge { display: inline-flex; align-items: center; gap: 4.5px; flex: none; font-size: 10.5px; font-weight: 600; line-height: 1; padding: 0; background: transparent; white-space: nowrap; }
.tsb-badge::before { content: ''; width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; box-shadow: 0 0 6px currentColor; flex: none; }
.tsb-badge-off { color: var(--dsw-alias-state-success-primary); }
.tsb-badge-peak { color: var(--dsw-alias-state-error-primary); }
.tsb-peak { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.tsb-low { display: flex; flex-direction: column; gap: 5px; margin-top: 6px; padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent); border-radius: 12px; background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-layer-2)); }
.tsb-low-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tsb-low-title { font-size: 10.5px; font-weight: 600; color: var(--dsw-alias-state-warn-primary); }
.tsb-low-dismiss { flex: none; padding: 0 2px; border: 0; background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 13px; line-height: 1; cursor: pointer; }
.tsb-low-dismiss:hover { color: var(--dsw-alias-label-primary); }
.tsb-low-body { font-size: 9.5px; color: var(--dsw-alias-label-secondary); line-height: 1.45; font-variant-numeric: tabular-nums; }
.tsb-low-action { margin-top: 2px; padding: 5px 0; border: 0; border-radius: 999px; background: var(--dsw-alias-state-warn-primary); color: var(--dsw-alias-label-primary-inverted, #fff); font: inherit; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: filter 120ms ease, transform 100ms ease; }
.tsb-low-action:hover { filter: brightness(1.08); }
.tsb-low-action:active { transform: scale(0.98); }
.tsb-today { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.tsb-today b { color: var(--dsw-alias-label-secondary); font-weight: 600; margin-left: 3px; }
.tsb-link { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
.tsb-link:hover { color: var(--dsw-alias-label-primary); }
.tsb-rail { align-items: center; justify-content: center; padding: 6px 0; gap: 4px; }
.tsb-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; }
.tsb-dot-off { background: var(--dsw-alias-state-success-primary); box-shadow: 0 0 6px var(--dsw-alias-state-success-primary); }
.tsb-dot-peak { background: var(--dsw-alias-state-error-primary); box-shadow: 0 0 6px var(--dsw-alias-state-error-primary); }
.tsb-railText { font-size: 9.5px; color: var(--dsw-alias-label-secondary); }
.tsb-error { font-size: 10px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); word-break: break-word; }

/* 24 \u5C0F\u65F6\u5CF0\u8C37\u5FAE\u80F6\u56CA\u6761\uFF1A\u5DF2\u8FC7\u5C0F\u65F6\u67D4\u548C\u538B\u6697\u3001\u672A\u6765\u5C0F\u65F6\u6E05\u900F\u3001\u5F53\u524D\u5C0F\u65F6\u9AD8\u4EAE\u5FAE\u5149 + \u5E95\u90E8\u5C0F\u5706\u70B9 */
.ts-tl { position: relative; width: 100%; padding-top: 4px; }
.ts-tl-cells { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; height: 5px; align-items: center; }
.ts-tl-cell { height: 100%; border-radius: 999px; min-width: 0; transition: opacity 180ms ease, filter 180ms ease, transform 180ms ease; }
.ts-tl-cell-off { background: var(--dsw-alias-state-success-primary); color: var(--dsw-alias-state-success-primary); }
.ts-tl-cell-peak { background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.ts-tl-cell-past { opacity: 0.24; }
.ts-tl-cell-future { opacity: 0.62; }
.ts-tl-cell-now { opacity: 1; transform: scaleY(1.28); filter: brightness(1.18) saturate(1.08); box-shadow: 0 0 7px currentColor; }
.ts-tl-marks { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; height: 3px; margin-top: 2.5px; }
.ts-tl-mark { justify-self: center; align-self: center; width: 2.5px; height: 2.5px; border-radius: 50%; background: var(--dsw-alias-label-primary); opacity: 0.85; }

/* ---------- \u5171\u4EAB\u9876\u5C42\u6D6E\u7A97\uFF08\u6302\u5728 body \u4E0B\uFF0Cfixed \u5B9A\u4F4D\uFF09 ---------- */
.tstip {
  position: fixed;
  left: 0;
  top: 0;
  margin: 0;
  width: max-content;
  max-width: 288px;
  z-index: 2147483000;
  border-radius: 14px;
  border: 0.5px solid rgba(255, 255, 255, 0.11);
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.46);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  font-size: 11px;
  line-height: 1.45;
  padding: 10px 13px;
  overflow: visible;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
  /* \u51FA\u73B0/\u6D88\u5931\uFF1A\u900F\u660E\u5EA6 + \u8F7B\u5FAE\u4E0A\u79FB\u3002\u7528\u72EC\u7ACB\u7684 translate\uFF0C\u907F\u514D\u8986\u76D6\u5B9A\u4F4D\u7528\u7684 style\u3002 */
  opacity: 0;
  translate: 0 4px;
  transition:
    opacity 140ms ease,
    translate 160ms cubic-bezier(0.22, 0.61, 0.36, 1);
  will-change: opacity, translate, transform;
}
body:not([data-ds-dark-theme]) .tstip {
  border-color: rgba(15, 23, 42, 0.085);
  box-shadow: 0 8px 24px rgba(16, 24, 40, 0.10), 0 2px 6px rgba(16, 24, 40, 0.05);
}
.tstip.tstip-open {
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .tstip { transition: none; }
}
.tstip:popover-open { display: block; }
.tstip::before, .tstip::after { content: none !important; display: none !important; }
.tstip-head { font-size: 11px; font-weight: 500; color: var(--dsw-alias-label-secondary); margin-bottom: 3px; }
.tstip-total {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin: 3px 0 7px;
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}
.tstip-total:last-child { margin-bottom: 0; }
.tstip-total span { font-size: 10.5px; font-weight: 500; letter-spacing: 0; color: var(--dsw-alias-label-tertiary); }
.tstip-pairs {
  display: grid;
  grid-template-columns: repeat(2, max-content);
  justify-content: space-between;
  row-gap: 3px;
  column-gap: 10px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

/* ---------- \u7A84\u5BB9\u5668\u515C\u5E95 ---------- */

@container ts-page (max-width: 520px) {
  
  .ts-comp-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); }

}

/* ---------- \u51CF\u5C11\u52A8\u6548 ---------- */
@media (prefers-reduced-motion: reduce) {
  .ts-page .ts-cell,
  .ts-page .ts-trend-bar{ transition: none; }
  .ts-page .ts-cell:hover:not(:disabled),
  .ts-page .ts-cell:active:not(:disabled),
  .ts-page .ts-cell.ts-cell-selected,
  .ts-page .ts-cell.ts-cell-selected:hover:not(:disabled),
  .ts-page .ts-grid-has-sel .ts-cell:not(.ts-cell-selected):hover:not(:disabled),
  .ts-page .ts-trend-col:hover .ts-trend-bar { transform: none; }
}

/* ==========================================================================
   \u7528\u91CF\u7EDF\u8BA1\uFF08\u5D4C\u5165\u5B98\u65B9\u300C\u8D26\u53F7\u4E0E\u4F59\u989D\u300D\u8BBE\u7F6E\u9875\uFF0C\u5361\u7247\u4E3B\u4F53\u4E0E\u5B98\u65B9\u8D26\u53F7/\u4F59\u989D\u5361\u7247\u4E00\u81F4\uFF09
   ========================================================================== */
.facet-account-usage-host { display: contents; }
.ts-acct-card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-self: stretch;
  width: 100%;
  min-width: 0;
  padding: 12px 16px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 22px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-xl, 12px);
  background: var(--dsw-alias-settings-card-fill, transparent);
}
.ts-acct-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 40px;
  padding: 6px 0;
}
.ts-acct-label {
  color: var(--dsw-alias-label-primary);
  min-width: 0;
}

.ts-acct-unit{
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
}
.ts-acct-divider {
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
.ts-acct-muted,
.ts-acct-note {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.ts-acct-error,
.ts-acct-warn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  line-height: 18px;
}
.ts-acct-error {
  color: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary));
}
.ts-acct-warn {
  color: var(--dsw-alias-label-tertiary);
}
.ts-acct-link {
  box-sizing: border-box;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  cursor: pointer;
}
.ts-acct-link:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
.ts-acct-link:disabled {
  opacity: 0.55;
  cursor: default;
}
.ts-acct-link:focus-visible,
.ts-acct-low-ctl:focus-within {
  outline: 2px solid var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  outline-offset: 2px;
}
.ts-acct-low-row {
  min-height: 36px;
}
.ts-acct-low-ctl {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
}
.ts-acct-low-prefix {
  color: var(--dsw-alias-label-tertiary);
}
.ts-acct-low-input {
  width: 56px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 22px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.ts-acct-low-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.ts-acct-low-input::-webkit-outer-spin-button,
.ts-acct-low-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.ts-acct-low-input[type='number'] {
  -moz-appearance: textfield;
  appearance: textfield;
}

/* ==========================================================================
   \u5D4C\u5165\u5B98\u65B9\u300C\u8D26\u53F7\u4E0E\u4F59\u989D\u300D\u9875\u65F6\u7684\u7248\u5F0F\uFF1A\u5EF6\u7EED\u5B98\u65B9\u5361\u7247\u4E3B\u4F53\uFF0C\u6062\u590D\u70ED\u529B\u56FE\u4E0E\u56FE\u8868
   ========================================================================== */
.ts-page.ts-acct-page {
  box-sizing: border-box;
  gap: 16px;
  width: 100%;
  min-width: 0;
  align-self: stretch;
  padding: 0;
  font-family: inherit;
  -webkit-font-smoothing: inherit;
}
.ts-page.ts-acct-page > :not(.ts-head) {
  font-family: inherit;
  -webkit-font-smoothing: inherit;
}
.ts-acct-page .ts-card {
  border-radius: var(--dsw-radius-xl, 12px);
  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  background: var(--dsw-alias-settings-card-fill, transparent);
  box-shadow: none;
}
.ts-acct-page .ts-card-head {
  padding: 12px 16px 8px;
}
.ts-acct-page .ts-card-title {
  font-size: 13px;
  line-height: 22px;
  font-weight: 500;
  letter-spacing: 0;
}
.ts-acct-page .ts-heat-body {
  padding: 0 16px;
}
.ts-acct-page .ts-months {
  margin: 0 0 6px;
  padding: 0 16px 0 40px;
}
.ts-acct-page .ts-trend-card {
  padding-bottom: 12px;
}
.ts-acct-page .ts-comp-tiles {
  padding: 4px 16px 0;
}
.ts-acct-page .ts-trend-bars {
  padding: 0 16px;
}
.ts-acct-page .ts-trend-xl {
  padding: 6px 16px 0;
}

/* ==========================================================================
   \u8D26\u53F7\u4E0E\u4F59\u989D\u5185\u5D4C\u7528\u91CF\u9875 \xB7 \u7EDF\u4E00\u7528\u91CF\u5361\u7247\u4E0E\u70ED\u529B\u56FE\u5BC6\u5EA6
   ========================================================================== */
.ts-acct-card {
  gap: 10px;
}
.ts-acct-comp {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.ts-acct-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 8px;
}
.ts-acct-comp .ts-card-title {
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
}
.ts-acct-page .ts-comp-tiles {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
  padding: 0;
}
.ts-acct-page .ts-comp-tile {
  min-width: 0;
  padding: 0 12px;
  border-left: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 0;
  background: transparent;
}
.ts-acct-page .ts-comp-tile:first-child {
  padding-left: 0;
  border-left: 0;
}
.ts-acct-page .ts-comp-tile em {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.ts-acct-page .ts-comp-tile b {
  margin-top: 2px;
  font-size: 16px;
  line-height: 22px;
  font-weight: 600;
}
.ts-acct-page .ts-comp-tile-zero b {
  color: var(--dsw-alias-label-tertiary);
}
.ts-acct-metrics {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
}
.ts-acct-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 0 12px;
  border-left: 0.5px solid var(--dsw-alias-border-l2);
}
.ts-acct-metric:first-child {
  padding-left: 0;
  border-left: 0;
}
.ts-acct-metric-label {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ts-acct-metric-value {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  min-width: 0;
  white-space: nowrap;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}
.ts-acct-metric-value b {
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  line-height: 22px;
  font-weight: 600;
}
.ts-acct-metric-value .ts-acct-unit {
  font-size: 10.5px;
  line-height: 14px;
}
.ts-acct-row.ts-acct-low-row {
  min-height: 32px;
  padding: 0;
}
.ts-acct-low-ctl {
  height: 28px;
  padding: 0 8px;
}
.ts-acct-low-input {
  width: 48px;
  line-height: 20px;
}

/* \u70ED\u529B\u56FE\uFF1A\u6536\u7D27\u6263\u5B50\u4E0E\u5361\u7247\u4E0A\u4E0B\u7684\u7EB5\u5411\u7559\u767D */
.ts-acct-page .ts-card-head {
  padding: 10px 16px 4px;
}
.ts-acct-page .ts-months {
  height: 16px;
  margin: 0 0 6px;
  padding: 0 16px 0 40px;
  gap: 3px;
  align-items: center;
  font-size: 10.5px;
  line-height: 16px;
}
.ts-acct-page .ts-month {
  line-height: 16px;
}
.ts-acct-page .ts-grid {
  gap: 3px;
}
.ts-acct-page .ts-col {
  grid-template-rows: repeat(7, 12px);
  gap: 3px;
}
.ts-acct-page .ts-heat-body {
  padding: 0 16px 12px;
}
.ts-acct-page .ts-weekdays {
  grid-template-rows: repeat(7, 12px);
  height: auto;
  gap: 3px;
  font-size: 10px;
  line-height: 1;
}
.ts-acct-page .ts-weekdays span {
  line-height: 1;
}
.ts-acct-page .ts-cell {
  height: 12px;
  min-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  border-radius: 4px;
}

/* ==========================================================================
   \u60AC\u6D6E\u63D0\u793A\uFF08\u8D8B\u52BF/\u70ED\u529B\u56FE\uFF09\uFF1A\u63A5\u5165\u5BBF\u4E3B MenuSurface \u4E0E\u76AE\u80A4\u5149\u5B66\u78E8\u7802\u4F53\u7CFB
   ========================================================================== */
.tstip {
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border: 0;
  border-radius: var(--dsw-radius-lg, 13px);
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-1, #fff));
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 30px rgba(0, 0, 0, 0.46));
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
}
body:not([data-ds-dark-theme]) .tstip {
  border-color: transparent;
  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(16, 24, 40, 0.1));
}
body[data-ds-dark-theme] .tstip {
  box-shadow: var(--dsw-elevation-prominent, 0 12px 30px rgba(0, 0, 0, 0.46));
}
.ts-tip {
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border: 0;
  border-radius: var(--dsw-radius-lg, 13px);
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-1, #fff));
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 30px rgba(0, 0, 0, 0.46));
}
body[data-ds-dark-theme] .ts-tip {
  box-shadow: var(--dsw-elevation-prominent, 0 12px 30px rgba(0, 0, 0, 0.46));
}
@media (prefers-reduced-transparency: reduce) {
  .tstip,
  .ts-tip {
    background: var(--dsw-alias-bg-layer-3, Canvas);
    --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
@media (forced-colors: active) {
  .tstip,
  .ts-tip {
    background: Canvas;
    --dsw-elevation-stroke-color: CanvasText;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
`;const Es=["","K","M","B","T"];function or(c){const b=Number.isFinite(c)?c:0;if(b<=0)return"0";if(b<1e3)return String(Math.round(b));let T=b,L=0;for(;T>=1e3&&L<Es.length-1;)T/=1e3,L+=1;let V=$s(T);return V==="1000"&&L<Es.length-1&&(T/=1e3,L+=1,V=$s(T)),`${V}${Es[L]}`}function $s(c){const b=Math.abs(c)>=100?0:1;return c.toFixed(b).replace(/\.0$/,"")}function As(c){const b=Number.isFinite(c)?c:0;if(b<=0)return"0";if(b<1e3)return String(Math.round(b));if(b<1e6){const ge=Math.round(b/1e3);return ge>=1e3?"1M":`${ge}K`}if(b<1e9){const ge=b/1e6;if(ge>=100){const He=Math.round(ge);return He>=1e3?"1B":`${He}M`}const fe=ge.toFixed(2).replace(/\.0+$/,"").replace(/(\.\d)0$/,"$1");return Number(fe)>=1e3?"1B":`${fe}M`}const T=b/1e9;let L=$s(T),V=2;return Number(L)>=1e3&&V<Es.length-1&&(L=$s(b/1e12),V=3),`${L}${Es[V+1]}`}function hs(c){return(Number.isFinite(c)?Math.round(c):0).toLocaleString()}function Js(c){const b=Number.isFinite(c)?Math.max(0,Math.min(1,c)):0;return`${Math.round(b*100)}%`}const Cs={peakWindows:[[9,12],[14,18]],holidays:{2026:["2026-01-01","2026-01-02","2026-01-03","2026-02-15","2026-02-16","2026-02-17","2026-02-18","2026-02-19","2026-02-20","2026-02-21","2026-02-22","2026-02-23","2026-04-04","2026-04-05","2026-04-06","2026-05-01","2026-05-02","2026-05-03","2026-05-04","2026-05-05","2026-06-19","2026-06-20","2026-06-21","2026-09-25","2026-09-26","2026-09-27","2026-10-01","2026-10-02","2026-10-03","2026-10-04","2026-10-05","2026-10-06","2026-10-07"]}},$n=480*60*1e3,ss=60*1e3,Os=1440*60*1e3,_a=10*ss;function ui(c){return`${c}`.padStart(2,"0")}function di(c){const b=new Date(c+$n);return{year:b.getUTCFullYear(),weekday:b.getUTCDay(),hour:b.getUTCHours(),minute:b.getUTCMinutes(),key:`${b.getUTCFullYear()}-${ui(b.getUTCMonth()+1)}-${ui(b.getUTCDate())}`}}function Ci(c){const b=di(c);if(b.weekday===0||b.weekday===6)return{kind:"off",reason:"weekend"};const T=Cs.holidays[b.year];if(Array.isArray(T)&&T.indexOf(b.key)>=0)return{kind:"off",reason:"holiday"};for(const[L,V]of Cs.peakWindows)if(b.hour>=L&&b.hour<V)return{kind:"peak",reason:"window"};return{kind:"off",reason:"window"}}function ao(c){const b=Number.isFinite(c)?c:Date.now(),T=Ci(b),L=b+8*Os;let V=null;for(let ge=b-b%ss+ss;ge<=L;ge+=ss)if(Ci(ge).kind!==T.kind){V=ge;break}return{kind:T.kind,reason:T.reason,until:V}}function Di(c){return Date.parse(`${di(c).key}T00:00:00Z`)-$n}function za(c){const b=Di(c),T=[];for(let L=0;L<24;L+=1){const V=b+L*60*ss;T.push({hour:L,kind:Ci(V).kind})}return T}function Nr(c,b){const T=Math.max(1,Math.round((Number.isFinite(c)?c:0)/ss));if(T<60)return`${T} ${b("unitMinute")}`;const L=Math.max(1,Math.floor(T/60));if(L<24)return`${L} ${b("unitHour")}`;const V=Math.floor(L/24),ge=L%24;return ge>0?`${V} ${b("unitDay")} ${ge} ${b("unitHour")}`:`${V} ${b("unitDay")}`}function ln(c,b,T){const L=Number.isFinite(c.until)?c.until-b:NaN;if(!Number.isFinite(L))return[{text:T("peakWindowsHint")}];const V=c.kind==="off"?T("peakUntilPeak"):T("peakUntilOff"),ge=Nr(L,T),fe=V.indexOf("{span}"),He=[],wt=c.kind==="off"?c.reason==="weekend"?T("peakWeekendOff"):c.reason==="holiday"?T("peakHolidayOff"):"":"",Gt=fe>=0?V.slice(0,fe):V,Ke=fe>=0?V.slice(fe+6):"",Xe=[wt,Gt].filter(Ge=>Ge.length>0).join(" \xB7 ");return Xe.length>0&&He.push({text:Xe}),He.push({text:ge,flip:!0}),Ke.length>0&&He.push({text:Ke}),He}function dn(c,b){const T=b==="USD"?"$":"\xA5",L=typeof c=="string"?c.trim():Number.isFinite(c)?String(c):"";if(!/^-?\d+(?:\.\d+)?$/.test(L))return L.length>0?L:`${T}0.00`;const V=L.charAt(0)==="-",[ge,fe=""]=(V?L.slice(1):L).split("."),He=ge.replace(/^0+/,""),wt=fe.replace(/\D+/g,"");if(!/[1-9]/.test(`${He}${wt}`))return`${T}0.00`;const Gt=V?"-":"",Ke=`${He||"0"}${(wt+"00").slice(0,2)}`,Xe=wt.slice(2);if((He||"0")==="0"&&!/[1-9]/.test(Ke.slice(-2)))return Gt==="-"?`-${T}0.01`:`<${T}0.01`;let Ge=BigInt(Ke);V&&Xe.length>0&&Number(Xe.charAt(0))>=5&&(Ge+=BigInt(1));const Et=Ge.toString().padStart(3,"0"),je=Et.slice(0,-2).replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${Gt}${T}${je}.${Et.slice(-2)}`}function Kn(c){if(!Array.isArray(c))return"";const b=[];for(const T of c)T===null||typeof T!="object"||b.push(dn(T.balance,T.currency));return b.join(" ")}function ul(){let c,b,T=!1,L,V,ge=0;const fe=new Set;function He(){return{state:c?.view,balance:b!==void 0?b:c?.details?.balance,stale:T}}let wt=He();function Gt(){wt=He();for(const Ke of[...fe])Ke()}return{subscribe(Ke){return fe.add(Ke),()=>{fe.delete(Ke)}},getSnapshot(){return wt},attach(Ke){L=Ke;const Xe=Ke.get("accountUi");if(Xe===void 0)return()=>{};c=Xe.getSnapshot(),T=!1,Gt();const Ge=Ke.on("account-ui/change",Et=>{c=Et,b=void 0,T=!1,Gt()});return()=>{Ge(),L===Ke&&(L=void 0)}},detach(){L=void 0,c=void 0,b=void 0,T=!1,Gt()},async refresh(Ke){const Xe=L;if(Xe===void 0)return;const Ge=Xe.get("accountUi"),Et=Xe.get?.("remote:account")??Xe.get?.("remote.account")??Xe.get?.("remote")?.account;if(Ge===void 0||Et===void 0)return;const je=Date.now();if(Ke!==!0&&je-ge<ss)return;if(V!==void 0)return V;ge=je;let Ka;try{Ka=Ge.clientMetadata(Xe.locale.getSnapshot().active)}catch{Ka=void 0}if(Ka!==void 0)return V=Promise.resolve().then(()=>Et.getBalance(Ka)).then(Kt=>{Kt?.ok===!0?(b=Kt.value??void 0,T=!1):T=b!==void 0||c?.details?.balance!==void 0}).catch(()=>{T=b!==void 0||c?.details?.balance!==void 0}).finally(()=>{V=void 0,Gt()}),V}}}function dl(c){const b=Number.isFinite(c)&&c>0?c:35e3,[T,L]=ke.useState(()=>Date.now());return ke.useEffect(()=>{const V=window.setInterval(()=>{document.visibilityState!=="hidden"&&L(Date.now())},b),ge=()=>L(Date.now());return document.addEventListener("visibilitychange",ge),window.addEventListener("focus",ge),()=>{window.clearInterval(V),document.removeEventListener("visibilitychange",ge),window.removeEventListener("focus",ge)}},[b]),T}function Si(c){return ke.useSyncExternalStore(c.subscribe,c.getSnapshot,c.getSnapshot)}function Co(c){const b=c.state?.status==="credential-stored",T=c.balance,L=T?.status==="ready"&&Array.isArray(T.value)&&T.value.length>0?T.value:void 0,V=T?.status==="ready"&&Array.isArray(T.bonusWallets)?T.bonusWallets.filter(fe=>Number(fe?.balance)>0):[],ge=c.state?.links?.usageUrl;return{signedIn:b,wallets:L,bonus:V,amount:L===void 0?"":Kn(L),bonusAmount:V.length===0?"":Kn(V),usageUrl:ge,loading:b&&T===void 0}}function Do(c,b){if(!c.signedIn)return v("span",{className:"tsb-muted"},b("balanceSignedOut"));if(c.wallets!==void 0)return v("span",{className:"tsb-amount"},v(Pn,{text:c.amount}));if(c.loading)return v("span",{className:"tsb-muted"},b("balanceLoading"));const T=b("balanceUnavailable");return c.usageUrl===void 0?v("span",{className:"tsb-muted"},T):v("a",{className:"tsb-link",href:c.usageUrl,target:"_blank",rel:"noreferrer"},T)}function _s(c){const b=`${c.getMonth()+1}`.padStart(2,"0"),T=`${c.getDate()}`.padStart(2,"0");return`${c.getFullYear()}-${b}-${T}`}function Bi(c){const[b,T,L]=String(c).split("-").map(V=>Number.parseInt(V,10));if(!(!Number.isFinite(b)||!Number.isFinite(T)||!Number.isFinite(L)))return new Date(b,T-1,L)}function Ti(c){const b=Bi(c);return b===void 0?String(c??"\u2014"):`${b.getMonth()+1}/${`${b.getDate()}`.padStart(2,"0")}`}function zs(){return{input:0,output:0,cacheRead:0,cacheWrite:0,total:0,calls:0}}function Ds(c){const b=zs();if(!c||typeof c!="object")return b;for(const T of Object.keys(b)){const L=c[T];Number.isFinite(L)&&L>0&&(b[T]=L)}return b}const pl=4;function Xi(c){return`ts-cell-paint ts-cell-paint-l${Math.max(0,Math.min(pl,c|0))}`}function fl(c,b){if(!(c>0)||!(b>0))return 0;const T=c/b;return T>=.85?4:T>=.5?3:T>=.2?2:1}const ml=16;function Ri(c,b){const T=new Map;for(const He of c)typeof He?.date=="string"&&T.set(He.date,He);const L=Number.isFinite(b)&&b>0?b:ml,V=new Date;V.setHours(0,0,0,0);const ge=new Date(V);ge.setDate(V.getDate()-(V.getDay()+6)%7);const fe=new Date(ge);return fe.setDate(ge.getDate()-(L-1)*7),{byDate:T,today:V,firstMonday:fe,weeks:L}}function hl(c,b){const{byDate:T,today:L,firstMonday:V,weeks:ge}=c,fe=[],He=[];for(let wt=0;wt<ge;wt+=1){const Gt=new Date(V);if(Gt.setDate(V.getDate()+wt*7),wt===0||Gt.getDate()<=7){const Xe=Gt.getMonth()+1;He.push({index:wt,label:b(Xe)})}const Ke=[];for(let Xe=0;Xe<7;Xe+=1){const Ge=new Date(Gt);Ge.setDate(Gt.getDate()+Xe);const Et=_s(Ge),je=Ge.getTime()>L.getTime();Ke.push({key:Et,future:je,label:`${Ge.getMonth()+1}/${`${Ge.getDate()}`.padStart(2,"0")}`,day:je?void 0:T.get(Et)})}fe.push(Ke)}return He.length>=2&&He[0].index===0&&He[1].index===1&&He.shift(),{columns:fe,months:He,weeks:ge}}function Pn(c){const b=typeof c.text=="string"?c.text:String(c.text??""),T=typeof c.className=="string"?c.className:"",L=ke.useRef(b),[,V]=ke.useState(0);ke.useEffect(()=>{if(L.current===b)return;const Xe=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ge=setTimeout(()=>{L.current=b,V(Et=>Et+1|0)},Xe?0:300);return()=>clearTimeout(Ge)},[b]);const ge=L.current,fe=ge!==b,He=fe?Math.max(ge.length,b.length):b.length,wt=fe?ge.padStart(He,"\u2007"):b,Gt=fe?b.padStart(He,"\u2007"):b,Ke=[];for(let Xe=0;Xe<He;Xe+=1){const Ge=Gt.charAt(Xe),Et=wt.charAt(Xe);if(Et===Ge){Ke.push(v("span",{key:`s${Xe}`,className:"ts-flip-static"},Ge));continue}const je=Ge==="\u2007"&&Et!=="\u2007";Ke.push(v("span",{key:`f${Xe}-${Ge}`,className:je?"ts-flip-cell ts-flip-cell-collapse":"ts-flip-cell"},v("span",{className:"ts-flip-out","aria-hidden":"true"},Et),v("span",{className:"ts-flip-in"},Ge)))}return v("span",{className:`ts-flip${T.length>0?` ${T}`:""}`,"aria-label":b},Ke)}function ro(c,b,T){return ln(c,b,T).map((L,V)=>L.flip?v(Pn,{key:`f${V}`,text:L.text}):v("span",{key:`s${V}`},L.text))}function gl(c,b,T,L,V){const ge=Math.min(Math.max(c.left+c.width/2-b.width/2,L),Math.max(L,T.width-b.width-L)),fe=c.bottom+V,He=c.top-b.height-V;let wt;return fe+b.height+L<=T.height?wt=fe:He>=L?wt=He:wt=fe,wt=Math.min(Math.max(wt,L),Math.max(L,T.height-b.height-L)),{left:Math.round(ge),top:Math.round(wt)}}function bl(){let c,b=!1,T=0,L=!1;const V=[],ge=8,fe=6;function He(je,Ka){if(typeof je.head=="string"&&je.head.length>0){const Kt=document.createElement("div");Kt.className="tstip-head",Kt.textContent=je.head,Ka.appendChild(Kt)}if(je.metric&&typeof je.metric.value=="string"){const Kt=document.createElement("div");Kt.className="tstip-total",Kt.textContent=je.metric.value;const Jt=document.createElement("span");Jt.textContent=je.metric.unit??"",Kt.appendChild(Jt),Ka.appendChild(Kt)}if(Array.isArray(je.pairs)&&je.pairs.length>0){const Kt=document.createElement("div");Kt.className="tstip-pairs";for(const Jt of je.pairs){const pn=document.createElement("span");pn.textContent=Jt,Kt.appendChild(pn)}Ka.appendChild(Kt)}}function wt(){if(c!==void 0)return c;const je=V[V.length-1];if(je!==void 0)return c=document.createElement("div"),c.className="tstip",c.setAttribute("data-dsh-prism-ledger-tip",""),c.setAttribute("aria-hidden","true"),L=typeof c.showPopover=="function",L?c.setAttribute("popover","manual"):c.style.display="none",je.appendChild(c),c}const Gt=je=>{if(!L){je.style.display="block";return}try{je.matches(":popover-open")||je.showPopover()}catch{L=!1,je.removeAttribute("popover"),je.style.display="block"}},Ke=je=>{if(L)try{je.hidePopover();return}catch{}je.style.display="none"},Xe=()=>{T!==0&&(window.clearTimeout(T),T=0)},Ge=()=>{c===void 0||!b||(b=!1,c.classList.remove("tstip-open"),Xe(),T=window.setTimeout(()=>{T=0,!b&&c!==void 0&&Ke(c)},180))},Et=()=>{b&&Ge()};return window.addEventListener("wheel",Et,{passive:!0,capture:!0}),window.addEventListener("scroll",Et,!0),window.addEventListener("resize",Et),{attachHost(je){if(je==null)return;const Ka=V.indexOf(je);Ka>=0&&V.splice(Ka,1),V.push(je),c!==void 0&&c.parentNode!==je&&(je.appendChild(c),b&&Gt(c))},detachHost(je){const Ka=V.indexOf(je);Ka<0||(V.splice(Ka,1),!(c===void 0||c.parentNode!==je)&&(Xe(),b=!1,c.classList.remove("tstip-open"),Ke(c),c.remove(),c=void 0))},show(je,Ka){if(typeof document>"u"||je===void 0)return;const Kt=wt();if(Kt===void 0)return;Xe();const Jt=b;Kt.textContent="",He(Ka,Kt),Kt.style.visibility="hidden",Kt.style.maxHeight="",Gt(Kt);const pn=je.getBoundingClientRect(),On={width:window.innerWidth,height:window.innerHeight};let Fn=Kt.getBoundingClientRect();const Qt=On.height-ge*2;Kt.style.overflow="visible",Fn.height>Qt&&(Kt.style.maxHeight=`${Math.round(Qt)}px`,Kt.style.overflow="auto",Fn=Kt.getBoundingClientRect());const ar=gl(pn,Fn,On,ge,fe);Kt.style.transform=`translate3d(${ar.left}px, ${ar.top}px, 0)`,Kt.style.visibility="visible",Jt||Kt.classList.add("tstip-open"),b=!0},hide(){Ge()},dispose(){window.removeEventListener("wheel",Et,!0),window.removeEventListener("scroll",Et,!0),window.removeEventListener("resize",Et),Xe(),b=!1,V.length=0,c!==void 0&&(Ke(c),c.remove(),c=void 0)}}}function Wi(c){const b=c.tip,T=ke.useRef(null);return ke.useEffect(()=>{const L=T.current;if(!(L===null||b===void 0))return b.attachHost(L),()=>b.detachHost(L)},[b]),typeof document>"u"||b===void 0?null:Na.createPortal(v("div",{ref:T}),document.body)}function Qs(c){const b=c.t,T=c.now,L=za(T),V=di(T).hour,ge=fe=>{const He=fe<V?"ts-tl-cell-past":fe===V?"ts-tl-cell-now":"ts-tl-cell-future";return`ts-tl-cell ts-tl-cell-${L[fe].kind} ${He}`};return v("div",{className:"ts-tl"},v("div",{className:"ts-tl-cells",role:"img","aria-label":b("peakStripHead")},...L.map(fe=>v("span",{key:fe.hour,className:ge(fe.hour)}))),v("div",{className:"ts-tl-marks","aria-hidden":"true"},...L.map(fe=>v("span",{key:fe.hour,className:"ts-tl-mark",style:{visibility:fe.hour===V?"visible":"hidden"}}))))}const pi="dsh-prism-ledger/low-balance",So="dsh-prism-ledger/effects",no={cardPress:!1};function wl(){try{const c=window.localStorage.getItem(So);return c===null?no:{cardPress:JSON.parse(c)?.cardPress===!0}}catch{return no}}function yl(){let c=wl();const b=new Set,T=()=>{for(const L of[...b])L()};return{get(){return c},set(L){c=L;try{window.localStorage.setItem(So,JSON.stringify(L))}catch{}T()},subscribe(L){return b.add(L),()=>{b.delete(L)}}}}let so;function io(){return so===void 0&&(so=yl()),so}function Bo(){const c=io();return ke.useSyncExternalStore(c.subscribe,c.get,c.get)}function vl(){const c={threshold:0,dismissed:"",dismissedAt:0};try{const b=window.localStorage.getItem(pi);if(b===null)return c;const T=JSON.parse(b),L=Number(T?.threshold);return{threshold:Number.isFinite(L)&&L>=0?L:0,dismissed:typeof T?.dismissed=="string"?T.dismissed:"",dismissedAt:Number.isFinite(Number(T?.dismissedAt))?Number(T.dismissedAt):0}}catch{return c}}function ei(c){try{window.localStorage.setItem(pi,JSON.stringify(c))}catch{}To().set(c)}function oo(){let c=vl();const b=new Set;return{get(){return c},set(T){c=T;for(const L of[...b])L()},subscribe(T){return b.add(T),()=>{b.delete(T)}}}}let Pi;function To(){return Pi===void 0&&(Pi=oo()),Pi}function lo(){const c=To();return ke.useSyncExternalStore(c.subscribe,c.get,c.get)}function Ro(c){if(!Array.isArray(c)||c.length===0)return null;const b=c.find(L=>L?.currency==="CNY")??c[0],T=Number(b?.balance);return Number.isFinite(T)?{value:T,currency:b?.currency==="USD"?"USD":"CNY"}:null}const Po=3600*1e3;function No(c,b){return c===null||!(b.threshold>0)||!(c.value<b.threshold)?!1:b.dismissed!==String(b.threshold)?!0:!(b.dismissedAt>0&&Date.now()-b.dismissedAt<Po)}const xl="https://platform.deepseek.com/top_up";function fi(c,b){ke.useEffect(()=>{const T=c.current;if(T===null||!b||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches===!0)return;const L=11,V=4.2,ge=.008,fe=.3,He=200,wt=2*Math.sqrt(He)*.58,Gt=1/240;let Ke=null,Xe=null,curRect=null,pDirty=!1,pX=0,pY=0,pTg=null;const Ge=new Map;let Et=0,je=0;const Ka=(Lt,Wt)=>{const sa=Math.hypot(Lt,Wt)/2;if(!(sa>0))return V;const Ca=Math.asin(Math.min(1,L/sa));return Math.min(V,Ca*180/Math.PI)},Kt=(Lt,Wt,sa)=>{const Ca=-Wt.ny*Wt.limit*sa,Lr=Wt.nx*Wt.limit*sa;Lt.style.setProperty("--ts-tilt-x",`${Ca.toFixed(2)}deg`),Lt.style.setProperty("--ts-tilt-y",`${Lr.toFixed(2)}deg`),Lt.style.setProperty("--ts-sink",(1-ge*sa).toFixed(5))},Jt=Lt=>{Lt.style.removeProperty("--ts-tilt-x"),Lt.style.removeProperty("--ts-tilt-y"),Lt.style.removeProperty("--ts-sink"),Lt.classList.remove("ts-card-pressed")},invR=()=>{curRect=null},Fn=Lt=>{Lt===null||Ke!==Lt||Xe===null||(Ge.set(Lt,{nx:Xe.nx,ny:Xe.ny,limit:Xe.limit,value:Xe.value,velocity:0}),Ke=null,Xe=null,curRect=null,On())},procP=()=>{if(!pDirty)return;pDirty=!1;const Wt=pTg?.closest?.(".ts-card:not(.ts-low-card), .ts-tile, .ts-comp-tile")??null;if(Wt===null){Fn(Ke);return}Wt!==Ke&&(Fn(Ke),Ke=Wt,Xe=null,curRect=null);const sa=curRect||(curRect=Wt.getBoundingClientRect());if(sa.width<=0||sa.height<=0){Fn(Wt);return}const Ca=sa.width/2,Lr=sa.height/2,da=(pX-sa.left-Ca)/Ca,It=(pY-sa.top-Lr)/Lr,o=Math.min(1,Math.hypot(da,It)/Math.SQRT2),f=o<=fe?0:(o-fe)/(1-fe),t=f*f*(3-2*f);if(t<=0){Fn(Wt);return}const prev=Ge.get(Wt);Ge.delete(Wt);const l=Ka(sa.width,sa.height);Xe===null?(Xe=prev?{nx:prev.nx,ny:prev.ny,value:prev.value,tx:da,ty:It,tv:t,limit:l}:{nx:da,ny:It,value:0,tx:da,ty:It,tv:t,limit:l},Wt.classList.add("ts-card-pressed")):(Xe.tx=da,Xe.ty=It,Xe.tv=t,Xe.limit=l)},pn=Lt=>{Et=0;let Wt=(Lt-je)/1e3;je=Lt,Wt>.05&&(Wt=.05),procP();let actMove=!1;if(Ke!==null&&Xe!==null){const k=1-Math.exp(-Wt*28);Xe.nx+=(Xe.tx-Xe.nx)*k,Xe.ny+=(Xe.ty-Xe.ny)*k,Xe.value+=(Xe.tv-Xe.value)*k;if(Math.abs(Xe.tx-Xe.nx)>.002||Math.abs(Xe.ty-Xe.ny)>.002||Math.abs(Xe.tv-Xe.value)>.002)actMove=!0;else Xe.nx=Xe.tx,Xe.ny=Xe.ty,Xe.value=Xe.tv;Kt(Ke,Xe,Xe.value)}for(const[sa,Ca]of Ge){let Lr=Wt;for(;Lr>0;){const da=Math.min(Gt,Lr);Lr-=da,Ca.velocity+=(-He*Ca.value-wt*Ca.velocity)*da,Ca.value+=Ca.velocity*da}if(Math.abs(Ca.value)<.004&&Math.abs(Ca.velocity)<.02){Ge.delete(sa),Jt(sa);continue}Ca.value=Math.max(0,Ca.value),Kt(sa,Ca,Ca.value)}(Ge.size>0||actMove||pDirty)&&(Et=window.requestAnimationFrame(pn))},On=()=>{Et===0&&(je=window.performance.now(),Et=window.requestAnimationFrame(pn))},Qt=Lt=>{pX=Lt.clientX,pY=Lt.clientY,pTg=Lt.target,pDirty=!0,On()},ar=()=>{pDirty=!1,pTg=null,Fn(Ke)};return T.addEventListener("pointermove",Qt,{passive:!0}),T.addEventListener("pointerleave",ar,{passive:!0}),window.addEventListener("scroll",invR,{passive:!0,capture:!0}),window.addEventListener("resize",invR,{passive:!0}),()=>{Et!==0&&window.cancelAnimationFrame(Et),Et=0,Ke!==null&&Jt(Ke);for(const Lt of Ge.keys())Jt(Lt);Ge.clear(),Ke=null,Xe=null,curRect=null,T.removeEventListener("pointermove",Qt),T.removeEventListener("pointerleave",ar),window.removeEventListener("scroll",invR,!0),window.removeEventListener("resize",invR)}},[c,b])}function Lo(c){const b=Array.isArray(c.items)?c.items:[],T=c.value,L=typeof c.onChange=="function"?c.onChange:void 0,V=typeof c.label=="string"?c.label:"",ge=ke.useRef(null),fe=ke.useRef(null),He=ke.useRef(null),wt=ke.useRef(0),Gt=ke.useRef(!1),Ke=ke.useRef(null),Xe=ke.useRef(1),Ge=ke.useRef(0),Et=ke.useRef(0),je=ke.useRef(0),Ka=ke.useRef(!1),Kt=ke.useRef({items:b,value:T,onChange:L});Kt.current={items:b,value:T,onChange:L};const Jt=b.map(Qt=>`${Qt.id}${Qt.label}`).join(""),pn=()=>{wt.current!==0&&(window.cancelAnimationFrame(wt.current),wt.current=0)},On=ke.useCallback((Qt,ar)=>{const Lt=ge.current,Wt=fe.current;if(Lt===null||Wt===null)return;const sa=Lt.querySelectorAll(".ts-seg-btn")[Qt];if(sa===void 0)return;const Ca=sa.getBoundingClientRect(),Lr=sa.offsetLeft;if(Wt.style.setProperty("--ts-seg-x",`${Lr.toFixed(2)}px`),Wt.style.setProperty("--ts-seg-w",`${Ca.width.toFixed(2)}px`),Ge.current=Lr,Et.current=Ca.width,!ar){const da=Wt.style.transition;Wt.style.transition="none",Wt.offsetWidth,Wt.style.transition=da}},[]);ke.useEffect(()=>{const Qt=ge.current;if(Qt===null)return;const ar=()=>Math.max(0,Kt.current.items.findIndex(Wt=>Wt.id===Kt.current.value));if(!Ka.current)Ka.current=!0,On(ar(),!1);else{const Wt=Ke.current;Ke.current=null,Gt.current&&Wt===T||(Gt.current&&(pn(),Gt.current=!1,Xe.current=1,fe.current?.style.setProperty("--ts-seg-scale","1")),Qt.classList.add("ts-seg-glide"),On(ar(),!0))}const Lt=new ResizeObserver(()=>{Gt.current||On(ar(),!1)});return Lt.observe(Qt),()=>Lt.disconnect()},[T,Jt,On]),ke.useEffect(()=>()=>pn(),[]);const Fn=Qt=>{const ar=fe.current,Lt=ge.current;if(ar===null||Lt===null)return;pn(),Lt.classList.remove("ts-seg-glide"),Gt.current=!0;const Wt=Lt.querySelectorAll(".ts-seg-btn")[Qt];if(Wt===void 0){Gt.current=!1;return}const sa=Wt.offsetLeft,Ca=Wt.getBoundingClientRect().width,Lr=Number.isFinite(Ge.current)?Ge.current:sa,da=Number.isFinite(Et.current)&&Et.current>0?Et.current:Ca,It=Number.isFinite(Xe.current)&&Xe.current>0?Xe.current:1,o=210,f=2*Math.sqrt(o)*.78,t=2*Math.sqrt(o)*.3;let l=Lr,m=da,k=It,S=Math.max(-240,Math.min(240,je.current*.5)),O=0,oe=0;je.current=0;let ce=window.performance.now();const se=1/240,G=Q=>{let $=(Q-ce)/1e3;ce=Q,$>.05&&($=.05);let ie=$;for(;ie>0;){const M=Math.min(se,ie);ie-=M,S+=(-o*(l-sa)-f*S)*M,O+=(-o*(m-Ca)-f*O)*M,oe+=(-o*(k-1)-t*oe)*M,l+=S*M,m+=O*M,k+=oe*M}if(Math.abs(l-sa)<.4&&Math.abs(S)<4&&Math.abs(m-Ca)<.4&&Math.abs(O)<4&&Math.abs(k-1)<.004&&Math.abs(oe)<.04){ar.style.setProperty("--ts-seg-x",`${sa.toFixed(2)}px`),ar.style.setProperty("--ts-seg-w",`${Ca.toFixed(2)}px`),ar.style.setProperty("--ts-seg-scale","1"),Ge.current=sa,Et.current=Ca,Xe.current=1,wt.current=0,Gt.current=!1,Ke.current=null;return}ar.style.setProperty("--ts-seg-x",`${l.toFixed(2)}px`),ar.style.setProperty("--ts-seg-w",`${Math.max(1,m).toFixed(2)}px`),ar.style.setProperty("--ts-seg-scale",k.toFixed(4)),wt.current=window.requestAnimationFrame(G)};wt.current=window.requestAnimationFrame(G)};return ke.useEffect(()=>{const Qt=ge.current,ar=fe.current;if(Qt===null||ar===null)return;const Lt=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches===!0,Wt=da=>{const It=Qt.querySelectorAll(".ts-seg-btn");for(let t=0;t<It.length;t+=1){const l=It[t].getBoundingClientRect();if(da>=l.left&&da<=l.right)return t}const o=It[0]?.getBoundingClientRect(),f=It[It.length-1]?.getBoundingClientRect();return o===void 0||f===void 0?-1:da<o.left?0:It.length-1},sa=da=>{if(da.button!==0||Lt()||da.target?.closest?.(".ts-seg-btn")===null)return;const It=Qt.getBoundingClientRect(),o=getComputedStyle(Qt),f=parseFloat(o.paddingLeft)||0,t=parseFloat(o.paddingRight)||0;He.current={id:da.pointerId,contentLeft:It.left+Qt.clientLeft+f,usable:Qt.clientWidth-f-t,baseWidth:0,moved:!1,startX:da.clientX,lastX:da.clientX,lastT:da.timeStamp,vx:0}},Ca=da=>{const It=He.current;if(It===null||It.id!==da.pointerId)return;const o=da.clientX-It.startX;if(!It.moved&&Math.abs(o)<3)return;if(!It.moved){It.moved=!0;try{Qt.setPointerCapture?.(da.pointerId)}catch{}pn(),Gt.current=!0,Ke.current=null,Qt.classList.remove("ts-seg-glide"),It.baseWidth=Et.current>0?Et.current:0,It.vx=0,It.lastX=da.clientX,It.lastT=da.timeStamp}const f=It.usable,t=It.baseWidth;if(!(t>0)||!(f>0))return;const l=1+Math.min(.18,Math.abs(o)/f*.9),m=da.clientX-It.contentLeft,k=t*(l-1)/2,S=m-t/2+k,O=k,oe=f-t-k,ce=Math.max(O,Math.min(Math.max(O,oe),S));ar.style.setProperty("--ts-seg-x",`${ce.toFixed(2)}px`),ar.style.setProperty("--ts-seg-scale",l.toFixed(4));const se=Math.max(1,da.timeStamp-It.lastT)/1e3;It.vx=(da.clientX-It.lastX)/se,It.lastX=da.clientX,It.lastT=da.timeStamp,je.current=It.vx,Xe.current=l,Ge.current=ce,Et.current=t},Lr=da=>{const It=He.current;if(It===null||It.id!==da.pointerId)return;He.current=null;try{Qt.releasePointerCapture?.(da.pointerId)}catch{}if(!It.moved)return;da.timeStamp-It.lastT>80&&(je.current=0);const o=Wt(da.clientX),f=Kt.current,t=o>=0?f.items[o]:void 0,l=o>=0?o:Math.max(0,f.items.findIndex(k=>k.id===f.value)),m=t!==void 0&&t.id!==f.value;Ke.current=m?t.id:null,Fn(l),m&&f.onChange?.(t.id)};return Qt.addEventListener("pointerdown",sa),Qt.addEventListener("pointermove",Ca),Qt.addEventListener("pointerup",Lr),Qt.addEventListener("pointercancel",Lr),()=>{Qt.removeEventListener("pointerdown",sa),Qt.removeEventListener("pointermove",Ca),Qt.removeEventListener("pointerup",Lr),Qt.removeEventListener("pointercancel",Lr)}},[]),v("div",{ref:ge,className:"ts-seg",role:"tablist","aria-label":V},v("span",{ref:fe,className:"ts-seg-indicator","aria-hidden":"true"}),...b.map((Qt,ar)=>v("button",{key:Qt.id,type:"button",role:"tab","aria-selected":T===Qt.id?"true":"false",tabIndex:T===Qt.id?0:-1,className:`ts-seg-btn${T===Qt.id?" ts-seg-btn-on":""}`,onClick:()=>L?.(Qt.id),onKeyDown:Lt=>{const Wt=b.length;if(Wt<2)return;let sa=-1;if(Lt.key==="ArrowRight"||Lt.key==="ArrowDown"?sa=(ar+1)%Wt:Lt.key==="ArrowLeft"||Lt.key==="ArrowUp"?sa=(ar-1+Wt)%Wt:Lt.key==="Home"?sa=0:Lt.key==="End"&&(sa=Wt-1),sa<0)return;Lt.preventDefault();const Ca=b[sa];Ca!==void 0&&Ca.id!==T&&L?.(Ca.id),ge.current?.querySelectorAll?.(".ts-seg-btn")?.[sa]?.focus?.()}},Qt.label)))}function Ii(c){const b=typeof c=="string"&&c.length>0?c:xl;window.open(b,"_blank","noopener,noreferrer")}function co(c){const b=c.t,T=c.amount,L=c.settings,V=T.currency==="USD"?"$":"\xA5";return v("div",{className:"tsb-low",role:"status"},v("div",{className:"tsb-low-head"},v("span",{className:"tsb-low-title"},b("lowBalanceTitle")),v("button",{type:"button",className:"tsb-low-dismiss","aria-label":b("lowBalanceDismiss"),onClick:c.onDismiss},"\xD7")),v("div",{className:"tsb-low-body"},b("lowBalanceBody").replace("{balance}",`${V}${T.value.toFixed(2)}`).replace("{threshold}",`${V}${L.threshold.toFixed(2)}`)),v("button",{type:"button",className:"tsb-low-action",onClick:()=>Ii(c.topUpUrl)},b("lowBalanceTopUp")))}function kl(c){const b=ke.useCallback(V=>c===!1?()=>{}:Fs.subscribeSidebar(V),[c]),T=ke.useSyncExternalStore(b,Fs.getSnapshot,Fs.getSnapshot),L=c===!1?null:T?.data;return L&&L.ok===!0&&L.today&&typeof L.today=="object"?Number(L.today.total)||0:null}class $i extends ke.Component{constructor(b){super(b),this.state={error:null}}static getDerivedStateFromError(b){return{error:b}}render(){if(this.state.error!==null){const b=this.state.error instanceof Error?this.state.error.message:String(this.state.error),T=typeof this.props.t=="function"?this.props.t:L=>L;return v("div",{className:"tsb tsb-error"},T("renderFailed").replace("{msg}",b))}return this.props.children}}function po(c){const b=typeof c.t=="function"?c.t:Ka=>Ka,T=c.store,L=Si(T),V=dl(35e3),ge=ke.useMemo(()=>ao(V),[V]),fe=Co(L),He=c.wide!==!1,wt=kl(He),Gt=ge.kind==="off"?b("offPeak"):b("peak"),Ke=lo(),Xe=Ro(L.balance?.status==="ready"?L.balance.value:void 0),Ge=No(Xe,Ke)?Xe:null,Et=[b("balanceTitle"),Gt,fe.signedIn?fe.amount.length>0?fe.amount:b("balanceLoading"):b("balanceSignedOut"),wt!==null?`${b("today")} ${or(wt)}`:""].filter(Ka=>Ka.length>0).join(" \xB7 "),je=He?v("div",{className:"tsb",role:"group","aria-label":Et},v("div",{className:"tsb-row"},Do(fe,b),L.stale?v("span",{className:"tsb-bonus"},"\xB7"):null,fe.bonusAmount.length>0?v("span",{className:"tsb-bonus"},`${b("bonusBalance")} ${fe.bonusAmount}`):null,v("span",{className:"tsb-spacer"}),wt!==null&&wt>0?v("span",{className:"tsb-today"},`${b("today")} `,v("b",null,v(Pn,{text:or(wt)}))):null,v("span",{className:`tsb-badge ${ge.kind==="off"?"tsb-badge-off":"tsb-badge-peak"}`},ge.kind==="off"?b("peakDiscount"):b("peak"))),v("div",{className:"tsb-peak"},ro(ge,V,b)),v(Qs,{t:b,now:V}),Ge!==null?v(co,{t:b,amount:Ge,settings:Ke,topUpUrl:L.state?.links?.topUpUrl,onDismiss:()=>{ei({...Ke,dismissed:String(Ke.threshold),dismissedAt:Date.now()})}}):null):v("div",{className:"tsb tsb-rail",role:"group","aria-label":Et},v("span",{className:`tsb-dot ${ge.kind==="off"?"tsb-dot-off":"tsb-dot-peak"}`}),v("span",{className:"tsb-railText"},ge.kind==="off"?b("offPeakShort"):b("peakShort")));return v(ke.Fragment,null,je,v(El,{t:b,tip:c.tip}))}function $o({t:c}){const b=lo(),[T,L]=ke.useState(b.threshold>0?String(b.threshold):"");ke.useEffect(()=>{L(b.threshold>0?String(b.threshold):"")},[b.threshold]);const V=()=>{const ge=Math.max(0,Math.round((Number(T)||0)*100)/100);ge===b.threshold&&b.dismissed===""||(ei({...b,threshold:ge,dismissed:"",dismissedAt:0}),L(ge>0?String(ge):""))};return v("div",{className:"ts-acct-row ts-acct-low-row"},v("span",{className:"ts-acct-label"},c("lowReminder")),v("div",{className:"ts-acct-low-ctl"},v("span",{className:"ts-acct-low-prefix","aria-hidden":"true"},"\xA5"),v("input",{className:"ts-acct-low-input",type:"number",min:0,step:"1",value:T,placeholder:c("lowThresholdOff"),"aria-label":c("lowThresholdLabel"),title:c("lowThresholdHint"),onChange:ge=>L(ge.target.value),onBlur:V,onKeyDown:ge=>{ge.key==="Enter"?ge.currentTarget.blur():ge.key==="Escape"&&(L(b.threshold>0?String(b.threshold):""),ge.currentTarget.blur())}})))}function Fl({t:c,tip:b}){const T=ke.useSyncExternalStore(Fs.subscribeSettings,Fs.getSnapshot,Fs.getSnapshot),L=T.data,V=T.loading,ge=T.error,[fe,He]=ke.useState(null),[wt,Gt]=ke.useState(!1),[je,Ka]=ke.useState("total"),pn=Bo(),On=ke.useRef(null),Fn=ke.useRef(null);fi(Fn,pn.cardPress);const ar=U=>({onMouseEnter:pe=>b.show(pe.currentTarget,U),onMouseLeave:()=>b.hide(),onFocus:pe=>b.show(pe.currentTarget,U),onBlur:()=>b.hide()});ke.useEffect(()=>{He(U=>{const pe=Array.isArray(L?.days)?L.days:[];if(U!==null&&pe.some(Ft=>Ft.date===U))return U;const Oe=pe.filter(Ft=>Ds(Ft).total>0);return Oe.length>0?Oe[Oe.length-1].date:pe.length>0?pe[pe.length-1].date:null})},[L]);const Lt=ke.useMemo(()=>Array.isArray(L?.days)?L.days:[],[L]),Wt=ke.useMemo(()=>Ds(L?.totals),[L]),sa=L?.today&&typeof L.today=="object"?{total:Number(L.today.total)||0,calls:Number(L.today.calls)||0}:{total:0,calls:0},Ca=Number.isFinite(L?.cacheHitRate)?L.cacheHitRate:0,Lr=Number.isFinite(L?.incomplete)&&L.incomplete>0?Math.floor(L.incomplete):0,da=U=>U?je==="output"?U.output:je==="cacheRead"?U.cacheRead:je==="calls"?U.calls:U.total:0,It=ke.useMemo(()=>Ri(Lt),[Lt]),o=ke.useMemo(()=>{let U=0;const pe=_s(It.firstMonday),Oe=_s(It.today);for(const Ft of Lt){if(typeof Ft?.date!="string"||Ft.date<pe||Ft.date>Oe)continue;const ot=Ds(Ft),Ne=je==="output"?ot.output:je==="cacheRead"?ot.cacheRead:je==="calls"?ot.calls:ot.total;Ne>U&&(U=Ne)}return U},[Lt,It,je]),f=ke.useMemo(()=>hl(It,U=>c("monthLabel").replace("{m}",String(U))),[It,c]),t=ke.useMemo(()=>{const U=new Map;for(const pe of Lt)typeof pe?.date=="string"&&U.set(pe.date,Ds(pe));return U},[Lt]),k=ke.useMemo(()=>fe===null?zs():t.get(fe)??zs(),[t,fe]),S=ke.useMemo(()=>{const U=new Date;U.setHours(0,0,0,0);const pe=[];for(let Oe=13;Oe>=0;Oe-=1){const Ft=new Date(U);Ft.setDate(U.getDate()-Oe);const ot=_s(Ft);pe.push({key:ot,label:Ti(ot),total:(t.get(ot)??zs()).total})}return pe},[t]),O=ke.useMemo(()=>{let U=0;for(const pe of S)pe.total>U&&(U=pe.total);return U},[S]),ce=ke.useMemo(()=>({start:It.firstMonday.getTime(),end:It.today.getTime()}),[It]),se=(U,pe)=>{const Oe=Bi(U);if(Oe===void 0)return U;const Ft=new Date(Oe);Ft.setDate(Oe.getDate()+pe);const ot=Ft.getTime();return ot<ce.start||ot>ce.end?U:_s(Ft)},me=()=>{b!==void 0&&b.hide()},J=(U,pe)=>{if(U.future||b===void 0)return;const Oe=U.day===void 0?void 0:Ds(U.day),Ft=da(Oe),ot=Oe!==void 0&&Oe.total>0;b.show(pe,{head:U.label,metric:{value:je==="calls"?hs(Ft):or(Ft),unit:c(je==="calls"?"calls":"tokens")},pairs:ot?[`${c("inputTokens")} ${or(Oe.input)}`,`${c("outputTokens")} ${or(Oe.output)}`,`${c("cacheRead")} ${or(Oe.cacheRead)}`,`${c("calls")} ${hs(Oe.calls)}`]:[c("noUsageThatDay")]})},de=wt&&fe!==null&&f.columns.some(U=>U.some(pe=>!pe.future&&pe.key===fe)),Ce=U=>{const pe=U.day===void 0?void 0:Ds(U.day),Oe=da(pe),Ft=U.future?0:fl(Oe,o),ot=wt&&U.key===fe,Ne=`ts-cell ${Xi(Ft)}${U.future?" ts-cell-future":""}${ot?" ts-cell-selected":""}`,_e=je==="calls"?`${hs(Oe)} ${c("calls")}`:`${or(Oe)} ${c("tokens")}`;return v("button",{key:U.key,type:"button",className:Ne,"data-date":U.key,disabled:U.future,"aria-pressed":ot,"aria-label":`${U.key} \xB7 ${_e}`,onMouseEnter:U.future?void 0:ht=>J(U,ht.currentTarget),onMouseLeave:U.future?void 0:()=>me(),onFocus:U.future?void 0:ht=>J(U,ht.currentTarget),onBlur:U.future?void 0:()=>me(),onKeyDown:ht=>{if(ht.key==="Escape"){wt&&(ht.stopPropagation(),Gt(!1));return}const ka=ht.key==="ArrowLeft"?-1:ht.key==="ArrowRight"?1:ht.key==="ArrowUp"?-7:ht.key==="ArrowDown"?7:0;if(ka===0)return;const ft=se(U.key,ka);if(ft===U.key)return;ht.preventDefault();const qt=On.current?.querySelector?.(`.ts-cell[data-date="${ft}"]`);qt!=null&&(wt&&He(ft),qt.focus())},onClick:ht=>{U.future||(ht.stopPropagation(),wt&&fe===U.key?Gt(!1):(He(U.key),Gt(!0)))}})},he=ke.useMemo(()=>[{id:"total",label:c("metricTotal")},{id:"output",label:c("metricOutput")},{id:"cacheRead",label:c("metricCache")},{id:"calls",label:c("metricCalls")}],[c]),Je=_s(new Date),we=fe===Je,Ze=ke.useMemo(()=>{const U=new Date;U.setHours(0,0,0,0);const pe=Oe=>{let Ft=0;for(let ot=0;ot<Oe;ot+=1){const Ne=new Date(U);Ne.setDate(U.getDate()-ot),Ft+=(t.get(_s(Ne))??zs()).total}return Ft};return{today:sa.total,d7:pe(7),d30:pe(30)}},[t,sa.total]),Ht=Lt.reduce((U,pe)=>U+(Ds(pe).total>0?1:0),0),qa=Ht>0?Wt.total/Ht:0,streakDays=ke.useMemo(()=>{if(typeof fe!="string")return 0;const U=Bi(fe);if(U===void 0)return 0;const pe=new Date(U.getFullYear(),U.getMonth(),U.getDate());let Oe=0;for(;;){const Ft=t.get(_s(pe));if(!(Ft&&Ft.total>0))break;Oe+=1,pe.setDate(pe.getDate()-1)}return Oe},[t,fe]),ja=v("div",{className:"ts-card ts-heat-card",ref:On,onMouseLeave:()=>me(),onClick:U=>{wt&&!U.target?.closest?.("button")&&Gt(!1)}},v("div",{className:"ts-card-head"},v("span",{className:"ts-card-title"},c("heatmap")),v(Lo,{items:he,value:je,label:c("heatmap"),onChange:U=>{Ka(U),Gt(!1)}})),v("div",{className:"ts-months",style:{gridTemplateColumns:`repeat(${f.weeks}, minmax(0, 1fr))`}},...f.columns.map((U,pe)=>{const Oe=f.months.find(Ft=>Ft.index===pe);return v("span",{key:`m${pe}`,className:"ts-month"},Oe?Oe.label:"")})),v("div",{className:"ts-heat-body"},v("div",{className:"ts-heat"},v("div",{className:"ts-weekdays"},...Array.from({length:7},(U,pe)=>v("span",{key:`w${pe}`},pe===0?c("weekdayMon"):pe===2?c("weekdayWed"):pe===4?c("weekdayFri"):pe===6?c("weekdaySun"):""))),v("div",{className:de?"ts-grid ts-grid-has-sel":"ts-grid"},...f.columns.map((U,pe)=>v("div",{key:`c${pe}`,className:"ts-col"},...U.map(Ce))))))),la=we?c("todayShort"):fe===null?"\u2014":Ti(fe),ae=v("div",{className:"ts-acct-comp"},v("div",{className:"ts-acct-section-head"},v("span",{className:"ts-card-title"},fe===null||we?c("compositionPlain"):c("compositionOn").replace("{day}",la))),v("div",{className:"ts-comp-tiles"},...[{key:"input",label:c("inputTokens")},{key:"output",label:c("outputTokens")},{key:"cacheRead",label:c("cacheRead")},{key:"cacheWrite",label:c("cacheWrite")},{key:"streak",label:c("streakDays")}].map(U=>v("div",{key:U.key,className:`ts-comp-tile${(U.key==="streak"?streakDays:(k[U.key]??0))>0?"":" ts-comp-tile-zero"}`},v("em",null,U.label),v("b",null,U.key==="streak"?v(ke.Fragment,null,v(Pn,{text:String(streakDays)}),v("span",{className:"ts-acct-unit",style:{marginLeft:"2px"}},c("unitDay"))):U.key==="cacheWrite"&&!((k[U.key]??0)>0)?"\u2014":v(Pn,{text:As(k[U.key]??0)})))))),At=S.findIndex(U=>U.key===fe),Be=U=>{const pe=t.get(U.key)??zs();return{head:U.key===Je?`${U.label} \xB7 ${c("todayShort")}`:U.label,metric:{value:or(U.total),unit:c("tokens")},pairs:pe.total>0?[`${c("inputTokens")} ${or(pe.input)}`,`${c("outputTokens")} ${or(pe.output)}`,`${c("cacheRead")} ${or(pe.cacheRead)}`,`${c("calls")} ${hs(pe.calls)}`]:[]}},et=v("div",{className:"ts-card ts-trend-card"},v("div",{className:"ts-card-head"},v("span",{className:"ts-card-title"},c("trendTitle"))),v("div",{className:"ts-trend-bars"},...S.map((U,pe)=>{const Oe=O>0?U.total/O:0,Ft=U.key===fe,ot=O>0&&U.total===O,Ne=!(U.total>0),_e=At>=0?pe===At:pe===S.length-1,ht=U.total>0?`${Math.max(6,Math.round(Oe*100))}%`:"5px";return v("button",{key:U.key,type:"button",tabIndex:_e?0:-1,className:`ts-trend-col${Ft||ot?" ts-trend-col-on":""}${Ne?" ts-trend-col-empty":""}`,"aria-label":`${U.label} \xB7 ${or(U.total)} ${c("tokens")}`,"aria-pressed":Ft?"true":"false",onClick:()=>He(U.key),onKeyDown:ka=>{const ft=ka.key==="ArrowLeft"?-1:ka.key==="ArrowRight"?1:0;if(ft===0)return;const qt=pe+ft;qt<0||qt>=S.length||(ka.preventDefault(),ka.currentTarget.parentElement?.querySelectorAll?.(".ts-trend-col")?.[qt]?.focus?.())},...ar(Be(U))},v("span",{className:"ts-trend-bar",style:{height:ht}}))})),v("div",{className:"ts-trend-xl"},...[0,3,6,9,13].map(U=>{const pe=S[U];return v("span",{key:pe?pe.key:`x${U}`},pe?pe.label:"")}))),Ba=(U,pe,Oe)=>v("div",{className:"ts-acct-metric"},v("span",{className:"ts-acct-metric-label"},U),v("span",{className:"ts-acct-metric-value"},v("b",null,v(Pn,{text:pe})),Oe?v("span",{className:"ts-acct-unit"},Oe):null)),St=v("div",{className:"ts-acct-card",role:"group","aria-label":c("usageCard")},ge!==null?v("div",{className:"ts-acct-error",role:"alert"},v("span",null,c("loadFailed")+ge),v("button",{type:"button",className:"ts-acct-link",disabled:V,onClick:()=>Fs.refresh(!0)},c("retry"))):L===null?v("div",{className:"ts-acct-muted"},c("loading")):v(ke.Fragment,null,ae,v("div",{className:"ts-acct-divider"}),v("div",{className:"ts-acct-metrics"},Ba(c("range7"),or(Ze.d7),c("tokens")),Ba(c("range30"),or(Ze.d30),c("tokens")),Ba(c("totalUsage"),or(Wt.total),c("tokens")),Ba(c("avgDaily"),or(qa),c("tokens")),Ba(c("cacheHitShort"),Js(Ca),"")),Lr>0?v("div",{className:"ts-acct-note ts-acct-warn",role:"status"},v("span",null,c("incompleteWarning").replace("{n}",String(Lr))),v("button",{type:"button",className:"ts-acct-link",disabled:V,onClick:()=>Fs.refresh(!0)},c("retry"))):null,Wt.total<=0?v("p",{className:"ts-acct-note"},c("empty")):null),v("div",{className:"ts-acct-divider"}),v($o,{t:c}));return v("div",{className:"ts-page ts-acct-page",ref:Fn},St,L===null?null:ja,L===null?null:et,v(Wi,{tip:b}))}function El({t:c,tip:b}){const[T,L]=ke.useState(null);return ke.useEffect(()=>{if(typeof document>"u")return;let V=null,ge=null,fe=0;const He=()=>{const Xe=document.querySelectorAll("section");for(const Ge of Xe){const Et=typeof Ge.className=="string"?Ge.className:"";if(/(?:^|\s)_[A-Za-z0-9]+_signedOut(?:\s|$)/.test(Et)||Ge.querySelector(':scope > [class*="_balanceCard"]'))return Ge}return null},wt=()=>{if(V&&ge&&ge.isConnected&&V.parentNode===ge&&V===ge.lastElementChild)return;const Xe=He();if(!Xe){V&&V.remove(),V=null,ge=null,L(null);return}if(ge!==Xe||!V||V.parentNode!==Xe||V!==Xe.lastElementChild){V&&V.remove();let Ge=Xe.querySelector(":scope > .facet-account-usage-host");Ge||(Ge=document.createElement("div"),Ge.className="facet-account-usage-host",Ge.setAttribute("data-facet-account-usage","")),Xe.appendChild(Ge),V=Ge,ge=Xe}L(Ge=>Ge===V?Ge:V)},Gt=muts=>{if(V&&ge&&ge.isConnected&&V.parentNode===ge&&V===ge.lastElementChild)return;if(Array.isArray(muts)&&muts.length){let ok=!1;for(const m of muts){const tg=m.target instanceof Element?m.target:m.target?.parentElement;if(tg&&tg.closest('[data-chat-flow],[data-composer-seat],.facet-pet-overlay,.facet-hero-bg,.facet-heatmap-dock'))continue;if(V===null){for(const nd of m.addedNodes)if(nd.nodeType===1){ok=!0;break}}else ok=!0;if(ok)break}if(!ok)return}fe||(fe=window.requestAnimationFrame(()=>{fe=0,wt()}))};wt();const Ke=new MutationObserver(Gt);return Ke.observe(document.documentElement,{childList:!0,subtree:!0}),()=>{Ke.disconnect(),fe&&window.cancelAnimationFrame(fe),V&&V.remove()}},[]),!T||typeof document>"u"?null:Na.createPortal(v(Fl,{t:c,tip:b}),T)}function Oo(c){const b=c.t;return v("div",{className:"ts-config-page"},v("p",{className:"ts-config-note"},b("prismRowConfigNote")))}function Al(c){const b=c.t,T=Bo().cardPress===!0;return v("div",{className:"ts-config-page"},v("p",{className:"ts-config-note"},b("rowConfigNote")),v("section",{className:"ts-config-group"},v("h3",{className:"ts-config-group-title"},b("effectsTitle")),v("div",{className:"ts-config-card"},v("div",{className:"ts-config-row"},v("div",{className:"ts-config-row-text"},v("span",{className:"ts-config-row-title"},b("effectsPress")),v("span",{className:"ts-config-row-desc"},b("effectsPressHint"))),v("button",{type:"button",role:"switch","aria-checked":T?"true":"false","aria-label":b("effectsPress"),className:"ts-toggle"+(T?" ts-toggle-on":""),onClick:()=>io().set({cardPress:!T})},v("span",{className:"ts-toggle-knob","aria-hidden":"true"}))))))}return{inject:["slots","locale"],apply(c){c.effect(()=>c.locale.register(kn,ci),"dsh-prism-ledger: dictionaries"),c.effect(()=>{const V=document.createElement("style");return V.dataset.plugin=zr,V.dataset.pluginCss="dsh-prism-ledger/main",V.textContent=Ei,document.head.appendChild(V),()=>V.remove()},"dsh-prism-ledger: styles");const b=c.locale.bind(kn),T=ul();c.inject(["accountUi"],V=>V.effect(()=>{const ge=T.attach(V),fe=Ke=>{document.visibilityState!=="hidden"&&T.refresh(Ke)};fe(!1);const He=window.setInterval(()=>fe(!1),_a),wt=()=>fe(!1),Gt=()=>{document.visibilityState==="visible"&&fe(!1)};return window.addEventListener("focus",wt),document.addEventListener("visibilitychange",Gt),()=>{window.clearInterval(He),window.removeEventListener("focus",wt),document.removeEventListener("visibilitychange",Gt),ge(),T.detach()}},"dsh-prism-ledger: account balance source"));const L=bl();c.effect(()=>()=>L.dispose(),"dsh-prism-ledger: hover tip"),c.slots.inject("sidebar.footer.action",()=>c.slots.register({name:"sidebar.footer.action",id:"token-spend-balance",order:30,locale:kn,inject:()=>({store:T,tip:L})},V=>v($i,{t:V.t},v(po,V)))),c.slots.inject("plugins.row.config",()=>c.slots.register({name:"plugins.row.config",key:en,locale:kn},V=>V.view==="page"?v($i,{t:V.t??b},v(Oo,{t:V.t??b})):null)),c.slots.inject("plugins.row.config",()=>c.slots.register({name:"plugins.row.config",key:xn,locale:kn},V=>V.view==="page"?v($i,{t:V.t??b},v(Al,{t:V.t??b})):null))}}})();return{name:"dsh-prism-ledger",apply(ke){ke.plugin(Yc),ke.plugin(Jc),ke.plugin(Vc)}}}});
