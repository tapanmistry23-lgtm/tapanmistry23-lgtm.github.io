(function(){
const D=window.SITE||{};const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const has=k=>Array.isArray(D[k])&&D[k].length;const main=document.querySelector("main"),anchor=document.getElementById("record");
const navEl=document.querySelector(".nav nav");let n=0;
function add(id,label,idx,title,body,before){
  const sec=document.createElement("section");sec.id=id;sec.className="sec";
  sec.innerHTML=`<p class="idx rv">${idx}</p><h2 class="rv">${title}</h2>${body}`;
  main.insertBefore(sec,before||anchor);
  if(label){const a=document.createElement("a");a.href="#"+id;a.textContent=label;navEl.insertBefore(a,navEl.querySelector('a[href="#record"]'))}
}
if(has("gallery")||has("caseStudies")){
  let body="";
  if(has("gallery"))body+=`<div class="gallery">`+D.gallery.map(g=>`<figure class="rv"><img loading="lazy" src="${esc(g.img)}" alt="${esc(g.title)}"/><figcaption><b>${esc(g.title)}</b><span>${esc(g.meta)}</span></figcaption></figure>`).join("")+`</div>`;
  if(has("caseStudies"))body+=`<div class="cs-list">`+D.caseStudies.map(c=>`<article class="cs rv"><div><h3>${esc(c.title)}</h3><small>${esc(c.meta)}</small></div><dl><div><dt>Problem</dt><dd>${esc(c.problem)}</dd></div><div><dt>Work</dt><dd>${esc(c.work)}</dd></div><div><dt>Result</dt><dd>${esc(c.result)}</dd></div></dl></article>`).join("")+`</div>`;
  add("work","Work","— Selected work","Proof, <em>on the wall</em>.",body,document.getElementById("toolkit"));
}
if(has("labs"))add("labs","","— CCNA labs","Built, configured, <em>verified</em>.",`<div class="lab-list">`+D.labs.map(l=>`<article class="lab rv"><small>${esc(l.meta)}</small><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p>${l.link?`<a href="${esc(l.link)}" target="_blank" rel="noopener">View ↗</a>`:""}</article>`).join("")+`</div>`,document.getElementById("record"));
if(has("testimonials"))add("kind","","— Kind words","What people <em>say</em>.",`<div class="tm-list">`+D.testimonials.map(t=>`<article class="tm rv"><blockquote>“${esc(t.quote)}”</blockquote><b>${esc(t.name)}</b><small>${esc(t.role)}</small></article>`).join("")+`</div>`,document.getElementById("faq"));
if(has("notes"))add("notes","","— Notes","Short <em>field notes</em>.",`<div class="notes">`+D.notes.map(x=>`<article class="note rv"><small>${esc(x.date)}</small><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${x.link?`<a href="${esc(x.link)}" target="_blank" rel="noopener">Read ↗</a>`:""}</article>`).join("")+`</div>`,document.getElementById("faq"));
})();
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const S={fault:false};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
const bar=$(".progress");
const links=$$(".nav nav a"),secs=links.map(a=>$(a.getAttribute("href")));
function onScroll(){
  const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
  const y=h.scrollTop+window.innerHeight*.35;let cur=null;
  secs.forEach(s=>{if(s&&s.offsetTop<=y)cur=s});
  links.forEach(a=>a.classList.toggle("on",cur&&a.getAttribute("href")==="#"+cur.id));
}
addEventListener("scroll",onScroll,{passive:true});onScroll();

const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const g1=$(".g1"),g2=$(".g2");
addEventListener("mousemove",e=>{if(reduce)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  g1.style.transform=`translate(${x*-40}px,${y*-30}px)`;g2.style.transform=`translate(${x*30}px,${y*40}px)`});

