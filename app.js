{
const SECS=[
[1,"Одоо ба өнгөрсөн цаг","#5b5bd6"],[7,"Одоо төгсөх ба өнгөрсөн цаг","#0b8a6b"],[19,"Ирээдүй цаг","#e8590c"],[26,"Модаль үйл үг","#d6336c"],
[38,"if ба wish","#7048e8"],[42,"Үйлдэгдэхүүн хэв (Passive)","#1c7ed6"],[47,"Шууд бус яриа","#2b8a3e"],[49,"Асуулт ба туслах үйл үг","#c2255c"],
[53,"-ing ба to …","#d9480f"],[69,"Артикль ба нэр үг","#0c8599"],[82,"Төлөөний үг ба тодотгогч","#9c36b5"],[92,"Харьяа өгүүлбэр","#364fc7"],
[98,"Тэмдэг нэр ба дайвар үг","#c92a2a"],[113,"Холбоос үгс","#5c7a0d"],[121,"Угтвар үг","#1971c2"],[137,"Хэлцийн үйл үг (Phrasal verbs)","#ae3ec9"]];
const U=(window.U||[]).slice().sort((a,b)=>a.n-b.n),XU=window.XU||{};
const byN={};U.forEach(u=>byN[u.n]=u);
const secIdx=n=>{let i=0;SECS.forEach((s,j)=>{if(n>=s[0])i=j});return i};
const secUnits=i=>U.filter(u=>secIdx(u.n)===i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/==(.+?)==/g,"<mark>$1</mark>");
const $=id=>document.getElementById(id);
let st={done:{},last:0};try{st=Object.assign(st,JSON.parse(localStorage.getItem("egui-v2")||"{}"))}catch(e){}
try{const old=JSON.parse(localStorage.getItem("egui-done")||"null");if(old)Object.assign(st.done,old)}catch(e){}
const save=()=>{try{localStorage.setItem("egui-v2",JSON.stringify(st))}catch(e){}};
const nDone=()=>Object.keys(st.done).length;
const canSay="speechSynthesis" in window;
const bkey=t=>String(t).replace(/\(.*?\)/g,"").replace(/==/g,"").toLowerCase().replace(/[^a-z]/g,"").slice(0,60);
const BK={};(window.BR||[]).forEach(r=>{BK[bkey(r[0])]=r});
function bdHtml(r){
  const parts=r[1].split(" | ").map(c=>{const i=c.indexOf(" = ");return i<0?["",c]:[c.slice(0,i),c.slice(i+3)]});
  let h='<div class="bd"><div class="bh">Хэсэгчлэн задлах</div><ul class="chunks">'+parts.map(p=>"<li>"+(p[0]?"<b>"+inl(p[0])+"</b>":"")+"<span>"+inl(p[1])+"</span></li>").join("")+"</ul>";
  if(r[2])h+='<div class="bh">Бүтэц</div><div class="pat sm">'+inl(r[2])+"</div>";
  if(r[3]){const ex=r[3].split(" | ").map(c=>{const i=c.indexOf(" = ");return i<0?[c,""]:[c.slice(0,i),c.slice(i+3)]});
    h+='<div class="bh">Өөр жишээ</div><div class="tw"><table class="bt"><thead><tr><th>Англи</th><th>Монгол</th></tr></thead><tbody>'+ex.map(e=>"<tr><td>"+inl(e[0])+"</td><td>"+inl(e[1])+"</td></tr>").join("")+"</tbody></table></div>"}
  if(r[4])h+='<div class="tip">'+inl(r[4])+"</div>";
  return h+"</div>";
}
const SAY='<svg width="16" height="16" viewBox="0 0 20 20"><path d="M3 8v4h3l4 4V4L6 8H3z" fill="currentColor"/><path d="M13 7a4 4 0 010 6M15.5 4.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

function cards(b,startN){
  const out=[];let cur=null,n=startN;
  const flush=()=>{if(cur){if(cur.list)cur.h+="</ul>";out.push(cur)}};
  for(let ln of b.split("\n")){
    ln=ln.trim();
    if(ln.startsWith("# ")){flush();cur={t:ln.slice(2),h:"",n:++n,list:false};continue}
    if(!ln&&!cur)continue;
    if(!cur)cur={t:"",h:"",n:0,list:false};
    if(!ln){if(cur.list){cur.h+="</ul>";cur.list=false}continue}
    const li=ln.startsWith("- ");
    if(!li&&cur.list){cur.h+="</ul>";cur.list=false}
    if(ln.startsWith("* "))cur.h+='<div class="pat">'+inl(ln.slice(2))+"</div>";
    else if(ln.startsWith("! "))cur.h+='<div class="tip">'+inl(ln.slice(2))+"</div>";
    else if(ln.startsWith("> ")){const p=ln.slice(2).split(/\s+\|\s*/);const br=BK[bkey(p[0])];cur.h+='<div class="egw'+(br?" has":"")+'"><div class="eg">'+(canSay?'<button class="say" type="button" aria-label="Сонсох" data-say="'+esc(p[0].replace(/\(.*?\)/g,""))+'">'+SAY+"</button>":"")+'<div><div class="en">'+inl(p[0])+"</div>"+(p[1]?'<div class="tr">'+inl(p[1])+"</div>":"")+"</div>"+(br?'<button class="bk" type="button" aria-expanded="false">Задлах</button>':"")+"</div>"+(br?bdHtml(br):"")+"</div>"}
    else if(li){if(!cur.list){cur.h+="<ul>";cur.list=true}cur.h+="<li>"+inl(ln.slice(2))+"</li>"}
    else cur.h+="<p>"+inl(ln)+"</p>";
  }
  flush();
  return {html:out.map(c=>'<section class="card">'+(c.t?"<h3><em>"+c.n+"</em>"+inl(c.t)+"</h3>":"")+c.h+"</section>").join(""),n};
}
const EXP=[[/won't/g,"will not"],[/can't/g,"cannot"],[/can not/g,"cannot"],[/shan't/g,"shall not"],[/n't/g," not"],[/'m\b/g," am"],[/'re\b/g," are"],[/'ve\b/g," have"],[/'ll\b/g," will"]];
const norm=s=>{s=s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,]+/g," ").replace(/\s+/g," ").trim();for(const [r,v] of EXP)s=s.replace(r,v);return s.replace(/\s+/g," ").trim()};
function parseQ(raw){
  let q=raw,why="";const k=q.indexOf(" ## ");if(k>=0){why=q.slice(k+4);q=q.slice(0,k)}
  if(q[0]==="?"){const p=q.slice(1).split("|");return{k:"mc",s:p[0],opts:p.slice(1).map(o=>o.replace(/^\*/,"")),a:p.slice(1).findIndex(o=>o[0]==="*"),why}}
  const i=q.lastIndexOf("|"),ans=q.slice(i+1).split("/").map(x=>x.trim());
  if(q[0]==="~")return{k:"ord",toks:q.slice(1,i).split(" / ").map(x=>x.trim()),a:ans,why};
  if(q[0]==="!")return{k:"fix",s:q.slice(1,i),a:ans,why};
  return{k:"fill",s:q.slice(0,i),a:ans,why};
}
function shuffle(a,seed){a=a.slice();let s=seed+7;for(let i=a.length-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const KIND={mc:"Зөвийг сонго",fill:"Нөхөж бич",ord:"Үгсийг зөв дарааллаар байрлуул",fix:"Алдааг олж, зөв өгүүлбэрийг бич"};
function qHtml(p,i,n){
  let h='<div class="q" id="q'+i+'"><div class="kind">'+KIND[p.k]+'</div><div class="qt"><b>'+(i+1)+".</b><div>";
  if(p.k==="mc")h+=inl(p.s).replace(/___/g,"______")+'</div></div><div class="row">'+p.opts.map((o,j)=>'<button class="opt" type="button" data-j="'+j+'">'+inl(o)+"</button>").join("")+"</div>";
  else if(p.k==="ord"){const t=shuffle(p.toks,n*31+i);h+='Өгүүлбэр зохио</div></div><div class="ans-line" id="al'+i+'"></div><div class="row">'+t.map((w,j)=>'<button class="tok" type="button" data-w="'+esc(w)+'" data-t="'+j+'">'+esc(w)+"</button>").join("")+'<button class="go" type="button" data-go="'+i+'">Шалгах</button></div>'}
  else if(p.k==="fix")h+='<span style="color:var(--bad)">'+inl(p.s)+'</span></div></div><div class="row"><input id="in'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Зөв өгүүлбэр" placeholder="Зөв өгүүлбэрийг бич"><button class="go" type="button" data-go="'+i+'">Шалгах</button></div>';
  else h+=inl(p.s).replace(/___/g,"______")+'</div></div><div class="row"><input id="in'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Хариулт" placeholder="Хариултаа бич"><button class="go" type="button" data-go="'+i+'">Шалгах</button></div>';
  return h+'<div class="fb" id="fb'+i+'"></div></div>';
}
function side(filter){
  const f=(filter||"").toLowerCase().trim(),cur=curN();let h="";
  SECS.forEach((s,i)=>{
    const us=secUnits(i).filter(u=>!f||(u.n+" "+u.t+" "+u.m).toLowerCase().includes(f));if(!us.length)return;
    const open=f||us.some(u=>u.n===cur);const d=secUnits(i).filter(u=>st.done[u.n]).length;
    h+='<details style="--sc:'+s[2]+'"'+(open?" open":"")+'><summary><span class="dot"></span>'+esc(s[1])+"<small>"+d+"/"+secUnits(i).length+"</small></summary>"+
    us.map(u=>'<a href="#u'+u.n+'" class="'+(u.n===cur?"on":"")+'"><b>'+u.n+"</b><span>"+esc(u.t)+'</span><span class="ck'+(st.done[u.n]?" d":"")+'"></span></a>').join("")+"</details>";
  });
  const bids=Object.keys(window.BOOKS||{});if(bids.length&&!f)h='<details class="bks"'+(/^#b-/.test(location.hash)?" open":"")+' style="--sc:#8a5a2b"><summary><span class="dot"></span>Уншлага (роман)<small>'+bids.length+'</small></summary>'+bids.map(id=>'<a href="#b-'+id+'"><b>📖</b><span>'+esc(BOOKS[id].m)+'</span></a>').join("")+"</details>"+h;
  $("side").innerHTML=h||'<p class="empty">Олдсонгүй.</p>';
  $("pc").textContent=nDone();
}
const curN=()=>{const m=/^#u(\d+)$/.exec(location.hash);return m?+m[1]:0};
function home(){
  const d=nDone(),pct=Math.round(d/145*100),next=U.find(u=>!st.done[u.n])||U[0],cont=st.last&&byN[st.last]?byN[st.last]:next;
  const C=2*Math.PI*52;
  let h='<div class="col"><section class="hero"><div><h1>Англи хэлний дүрмийг алхам алхмаар эзэмш</h1><p>145 хичээл, 16 бүлэг. Тайлбар нь монголоор, жишээ нь англиар. Хичээл бүр хүснэгт, түгээмэл алдаа, шууд шалгагддаг дасгалтай.</p>'+
  '<a class="btn w" href="#u'+cont.n+'">'+(d||st.last?"Үргэлжлүүлэх":"Эхлэх")+": "+cont.n+". "+esc(cont.t)+'</a></div>'+
  '<div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+(C*pct/100)+" "+C+'"/></svg><span>'+pct+"%<small>"+d+" / 145</small></span></div></section>"+
  '<div class="how"><div><b>1. Уншиж ойлго</b>Тайлбар, хүснэгт, жишээг уншаад англи өгүүлбэрийг чангаар сонсож давт.</div><div><b>2. Алдаанаас сэргийл</b>«Түгээмэл алдаа» хэсгийг заавал хар.</div><div><b>3. Дасгал ажилла</b>70%-иас дээш зөв хийвэл хичээл «дууссан» болно.</div></div>'+
  '<h2 class="h2">Бүлгүүд</h2><div class="grid">';
  SECS.forEach((s,i)=>{const us=secUnits(i),dn=us.filter(u=>st.done[u.n]).length;
    h+='<div class="tile" style="--sc:'+s[2]+'"><a href="#u'+us[0].n+'" style="text-decoration:none"><h3>'+esc(s[1])+'</h3></a><div class="meta">'+us[0].n+"–"+us[us.length-1].n+" · "+dn+"/"+us.length+' дууссан</div><div class="bar"><i style="width:'+(dn/us.length*100)+'%"></i></div><div class="chips">'+us.map(u=>'<a href="#u'+u.n+'" title="'+esc(u.t)+'" class="'+(st.done[u.n]?"d":"")+'">'+u.n+"</a>").join("")+"</div></div>"});
  h+="</div>"+bookTiles()+"</div>";
  $("main").innerHTML=h;document.documentElement.style.setProperty("--c","#5b5bd6");
}
function lesson(n){
  const u=byN[n];if(!u)return home();
  const x=XU[n]||{},si=secIdx(n),s=SECS[si],col=s[2],i=U.indexOf(u),pv=U[i-1],nx=U[i+1];
  st.last=n;save();
  document.documentElement.style.setProperty("--c",col);
  const sy=(window.SU||{})[n];
  const qs=u.q.concat(x.q||[]).map(parseQ);
  const mins=Math.max(8,Math.round((u.b.length+(x.d||"").length)/260+qs.length*0.7));
  let h='<div class="col"><header class="lh" data-n="'+n+'"><div class="crumb"><a href="#home">Нүүр</a> · '+esc(s[1])+" · "+n+'-р хичээл</div><h1>'+esc(u.t)+'</h1><p class="mn">'+esc(u.m)+'</p><div class="tags"><span>≈ '+mins+" мин</span><span>"+qs.length+" дасгал</span>"+(st.done[n]?"<span>✓ Дууссан</span>":"")+"</div></header>";
  if(x.g)h+='<div class="goals"><h4>Энэ хичээлээр та</h4><ul>'+x.g.map(g=>"<li>"+inl(g)+"</li>").join("")+"</ul></div>";
  h+='<nav class="steps">'+(sy?'<a href="#" data-to="story">Өгүүллэг</a>':'')+'<a href="#" data-to="learn">Тайлбар</a>'+(x.x?'<a href="#" data-to="mist">Түгээмэл алдаа</a>':"")+'<a href="#" data-to="prac">Дасгал</a><a href="#" id="bkall">Бүгдийг задлах</a><a href="#" id="trt">Орчуулгыг нуух</a></nav><div id="learn"></div>';
  if(sy)h+='<article class="story" id="story"><div class="sk">Өгүүллэг · Улаанбаатарын өвөл</div><h2>'+esc(sy.t)+'</h2><p class="smn">'+esc(sy.m)+'</p>'+(sy.i?'<p class="si">'+inl(sy.i)+'</p>':'')+sy.p.map(q=>'<div class="sp"><p class="se">'+inl(q[0])+'</p>'+(q[1]?'<p class="sm">'+inl(q[1])+'</p>':'')+'<button class="sl" type="button" data-say="'+esc(q[0].replace(/==/g,""))+'">🔊 Сонсох</button></div>').join("")+(sy.a?'<div class="sa"><h4>Өгүүллэгийн цаана: дүрэм хэрхэн ажиллаж байна вэ?</h4><p>'+inl(sy.a)+'</p></div>':'')+'</article>';
  let k=0;
  if(x.tb){k=1;h+='<section class="card"><h3><em>1</em>Хэлбэрийн хүснэгт</h3><div class="tw"><table><thead><tr>'+x.tb[0].map(c=>"<th>"+inl(c)+"</th>").join("")+"</tr></thead><tbody>"+x.tb.slice(1).map(r=>"<tr>"+r.map(c=>"<td>"+inl(c)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div></section>"}
  const a=cards(u.b,k);h+=a.html;
  if(x.d)h+=cards(x.d,a.n).html;
  if(x.k)h+='<section class="card key"><h3><em>★</em>Товчхон</h3><p>'+inl(x.k)+"</p></section>";
  if(x.x)h+='<section class="card" id="mist"><h3><em>✗</em>Түгээмэл алдаа</h3><div class="mis">'+x.x.map(m=>'<div class="mi"><div class="w">'+inl(m[0])+'</div><div class="r">'+inl(m[1])+"</div>"+(m[2]?'<div class="y">'+inl(m[2])+"</div>":"")+"</div>").join("")+"</div></section>";
  h+='<div id="prac"></div><div class="xh"><h2>Дасгал</h2><span class="score" id="sc">0 / '+qs.length+'</span></div><div class="pbar"><i id="pb"></i></div>'+qs.map((p,j)=>qHtml(p,j,n)).join("")+
  '<div class="done" id="dn"><h3 id="dnt"></h3><p id="dnp"></p><div class="row" style="justify-content:center"><button class="btn g" id="again" type="button">Дахин ажиллах</button>'+(nx?'<a class="btn" href="#u'+nx.n+'">Дараагийн хичээл →</a>':"")+"</div></div>"+
  '<nav class="pn">'+(pv?'<a href="#u'+pv.n+'"><span>← Өмнөх</span>'+pv.n+". "+esc(pv.t)+"</a>":"")+(nx?'<a class="r" href="#u'+nx.n+'"><span>Дараах →</span>'+nx.n+". "+esc(nx.t)+"</a>":"")+"</nav></div>";
  $("main").innerHTML=h;$("main").scrollTop=0;
  const res=new Array(qs.length).fill(null);
  const fin=(j,ok,shown)=>{
    if(res[j]!==null)return;res[j]=ok;const p=qs[j],el=$("q"+j);
    el.classList.add(ok?"ok":"no");
    let right=p.k==="mc"?p.opts[p.a]:p.a[0];if(p.k==="ord")right=right.charAt(0).toUpperCase()+right.slice(1);
    $("fb"+j).innerHTML="<b>"+(ok?"Зөв!":"Буруу")+"</b>"+(ok?"":"Зөв хариу: "+inl(right)+"<br>")+(p.why?inl(p.why):"");
    el.querySelectorAll("input,button").forEach(b=>b.disabled=true);
    const dn=res.filter(r=>r!==null).length,good=res.filter(r=>r).length;
    $("pb").style.width=(dn/qs.length*100)+"%";$("sc").textContent=good+" зөв · "+dn+" / "+qs.length;
    if(dn===qs.length){const pc=Math.round(good/qs.length*100);
      if(pc>=70){st.done[n]=1;save();side($("q").value)}
      $("dnt").textContent=pc>=90?"Гайхалтай! "+pc+"%":pc>=70?"Сайн байна! "+pc+"%":"Дахиад нэг оролдоё: "+pc+"%";
      $("dnp").textContent=pc>=70?"Энэ хичээл дууссан гэж тэмдэглэгдлээ.":"70%-иас дээш зөв хийвэл хичээл дууссанд тооцогдоно. Тайлбарыг дахин уншаад оролдоорой.";
      $("dn").classList.add("on");$("dn").scrollIntoView({behavior:"smooth",block:"center"})}
  };
  const check=j=>{const p=qs[j];
    if(p.k==="ord"){const w=[...$("al"+j).children].map(b=>b.dataset.w).join(" ");if(!w)return;fin(j,p.a.some(a=>norm(a)===norm(w)))}
    else{const v=$("in"+j).value;if(!v.trim())return;fin(j,p.a.some(a=>norm(a)===norm(v)))}};
  $("main").onclick=e=>{
    const t=e.target.closest("button,a");if(!t)return;
    if(t.dataset.say){try{speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(t.dataset.say);m.lang="en-US";m.rate=.92;speechSynthesis.speak(m)}catch(er){}return}
    if(t.dataset.to){e.preventDefault();const el=$(t.dataset.to);if(el)el.scrollIntoView({behavior:"smooth"});return}
    if(t.classList.contains("bk")){const w=t.closest(".egw"),on=w.classList.toggle("open");t.textContent=on?"Хураах":"Задлах";t.setAttribute("aria-expanded",on);return}
    if(t.id==="bkall"){e.preventDefault();const ws=[...document.querySelectorAll(".egw.has")],on=!ws.every(w=>w.classList.contains("open"));ws.forEach(w=>{w.classList.toggle("open",on);const b=w.querySelector(".bk");b.textContent=on?"Хураах":"Задлах";b.setAttribute("aria-expanded",on)});t.textContent=on?"Бүгдийг хураах":"Бүгдийг задлах";return}
    if(t.id==="trt"){e.preventDefault();const on=$("main").classList.toggle("hidetr");t.textContent=on?"Орчуулгыг харуулах":"Орчуулгыг нуух";return}
    if(t.id==="again"){lesson(n);return}
    const q=t.closest(".q");if(!q)return;const j=+q.id.slice(1),p=qs[j];
    if(t.classList.contains("opt")){const ok=+t.dataset.j===p.a;t.classList.add(ok?"right":"wrong");if(!ok)q.querySelector('.opt[data-j="'+p.a+'"]').classList.add("right");fin(j,ok)}
    else if(t.classList.contains("tok")){const al=$("al"+j);if(t.parentNode===al){const src=q.querySelector('.row .tok[data-t="'+t.dataset.t+'"]');if(src)src.classList.remove("used");t.remove()}else{t.classList.add("used");const c=t.cloneNode(true);c.classList.remove("used");al.appendChild(c)}}
    else if(t.dataset.go!==undefined)check(j);
  };
  $("main").onkeydown=e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")check(+e.target.id.slice(2))};
  side($("q").value);
}
const BKS=window.BOOKS||{};
function bookTiles(){const ids=Object.keys(BKS);if(!ids.length)return"";
  return '<h2 class="h2">Уншлага: англи хэлээр роман унших</h2><div class="books">'+ids.map(id=>{const b=BKS[id];return '<a class="book" href="#b-'+id+'" style="--bc:'+b.c+'"><div class="cov"><b>'+esc(b.t)+'</b><span>'+esc(b.a)+'</span></div><div class="bi"><h3>'+esc(b.m)+'</h3><p>'+esc(b.d)+'</p><small>'+b.ch.length+' бүлэг · '+esc(b.lv)+'</small></div></a>'}).join("")+"</div>"}
function egBlock(r){return '<div class="egw has"><div class="eg">'+(canSay?'<button class="say" type="button" aria-label="Сонсох" data-say="'+esc(r[0])+'">'+SAY+"</button>":"")+'<div><div class="en">'+inl(r[0])+'</div></div><button class="bk" type="button" aria-expanded="false">Задлах</button></div>'+bdHtml(r)+"</div>"}
function book(id,k){
  const b=BKS[id];if(!b)return home();
  document.documentElement.style.setProperty("--c",b.c);
  let h='<div class="col">';
  if(k===undefined){
    h+='<header class="lh"><div class="crumb"><a href="#home">Нүүр</a> · Уншлага</div><h1>'+esc(b.t)+'</h1><p class="mn">'+esc(b.m)+" · "+esc(b.a)+'</p><div class="tags"><span>'+b.ch.length+" бүлэг</span><span>"+esc(b.lv)+"</span></div></header>";
    h+='<article class="story"><div class="sk">Номын тухай</div><p class="sa" style="border:0;margin:0;padding:0"></p>'+b.intro.map(x=>'<p class="sm" style="font-style:normal;color:#3d3426;font-size:16.5px">'+inl(x)+"</p>").join("")+'</article><div class="toc">'+b.ch.map((c,i)=>(c.pt&&c.pt!==(b.ch[i-1]||{}).pt?'<div class="tpt">'+esc(c.pt)+'</div>':'')+'<a href="#b-'+id+"-"+(i+1)+'"><em>'+(i+1)+"</em><span><b>"+esc(c.t)+"</b><small>"+esc(c.m)+"</small></span></a>").join("")+"</div></div>";
  }else{
    const c=b.ch[k-1];if(!c)return book(id);
    if(!c.p&&c.src){$("main").innerHTML='<div class="col"><p style="padding:40px 0;color:#888">Бүлгийг ачаалж байна…</p></div>';const sc=document.createElement("script");sc.src=c.src;sc.onload=()=>{const go=()=>{if(location.hash==="#b-"+id+"-"+k)book(id,k)};if(b.tr&&b.tr.includes(k)){const m=document.createElement("script");m.src=c.src.replace(/([^/]+)$/,"mn/$1");m.onload=go;m.onerror=go;document.body.appendChild(m)}else go()};sc.onerror=()=>{$("main").innerHTML='<div class="col"><p style="padding:40px 0">Бүлгийг ачаалж чадсангүй.</p></div>'};document.body.appendChild(sc);return}
    const hasTr=c.p.some(q=>q[1]);
    h+='<header class="lh"><div class="crumb"><a href="#home">Нүүр</a> · <a href="#b-'+id+'">'+esc(b.t)+"</a> · "+k+'-р бүлэг</div><h1>'+esc(c.t)+'</h1><p class="mn">'+esc(c.m)+'</p></header>';
    h+='<nav class="steps"><a href="#" data-to="story">Уншлага</a>'+(c.bk?'<a href="#" data-to="bkx">Өгүүлбэрийн задаргаа</a>':"")+(c.v?'<a href="#" data-to="voc">Шинэ үг</a>':"")+(hasTr?'<a href="#" id="trt">Орчуулгыг нуух</a>':'')+'</nav>';
    h+='<article class="story" id="story"><div class="sk">'+esc(b.t)+" · "+k+'</div><h2>'+esc(c.t)+'</h2><p class="smn">'+esc(c.m)+"</p>"+(c.i?(hasTr?'':'<div class="sk" style="margin-top:14px">Монгол товчлол</div>')+'<p class="si">'+inl(c.i)+"</p>":"")+c.p.map(q=>'<div class="sp"><p class="se">'+inl(q[0])+"</p>"+(q[1]?'<p class="sm">'+inl(q[1])+"</p>":"")+(canSay?'<button class="sl" type="button" data-say="'+esc(q[0].replace(/==/g,""))+'">🔊 Сонсох</button>':"")+"</div>").join("")+(c.a?'<div class="sa"><h4>Бүлгийн цаана</h4><p>'+inl(c.a)+"</p></div>":"")+"</article>";
    if(c.bk)h+='<section class="card" id="bkx"><h3><em>✎</em>Гол өгүүлбэрүүдийг задлах</h3>'+c.bk.map(egBlock).join("")+"</section>";
    if(c.v)h+='<section class="card" id="voc"><h3><em>Аа</em>Шинэ үг, хэллэг</h3><div class="tw"><table><thead><tr><th>Англи</th><th>Монгол</th></tr></thead><tbody>'+c.v.map(w=>"<tr><td><b>"+inl(w[0])+"</b></td><td>"+inl(w[1])+"</td></tr>").join("")+"</tbody></table></div></section>";
    const pv=b.ch[k-2],nx=b.ch[k];
    h+='<nav class="pn">'+(pv?'<a href="#b-'+id+"-"+(k-1)+'"><span>← Өмнөх</span>'+esc(pv.t)+"</a>":'<a href="#b-'+id+'"><span>← Агуулга</span>'+esc(b.t)+"</a>")+(nx?'<a class="r" href="#b-'+id+"-"+(k+1)+'"><span>Дараах →</span>'+esc(nx.t)+"</a>":"")+"</nav></div>";
  }
  $("main").innerHTML=h;$("main").scrollTop=0;
  $("main").onclick=e=>{const t=e.target.closest("button,a");if(!t)return;
    if(t.dataset.say){try{speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(t.dataset.say);m.lang="en-US";m.rate=.9;speechSynthesis.speak(m)}catch(er){}return}
    if(t.dataset.to){e.preventDefault();const el=$(t.dataset.to);if(el)el.scrollIntoView({behavior:"smooth"});return}
    if(t.classList.contains("bk")){const w=t.closest(".egw"),on=w.classList.toggle("open");t.textContent=on?"Хураах":"Задлах";return}
    if(t.id==="trt"){e.preventDefault();const on=$("main").classList.toggle("hidetr");t.textContent=on?"Орчуулгыг харуулах":"Орчуулгыг нуух";return}};
}
function route(){const bm=/^#b-([a-z]+)(?:-(\d+))?$/.exec(location.hash);if(bm){book(bm[1],bm[2]?+bm[2]:undefined);side($("q").value)}else{const n=curN();if(n)lesson(n);else{home();side($("q").value)}}document.body.classList.remove("open");$("app").classList.remove("open")}
side();route();
window.addEventListener("hashchange",route);
$("q").addEventListener("input",e=>{side(e.target.value);if(window.innerWidth<=900&&e.target.value)$("app").classList.add("open")});
$("menu").onclick=()=>$("app").classList.toggle("open");
document.addEventListener("click",e=>{if($("app").classList.contains("open")&&!e.target.closest("aside")&&!e.target.closest("#menu")&&!e.target.closest(".sbox"))$("app").classList.remove("open")});
}
