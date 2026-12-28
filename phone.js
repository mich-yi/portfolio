/* The flip phone: two photographs, with the opening worked out in between (17 frames), two live screens, and keychains on real string physics. */
const P=PROJECTS.filter(p=>p.icon).map(p=>[p.icon,p.short,p.u||p.id]),PN=P.length;
const mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},TAU=Math.PI*2;
const ph=$('ph'),fr=$('fr'),fg=fr.getContext('2d'),lcd=$('lcd'),ext=$('ext'),ch=$('ch'),cg=ch.getContext('2d'),say=t=>$('live').textContent=t;
const M3=(w,h,Q)=>{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=Q,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,a=x1-x2,b=x3-x2,c=y1-y2,d=y3-y2,D=a*d-b*c,g=(sx*d-b*sy)/D,h_=(a*sy-sx*c)/D;return`matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+h_*x3)/h,(y3-y0+h_*y3)/h,0,h_/h,0,0,1,0,x0,y0,0,1]})`},turn=Q=>(Q[1][0]-Q[0][0])*(Q[3][1]-Q[0][1])-(Q[1][1]-Q[0][1])*(Q[3][0]-Q[0][0]);
/* ---- the two screens. the bunny and the menu lettering are lifted from the pictures; everything else is set to match ---- */
const inkA='#434a42',inkB='#2c3528',barB='#4a573d',lit='#c6d0a2';let inkIn,inkOut;const tints={};
const tint=(im,c,k)=>{if(tints[k])return tints[k];const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const g=v.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,v.width,v.height);return tints[k]=v};
const T=(g,s,x,y,px=100,c=inkB,al='left')=>{g.font=`${px}px "Share Tech"`;g.textAlign=al;g.fillStyle=c;g.fillText(s,x,y)},A=(g,k,x,y,z,c=inkB)=>{g.fillStyle=c;const R=ART[k];for(let j=0;j<R.length;j++)for(let i=0;i<R[j].length;i++)if(R[j][i]=='#')g.fillRect(x+i*z,y+j*z,z-.6,z-.6)};
const M=['WORK','ABOUT','PLAY','CONTACT'],CN=['Email','LinkedIn','Résumé'];let copied=0;
let view='menu',bk=0,sel=0,pi=0,ci=0,tick=0,hop=0;
const WORDS=[[58,280,240,102],[58,440,260,95],[58,590,220,92],[58,742,350,96]];/* where each menu word sits in the picture */
function drawIn(){const g=lcd.getContext('2d'),D_=tint(inkIn,inkB,'d'),L_=tint(inkIn,lit,'l'),cp=(im,x,y,w,h,X=x,Y=y)=>g.drawImage(im,x,y,w,h,X,Y,w,h);g.clearRect(0,0,864,936);g.globalAlpha=.96;const row=(y,h)=>{g.fillStyle=barB;g.fillRect(58,y,723,h)};
 /* inside a section the top row turns into a Back button */
 if(view=='menu')cp(D_,40,76,780,150);else{if(bk){g.fillStyle=barB;g.fillRect(58,92,388,118)}const c=bk?lit:inkB;g.fillStyle=c;for(let i=0;i<5;i++){g.fillRect(82+i*11,146-i*11,12,12);g.fillRect(82+i*11,146+i*11,12,12)}T(g,'BACK',160,190,112,c);g.fillStyle=inkB;for(let x=58;x<781;x+=16)g.fillRect(x,222,8,6)}

 if(view=='menu')WORDS.forEach((w,i)=>{if(i==sel)row(w[1]-7,127);cp(i==sel?L_:D_,...w,w[0],w[1]+(i==sel?4:0))});
 else if(view=='work'){P.forEach((p,i)=>{const x=74+(i%4)*184,y=262+(i>>2)*176;if(i==pi){g.fillStyle=barB;g.fillRect(x-16,y-14,166,162)}A(g,p[0],x+(134-ART[p[0]][0].length*9)/2,y+(134-ART[p[0]].length*9)/2,9,i==pi?lit:inkB)});let px=118;g.font=px+'px "Share Tech"';const w=g.measureText(P[pi][1]).width;if(w>710)px*=710/w;T(g,P[pi][1],420,740,px,inkB,'center');T(g,'OK to open',420,834,66,inkB,'center')}
 else if(view=='about'){['I solve real','problems, and','leave room for','something','beautiful.'].forEach((s,i)=>T(g,s,72,334+i*104,86));const j=hop>0?Math.round(Math.sin(hop*Math.PI)*40):0;const B=tint(inkOut,inkB,'o');g.drawImage(B,296,118,330,466,612,606-j,190,268)}
 else if(view=='play'){T(g,'SHAKE!',420,360,130,inkB,'center');g.drawImage(tint(inkOut,inkB,'o'),296,118,330,466,310,420-Math.abs(Math.sin(tick*5))*48,240,339);A(g,'heart',620,540-Math.abs(Math.sin(tick*5+1))*40,9);A(g,'flower',110,640,9);A(g,'flower',660,640,9);T(g,'press OK again',420,850,62,inkB,'center')}
 else{CN.forEach((t,i)=>{const y=250+i*138;if(i==ci)row(y,124);T(g,t,80,y+91,104,i==ci?lit:inkB)});if(!ci)T(g,ME.email,420,756,82,inkB,'center');T(g,ci?'OK to open':copied?'Copied!':'OK to copy',420,842,66,inkB,'center')}g.globalAlpha=1}