$$("[data-count]").forEach(el=>{const t=+el.dataset.count,suf=el.dataset.suffix||"";let n=0;
  const co=new IntersectionObserver(es=>{if(es[0].isIntersecting){co.disconnect();
    const st=performance.now();(function f(now){const p=Math.min((now-st)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(st)}});co.observe(el)});

const clock=$("#clock");const tick=()=>{clock.textContent=new Date().toLocaleTimeString("en-CA",{hour12:false})};tick();setInterval(tick,1000);

const cv=$("#chart");
if(cv){
  const ctx=cv.getContext("2d");let W,H;const N=60,a=Array(N).fill(.45),b=Array(N).fill(.25);
  function size(){const r=devicePixelRatio||1;W=cv.clientWidth;H=190;cv.width=W*r;cv.height=H*r;ctx.setTransform(r,0,0,r,0,0)}
  size();addEventListener("resize",size);
  let t=0,boost=0;
  function step(){t+=.09;
    a.shift();a.push(Math.max(.1,Math.min(.95,.5+Math.sin(t)*.18+Math.sin(t*2.3)*.1+(Math.random()-.5)*.12+(boost?.2:0))));
    b.shift();b.push(Math.max(.05,Math.min(.8,.28+Math.sin(t*.8+1)*.12+(Math.random()-.5)*.1)));
  }
  function line(arr,col,fill){
    ctx.beginPath();arr.forEach((v,i)=>{const x=i/(N-1)*W,y=H-18-v*(H-40);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
    ctx.strokeStyle=col;ctx.lineWidth=1.8;ctx.stroke();
    if(fill){ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,fill);g.addColorStop(1,"rgba(201,169,110,0)");ctx.fillStyle=g;ctx.fill()}
  }
  function draw(){
    ctx.clearRect(0,0,W,H);ctx.strokeStyle="rgba(233,211,161,.07)";ctx.lineWidth=1;
    for(let i=1;i<5;i++){const y=i*H/5;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
    line(a,"#e9d3a1","rgba(201,169,110,.28)");line(b,"#6fb3d9",null);
  }
  const k1=$("#kp1"),k2=$("#kp2"),k3=$("#kp3");
  const kpi=()=>{k1.textContent=Math.round(a[N-1]*940);k2.textContent=(1.2+b[N-1]*2.6).toFixed(1);k3.textContent=S.fault?(1.2+Math.random()*1.6).toFixed(1):(Math.random()<.06?.1:0).toFixed(1)};
  let last=0;function loop(ts){if(ts-last>(reduce?1400:140)){last=ts;step();draw();kpi()}requestAnimationFrame(loop)}
  for(let i=0;i<N;i++)step();draw();kpi();requestAnimationFrame(loop);
  const btn=$("#lt"),stat=$("#ltstat"),log=$("#ltlog");
  if(btn){btn.addEventListener("click",()=>{
    btn.disabled=true;boost=1;log.textContent="";stat.textContent="Testing 10.10.10.20 · simulated";
    const res=[];let i=0;
    (function ping(){
      if(i<5){const ms=1+Math.random()*1.8;res.push(ms);i++;
        log.textContent+=`Reply from 10.10.10.20: seq=${i} time=${ms.toFixed(1)} ms TTL=64\n`;setTimeout(ping,reduce?200:480)}
      else{boost=0;const avg=res.reduce((x,y)=>x+y,0)/res.length;
        log.textContent+=`5 sent, 5 received, 0% loss, avg ${avg.toFixed(1)} ms\n`;
        stat.innerHTML='<span class="up">PASS</span> · 0% loss · avg '+avg.toFixed(1)+' ms (simulated)';
        btn.disabled=false;btn.textContent="Run again"}
    })();
  })}
}
const rows=[["Gi1/0/1","uplink",1000,.62],["Gi1/0/2","POS terminal",1000,.18],["Gi1/0/3","Access point",1000,.41],["Gi1/0/4","IP camera",1000,.27],["Gi1/0/5","Workstation",1000,.34]];
const tb=$("#ifs");
function paint(){tb.innerHTML=rows.map((r,i)=>{const d=S.fault&&i===2,u=d?0:r[3];return `<tr><td>${r[0]} <span style="color:#6c675e">· ${r[1]}</span></td><td class="${d?"dn":"up"}">● ${d?"down":"up"}</td><td>${d?"—":r[2]+"M"}</td><td><span class="bar-u" style="width:${Math.round(u*70)}px"></span> ${Math.round(u*100)}%</td></tr>`}).join("")}
S.paint=paint;paint();setInterval(()=>{rows.forEach(r=>{r[3]=Math.max(.05,Math.min(.95,r[3]+(Math.random()-.5)*.16))});paint()},1500);

const out=$("#termout");
const script=[
 ["p","Switch# show ip interface brief"],
 ["","Interface        IP-Address      Status  Protocol"],
 ["g","Vlan10           10.10.10.1      up      up"],
 ["g","Vlan20           10.10.20.1      up      up"],
 ["g","GigabitEth1/0/1  unassigned      up      up"],
 ["g","GigabitEth1/0/2  unassigned      up      up"],
 ["",""],
 ["p","Switch# show vlan brief"],
 ["","10   POS        active   Gi1/0/2"],
 ["","20   WIRELESS   active   Gi1/0/3"],
 ["",""],
 ["p","Switch# ping 10.10.10.20"],
 ["g","!!!!!  Success rate is 100 percent (5/5)"]
];
let started=false;
function type(){
  let i=0,html="";
  (function next(){
    if(i>=script.length){out.innerHTML=html+'<span class="c"></span>';return}
    const [c,t]=script[i++];html+=(c?`<span class="${c}">${t}</span>`:t)+"\n";out.innerHTML=html+'<span class="c"></span>';
    setTimeout(next,reduce?0:i%7===0?420:170);
  })();
}
new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting&&!started){started=true;type();ob.disconnect()}},{threshold:.3}).observe($("#term"));

/* ---------- interactive rack ---------- */
(function(){
const svg=$(".rack");if(!svg)return;const NS="http://www.w3.org/2000/svg";
const el=(t,at)=>{const e=document.createElementNS(NS,t);Object.entries(at).forEach(([k,v])=>e.setAttribute(k,v));return e};
const ports=$$("rect",svg).filter(r=>r.getAttribute("fill")==="#050506");
if(ports.length<48)return;
const pp=ports.slice(0,24),sw=ports.slice(24,48);
const leds=$$(".led",svg).slice(0,24);
const DEV=["Uplink to core","POS terminal 1","Ceiling access point","IP camera 1","Workstation","POS terminal 2","Kitchen display","Drive-thru controller","Headset base station","Receipt printer","Ceiling access point 2","IP camera 2","Spare","Spare","Spare","Spare","Spare","Spare","Spare","Spare","Reserved","Reserved","Reserved","Reserved"];
const wrap=$(".rackwrap"),tip=$("#tip"),info=$("#traceInfo");
const g=el("g",{});const trace=el("path",{class:"trace",d:"",fill:"none"});g.appendChild(trace);svg.appendChild(g);
const hits=pp.map((p,i)=>{
  const x=+p.getAttribute("x"),y=+p.getAttribute("y");
  const h=el("rect",{class:"hit",x:x-2,y:y-3,width:17.6,height:19,rx:2,tabindex:0,role:"button","aria-label":"Trace patch panel port "+(i+1)});
  svg.appendChild(h);return h});
const pad=n=>String(n).padStart(2,"0");
let sel=-1;
function line(i){const a=pp[i],b=sw[i];const x0=+a.getAttribute("x")+6.5,y0=+a.getAttribute("y")+14,x1=+b.getAttribute("x")+6.5,y1=+b.getAttribute("y");
  return `M${x0} ${y0} C${x0} ${y0+38} ${x1} ${y1-34} ${x1} ${y1}`}
function text(i){const bad=S.fault&&i===2;
  return `Port ${pad(i+1)} → ${DEV[i]} · Cat6A · ${bad?"Link down · High attenuation":"Test: Pass"}`}
function show(i){const r=hits[i].getBoundingClientRect(),w=wrap.getBoundingClientRect();
  tip.textContent=text(i)+" (sample)";tip.style.left=(r.left-w.left+r.width/2)+"px";tip.style.top=(r.top-w.top-10)+"px";tip.classList.add("on")}
function hide(){tip.classList.remove("on")}
function pick(i){sel=i;trace.setAttribute("d",line(i));trace.classList.toggle("bad",S.fault&&i===2);trace.classList.remove("go");void trace.getBoundingClientRect();trace.classList.add("go");
  hits.forEach((h,k)=>h.classList.toggle("sel",k===i));info.textContent=text(i)+" · sample labeling";show(i)}
hits.forEach((h,i)=>{h.addEventListener("mouseenter",()=>show(i));h.addEventListener("focus",()=>show(i));h.addEventListener("mouseleave",hide);h.addEventListener("blur",hide);
  h.addEventListener("click",()=>pick(i));h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(i)}})});

/* ---------- fault simulation ---------- */
const ft=$("#ft"),rc=$("#rc"),tdr=$("#tdr"),stat=$("#ltstat"),tl=$("#tdrline");
const F=2;
function tdrPoints(){let pts=[];for(let x=0;x<=300;x+=3){let y=48+(Math.random()-.5)*4;if(x>=120&&x<=132){y=48-(1-Math.abs(x-126)/6)*40}else if(x>132){y=52+(Math.random()-.5)*2}pts.push(x+","+y.toFixed(1))}return pts.join(" ")}
function setFault(on){
  S.fault=on;if(S.paint)S.paint();hits[F].classList.toggle("flt",on);
  if(leds[F]){leds[F].style.fill=on?"#ef4444":"";leds[F].style.animation=on?"none":""}
  tdr.hidden=!on;ft.disabled=on;
  if(on){tl.setAttribute("points",tdrPoints());stat.innerHTML='<span class="dn">FAULT</span> · Port 03 · Link down · break at 42 ft (simulated)';pick(F)}
  else if(sel>=0)pick(sel);
}
if(ft)ft.addEventListener("click",()=>setFault(true));
if(rc)rc.addEventListener("click",()=>{rc.disabled=true;rc.textContent="Testing…";
  setTimeout(()=>{setFault(false);rc.disabled=false;rc.textContent="Test & recertify";stat.innerHTML='<span class="up">PASS</span> · Port 03 recertified · 0% loss (simulated)';info.textContent="Port 03 → Ceiling access point · Cat6A · Test: Pass · recertified (sample)"},reduce?300:1300)});
})();

