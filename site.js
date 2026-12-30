/* The page around the phone. phone.js calls siteFrame, openCase, outside, goTo and arrive. */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,still=calm;
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const all=(q,r=document)=>[...r.querySelectorAll(q)],small=()=>innerWidth<=900;
const AR='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg>';
const spring=(k=170,c=20,x=0)=>({x,v:0,to:x,step(d){if(still){this.x=this.to;this.v=0;return this.x}for(let i=0;i<2;i++){const h=d/2;this.v+=((this.to-this.x)*k-this.v*c)*h;this.x+=this.v*h}return this.x},get quiet(){return Math.abs(this.v)<.01&&Math.abs(this.to-this.x)<.001}});
const PAGES=PROJECTS.filter(p=>!p.u);let zone='top',opened=null,arrived=0;
all('[data-l]').forEach(a=>a.href=ME[a.dataset.l]);
const outside=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
const seen=(e,f,m='0px')=>{const o=new IntersectionObserver(n=>n.forEach(x=>f(x.isIntersecting,o)),{rootMargin:m});o.observe(e)};

/* ---- moving around ---- */
const topOf=e=>e.getBoundingClientRect().top+scrollY;let ride=null;
const glide=y=>{y=cl(y,0,document.documentElement.scrollHeight-innerHeight);if(still)return scrollTo(0,y);const d=y-scrollY;ride={a:scrollY,d,T:cl(Math.abs(d)/2600,.6,1.3),t:0}};
for(const n of['wheel','touchstart'])addEventListener(n,()=>ride=null,{passive:true});
const goTo=id=>{const e=$(id);glide(id=='top'?0:topOf(e)+(parseFloat(getComputedStyle(e).paddingTop)-(small()?64:96)));history.replaceState(null,'','#'+id)},goProject=()=>{};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute('href').slice(1);goTo(id);if(a.className=='skip')$('grid').querySelector('button').focus({preventScroll:true})});
$('opn').onclick=()=>{if(typeof toggle!='function')return;if(want&&view!='menu')act('end');else toggle(typeof want!='undefined'&&want?0:1)};

/* ---- the wordmark: large in the hero, small in the corner, one element the whole way ---- */
const mark=$('mark'),slot=document.querySelector('.slot'),bits=all('path',mark).map((e,i)=>({e,i,y:spring(190,9),r:spring(170,9)}));let S0=null;
const measure=()=>{const r=slot.getBoundingClientRect();S0={x:r.left,y:r.top+scrollY,s:r.width/606}};
bits.forEach((b,i)=>b.e.addEventListener('pointerenter',()=>{if(still)return;for(const q of bits){const d=Math.abs(q.i-i);if(d<3){q.y.v-=[190,80,30][d];q.r.v+=(i%2?1:-1)*[90,40,12][d]}}}));
/* ---- nav highlight ---- */
const NL=all('#nav nav a'),hlx=spring(260,24),hlw=spring(260,24),hlo=spring(200,26);let cur='';
function setHl(id){const a=NL.find(a=>a.hash=='#'+id);NL.forEach(n=>{n.classList.toggle('on',n==a);n==a?n.setAttribute('aria-current','true'):n.removeAttribute('aria-current')});hlo.to=a?1:0;if(a){hlx.to=a.offsetLeft;hlw.to=a.offsetWidth;if(hlo.x<.05){hlx.x=hlx.to;hlw.x=hlw.to}}}