function drawOut(){const g=ext.getContext('2d'),I=tint(inkOut,inkA,'a'),j=hop>0?Math.round(Math.sin(hop*Math.PI)*46):0;g.clearRect(0,0,864,660);g.globalAlpha=.94;g.drawImage(I,0,400,296,260,0,400,296,260);g.drawImage(I,622,400,242,260,622,400,242,260);g.drawImage(I,296,0,326,660,296,-j,326,660);
 if(tick%4.2>4.05){g.clearRect(352,360-j,32,34);g.clearRect(436,364-j,32,34);g.fillStyle=inkA;g.fillRect(356,380-j,24,6);g.fillRect(440,384-j,24,6)}
 if(zone=='contact'&&tick%1.4<.9){T(g,'CALL',110,250,104,inkA);T(g,'ME',610,250,104,inkA)}}
/* ---- the phone ---- */
let D,NF,FW,FH,f=0,vf=0,want=0,box={x:0,y:0,s:1},pr=null,ready=0,W,H,sm,lastIn='',lastOut='',mx=0,my=0,tx=0,ty=0;const IM=[];
const toggle=v=>{want=v;if(!v){view='menu';bk=0}$('lid').setAttribute('aria-label',v?'Close the phone':'Open the phone');say(v?'Phone open. '+M[sel]:'Phone closed');hop=1};
const open_=u=>PAGES.some(c=>c.id==u)?openCase(u):outside(u),name=()=>say(view=='menu'?M[sel]:view=='work'?P[pi][1]:view=='contact'?(ci?CN[ci]:'Email, '+ME.email):view);
/* Email copies the address, like the button at the bottom of the page. If copying is blocked, it opens a new email */
const copyMail=async()=>{try{await navigator.clipboard.writeText(ME.email);copied=1;say('Email copied');setTimeout(()=>copied=0,1800)}catch{location.href='mailto:'+ME.email}};
function act(k){if(k=='back')k='end';hop=hop>0?hop:1;if(k=='end')return view=='menu'?toggle(0):(view='menu',name());if(k=='mail'){view='contact';return name()}if(/^[1-9]$/.test(k)){if(k>PN)return;view='work';pi=k-1;goProject(pi);return name()}
 if(view=='menu'){if(k=='up'||k=='left')sel=(sel+3)%4;if(k=='down'||k=='right')sel=(sel+1)%4;if(k=='ok'){const v=['work','about','play','contact'][sel];view=v;if(v=='play')shake();else if(v!='work')goTo(v)}}
 else if(view=='work'){if(k=='left')pi=(pi+PN-1)%PN;if(k=='right')pi=(pi+1)%PN;if(k=='up'||k=='down')pi=pi>3?pi-4:Math.min(PN-1,pi+4);if(k=='ok'){if(P[pi][2])open_(P[pi][2])}else goProject(pi)}
 else if(view=='contact'){if(/up|left/.test(k))ci=(ci+2)%3;if(/down|right/.test(k))ci=(ci+1)%3;if(k=='ok'){if(ci)open_([ME.linkedin,ME.resume][ci-1]);else return copyMail()}}
 else if(view=='play'){if(k=='ok')shake()}else if(k=='ok')view='menu';name()}