/* ---------- site blueprint ---------- */
(function(){
const svg=$("#bpsvg");if(!svg)return;const box=$("#bpinfo");
const D={
 mdf:["MDF rack","Structured copper terminated at patch panels and patched to the switch.","Termination and distribution point for the whole site."],
 switch:["PoE switch","Ethernet with Power over Ethernet to powered devices such as access points and cameras.","Distributes data and power to connected devices."],
 pos:["POS register","Structured copper (Cat5e, Cat6, or Cat6A per design) from the patch panel to the register location.","IP-connected point-of-sale equipment."],
 kds:["Kitchen display","Structured copper from the patch panel to the display location.","IP-connected kitchen display."],
 ap:["Ceiling access point","PoE-powered copper run through cable tray or J-hooks to the ceiling location.","Wireless coverage for the site."],
 headset:["Headset base station","Copper to the base station, with wireless links to the headsets.","Drive-thru and kitchen communications."],
 loop:["Vehicle detection","Low-voltage sensor cabling from the detector to its controller, installed to the manufacturer's specification.","Detects vehicles at the drive-thru lane."]
};
function sel(k){
  $$(".node",svg).forEach(n=>n.classList.toggle("on",n.dataset.node===k));
  $$(".bp-links path",svg).forEach(p=>p.classList.toggle("on",p.dataset.l===k||(k==="mdf"&&p.dataset.l==="switch")));
  const d=D[k];box.innerHTML=`<small>Selected component</small><h3>${d[0]}</h3><p>${d[1]}</p><dl><div><dt>Role</dt><dd>${d[2]}</dd></div></dl><em>Illustrative diagram. Actual cable types and specifications follow the site design and the equipment manufacturer.</em>`}
$$(".node",svg).forEach(n=>{n.addEventListener("click",()=>sel(n.dataset.node));n.addEventListener("mouseenter",()=>sel(n.dataset.node));n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sel(n.dataset.node)}})});
sel("mdf");
})();

