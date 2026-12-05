{
const SECS=[
[1,"Одоо ба өнгөрсөн цаг"],[7,"Одоо төгсөх ба өнгөрсөн цаг"],[19,"Ирээдүй цаг"],[26,"Модаль үйл үг"],
[38,"if ба wish"],[42,"Үйлдэгдэхүүн хэв (Passive)"],[47,"Шууд бус яриа"],[49,"Асуулт ба туслах үйл үг"],
[53,"-ing ба to …"],[69,"Артикль ба нэр үг"],[82,"Төлөөний үг ба тодотгогч"],[92,"Харьяа өгүүлбэр (Relative clauses)"],
[98,"Тэмдэг нэр ба дайвар үг"],[113,"Холбоос ба угтвар үг"],[121,"Угтвар үг"],[137,"Хэлцийн үйл үг (Phrasal verbs)"]];
const U=(window.U||[]).slice().sort((a,b)=>a.n-b.n);
const byN={};U.forEach(u=>byN[u.n]=u);
const secOf=n=>{let s=SECS[0];for(const x of SECS)if(n>=x[0])s=x;return s[1]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/==(.+?)==/g,"<mark>$1</mark>");
let done={};try{done=JSON.parse(localStorage.getItem("egui-done")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("egui-done",JSON.stringify(done))}catch(e){}};
const $=id=>document.getElementById(id);

function body(b){
  let h="",list=false;
  for(let ln of b.split("\n")){
    ln=ln.trim();
    if(!ln){if(list){h+="</ul>";list=false}continue}
    const isLi=ln.startsWith("- ");
    if(!isLi&&list){h+="</ul>";list=false}
    if(ln.startsWith("# "))h+="<h3>"+inl(ln.slice(2))+"</h3>";
    else if(ln.startsWith("* "))h+='<div class="pat">'+inl(ln.slice(2))+"</div>";
    else if(ln.startsWith("! "))h+='<div class="tip">'+inl(ln.slice(2))+"</div>";
    else if(ln.startsWith("> ")){const [en,tr]=ln.slice(2).split(/\s+\|\s*/);h+='<div class="eg"><div class="en">'+inl(en)+"</div>"+(tr?'<div class="tr">'+inl(tr)+"</div>":"")+"</div>"}
    else if(isLi){if(!list){h+="<ul>";list=true}h+="<li>"+inl(ln.slice(2))+"</li>"}
    else h+="<p>"+inl(ln)+"</p>";
  }
  if(list)h+="</ul>";
  return h;
}
const EXP=[[/won't/g,"will not"],[/can't/g,"cannot"],[/can not/g,"cannot"],[/shan't/g,"shall not"],[/n't/g," not"],[/'m/g," am"],[/'re/g," are"],[/'ve/g," have"],[/'ll/g," will"]];
const norm=s=>{s=s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?]+$/,"").replace(/\s+/g," ").trim();for(const [r,v] of EXP)s=s.replace(r,v);return s.replace(/\s+/g," ")};
function parseQ(q){
  if(q.startsWith("?")){const p=q.slice(1).split("|");const opts=p.slice(1).map(o=>o.replace(/^\*/,""));return{mc:1,s:p[0],opts,a:p.slice(1).findIndex(o=>o.startsWith("*"))}}
  const i=q.lastIndexOf("|");return{mc:0,s:q.slice(0,i),a:q.slice(i+1).split("/").map(x=>x.trim())};
}
function qHtml(q,i){
  const p=parseQ(q);
  if(p.mc){return '<div class="q" data-i="'+i+'"><b>'+(i+1)+'.</b><div>'+inl(p.s).replace(/___/g,"_____")+'<div class="opts">'+p.opts.map((o,j)=>'<button type="button" data-j="'+j+'">'+inl(o)+"</button>").join("")+'</div><div class="ans">Зөв хариу: '+inl(p.opts[p.a])+"</div></div></div>"}
  const parts=inl(p.s).split("___");
  if(parts.length>2)return '<div class="q" data-i="'+i+'"><b>'+(i+1)+'.</b><div>'+parts.join("_____")+'<br><input id="a'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Хариулт '+(i+1)+'"><div class="ans">Зөв хариу: '+esc(p.a.join(" / "))+"</div></div></div>";
  return '<div class="q" data-i="'+i+'"><b>'+(i+1)+'.</b><div>'+parts[0]+(parts.length>1?'<input id="a'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Хариулт '+(i+1)+'">'+parts.slice(1).join("___"):'<br><input id="a'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Хариулт">')+'<div class="ans">Зөв хариу: '+esc(p.a.join(" / "))+"</div></div></div>";
}
function nav(filter){
  const f=(filter||"").toLowerCase();let h="",last="";
  for(const u of U){
    if(f&&!(u.n+" "+u.t+" "+u.m).toLowerCase().includes(f))continue;
    const s=secOf(u.n);if(s!==last){h+="<h2>"+esc(s)+"</h2>";last=s}
    h+='<a href="#u'+u.n+'" id="n'+u.n+'"><b>'+u.n+'</b><span>'+esc(u.t)+"<small>"+esc(u.m)+'</small></span><span class="tick">'+(done[u.n]?"✓":"")+"</span></a>";
  }
  $("nav").innerHTML=h||'<p style="padding:10px;opacity:.7">Олдсонгүй.</p>';
}
function prog(cur){
  $("prog").innerHTML=Array.from({length:145},(_,i)=>'<i class="'+(done[i+1]?"d ":"")+(cur===i+1?"c":"")+'" title="'+(i+1)+'"></i>').join("");
  const n=Object.keys(done).length;$("ptxt").textContent=n+" / 145 сэдэв дууссан";
}
function show(n){
  const u=byN[n]||U[0];if(!u)return;
  const i=U.indexOf(u),pv=U[i-1],nx=U[i+1];
  $("main").innerHTML='<article class="page"><div class="num">'+u.n+'<small>сэдэв</small></div><p class="sec">'+esc(secOf(u.n))+"</p><h1>"+esc(u.t)+'</h1><p class="mn">'+esc(u.m)+"</p>"+body(u.b)+
  '<section class="ex" id="ex"><h2>Дасгал</h2><p class="hint">Хоосон зайг бөглөх эсвэл зөв хувилбарыг сонго. Дараа нь «Шалгах» дар.</p>'+u.q.map(qHtml).join("")+
  '<div class="bar"><button class="btn" id="chk">Шалгах</button><button class="btn alt" id="shw">Хариу харах</button><button class="btn alt" id="rst">Дахин эхлэх</button><span class="score" id="sc" aria-live="polite"></span></div></section>'+
  '<div class="pn">'+(pv?'<a href="#u'+pv.n+'"><span>← Өмнөх</span>'+pv.n+". "+esc(pv.t)+"</a>":"<span></span>")+(nx?'<a class="r" href="#u'+nx.n+'"><span>Дараах →</span>'+nx.n+". "+esc(nx.t)+"</a>":"")+"</div></article>";
  $("main").scrollTop=0;$("ttop").textContent=u.n+". "+u.t;
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.id==="n"+u.n));
  const on=$("n"+u.n);if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest"});
  prog(u.n);$("app").classList.remove("open");
  const ex=$("ex");
  ex.addEventListener("click",e=>{const b=e.target.closest(".opts button");if(!b)return;b.parentNode.querySelectorAll("button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");b.closest(".q").classList.remove("good","wrong")});
  ex.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")check(u)});
  $("chk").onclick=()=>check(u);
  $("shw").onclick=()=>ex.classList.toggle("show");
  $("rst").onclick=()=>show(u.n);
}
function check(u){
  let ok=0;
  u.q.forEach((q,i)=>{
    const p=parseQ(q),el=document.querySelector('.q[data-i="'+i+'"]');let g=false;
    if(p.mc){const s=el.querySelector(".sel");g=!!s&&+s.dataset.j===p.a}
    else{const v=norm(el.querySelector("input").value);g=p.a.some(a=>norm(a)===v)}
    el.classList.toggle("good",g);el.classList.toggle("wrong",!g);if(g)ok++;
  });
  $("sc").textContent=ok+" / "+u.q.length+" зөв"+(ok===u.q.length?" — Гайхалтай!":"");
  if(ok/u.q.length>=0.8&&!done[u.n]){done[u.n]=1;save();nav($("q").value);show2(u.n)}
}
function show2(n){document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.id==="n"+n));prog(n)}
const route=()=>{const m=/^#u(\d+)$/.exec(location.hash);show(m?+m[1]:(U[0]&&U[0].n))};
nav();route();
window.addEventListener("hashchange",route);
$("q").addEventListener("input",e=>{nav(e.target.value);const m=/^#u(\d+)$/.exec(location.hash);show2(m?+m[1]:1)});
$("menu").onclick=()=>$("app").classList.toggle("open");
document.addEventListener("click",e=>{if($("app").classList.contains("open")&&!e.target.closest("aside")&&!e.target.closest("#menu"))$("app").classList.remove("open")});
}