function size(){W=innerWidth;H=innerHeight;sm=W<=800;const d=Math.min(devicePixelRatio||1,2);ch.width=W*d;ch.height=H*d}
const pose={x:.5,y:.5,k:1,dy:0,off:0};/* site.js moves this as you scroll */
function place(){const o=ss(0,1,f),hO=sm?(H-265)*.99:Math.min(H*.965,W*.86),hC=sm?Math.min((H-250)*1.24,W*1.72):Math.min(H*1.17,W*.8),h=mix(hC,hO,o)*pose.k,s=h/FH;box={s,x:W*pose.x-FW*s*mix(.475,.481,o),y:H*pose.y-h*mix(.61,.484,o)+pose.dy-(sm?o*H*.052:0)}}
const near=x=>{let b=0,e=9;D.f.forEach((q,i)=>{const z=Math.abs(q.open-x);if(IM[i]&&z<e){e=z;b=i}});return b};
let shownF=-1;
function phone(t,dt){if(still)f=want;else{const K=want?95:120,C=want?14.5:20;for(let i=0;i<3;i++){const h=dt/3;vf+=((want-f)*K-vf*C)*h;f+=vf*h}if(f<0){f=0;vf*=-.12}if(f>1){f=1;vf*=-.22}}
 place();tx+=(mx-tx)*(1-Math.exp(-dt*4));ty+=(my-ty)*(1-Math.exp(-dt*4));const b=still?0:Math.sin(t*.9)*box.s*7,X=box.x+tx*box.s*14,ring=zone=='contact'&&!want&&!still&&t%2.8<.75?Math.sin(t*95)*box.s*7:0,Y=box.y+b+ty*box.s*10;ph.style.transform=`translate(${X+ring}px,${Y}px) scale(${box.s})`;
 const i=near(f),q=D.f[i],im=IM[i];if(i!=shownF||pr){shownF=i;fg.clearRect(0,0,FW,FH);fg.drawImage(im,0,0,FW,FH);if(pr){pr.t+=dt;const Q=pr.q,k=Math.sin(Math.min(1,pr.t/.18)*Math.PI),cx=(Q[0][0]+Q[2][0])/2,cy=(Q[0][1]+Q[2][1])/2,w=Math.hypot(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1])/2,h=Math.hypot(Q[3][0]-Q[0][0],Q[3][1]-Q[0][1])/2;fg.save();fg.translate(cx,cy);fg.rotate(Math.atan2(Q[1][1]-Q[0][1],Q[1][0]-Q[0][0]));fg.beginPath();fg.roundRect(-w,-h,w*2,h*2,h*.8);fg.clip();fg.rotate(-Math.atan2(Q[1][1]-Q[0][1],Q[1][0]-Q[0][0]));fg.translate(-cx,-cy+4*k);fg.drawImage(im,0,0,FW,FH);fg.fillStyle=`rgba(40,28,24,${.3*k})`;fg.fillRect(0,0,FW,FH);fg.restore();if(pr.t>.18)pr=null}}
 const vi=turn(q.lcd)>1500&&q.open>.5,vo=turn(q.out)>700&&q.open<.5;lcd.style.visibility=vi?'visible':'hidden';ext.style.visibility=vo?'visible':'hidden';if(vi)lcd.style.transform=M3(864,936,q.lcd);if(vo)ext.style.transform=M3(864,660,q.out);
 tick=t;hop=Math.max(0,hop-dt*2.6);const kI=[view,bk,copied,sel,pi,ci,view=='play'?t*14|0:hop>0?t*20|0:0].join(),kO=[zone,tick%1.4<.9,hop>0?t*20|0:0,t%4.2>4.05].join();if(vi&&kI!=lastIn){lastIn=kI;drawIn()}if(vo&&kO!=lastOut){lastOut=kO;drawOut()}
 const op=f>.97;if(op!=phone.o){phone.o=op;$('keys').style.display=op?'':'none';const L=$('lid').style,Z=op?[.52,.03,.36,.085]:[.18,.41,.52,.45];L.left=FW*Z[0]+'px';L.top=FH*Z[1]+'px';L.width=FW*Z[2]+'px';L.height=FH*Z[3]+'px'}
 const a=D.f,z=a.findIndex(e=>e.open>=f),A1=a[Math.max(0,z-1)],B1=a[z<0?NF-1:z],r=B1.open>A1.open?cl((f-A1.open)/(B1.open-A1.open)):0;return[X+mix(A1.hook[0],B1.hook[0],r)*box.s,Y+mix(A1.hook[1],B1.hook[1],r)*box.s]}