/* ---------- before / after ---------- */
(function(){
const ba=$("#ba"),rg=$("#baRange");if(!ba)return;
const B=(window.SITE||{}).beforeAfter;
if(B&&B.before&&B.after){$("#baBefore").innerHTML=`<img src="${B.before}" alt="Before" />`;$("#baAfter").innerHTML=`<img src="${B.after}" alt="After" />`}
const set=v=>ba.style.setProperty("--pos",v+"%");
rg.addEventListener("input",()=>set(rg.value));
})();

/* ---------- certification report ---------- */
(function(){
const r=$("#report");if(!r)return;
new IntersectionObserver((es,ob)=>{if(!es[0].isIntersecting)return;ob.disconnect();r.classList.add("run");
  $$("[data-n]",r).forEach(b=>{const t=+b.dataset.n,d=+b.dataset.d,u=b.dataset.u||"",p=b.dataset.p||"";const st=performance.now();
    (function f(now){const q=Math.min((now-st)/1100,1);b.textContent=p+(t*(1-Math.pow(1-q,3))).toFixed(d)+u;if(q<1)requestAnimationFrame(f)})(st)})
},{threshold:.4}).observe(r);
})();

/* ---------- T568 pinout ---------- */
(function(){
const box=$("#pins");if(!box)return;
const C={g:"#2fae62",o:"#e8862d",b:"#3b82d6",n:"#8a5a35"},W="#f3eee4";
const M={A:[["g",1],["g",0],["o",1],["b",0],["b",1],["o",0],["n",1],["n",0]],B:[["o",1],["o",0],["g",1],["b",0],["b",1],["g",0],["n",1],["n",0]]};
const N={g:"green",o:"orange",b:"blue",n:"brown"};
function draw(k){
  box.innerHTML=M[k].map((p,i)=>{const bg=p[1]?`repeating-linear-gradient(180deg,${W} 0 7px,${C[p[0]]} 7px 14px)`:C[p[0]];
    return `<div class="pin"><i style="background:${bg}"></i><b>${i+1}</b><span>${p[1]?"white/":""}${N[p[0]]}</span></div>`}).join("");
  $("#pinnote").textContent=k==="A"?"T568A: the green pair sits on pins 1 and 2, and the orange pair on pins 3 and 6.":"T568B: the orange pair sits on pins 1 and 2, and the green pair on pins 3 and 6."}
$$("#pinout .seg button").forEach(b=>b.addEventListener("click",()=>{$$("#pinout .seg button").forEach(x=>x.classList.toggle("on",x===b));draw(b.dataset.s)}));
draw("A");
})();
})();
