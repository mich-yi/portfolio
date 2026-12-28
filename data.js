/* Everything you would want to edit is in this file. */
const ME={email:'yi52@illinois.edu',linkedin:'https://linkedin.com/in/michieyi',resume:'https://www.michyi.com/Michelle%20Yi%20Resume.pdf'};
/* made: [screenshot in s/, title, what it does]. To swap a screenshot, replace the file in s/ and keep its name. */
/* soon:true shows a "Coming soon" tag and keeps the page closed. Delete it to open the page (genai.js has to be in index.html). */
const CASES=[
{id:'genai',soon:true,name:'GenAI',full:'GenAI platform at AbbVie',icon:'spark',kind:'Work',year:'2026',tint:'#e6e0f1',
 line:'Rebuilding a color system and turning prototypes into designs engineers could build.',
 short:'I rebuilt the color system for an internal GenAI platform and turned prototypes into clear designs.'},
{id:'costco',name:'Costco',full:'Costco Redesign',icon:'cart',kind:'Redesign',year:'2026',tint:'#f7e1e3',
 line:'A redesign of the Costco app that brings your membership card, lists and deals up front.',
 short:'A student redesign of the Costco app that brings the membership card, shopping lists and deals up front.'},
{id:'cartsplit',name:'CartSplit',full:'CartSplit',icon:'split',kind:'Mobile app',year:'2025',tint:'#e3ebcd',
 line:'Helping roommates plan purchases and split grocery costs fairly.',
 short:'A grocery list app for roommates. You choose who’s sharing each item, and it works out what everyone owes.'},
{id:'habitat',name:'Habitat',full:'Habitat',icon:'plant',kind:'Mobile app',year:'2024',tint:'#f8f0cf',
 line:'Designing an experience that supports long-term habit formation.',
 short:'A habit tracker I designed with five other students. I worked on onboarding and adding and editing habits.'}];
/* The playground (rhythm game, BSS, this website) is saved for later. Change false to true to bring it back. */
const PLAYGROUND=false;
/* Phone menu, in order. A project with the same id in CASES opens its case study. */
const OPEN=CASES.filter(c=>!c.soon),PROJECTS=[...OPEN.map(c=>({id:c.id,icon:c.icon,short:c.name})),
{id:'hackillinois',icon:'hat',short:'HackIllinois',u:'https://register.hackillinois.org/challenge'},
{id:'fashiontech',icon:'sew',short:'Fashion Tech',u:'https://www.fashiontechintelligence.com/'},
{id:'zonk',icon:'clock',short:'Zonk',u:'https://apps.apple.com/us/app/no-scroll-alarm-zonk/id6772090000'},
...(PLAYGROUND?[{id:'encore',icon:'mic',short:'ENCORE!'}]:[])];
/* The dock. What goes inside each white frame is in site.js, by id */
const SHIPPED=[
{id:'zonk',n:'Zonk',tag:'iPhone app',icon:'d/icon-zonk.webp',d:'An alarm app that keeps you off your feed until you’re actually up. I redesigned every screen.',u:'https://apps.apple.com/us/app/no-scroll-alarm-zonk/id6772090000',l:'Open in the App Store'},
{id:'hack',n:'HackIllinois',tag:'Pro Track page',icon:'d/icon-hack.webp',d:'The page for the hackathon’s advanced track. The dev team built and launched it from my hi‑fi prototype.',u:'https://register.hackillinois.org/challenge',l:'Visit the page'},
{id:'fti',n:'Fashion Tech Intelligence',tag:'Publication',icon:'d/icon-fti.webp',d:'An online publication about fashion, AI and data, in English and Korean. I designed, built and launched the website for its author.',u:'https://www.fashiontechintelligence.com/',l:'Visit the site'}];
/* The playground: ENCORE! is the big playable card (the game is in game.js), the others are windows with a screenshot from k/ */
const PLAY=[
{id:'encore',n:'ENCORE!',t:'A K‑pop rhythm game I’m making for Roblox. It’s early, but you can try the idea here.'},
{id:'bss',n:'Brawl Stars Society',t:'The UIUC club I co‑founded this year. I made its website too.',img:'k/bss.webp',alt:'Brawl Stars Society website, home page',u:'https://michelleyi.web.illinois.edu/',c:'#f3eddc'},
{id:'site',n:'This website',t:'The flip phone, the charms and everything you just scrolled past.',img:'k/site.webp',alt:'The top of this website with the flip phone open',c:'#f3e3e6'}];