function build(){const mk=(k,l,Q)=>{const x=Q.map(p=>p[0]),y=Q.map(p=>p[1]),a=Math.min(...x),b=Math.min(...y),e=document.createElement('button');e.ariaLabel=l;e.style.cssText=`left:${a}px;top:${b}px;width:${Math.max(...x)-a}px;height:${Math.max(...y)-b}px`;e.onclick=()=>{pr={q:Q,t:0};act(k)};$('keys').append(e)},q=D,N_={mail:'Contact',back:'Back',ok:'Select',end:'Hang up'};
 for(const[k,Q]of Object.entries(D.keys))mk(k,N_[k]||(P[k-1]?k+', '+P[k-1][1]:k),Q);
 const[c,e]=q.pad,R=Math.hypot(e[0]-c[0],e[1]-c[1]),u=[(e[0]-c[0]),(e[1]-c[1])],v=[u[1],-u[0]],sq=(a,b,z)=>[[-z,-z],[z,-z],[z,z],[-z,z]].map(([i,j])=>[c[0]+u[0]*(a+i)+v[0]*(b-j),c[1]+u[1]*(a+i)+v[1]*(b-j)]);mk('up','Up',sq(0,.72,.27));mk('left','Left',sq(-.72,0,.27));mk('right','Right',sq(.72,0,.27));mk('down','Down',sq(0,-.72,.27));mk('ok','Select',sq(0,0,.4));$('keys').style.display='none'}
$('lid').onclick=()=>toggle(want?0:1);
const cell=e=>[e.offsetX/9,e.offsetY/9];lcd.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const[x,y]=cell(e);bk=+(view!='menu'&&y<25);if(bk)return;if(view=='menu')sel=cl((y-30)/17|0,0,3);if(view=='work'&&y>27&&y<68)pi=cl(cl((x-6)/20.4|0,0,3)+(y>47.5?4:0),0,PN-1);if(view=='contact'&&y<74)ci=cl((y-27.4)/15.4|0,0,2)});
lcd.addEventListener('pointerleave',()=>bk=0);
lcd.addEventListener('click',e=>{const[x,y]=cell(e);if(view!='menu'&&y<25){bk=0;return act('end')}if(view=='menu')sel=cl((y-30)/17|0,0,3);if(view=='contact'&&y<74)ci=cl((y-27.4)/15.4|0,0,2);if(view=='work'&&y<69){const n=cl(cl((x-6)/20.4|0,0,3)+(y>47.5?4:0),0,PN-1);if(n!=pi){pi=n;return name()}}act('ok')});
$('ph').addEventListener('keydown',e=>{const k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Backspace:'end',Escape:'end'}[e.key];if(!k||!want)return;e.preventDefault();act(k)});
/* ---- keychains. everything is measured in phone pixels (k = how big the phone is on screen).
   strands are straightened photographs, bent back along a simulated string ---- */
const NAMES=['chain','hchain','pearls','rings','bead','bunny','heart','bow','knot','ring','g1','g2','g3','g4','c1','c2','c3'],SPR={},SHD={};
let seeded=0,held=null,hx=0,hy=0,eat=0,gust=0,ST=[];
const nd=(m=1,r=14)=>({x:0,y:0,px:0,py:0,w:1/m,r}),K=()=>box.s,K1=1.45;
/* rest shape of the matcha loop, from the picture, relative to its knot */
const LOOP=[['g1',698.5,441.5],['c1',721,447.5],['g2',744.8,456],['c2',769.3,464],['g3',792,477],['c3',809,502],['g4',801.3,537],['c2',771,558],['g2',746,563],['c3',722,547],['g3',707,522],['c1',693,498],['g1',678,466]].map(([k,x,y])=>[k,(x-643)*K1,(y-424)*K1]);
function rope(id,len,n,dir,on){const s={id,n:[nd()],l:[],dir,on,len,cn:n};for(let i=0;i<n;i++){s.n.push(nd(1,16));s.l.push([i,i+1,len/n])}return s}
function strands(){const L=D.len;
 const b=rope('bunny',L.chain,8,.3);b.n.push(nd(1.6,46),nd(1.2,18),nd(1.2,18),nd(5,118));b.l.push([8,9,40],[9,10,42],[10,11,68],[11,12,136]);b.pi=12;
 const h=rope('heart',L.hchain,4,1.02,[b,2.9]);h.n.push(nd(2.6,48));h.l.push([4,5,36]);h.pi=5;
 const p=rope('bow',L.pearls,8,.86,[b,5.3]);p.pi=4;p.n[4].w=.5;p.n[4].r=46;p.n[8].w=.6;
 const o={id:'loop',n:[nd(),nd(1,14)],l:[[0,1,46]],dir:1.5,on:[b,2.9],b:[],rs:[[0,0]]};let pv=1;for(const[k,x,y]of LOOP){o.n.push(nd(k=='g4'?1.4:1,k=='g4'?30:23));o.b.push(o.n.length-1);o.rs.push([x,y])}o.b.forEach((c,i)=>{const a=i?o.rs[i]:[0,0],z=o.rs[i+1];o.l.push([pv,c,Math.hypot(z[0]-a[0],z[1]-a[1])]);pv=c});o.l.push([pv,1,Math.hypot(...o.rs.at(-1))]);
 ST=[o,p,h,b]}