/* ---- selected work ---- */
const TINT={genai:'#eceaf3',costco:'var(--silver)',habitat:'#e8eae2',cartsplit:'var(--pearl)'};
const dev=(c,f)=>`<span class="dev ${c}"><img src="w/${f}.webp" alt="" loading="lazy" decoding="async"></span>`,bit=(c,f)=>`<span class="bit ${c}"><img src="w/x-${f}.webp" alt="" loading="lazy" decoding="async"></span>`;
const bit2=(c,f)=>bit(c,f).replace('w/x-','w/');
const ART3={genai:bit2('a','ge-board')+bit2('b','ge-hex')+bit2('c','ge-name'),costco:dev('b','co3')+dev('a','co1')+bit('c','co'),habitat:dev('a','hb4')+bit('b','hb2')+bit('c','hb'),cartsplit:dev('a','cs2')+dev('b','cs3')+bit('c','cs')};
const art=id=>`<span class="art ${id}" aria-hidden="true">${ART3[id]}</span>`;
/* The homepage covers: a phone with one piece of the app beside it. The first project gets the big card. Hover, or scroll to them on a phone, and the recordings play */
const COVER={"genai": "<div class=\"k-bt k-q1\"><img src=\"w/ge-board4.webp\" alt=\"\" decoding=\"async\"></div><div class=\"k-bt k-q2\"><img src=\"w/ge-hex4.webp\" alt=\"\" decoding=\"async\"></div><div class=\"k-bt k-q3\"><img src=\"w/ge-name4.webp\" alt=\"\" decoding=\"async\"></div>", "costco": "<div class=\"k-cp1\"><div class=\"k-cs1\"><video src=\"w/cv-warehouse.mp4\" poster=\"w/co1.webp\" muted loop playsinline preload=\"none\"></video></div></div><div class=\"k-bt k-q\"><img src=\"w/x-list.webp\" alt=\"\" decoding=\"async\"></div>", "cartsplit": "<div class=\"k-cp1\"><div class=\"k-cs1\"><div class=\"k-cq\"><img src=\"c/cs-home.webp\" alt=\"\" decoding=\"async\"><img src=\"c/cs-list.webp\" alt=\"\" decoding=\"async\"><img src=\"c/cs-pay.webp\" alt=\"\" decoding=\"async\"></div></div></div><div class=\"k-bt k-q\"><img src=\"w/x-cost.webp\" alt=\"\" decoding=\"async\"></div>", "habitat": "<div class=\"k-cp1\"><div class=\"k-cs1\"><video src=\"w/cv-forest.mp4\" poster=\"w/cv-forest.webp\" muted loop playsinline preload=\"none\"></video></div></div><div class=\"k-bt k-q\"><img src=\"w/x-hello.webp\" alt=\"\" decoding=\"async\"></div>"};
$('grid').innerHTML=CASES.map((c,i)=>`<button class="card${i?'':' lead1'}${c.soon?' soon':''}"${c.soon?' aria-disabled="true"':''} data-id="${c.id}"><span class="k-cx" aria-hidden="true">${COVER[c.id]}${c.soon?'<em class="tagsoon">Coming soon</em>':`<i class="go">${AR}</i>`}</span><span class="k-ct"><b>${c.full}</b><span>${c.line}</span>${c.soon?'<span class="vh">Coming soon</span>':''}</span></button>`).join('');
const live=[];const enliven=(host,a)=>{const o={a,h:spring(170,13),x:spring(90,15),y:spring(90,15)};host.addEventListener('pointerenter',e=>{if(e.pointerType!='touch')o.h.to=1});host.addEventListener('pointerleave',()=>{o.h.to=o.x.to=o.y.to=0});host.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const r=host.getBoundingClientRect();o.x.to=(e.clientX-r.left)/r.width*2-1;o.y.to=(e.clientY-r.top)/r.height*2-1});host.addEventListener('focus',()=>o.h.to=+host.matches(':focus-visible'));host.addEventListener('blur',()=>o.h.to=0);live.push(o);return o};
all('.card').forEach(b=>{enliven(b,b.querySelector('.k-cx'));b.onclick=()=>openCase(b.dataset.id,b)});
document.querySelectorAll('#grid .card').forEach(b=>{const a=b.querySelector('.k-cx'),v=a.querySelector('video'),q=a.querySelector('.k-cq'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=0,n=0,z=0,cv;
/* two seconds after the pointer leaves, the card fades back to its first picture */
if(v){cv=new Image;cv.className='k-cv';cv.alt='';cv.src=v.getAttribute('poster');v.after(cv)}
const show=i=>[...q.children].forEach((x,k)=>x.style.opacity=+(k==i)),reset=()=>{if(q)show(n=0);if(v){cv.style.opacity=1;z=setTimeout(()=>v.currentTime=0,700)}};
const on=()=>{if(still)return;clearTimeout(z);if(v)v.play().then(()=>{if(!v.paused)cv.style.opacity=0}).catch(()=>{});if(q&&!t){const go=()=>{n=(n+1)%q.children.length;show(n)};go();t=setInterval(go,1700)}},off=()=>{if(v)v.pause();clearInterval(t);t=0;clearTimeout(z);z=setTimeout(reset,2000)};
if(matchMedia('(hover:none)').matches)new IntersectionObserver(e=>e[e.length-1].isIntersecting?on():off(),{threshold:.75}).observe(a);else{b.addEventListener('pointerenter',on);b.addEventListener('pointerleave',off);b.addEventListener('focus',on);b.addEventListener('blur',off)}b.addEventListener('click',off)});

/* ---- the dock ---- */
let pick=0;const views=$('views'),dock=$('dock');
const inside={zonk:['welcome','home','times'].map((p,j)=>`<span class="dev" style="--o:${j-1}"><img src="d/zk-${p}.webp" alt=""></span>`).join(''),
 hack:'<span class="win"><img src="d/hack.webp" alt=""></span>',
 fti:'<span class="win"><img src="d/fti.webp" alt=""></span>'};
views.innerHTML=SHIPPED.map((s,i)=>`<div class="view" data-i="${i}"><a class="frame ${s.id}" href="${s.u}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${inside[s.id]}</a></div>`).join('');
dock.innerHTML=SHIPPED.map((s,i)=>`<button role="tab" id="tab${i}" aria-controls="panel" aria-label="${s.n}"><span class="ic"><img src="${s.icon}" alt=""></span><span class="tip" aria-hidden="true">${s.n}</span></button>`).join('');
const TABS=all('button',dock),VW=all('.view').map((e,i)=>({e,p:spring(150,18,i?0:1),f:spring(120,11,0),fan:all('.dev,.win',e)})),MG=TABS.map(()=>({s:spring(320,22,1),y:spring(300,13)}));let dockX=null;
function info(){const s=SHIPPED[pick];$('info').innerHTML=`<small>${s.tag}</small><h3>${s.n}</h3><p>${s.d}</p><a class="btn main" href="${s.u}" target="_blank" rel="noopener">${s.l} ${AR}</a>`;$('panel').setAttribute('aria-labelledby','tab'+pick);TABS.forEach((t,i)=>{t.setAttribute('aria-selected',i==pick);t.tabIndex=i==pick?0:-1})}
function choose(i,hop=1){if(i!=pick){const el=$('info');pick=i;info();if(!still)el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})}if(hop&&!still)MG[i].y.v=-330;VW.forEach((v,j)=>{v.p.to=+(j==i);if(j==i&&v.p.x<.1)v.f.x=0;v.f.to=+(j==i)})}
TABS.forEach((t,i)=>t.onclick=()=>choose(i));info();VW[0].f.to=0;seen($('stage'),(y,o)=>{if(y){VW[0].f.to=+(pick==0);o.disconnect()}},'-30% 0px');
dock.addEventListener('keydown',e=>{const n=TABS.length,k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];const i=e.key=='Home'?0:e.key=='End'?n-1:k?(pick+k+n)%n:-1;if(i<0)return;e.preventDefault();choose(i);TABS[i].focus()});
dock.addEventListener('pointermove',e=>{if(e.pointerType!='touch')dockX=e.clientX});dock.addEventListener('pointerleave',()=>dockX=null);
function dockFrame(dt){const D=dock.getBoundingClientRect(),V=views.getBoundingClientRect();TABS.forEach((t,i)=>{const r=t.getBoundingClientRect(),d=dockX==null?9:Math.abs(dockX-(r.left+r.right)/2)/r.width,m=MG[i];m.s.to=1+.42*Math.max(0,1-d/2.1)**1.4;m.s.step(dt);m.y.step(dt);t.firstChild.style.transform=`translateY(${m.y.x.toFixed(2)}px) scale(${m.s.x.toFixed(4)})`});
 /* neighbours make room */
 let push=0;const ex=MG.map(m=>(m.s.x-1)*60),tot=ex.reduce((a,b)=>a+b,0);TABS.forEach((t,i)=>{t.style.transform=`translateX(${(push+ex[i]/2-tot/2).toFixed(2)}px)`;push+=ex[i]});
 VW.forEach((v,i)=>{const p=v.p.step(dt),f=v.f.step(dt),r=TABS[i].getBoundingClientRect(),q=1-p,x=((r.left+r.right)/2-(V.left+V.right)/2)*q,y=((r.top+r.bottom)/2-(V.top+V.bottom)/2)*q;v.e.style.visibility=p<.03?'hidden':'visible';v.e.style.zIndex=v.p.to?2:1;v.e.style.opacity=cl(p*2.4-.1);v.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${Math.max(.02,lerp(.07,1,p)).toFixed(4)})`;v.e.style.pointerEvents=v.p.to?'auto':'none';v.fan.forEach(d=>d.style.setProperty('--f',f.toFixed(4)))})}

/* ---- about: the collage leans toward you ---- */
const colI=$('col').firstElementChild,cx=spring(70,12),cy=spring(70,12);$('col').addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const r=$('col').getBoundingClientRect();cx.to=((e.clientX-r.left)/r.width-.5)*7;cy.to=((e.clientY-r.top)/r.height-.5)*-6});$('col').addEventListener('pointerleave',()=>cx.to=cy.to=0);

/* ---- playground ---- */
const UP='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15.5v-11M5 9.5l5-5 5 5"/></svg>';
if(!PLAYGROUND){$('play').remove();document.querySelector('#nav a[href="#play"]').remove()}
else{$('lab').innerHTML=PLAY.map(p=>{const cp=`<span class="cp"><b>${p.n}</b><span>${p.t}</span>${p.id=='encore'?'':`<i class="go">${p.u?AR:UP}</i>`}</span>`;
 if(p.id=='encore')return`<div class="pc game" id="encore">${cp}<div class="floor"><canvas id="lanes" role="img" aria-label="Four lanes with arrows sliding toward you"></canvas><div class="hud"><p id="score" aria-live="polite"></p><button class="btn" id="playB">Play a round</button><small id="how"></small></div><button class="btn sq" id="snd" aria-pressed="true" aria-label="Sound"></button></div></div>`;
 const a=p.u?`href="${p.u}" target="_blank" rel="noopener"`:'href="#top" id="toTop"';return`<a class="pc" ${a} style="--t:${p.c}">${cp}<span class="shot2"><span class="win2"><img src="${p.img}" alt="${p.alt}"></span></span></a>`}).join('');
wireGame();$('toTop').addEventListener('click',()=>setTimeout(()=>{if(typeof want!='undefined'&&!want)$('opn').click()},still?0:900));}

/* ---- contact ---- */
const mail=$('mail');mail.textContent=ME.email;mail.onclick=async()=>{try{await navigator.clipboard.writeText(ME.email);mail.style.minWidth=mail.offsetWidth+'px';mail.textContent='Copied';$('live').textContent='Email copied';setTimeout(()=>mail.textContent=ME.email,1600)}catch{location.href='mailto:'+ME.email}};
/* ---- every frame ---- */
const vis={stage:0,...(PLAYGROUND?{lab:0}:{}),about:0,grid:0};for(const k in vis)seen($(k),y=>vis[k]=+y,'60px');
const fit=()=>{measure();if(PLAYGROUND)sizeLanes();setHl(cur)};addEventListener('resize',fit);fit();document.fonts.ready.then(fit);
const SEC=['work','shipped','about',...(PLAYGROUND?['play']:[]),'contact'];
function frame(t,dt){const H=innerHeight,y0=scrollY;
 if(ride){ride.t+=dt/ride.T;const p=cl(ride.t),e=p<.5?8*p**4:1-(-2*p+2)**4/2;scrollTo(0,ride.a+ride.d*e);if(p>=1)ride=null}
 const y=scrollY;let c='top';for(const s of SEC)if($(s).offsetTop<y+H*.45)c=s;if(y+H>document.documentElement.scrollHeight-4)c='contact';if(c!=cur){cur=c;setHl(c)}
 hlx.step(dt);hlw.step(dt);hlo.step(dt);const hl=$('hl').style;hl.transform=`translateX(${hlx.x.toFixed(1)}px)`;hl.width=hlw.x.toFixed(1)+'px';hl.opacity=cl(hlo.x).toFixed(2);
 if(S0){const sm=small(),s1=(sm?114:138)/606,g=S0.x,p=cl(y/(H*.52)),e=p*p*(3-2*p),s=lerp(S0.s,s1,e);mark.style.transform=`translate(${g}px,${lerp(S0.y,(sm?20.5:21),e).toFixed(2)}px) scale(${s.toFixed(5)})`;$('chip').style.opacity=cl((p-.8)*5).toFixed(2);document.documentElement.classList.toggle('sc',p>.9)}
 for(const b of bits){if(b.y.quiet&&b.r.quiet&&b.z)continue;b.y.step(dt);b.r.step(dt);b.z=b.y.quiet&&b.r.quiet;b.e.style.transform=b.z?'':`translateY(${b.y.x.toFixed(2)}px) rotate(${b.r.x.toFixed(2)}deg)`}
 for(const o of live){if(o.h.quiet&&o.x.quiet&&o.y.quiet&&o.z)continue;o.h.step(dt);o.x.step(dt);o.y.step(dt);o.z=o.h.quiet&&o.x.quiet&&o.y.quiet;const st=o.a.style;st.setProperty('--h',o.h.x.toFixed(3));st.setProperty('--mx',o.x.x.toFixed(3));st.setProperty('--my',o.y.x.toFixed(3))}
 if(opened){caseFrame(H);return}
 if(vis.stage)dockFrame(dt);if(vis.lab)gameFrame(dt);else if(PLAYGROUND&&G.on)stopGame();if(vis.about){cx.step(dt);cy.step(dt);colI.style.transform=`rotateY(${cx.x.toFixed(2)}deg) rotateX(${cy.x.toFixed(2)}deg)`}}
let lastT=0;requestAnimationFrame(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.033,(n-lastT)/1000||.016);lastT=n;if(!document.hidden)frame(n/1000,dt)});
/* the phone lives on the landing screen */
const drop=spring(70,9.5);let lift=0;
function arrive(){arrived=1;drop.x=still?0:-innerHeight*1.15;if(!still)bits.forEach((b,i)=>setTimeout(()=>{b.y.v=-420;b.r.v=(i%2?1:-1)*70},480+i*45));const h=location.hash.slice(1);if(h)OPEN.some(c=>c.id==h)?openCase(h):$(h)&&h!='top'&&setTimeout(()=>{const k=ride;goTo(h);if(!still&&ride){scrollTo(0,ride.a+ride.d);ride=k}},60)}
function siteFrame(t,dt){const H=innerHeight,sm=small();drop.step(dt);pose.x=sm?.44:.5;const o=cl(f),big=innerWidth>800,low=H<=720;pose.y=!sm?lerp(.53,.475,o):big?lerp(.45,.44,o):low?lerp(.4,.425,o):lerp(.425,.445,o);pose.k=!sm?lerp(.82,.8,o):big?1.12:low?lerp(.57,.55,o):lerp(.68,.58,o);pose.dy=-scrollY+drop.x;const off=scrollY>H*1.1||(opened&&opened.full)?1:0;if(off!=pose.off){if(pose.off&&!off)pose.was=1;pose.off=off;document.documentElement.classList.toggle('away',!!off)}
 const ot=!want?'Open the phone':view!='menu'?'Back to menu':'Close the phone';if(siteFrame.w!=ot){siteFrame.w=ot;$('opn').textContent=ot}}

/* ---- project pages ---- */
const cs=$('case');let back=null,from=null;
const body=c=>{if(c.page){const n=OPEN[(OPEN.indexOf(c)+1)%OPEN.length];return`<div class="csn ${c.cls||''}">${c.page.replace('<div class="csmore"></div>',c.story?Story.html(c.story):'')}<div class="wrap nxw"><button class="nx" style="--t:${TINT[n.id]}"><span><small>Next project</small>${n.full}</span><i class="go">${AR}</i></button></div></div>`}const Y=c.story,S=Y?Story.nav(Y):['Problem','Research','Design',...(c.ab?['Testing']:[]),'What I learned'],n=OPEN[(OPEN.indexOf(c)+1)%OPEN.length];return`<div class="k-cx" style="--t:${TINT[c.id]}"><div class="top2"><div>${Y?`<p class="nm">${c.full}</p><h2 id="t" class="hk">${Y.hook}</h2><p class="lead">${Y.sub}</p>`:`<h2 id="t">${c.full}</h2><p class="lead">${c.short}</p>`}</div>${art(c.id)}</div>
<dl class="meta ${Y?'m4':''}">${(Y?Y.facts:[['Role',c.role],['Team',c.team],['When',c.time]]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<div class="body"><nav class="toc" aria-label="Sections"><ul>${S.map(s=>`<li><button>${s}</button></li>`).join('')}</ul></nav>
${Y?Story.html(Y):`<section data-s><h3>${c.ph}</h3><p class="txt">${c.problem}</p></section>
<section data-s><h3>${c.rh}</h3><div class="nums">${c.nums.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><ul class="learn">${c.learned.map(l=>`<li>${l}</li>`).join('')}</ul></section>
<section class="made" data-s><h3>${c.dh}</h3><div class="shots">${c.made.map(m=>`<div class="feat"><div class="shot"><span class="dev"><img src="s/${m[0]}.webp" alt="${c.name}, ${m[1]} screen" loading="lazy"></span></div><b>${m[1]}</b><p>${m[2]}</p></div>`).join('')}</div></section>
${c.ab?`<section class="ab2" data-s><h3>${c.ab.h}</h3><p class="txt">${c.ab.note}</p>${c.ab.rows.map(r=>`<div class="abr"><b>${r[0]}</b><div>${[1,2].map(k=>`<div class="bar2" style="--w:${r[k]/5}"><i></i><u>Design ${k}, ${r[k].toFixed(2)}</u></div>`).join('')}</div></div>`).join('')}</section>`:''}
<section data-s><h3>${c.eh}</h3><p class="txt">${c.end}</p></section>`}</div>
<button class="nx" style="--t:${TINT[n.id]}"><span><small>Next project</small>${n.full}</span><i class="go">${AR}</i></button></div>`};
function fill(id){const c=CASES.find(c=>c.id==id);$('full').innerHTML=body(c);cs.scrollTop=0;history.replaceState(null,'','#'+id);live.length=CASES.length;const h=cs.querySelector('.top2 .art');if(h)enliven(h,h);if(c.story)Story.wire($('full'),c.story);if(c.wire)c.wire($('full'));
 opened={id,next:OPEN[(OPEN.indexOf(c)+1)%OPEN.length].id,full:opened?.full,k:-1,secs:all('[data-s]',cs),toc:all('.toc button',cs),abr:all('.abr',cs)};const o=opened;o.toc.forEach((b,i)=>b.onclick=()=>cs.scrollTo({top:o.secs[i].getBoundingClientRect().top+cs.scrollTop-96,behavior:still?'auto':'smooth'}));cs.querySelector('.nx').onclick=next}
const next=()=>{fill(opened.next);$('hang').focus({preventScroll:true});if(!still)$('full').animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})};
const inset=e=>{const r=e&&e.getBoundingClientRect();return r&&r.bottom>0&&r.top<innerHeight?`inset(${Math.max(0,r.top)}px ${innerWidth-r.right}px ${Math.max(0,innerHeight-r.bottom)}px ${r.left}px round 28px)`:`inset(100% 0 0 0 round 28px)`};
const shield=v=>['page','nav','ph'].forEach(i=>$(i).inert=v);
function openCase(id,el){if(opened)return;if(id=='encore'){goTo('play');setTimeout(()=>$('playB').focus({preventScroll:true}),still?0:1100);return}if(!OPEN.some(c=>c.id==id))return;back=el||document.activeElement;from=document.querySelector(`.card[data-id="${id}"] .k-cx`);cs.style.setProperty('--from',inset(from));cs.getBoundingClientRect();fill(id);cs.classList.add('on');document.documentElement.style.overflow='hidden';shield(true);$('hang').focus({preventScroll:true});setTimeout(()=>{if(opened)opened.full=1},still?0:760)}
function closeCase(){if(!opened)return;cs.querySelectorAll('video').forEach(v=>{v.held=1;v.pause()});from=document.querySelector(`.card[data-id="${opened.id}"] .k-cx`);opened=null;document.documentElement.style.overflow='';shield(false);cs.style.setProperty('--from',inset(from));cs.classList.remove('on');back?.focus?.({preventScroll:true});history.replaceState(null,'',scrollY<innerHeight*.5?'#top':'#work')}
$('hang').onclick=closeCase;$('nextP').onclick=next;addEventListener('keydown',e=>{if(e.key=='Escape')closeCase()});
function caseFrame(H){const o=opened;let k=0;o.secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<H*.4)k=i});if(k!=o.k){o.k=k;o.toc.forEach((b,i)=>b.classList.toggle('on',i==k))}for(const a of o.abr)if(a.getBoundingClientRect().top<H*.9)a.classList.add('grown')}

/* A pink dot in place of the cursor, for a mouse only. It opens up over anything you can click or drag, and shrinks while you press */
(()=>{const d=document.createElement('div'),H=document.documentElement;d.id='dot';d.setAttribute('aria-hidden','true');d.innerHTML='<b><svg viewBox="0 0 32 20"><path d="M2 10C6 4.4 10.6 1.8 16 1.8S26 4.4 30 10c-4 5.6-8.6 8.2-14 8.2S6 15.6 2 10Z"/><circle cx="16" cy="10" r="3.6"/></svg>View</b>';document.body.append(d);const hit='a,button:not([aria-disabled=true]),summary,label,input,#lcd';
let on=null,px=0,py=0;/* The large wordmark in the hero is not a button; it only becomes one once it is small in the corner */
let last=null;const over=e=>{last=e;const h=e&&e.closest&&e.closest(hit),c=e&&e.closest&&e.closest('.card'),v=!!(c&&h&&OPEN.some(o=>o.id==c.dataset.id));d.classList.toggle('seecase',v);d.classList.toggle('big',!!h&&!v&&!(h.id=='mark'&&!H.classList.contains('sc')))};
addEventListener('scroll',()=>{if(on&&last&&last.isConnected)over(document.elementFromPoint(px,py))},{passive:true,capture:true});addEventListener('click',()=>setTimeout(()=>on&&over(document.elementFromPoint(px,py)),60));
addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;if(!on){on=1;H.classList.add('dotted')}px=e.clientX;py=e.clientY;d.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;d.classList.add('in')},{passive:true});
addEventListener('pointerover',e=>e.pointerType=='mouse'&&over(e.target));
addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')d.classList.add('dn');else{on=null;H.classList.remove('dotted');d.classList.remove('in')}});
['pointerup','pointercancel','blur'].forEach(t=>addEventListener(t,()=>d.classList.remove('dn')));
H.addEventListener('pointerleave',()=>d.classList.remove('in'))})();
