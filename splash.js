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