const along=(s,q)=>{const i=Math.min(s.n.length-2,q|0),r=q-i,a=s.n[i],b=s.n[i+1];return[a.x+(b.x-a.x)*r,a.y+(b.y-a.y)*r]},OR=[3,0,2,1];
function sim(t,dt,ax,ay){const u=K(),n=4,h=Math.min(dt,.033)/n,G=u*2900;gust+=(0-gust)*dt*1.6;
 if(!seeded){for(const i of OR){const s=ST[i],[x0,y0]=s.on?along(...s.on):[ax,ay],q=Math.hypot(1,s.dir),dx=s.dir/q,dy=1/q;let d=0;s.n.forEach((p,j)=>{const l=j?s.l[j-1]:0;if(s.b&&j>1){p.x=s.n[1].x+s.rs[j-1][0]*u;p.y=s.n[1].y+s.rs[j-1][1]*u}else{d+=j?l[2]*u:0;p.x=x0+dx*d;p.y=y0+dy*d}p.px=p.x;p.py=p.y})}seeded=1}
 for(let k=0;k<n;k++)for(const i of OR){const s=ST[i],br=(Math.sin(t*1.05+i*1.9)*.034+Math.sin(t*.47+i*.8)*.026)*(still?0:1)+gust*(.8+.25*Math.sin(i*3)),q=Math.hypot(1,s.dir),gx=s.dir/q+br,gy=1/q,[x0,y0]=s.on?along(...s.on):[ax,ay];
  for(const p of s.n){const vx=(p.x-p.px)*.992,vy=(p.y-p.py)*.992;p.px=p.x;p.py=p.y;p.x+=vx+G*gx*h*h;p.y+=vy+G*gy*h*h}
  for(let it=0;it<12;it++){s.n[0].x=x0;s.n[0].y=y0;if(s.id=='bunny'){const e=s.l[0][2]*u,q=s.n[1];q.x+=(x0+e*.6-q.x)*.6;q.y+=(y0+e*.8-q.y)*.6}for(const[a,b,L]of s.l){const A=s.n[a],B=s.n[b],x=B.x-A.x,y=B.y-A.y,l=Math.hypot(x,y)||1,wa=a?A.w:0,z=(l-L*u)/l/(wa+B.w);A.x+=x*z*wa;A.y+=y*z*wa;B.x-=x*z*B.w;B.y-=y*z*B.w}
   if(s.b&&it%4==0){/* springy wire: ease the beads back toward the photographed loop, whichever way it has swung */
    const o=s.n[1];let c=0,d=0;s.b.forEach((j,m)=>{const[rx,ry]=s.rs[m+1],x=s.n[j].x-o.x,y=s.n[j].y-o.y;c+=rx*x+ry*y;d+=rx*y-ry*x});const a=Math.atan2(d,c),C=Math.cos(a)*u,S=Math.sin(a)*u;s.b.forEach((j,m)=>{const[rx,ry]=s.rs[m+1],p=s.n[j],ex=(o.x+rx*C-ry*S-p.x)*.055,ey=(o.y+rx*S+ry*C-p.y)*.055;p.x+=ex;p.y+=ey;p.px+=ex*.5;p.py+=ey*.5})}
   if(held&&held.s==s){held.p.x+=(hx-held.p.x)*.5;held.p.y+=(hy-held.p.y)*.5}}}}
