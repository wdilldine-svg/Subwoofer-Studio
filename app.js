const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll(".tab")];
tabs.forEach(b=>b.addEventListener("click",()=>{tabs.forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===b.dataset.tab));}));
const num=id=>Number($(id).value);
const valid=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>0);
function calculate(){
 const V=num("volume"),S=num("area"),L=num("length"),f=num("target");
 if(valid(V,S,L)){
  const Vm=V*.0283168466, Sm=S*.00064516, Lm=L*.0254;
  const Le=Lm+.732*Math.sqrt(Sm);
  const hz=343/(2*Math.PI)*Math.sqrt(Sm/(Vm*Le));
  $("predicted").textContent=hz.toFixed(2)+" Hz";
 } else $("predicted").textContent="—";
 if(valid(V,S,f)){
  const Vm=V*.0283168466,Sm=S*.00064516;
  const Le=Math.pow(343/(2*Math.PI*f),2)*Sm/Vm;
  const Lm=Le-.732*Math.sqrt(Sm);
  $("required").textContent=Lm>0?(Lm/.0254).toFixed(2)+" in":"Invalid / non-positive length";
 } else $("required").textContent="—";
 const w=num("gw"),h=num("gh"),d=num("gd"),t=num("thick");
 if(valid(w,h,d,t)&&w>2*t&&h>2*t&&d>2*t){
  const ft3=((w-2*t)*(h-2*t)*(d-2*t))/1728;
  $("gross").textContent=ft3.toFixed(2)+" ft³";
 }else $("gross").textContent="—";
}
["volume","area","length","target","gw","gh","gd","thick"].forEach(id=>$(id).addEventListener("input",calculate));calculate();
["width","height","depth"].forEach(id=>$(id).addEventListener("input",()=>{
 const w=Math.max(8,Math.min(60,num("width")||40)),h=Math.max(8,Math.min(40,num("height")||17));
 $("cabinet").style.width=Math.max(180,Math.min(370,w*8))+"px";
 $("cabinet").style.height=Math.max(110,Math.min(240,h*8))+"px";
}));
// Pointer drag: drivers/port move on front panel; empty stage rotates box.
let drag=null,rotation={x:-13,y:-25},last=null;
function place(el,x,y){const r=$("cabinet").getBoundingClientRect();let px=(x-r.left)/r.width*100,py=(y-r.top)/r.height*100;px=Math.max(3,Math.min(97,px));py=Math.max(5,Math.min(95,py));el.style.left=px+"%";el.style.top=py+"%";if(el.classList.contains("driver"))el.style.transform="translate(-50%,-50%)";}
[$("driver1"),$("driver2"),$("port")].forEach(el=>el.addEventListener("pointerdown",e=>{e.preventDefault();drag=el;last={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);}));
$("scene").addEventListener("pointerdown",e=>{if(drag)return;last={x:e.clientX,y:e.clientY,rot:true};});
$("scene").addEventListener("pointermove",e=>{if(drag){place(drag,e.clientX,e.clientY);return;}if(last?.rot){rotation.y+=(e.clientX-last.x)*.55;rotation.x=Math.max(-55,Math.min(30,rotation.x+(e.clientY-last.y)*.4));$("cabinet").style.transform=`rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;last={x:e.clientX,y:e.clientY,rot:true};}});
["pointerup","pointercancel"].forEach(ev=>$("scene").addEventListener(ev,()=>{drag=null;last=null;}));
$("resetView").onclick=()=>{rotation={x:-13,y:-25};$("cabinet").style.transform="rotateX(-13deg) rotateY(-25deg)";};
$("saveProject").onclick=()=>{const data={name:"Subwoofer Studio",driver:"2 × SAVARD Hi-Q 15 D4 v2",dims:["width","height","depth"].map(id=>num(id)),box:{volume:num("volume"),area:num("area"),length:num("length"),target:num("target")},positions:["driver1","driver2","port"].map(id=>({left:$(id).style.left,top:$(id).style.top})),saved:new Date().toISOString()};localStorage.setItem("subwooferStudioProject",JSON.stringify(data));$("status").textContent="SAVED LOCALLY";};
let audio=null,osc=null,gain=null,timer=null;
$("toneHz").addEventListener("input",()=>{$("toneRead").textContent=$("toneHz").value+" Hz";});
$("play").onclick=async()=>{try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();await audio.resume();osc=audio.createOscillator();gain=audio.createGain();osc.type="sine";osc.frequency.value=Number($("toneHz").value);gain.gain.value=.08;osc.connect(gain).connect(audio.destination);osc.start();$("play").disabled=true;$("stop").disabled=false;timer=setTimeout(stopTone,3000);}catch(e){alert("Audio playback is unavailable in this browser.");}};
function stopTone(){clearTimeout(timer);if(osc){try{osc.stop();}catch(e){}osc.disconnect();osc=null;}if(gain){gain.disconnect();gain=null;}$("play").disabled=false;$("stop").disabled=true;}
$("stop").onclick=stopTone;
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
