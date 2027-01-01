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
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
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
  const kpi=()=>{k1.textContent=Math.round(a[N-1]*940);k2.textContent=(1.2+b[N-1]*2.6).toFixed(1);k3.textContent=(Math.random()<.06?.1:0).toFixed(1)};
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
function paint(){tb.innerHTML=rows.map(r=>`<tr><td>${r[0]} <span style="color:#6c675e">· ${r[1]}</span></td><td class="up">● up</td><td>${r[2]}M</td><td><span class="bar-u" style="width:${Math.round(r[3]*70)}px"></span> ${Math.round(r[3]*100)}%</td></tr>`).join("")}
paint();setInterval(()=>{rows.forEach(r=>{r[3]=Math.max(.05,Math.min(.95,r[3]+(Math.random()-.5)*.16))});paint()},1500);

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
})();