function drawCh(){const d=ch.width/W,u=K(),g=cg;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';
 for(const sh of[1,0]){const TB=sh?SHD:SPR;g.setTransform(d,0,0,d,sh?u*20*d:0,sh?u*17*d:0);g.globalAlpha=sh?.19:1;
  /* a sprite turned so that the direction it hung in the picture matches the string now */
  const sp=(k,x,y,a,ox,oy,z=1)=>{const I=TB[k],[w,h]=D.spr[k],e=sh?16:0;if(!I)return;g.save();g.translate(x,y);g.rotate(a);g.scale(u*z,u*z);g.drawImage(I,-ox-e,-oy-e,w+e*2,h+e*2);g.restore()};
  const band=(k,N,q0)=>{const I=TB[k],[w,h]=D.spr[k],Q=[];if(!I)return;const m=N.length-1,cr=(a,b,c,e,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t*t*t);for(let i=0;i<m;i++){const a=N[Math.max(0,i-1)],b=N[i],c=N[i+1],e=N[Math.min(m,i+2)];for(let j=0;j<5;j++)Q.push([cr(a.x,b.x,c.x,e.x,j/5),cr(a.y,b.y,c.y,e.y,j/5)])}Q.push([N[m].x,N[m].y]);const S=[0];for(let i=1;i<Q.length;i++)S.push(S[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));if(sh){g.lineCap='round';g.lineJoin='round';g.strokeStyle='#3e3a3a';const al=g.globalAlpha;const f0=k=='chain'?.62:k=='rings'?.6:.8;if(k=='pearls')Q.length-=3;for(let i=1;i<=9;i++){const q=f0*i/9;g.globalAlpha=al*.13;g.lineWidth=w*u*q;g.beginPath();g.moveTo(...Q[0]);for(const z of Q)g.lineTo(...z);g.stroke()}g.globalAlpha=al;return}const Ln=S.at(-1),n=Math.ceil(h/(sh?16:6)),rh=I.height/n;let j=1;for(let i=0;i<n;i++){const v=(i+.5)/n*Ln;while(j<S.length-1&&S[j]<v)j++;const r=(v-S[j-1])/(S[j]-S[j-1]||1),A=Q[j-1],B=Q[j],a=Math.atan2(B[1]-A[1],B[0]-A[0])-Math.PI/2,sl=h/n;g.save();g.translate(A[0]+(B[0]-A[0])*r,A[1]+(B[1]-A[1])*r);g.rotate(a);g.scale(u,u);const pad=sh?0:.7,y0=Math.max(0,i*rh-pad*rh/sl),y1=Math.min(I.height,(i+1)*rh+pad*rh/sl);g.drawImage(I,0,y0,I.width,y1-y0,-w/2,-sl/2-(i*rh-y0)*sl/rh,w,(y1-y0)*sl/rh);g.restore()}};
  const an=(N,i,j)=>Math.atan2(N[j].y-N[i].y,N[j].x-N[i].x),ring=(p,w)=>{const I=TB.ring;if(I)g.drawImage(I,p.x-w*u/2,p.y-w*u/2,w*u,w*u)};
  const[o,p,h,b]=ST;let N=b.n;band('chain',N.slice(0,9));{const a=an(N,10,11)-Math.PI/2;band('rings',[N[10],{x:(N[10].x+N[11].x)/2,y:(N[10].y+N[11].y)/2},N[11],{x:N[11].x-Math.sin(a)*12*u,y:N[11].y+Math.cos(a)*12*u}])}
  sp('bead',N[9].x,N[9].y,an(N,8,10)-Math.PI/2,D.spr.bead[0]/2,D.spr.bead[1]/2,.9);sp('bunny',N[11].x,N[11].y,an(N,11,12)-Math.atan2(65,21),107,20);
  N=o.n;if(!sh){for(const[w,c]of[[7.5,'#6d8f3c'],[4,'#a3c164']]){g.lineWidth=w*u;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.beginPath();g.moveTo(N[0].x,N[0].y);g.lineTo(N[1].x,N[1].y);for(const i of o.b)g.lineTo(N[i].x,N[i].y);g.lineTo(N[1].x,N[1].y);g.stroke()}}
  o.b.forEach((i,m)=>{const a=N[o.b[m-1]??1],c=N[o.b[m+1]??1],R=[[0,0],...o.rs.slice(1),[0,0]],r0=R[m],r1=R[m+2],k=LOOP[m][0],[w,z]=D.spr[k];sp(k,N[i].x,N[i].y,Math.atan2(c.y-a.y,c.x-a.x)-Math.atan2(r1[1]-r0[1],r1[0]-r0[0]),w/2,z/2)});
  sp('knot',N[1].x,N[1].y,an(N,0,1)-.35,30,29);ring(h.n[0],50);
  N=h.n;band('hchain',N.slice(0,5));sp('heart',N[4].x,N[4].y,an(N,4,5)-Math.PI/4,36,36);
  N=p.n;ring(N[0],46);band('pearls',N);sp('bow',N[4].x+(N[5].x-N[4].x)*.38,N[4].y+(N[5].y-N[4].y)*.38,an(N,3,6)-.87,80,77)}g.globalAlpha=1}
function shake(){gust=.8;ST.forEach((s,i)=>s.n.forEach(p=>{p.px=p.x-(i%2?1:-1)*box.s*(4+i);p.py=p.y+box.s*9}))}
const hit=(x,y)=>{const u=K();let b=null,d=1;for(const s of ST)s.n.forEach((p,i)=>{if(!i)return;const r=(p.r+(p.r>40?4:12))*u,l=Math.hypot(p.x-x,p.y-y)/r;if(l<d||(l<1&&p.r>40&&(!b||b.p.r<40))){d=Math.min(d,l);b={s,p}}});return b},cc=document.documentElement.classList;
addEventListener('pointerdown',e=>{eat=0;if(e.target.closest('#nav,.foot,.reach,footer')||!ready||pose.off)return;const h=hit(e.clientX,e.clientY);if(!h)return;held=h;hx=e.clientX;hy=e.clientY;eat=1;cc.add('gr');if(e.pointerType!='touch')e.preventDefault()},true);
addEventListener('pointermove',e=>{if(e.pointerType!='touch'){mx=e.clientX/innerWidth*2-1||0;my=e.clientY/innerHeight*2-1||0;gust+=cl((e.movementX||0)*.0009,-.05,.05)}if(held){hx=e.clientX;hy=e.clientY}else if(ready&&e.pointerType!='touch')cc.toggle('gb',!pose.off&&!!hit(e.clientX,e.clientY))});
addEventListener('touchstart',e=>{const q=e.touches[0];if(ready&&!pose.off&&!e.target.closest('#nav,.foot,.reach,footer')&&hit(q.clientX,q.clientY))e.preventDefault()},{passive:false});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{held=null;cc.remove('gr')});addEventListener('click',e=>{if(eat){eat=0;e.preventDefault();e.stopPropagation()}},true);
/* ---- go ---- */
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const step=(t,dt)=>{if(!innerWidth||!innerHeight)return;if(!isFinite(tx+ty+gust+(ST[3]?.n[1].x||0))){tx=ty=mx=my=gust=0;seeded=0}if(innerWidth!=W||innerHeight!=H){const k=innerWidth!=W;size();if(k)seeded=0}siteFrame(t,dt);if(pose.off)return;if(pose.was){pose.was=0;seeded=0}const[a,b]=phone(t,dt);sim(t,dt,a,b);if(!window.__nd)drawCh(a,b)};window.step=step;
(async()=>{D=await(await fetch('i/phone.json')).json();NF=D.f.length;FW=D.w;FH=D.h;strands();fr.width=FW;fr.height=FH;ph.style.width=FW+'px';ph.style.height=FH+'px';size();
 const g=(k,b)=>load(`i/${b?'s':'k'}_${k}.webp`).then(i=>(b?SHD:SPR)[k]=i),fl=i=>load(`i/f_${String(i).padStart(2,'0')}.webp`).then(m=>IM[i]=m);
 await Promise.all([fl(0),...NAMES.flatMap(k=>[g(k),g(k,1)]),load('i/ink_in.webp').then(i=>inkIn=i),load('i/ink_out.webp').then(i=>inkOut=i),document.fonts.load('20px "Share Tech"').catch(()=>0)]);build();window.__nd=1;for(let i=0;i<400;i++)step(i*.0166,.0166);window.__nd=0;ready=1;arrive();
 let last=0;(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.033,(n-last)/1000||.016);last=n;if(!document.hidden&&!window.__hold)step(n/1000,dt)})(0);await Promise.all(D.f.map((_,i)=>fl(i)));window.__ok=1})();
