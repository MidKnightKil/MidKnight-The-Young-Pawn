{
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d');
const GRN='#12a85a'; // MidKnight's green. Nobody else on Vordane has it
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=180,H=300,S=2;
const lc=mkc(4,4),lg=lc.getContext('2d');
function fit(){const d=window.devicePixelRatio||1,w=innerWidth*d,h=innerHeight*d;S=Math.max(1,Math.round(Math.min(w,h)/(w>h?225:195)));W=Math.ceil(w/S);H=Math.ceil(h/S);cv.width=W;cv.height=H;lc.width=W;lc.height=H;g.imageSmoothingEnabled=false}
addEventListener('resize',fit);fit();

// ---------- save ----------
const KEY='midknight-young-pawn-1';
const fresh=()=>({open:1,marks:{},cur:null,smiles:[],pages:[],snd:1,et:0,got:{},up:{edge:0,life:0,arm:0,reg:0,eva:0},bag:[],worn:[-1,-1,-1,-1,-1],offer:{},picked:{},sk:{},side:{}});
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let st=Object.assign(fresh(),read(KEY)||{});
const old=read('midknight-lower-ring-1');if(old&&!read(KEY)&&old.q>0)st.early=old.q>4?[9,10]:[9]; // players of the first version keep the chapters they had
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const isOpen=n=>n<=st.open||st.early?.includes(n);

// ---------- sound ----------
function audio(){if(Snd.ac||!st.snd)return;try{Snd.start();Snd.rain.gain.value=env.rain?.09:mapName=='falls'?.075:0}catch{}}
function tone(f,l=.12,v=.06,ty='square',to){if(!Snd.ac||!st.snd)return;Snd.tone(ty,f,Snd.ac.currentTime,l,v,to,Snd.out)}
const noise=(k,v)=>{if(Snd.ac&&st.snd&&!document.hidden)Snd[k](v)};
// which music fits right now
const MOOD={day:'calm',dusk:'dusk',night:'night',rain:'rain',in:'keep',home:'dusk',dim:'keep',dawn:'hope',fog:'sneak',jungle:'wild',eve:'dusk',fire:'tense',cave:'wild',maze:'sneak',vision:'hope',arena:'arena',grey:'march',hall:'hall'};
let envK='day',grief=0,lastMood='title';
function moodNow(){if(mode=='title')return'title';if(mode=='panel')return lastMood;if(grief)return'grief';const s=act_;if(dread())return'dread';if(mode=='meter')return'tense';
 if(s?.live)return s.side||s.k!='boss'?'battle':'boss';if(s?.mu)return s.mu;if(s&&/run|chase/.test(s.k))return'chase';if(s?.k=='tag'||s?.k=='stick')return'play';if(war)return'riot';if(s?.k=='sneak')return'sneak';if(vista)return vista.hush?'hush':'c'+num;if(zone())return'battle';const c='c'+num;return MOODS[c+mapName]?c+mapName:MOODS[c]?c:MOOD[envK]||'calm'}
// the sounds of a place: birds, rain on a roof, a hammer three streets away. The lists are in sound.js
let ambK='',ambL=[];
function ambience(dt){if(mode=='panel'||mode=='title'||vista||dread()&&act_?.live)return;const k=num+mapName;if(k!=ambK){ambK=k;ambL=(PLACE[k]||PLACE[num]||'').split(' ').filter(q=>q).map(q=>{const[a,b]=q.split(':');return{a,b:+b,t:Math.random()*b+.6}})}
 for(const q of ambL)if((q.t-=dt)<0){q.t=q.b*(.55+Math.random()*.9);if(st.snd&&!document.hidden)Snd.amb(q.a,(act_?.live||war||zone()?.4:mode=='talk'?.55:1)*(calmed()?.6:1))}}
const calmed=()=>grief&&num!=13;
// alone in the bunker with Havvok, there is no music. There is a heartbeat, and it gets faster as his health runs down
const dread=()=>num==7&&mapName=='bunker'&&!!L&&mode!='title'&&mode!='panel';
const pulse=()=>act_?.k=='meter'||mode=='meter'?1.35:act_?.live?1.12+.75*(1-P.hp/P.max):.82;
function dreadDraw(){const t=Snd.ac&&st.snd&&Snd.beatT?Snd.ac.currentTime-Snd.beatT:tm%(.8/pulse()),b=calm?.35:Math.exp(-Math.max(0,t)*5.5),q=act_?.live?1-P.hp/P.max:.3,r=Math.hypot(W,H)/2,v=g.createRadialGradient(W/2,H/2,r*(.42-.12*q-.06*b),W/2,H/2,r);v.addColorStop(0,'rgba(20,0,6,0)');v.addColorStop(.6,`rgba(${40+90*b|0},0,10,${.45+.2*b})`);v.addColorStop(1,`rgba(${20+110*b|0},0,8,.94)`);g.globalCompositeOperation='source-over';g.fillStyle=v;g.fillRect(0,0,W,H)}
let voiceT=0,buzz=0;
function band(dt){if(!Snd.ac)return;ambience(dt);Snd.key=[0,2,-1,3,-2,1,4,-3][num%8];Snd.turn=num%4;const m=lastMood=moodNow(),b=foes.find(e=>e.boss);if(m=='dread'){if(Snd.beatT!=buzz){buzz=Snd.beatT;if(act_?.live&&!calm){shake=Math.max(shake,1.5);navigator.vibrate?.(35)}}}Snd.set(m,m=='dread'?pulse():(b&&b.hp<b.full/2?1.1:war&&act_?.k=='dodge'?1.08:1)*(m[0]=='c'&&/^c\d/.test(m)?1:.95+num%5*.025),mode=='panel'?.45:mode=='talk'&&m!='dread'?.7:1);
 const r=mode=='panel'||mode=='title'?0:vista?vista.cry?1:0:grief?0:war?1:zone()?.55:/hilltown/.test(mapName)&&envK=='fire'?.6:din;if(cheerT>0){cheerT-=dt;Snd.street(0,1);return}Snd.street(r,!r&&mapName=='arena'&&mode!='panel'?.9:!r&&act_?.ring&&act_.live?.5:0);
 if(vista?.cry){if((voiceT-=dt)<0){voiceT=.16+Math.random()*.3;noise('scream',.22+Math.random()*.26);if(Math.random()<.12)noise('shout',.35)}return}
 if(r&&(voiceT-=dt)<0){voiceT=(.25+Math.random()*.9)/r;const q=din?.34+Math.random()*.66:Math.random(),v=(.35+Math.random()*.65)*r*(mode=='talk'?.45:1);q<.33?noise('scream',v):q<.6?noise('shout',v):q<.93?noise('clang',v):(noise('blast',v*.6),shake=Math.max(shake,war?5:din?0:2))}}
const chime=()=>[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.4,.06,'triangle'),i*90));
const boom=()=>noise('blast',1);

// ---------- state ----------
let mode='title',tm=0,shake=0,flash=0,fcol='255,235,210';
let stains=[],bodies=[];
const P={x:0,y:0,d:0,f:0,dash:0,cool:0,atk:0,inv:0,hp:5,max:5,pc:0,k:'mid',blades:0};
let L=null,num=1,idx=0,act_=null,falls=0,stepFalls=0,base={x:0,y:0};
let cast=[],allies=[],foes=[],shots=[],marks=[],beams=[],parts=[],trail=[],guards=[],game=null,near=null,vista=null,meter=null,ward=null;
const env={amb:'#ffffff',rain:0,night:0,fog:0};
const ENV={day:['#ffe9cf',0,0],dusk:['#e09aa0',0,.4],night:['#5a578f',0,1],rain:['#4c4d86',1,1],in:['#a89ab8',0,.8],dim:['#6d6488',0,1],dawn:['#c4b0c4',0,.5],fog:['#8a94ac',0,.7,1],jungle:['#a9c09c',0,.35],eve:['#6d7a8c',0,.9],fire:['#a8706c',0,.9],cave:['#4a4680',0,1],maze:['#232045',0,1],vision:['#8a7ab0',0,.9],arena:['#ffeedb',0,0],grey:['#b9bccb',0,.1],hall:['#a89db0',0,.75],home:['#a08c96',0,.9]};
const setEnv=k=>{envK=k;const[a,r,n,f]=ENV[k]||ENV.day;env.amb=a;env.rain=r;env.night=n;env.fog=f||0;if(Snd.rain)Snd.rain.gain.value=r?.09:k=='home'?.035:mapName=='falls'?.075:0};

// ---------- dialogue ----------
const face_=$('face');
// Face cards on the chapter screens and in the gallery are drawn by portrait() in art.js, like every other face in the game
const drawCards=()=>$('panel').querySelectorAll('canvas[data-f]').forEach(c=>portrait(c,Object.keys(ART).find(k=>ART[k]==c.dataset.f)));
const faceCard=(k,n)=>`<canvas data-f="${k}" width="40" height="40" role="img" aria-label="${n}"></canvas>`;
let look=null,cam=null;const LOOKS={balcony:[20*T,3*T]}; // {look balcony} at the start of a line turns the camera
let Q=null,typing=0,full='',onEnd=null,pickList=null;
const parse=l=>{if(typeof l!='string')return l;const i=l.indexOf('|');let w=l.slice(0,i),s=0;const p=w.indexOf('+');if(p>0){s=w.slice(p+1)||1;w=w.slice(0,p)}return[w,l.slice(i+1),{s}]};
// Every line shown in a chapter is kept, so the player can go back to one they tapped past. hb: how many lines back they are looking
let hist=[],hb=0,chat=null;const HALO={};
function paint(h){const{w,t,s,v}=h,nm=NAMES[w]??(LOOK[w]?w:w=='note'||w=='page'?'':w);$('who').textContent=nm;$('who').hidden=!nm;portrait(face_,h.k||w,s,v,HALO[w]);
 full=t;$('prev').hidden=hb>=hist.length-1;$('ch').hidden=hb>0;$('dlg').classList.toggle('old',hb>0)}
function reread(){if(mode!='talk'||cine.length||hb>=hist.length-1)return;hb++;paint(hist[hist.length-1-hb]);typing=full.length;$('txt').textContent=full;tone(240,.05,.03)}
$('prev').onclick=e=>{e.stopPropagation();reread()};
function say(lines,end){if(!lines?.length){end?.();return}hb=0;Q=lines.slice();onEnd=end;mode='talk';stickOff();btns();$('dlg').hidden=false;next()}
function next(){if(!Q)return;
 if(hb){hb--;paint(hist[hist.length-1-hb]);typing=full.length;$('txt').textContent=full;return}
 if(pickList||cine.length)return;
 if(typing<full.length){typing=full.length;$('txt').textContent=full;return}
 let l=Q.shift();
 if(!l){look=eye=chat=null;$('dlg').hidden=true;full='';typing=0;mode=vista?'vista':'walk';for(const c of[P,...allies])if(c.ps)c.ps=null;const e=onEnd;onEnd=null;hud();e?.();return}
 if(typeof l=='function'){full='';typing=0;l();return next()}
 let[w,t,o]=l.ask?[l.ask.split('|')[0],l.ask.split('|')[1],{p:l.p}]:parse(l);
 // a line can begin with several actions in braces: {come reb}{stab rix reb}
 for(let m;m=t.match(/^\{(\w+) ?(\w*) ?(\w*) ?(\w*)\}/);){t=t.slice(m[0].length);if(!vista||/^(quake|crash|cut|panic|slide)$/.test(m[1])){const f=SCENE[m[1]],a=m[2],b=m[3],n=m[1];if(f)f(a,b,m[4]);else{const kill=()=>(GORE.kill(n,a||1),1);cine.length?cine.push(kill):kill()}}}
 if(cine.length)$('dlg').hidden=true;
 spk=/note|page/.test(w)?'':w;spkO=/^mid/.test(w)||w==P.k?P:spk?near_(w):null;if(spkO&&eye&&!cine.length&&(spkO==P||Math.hypot(spkO.x-P.x,spkO.y-P.y)<90))eye=null;{hist.push({w,t,s:o.s,v:voice(w),k:VARY.test(w)&&spkO&&spkO!=P?dressed(spkO):w});if(hist.length>80)hist.shift();paint(hist[hist.length-1])}
 full=t;typing=0;$('txt').textContent='';$('ch').replaceChildren();
 if(o.s&&o.s!=1&&!st.smiles.includes(o.s)){st.smiles.push(o.s);chime();save()}
 if(o.p){pickList=o.p;typing=full.length;$('txt').textContent=full;o.p.forEach(([lab,...more],i)=>{const b=document.createElement('button');b.textContent=lab;b.id='pick'+i;b.onclick=e=>{e.stopPropagation();pickList=null;$('ch').replaceChildren();tone(330,.08);const r=typeof more[0]=='function'?more[0]()||[]:more;Q=[...r,...Q];next()};$('ch').append(b)});if(kb)$('pick0').focus()}
 else tone(w=='note'?180:w.length*40+160,.05,.03);
}
$('dlg').onclick=next;
let barkT=0;function bark(l){if(!l)return;const[w,t]=parse(l);const b=$('bark');b.innerHTML=(NAMES[w]?`<b>${NAMES[w]}:</b> `:'')+t;b.hidden=false;barkT=3.4;$('goal').hidden=true;place_()}
let goalText='';
function hud(){
 const on=mode!='title'&&!vista&&mode!='panel';$('hud').hidden=!on;$('goal').textContent=goalText;$('goal').hidden=!goalText||!$('bark').hidden;
 const sq=on&&!fighting()&&sideNow(),f=fighting();$('side').hidden=!sq;if(sq)$('side').textContent=sideText(sq);$('hearts').hidden=!f;if(f){const v=Math.max(0,Math.ceil(P.hp)),q=v/P.max;$('hearts').innerHTML=`<s style="width:${q*100}%"></s><b>${v} / ${P.max}</b>`;$('hearts').classList.toggle('low',q<=.3)}$('et').hidden=!on||f;$('et').lastElementChild.textContent=st.et;
 const bs=foes.some(e=>e.boss)?act_?.duo||foes.filter(e=>e.boss).slice(0,1):[],bx=$('boss');bx.hidden=!bs.length||!on;bx.classList.toggle('two',bs.length>1);if(bs.length){if(bx.children.length!=bs.length)bx.innerHTML=bs.map(()=>'<div><b></b><i><s></s></i></div>').join('');bs.forEach((b,i)=>{const q=bx.children[i];q.querySelector('b').innerHTML=`${b.name} <em>${Math.max(0,Math.ceil(b.hp))} / ${b.full}</em>`;q.querySelector('s').style.width=Math.max(0,b.hp/b.full*100)+'%'})}
 if(!on)$('bark').hidden=true;place_()}
// the boss bar and the notices sit straight under whatever is in the top corner
const place_=()=>{const y=$('left').getBoundingClientRect().bottom+6;if(y>10){$('boss').style.top=y+'px';const t=$('toast');if(t)t.style.top=(y+($('boss').hidden?0:$('boss').offsetHeight+6))+'px'}};
const fighting=()=>!!act_&&/fight|hold|boss/.test(act_.k)&&act_.live;
const fade=f=>{mode='fade';stickOff();btns();$('fade').style.opacity=1;setTimeout(()=>{mode='walk';f();$('fade').style.opacity=0;hud()},calm?60:460)};

// ---------- chapters ----------
const near_=k=>chat?.k==k&&!chat.lie?chat:[...cast,...allies,...side].filter(c=>c.k==k&&!c.lie).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];
// the aura of whoever is speaking: the closest person of that kind
const voice=k=>{const c=chat?.k==k?chat:[...cast,...allies,...guards,...foes,...side].filter(c=>c.k==k&&!c.lie).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];return c&&kin(c)||0};
const npc=(k,x,y,d=0,l)=>({k,x:x*T,y:y*T,d,f:0,l,seen:0});
const pos=(x,y)=>({x:x*T,y:y*T});
function put(x,y){let q=pos(x,y);if(!free(q.x,q.y))for(let r=1;r<40;r++){const a=r*.9,X=q.x+Math.cos(a)*r*3,Y=q.y+Math.sin(a)*r*3;if(free(X,Y)){q={x:X,y:Y};break}}P.x=q.x;P.y=q.y;trail=[];allies.forEach((a,i)=>{const o=flank(i);a.x=o.x;a.y=o.y})}
// the team stands round him with room between them
const RING=[[-24,4],[24,6],[-12,24],[14,26],[-46,14],[46,16],[0,44],[-30,40]];const flank=i=>{const[a,b]=RING[i%8];return free(P.x+a,P.y+b)&&clear(P.x,P.y,P.x+a,P.y+b)?{x:P.x+a,y:P.y+b}:spot(P.x,P.y,16+i*7)};
function spot(x,y,r){for(let i=0;i<24;i++){const a=i*2.4,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(free(X,Y)&&clear(x,y,X,Y))return{x:X,y:Y}}return{x,y}}
// nobody is placed on a roof or inside a wall: whoever would be steps to the nearest free ground. (The balcony in the hall and the pie man behind his stall are meant to be there.)
const ground=c=>{if(c.lie||c.wag||mapName=='hall'||c.k=='pie'||free(c.x,c.y))return;for(let r=3;r<90;r+=3)for(let i=0;i<20;i++){const a=1.57+(i%2?-1:1)*i*.157,x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;if(free(x,y)&&!cast.some(o=>o!=c&&Math.hypot(o.x-x,o.y-y)<14)){c.x=x;c.y=y;return}}};
const made=a=>{const c=Array.isArray(a)?npc(...a):{...npc(a.k,a.x,a.y,a.d,a.l),...a,x:a.x*T,y:a.y*T};if(c.wag==2)setSolid(Math.floor(c.x/T)-1,Math.floor(c.y/T)-1,3,1);return c};
const CROWD=/^(pwn|reb|seo|sgt|man|wom|boy|girl|fru|cut|doc|tom|pip)/;
// Nobody is in two places at once: a teammate who has a part in the scene stops following until the scene is over
let bench=[];const once=()=>{const two=allies.filter(a=>!CROWD.test(a.k)&&cast.some(c=>c.k==a.k&&!c.wag));bench.push(...two.filter(a=>cast.some(c=>c.k==a.k&&!c.lie)).map(a=>a.k));if(two.length)allies=allies.filter(a=>!two.includes(a))};
const rejoin=all=>{for(const k of bench.splice(0)){const c=cast.find(c=>c.k==k&&!c.lie&&!c.path);if(!c)continue;if(c.l&&!all){bench.push(k);continue}cast=cast.filter(q=>q!=c);allies.push({k,x:c.x,y:c.y,d:c.d,f:0,cd:.6+Math.random()*.5})}};
const setCast=c=>{cast=(c||[]).map(made);for(const c of cast)c.on?onCar(c,c.x):ground(c)};
const setAllies=l=>{bench=[];allies=(l||[]).map((k,i)=>{const s=flank(i),w=L?.load;return{k,x:s.x,y:s.y,d:0,f:0,cd:.4+i*.17,load:w&&w[0]==k&&idx<=w[2]?w[1]:0}})};
function wipe(){P.ps=eye=null;P.murk=0;nums=[];P.lie=P.hide=P.awake=P.z=0;P.rot=null;props=props.filter(p=>p.hut&&hut_);chat=null;cine=[];stains=[];bodies=[];foes=[];shots=[];marks=[];beams=[];guards=[];game=null;meter=null;vista=null;ward=null;near=null;P.dash=P.atk=P.pc=P.inv=P.wind=P.cb=P.ctr=0}
function start(n,at=0){
 num=n;L={...LEVELS[n]};idx=at;falls=st.cur?.n==n&&at?st.cur.falls||0:0;wipe();hist=[];hb=0;kept=null;flare=null;hut_=null;rip=ripTo=hzA=0;wake=[];fogA=fogTo=quakeT=din=cheerT=0;veil={a:0,to:0};flyers=[];carried_=null;for(const k in HALO)delete HALO[k];AURA.jon=n>11?'r':'u';AURA.fel=n>11?'v':'m';AURA.darek=n>23||n==23&&at>6?'y':'o';AURA.sha='r';P.d=L.d||0;cast=[];allies=[];P.k=L.look||'mid';P.max=P.hp=vital();P.bc=0;P.blades=0;look=cam=null;war=grief=0;
 loadMap(L.map,1);dress();setEnv(L.env);put(...L.at);setCast(L.cast);setAllies(L.ally);once();
 for(let i=0;i<at&&L.steps[i];i++){const s=L.steps[i];idx=i;if(APPLY[s.k])APPLY[s.k](s);if(s.raid?.exit)put(...s.raid.exit);if(s.out)cast=cast.filter(c=>c.k!=s.b.k);if(s.x!=null&&s.k!='tag')put(s.x,s.y);else if(s.at)put(...s.at);else if(s.end)put(...s.end);if(s.k=='chase')put(...s.pts[s.pts.length-1]);if(s.body)cast.push({...npc(...s.body),lie:1,xx:1})} // carry on where the chase ended, not where it began
 idx=at;$('title').hidden=$('dlg').hidden=true;$('panel').hidden=true;audio();
 st.cur={n,i:at,falls,ls:at&&st.cur?.n==n?st.cur.ls|0:0};save();mode='walk';goalText='';strew();hud();step()}
let kept=null; // what was already picked up in the middle of a fight, for when it starts over
let flare=null,fogA=0,fogTo=0,fogEyes=0,quakeT=0;
const APPLY={
 scene(s){const fresh_=mapName!=s.map;hut_=null;hzA=0;din=s.din||0;flyers=[];if(fresh_){stains=[];bodies=[];war=0}grief=0;P.lie=0;P.z=0;P.hide=s.hide||0;cam=null;loadMap(s.map);if(fresh_)dress();if(fresh_||s.c)setCast(s.c);if(s.a)setAllies(s.a);setEnv(s.env);flare=null;fogA=fogTo=fogEyes=0;P.d=s.d||0;put(s.x,s.y);once();if(s.lie)P.lie=tm-9;if(s.hole)holeAt(...s.hole);if(s.vines)hut(tm-9);if(s.bare){objs=objs.filter(o=>!o.shr);lamps=lamps.filter(l=>l.c!='v')}ripTo=0;rip=s.map=='vision'&&!calm?1:0;for(const[x,y]of s.drip||[])for(const o of[0,9])stain(x*T+o,y*T+o/2,3);strew();if(s.maw){trackway();wake=[]}},
 cast(s){if(s.drop)cast=cast.filter(c=>!s.drop.includes(c.k));if(s.hut){hut(tm-9);hut_.cut=1;setSolid(6,26,7,4)}if(s.din!=null)din=s.din;if(s.add){const l=s.c.map(made);cast=cast.filter(c=>CROWD.test(c.k)||!l.some(q=>q.k==c.k));cast.push(...l)}else setCast(s.c);once()},ally(s){setAllies(s.a);cast=cast.filter(c=>!s.a.includes(c.k)||c.lie)},attack(s){war=1;ruin(1);for(const r of s.rub||[])rubble(...r);cast=cast.filter(c=>c.k=='ela')},fall(s){rubble(...s.r)},as(s){P.k=s.look}};
function step(){
 const s=L.steps[idx],out=P.hide&&s?.k=='scene';act_=null;wipe();if(out)P.hide=1;stepFalls=0;P.blades=0;goalText='';
 if(!s)return finish();
 st.cur={n:num,i:idx,falls,ls:st.cur?.ls|0};save();begin(s)}
const done=(lines)=>{act_=null;foes=[];shots=[];marks=[];beams=[];guards=[];ward=null;hud();say(lines,()=>{idx++;step()})};
const tidy=()=>{if(Object.keys(sprites).length<2600)return;for(const o of[sprites,rings,white])for(const k in o)delete o[k]};
function begin(s){tidy();if(/go|pick|run|fight|hold|boss/.test(s.k))rejoin(/fight|hold|boss/.test(s.k));
 if(s.door)wareDoor();else if(L.map=='ware'&&mapName=='ware'&&num==4){objs=objs.filter(o=>!o.door);setSolid(20,26,7,1,0)}if(s.trk)bootway();if(s.trail){trackway();if(s.k!='talk'){allies=allies.filter(a=>a.k!='vera')}}act_=s={...s};if(s.uc)uncage_();if(/fight|hold|boss/.test(s.k))grief=0;populate();base={x:P.x,y:P.y};goalText=s.g||'';pow=s.pow||L.pow;if(pow=='dagger'&&!st.dag){st.dag=1;save()}
 switch(s.k){
 case'talk':return done(s.l);
 case'scene':return fade(()=>{APPLY.scene(s);lifeKey='';populate();say(s.l,()=>{idx++;step()})});
 case'as':APPLY.as(s);idx++;return step();
 case'cast':if(s.drop)cast=cast.filter(c=>!s.drop.includes(c.k));if(s.hut){hut_||hut(tm-9);hut_.cut=1;setSolid(6,26,7,4);flow()}if(s.din!=null)din=s.din;if(s.keep&&carried_){cast=carried_;carried_=null;once()}else arrive(s);idx++;return step();
 case'ally':join(s.a);idx++;return step();
 case'attack':shake=16;boom();ruin(1);for(const r of s.rub||[])rubble(...r);war=1;chunks=[];hid=hid.filter(()=>0);dust(P.x,P.y,60,150);for(const c of cast)if(c.k!='ela'){c.l=null;leave(c,96)}populate();return show(2.8,()=>say(s.l,()=>{idx++;step()}));
 case'fall':shake=14;boom();tone(70,.9,.2,'sawtooth',25);rubble(...s.r);flow();dust((s.r[0]+s.r[2]/2)*T,(s.r[1]+s.r[3]/2)*T,90,s.r[2]*T*.7);return show(1.3,()=>say(s.l,()=>{idx++;step()}));
 case'dodge':guards=s.brawls.map(p=>brawl({...pos(...p[0]),pts:p.map(q=>pos(...q)),i:1%p.length,mel:1,r:s.br||27,a:0}));break;
 case'pick':s.left=s.pts.map((p,i)=>({x:p[0]*T,y:p[1]*T,i}));s.tot=s.pts.length;count();break;
 case'lamps':s.tot=s.at.length;s.left=s.at.map(([x,y])=>lamps.filter(l=>l.set).sort((a,b)=>Math.hypot(a.x-x*T,a.by-y*T)-Math.hypot(b.x-x*T,b.by-y*T))[0]);s.left.forEach(l=>l.set(0));count();break;
 case'sneak':guards=s.guards.map((p,n)=>({k:n%2?'seo2':'seo',i:0,f:0,d:0,a:1.57,pts:p.map(q=>pos(...q)),...pos(...p[0]),turn:p.length<2,...(s.gk?{k:s.gk=='pwn'&&n%2?'pwn2':s.gk}:{})}));break;
 case'fight':case'hold':case'boss':P.max=P.hp=vital();if(s.at){const q=pos(...s.at);if(Math.hypot(q.x-P.x,q.y-P.y)>12){act_.wait=1;break}}engage();break;
 case'run':s.t=s.sec;break;
 case'chase':s.o=npc(s.who,...s.pts[0]);s.o.i=1;s.o.on=0;cast.push(s.o);break;
 case'tag':startTag(s);break;
 case'meter':if(s.lie)P.lie=tm-9;if(s.scene)vista={k:s.scene,duo:1};mode=vista?'vista':'walk';say(s.pre,()=>{meter={v:0,n:0,r:0,...s,on:1};mode='meter';hud();btns()});return hud();
 case'vista':return fade(()=>{vista={k:s.v,t:0};mode='vista';shake=s.shake||0;if(s.boom)boom();hud();say(s.l,()=>fade(()=>{vista=null;idx++;step()}))});
 case'stick':startStick();break;
 }
 hud()}
const count=()=>{const s=act_;goalText=`${s.g} (${s.tot-s.left.length}/${s.tot})`;hud()};
function engage(){const s=act_;s.wait=0;s.live=1;P.blades=1;tone(180,.5,.08,'sawtooth',700);flow();
 if(s.ward){ward={...npc(s.ward[0],s.ward[1],s.ward[2]),hp:170,full:170};cast=cast.filter(c=>c.k!=ward.k)}
 for(const a of allies)a.path=null;
 if(s.k=='boss'){const from=(k,f)=>{const cc=cast.find(c=>c.k==k&&!c.lie),d=cc&&Math.hypot(cc.x-P.x,cc.y-P.y);return cc&&d>(s.b2?24:40)&&d<150?{x:cc.x,y:cc.y}:f?pos(...f):place(90)},q=from(s.b.k,s.from);if(s.b2){const e=boss(s.b2,from(s.b2.k,s.from2));e.tm=1.8;foes.push(e);cast=cast.filter(c=>c.k!=s.b2.k)}foes.push(Object.assign(boss(s.b,q),{vk:s.b.vk??cast.find(c=>c.k==s.b.k&&!c.lie)?.vk}));cast=cast.filter(c=>c.k!=s.b.k);if(s.b2)s.duo=[...foes].reverse();s.t=0;for(const c of cast)if(c.flee!=null&&c.flee>0)c.go_=c.flee;for(const k of s.plus||[])foes.push(foe(k,place()));if(s.fist)P.blades=0;if(bare())bark('note|You have no armor and no skills. You cannot win this. Open the Menu.')}
 else if(s.k=='fight'){s.w=0;if(s.raid){s.free=1;s.since=0;s.tot=s.raid.pts.length;if(kept?.i!=idx)kept={i:idx,l:[]};s.left=s.raid.pts.map((p,i)=>({x:p[0]*T,y:p[1]*T,i})).filter(p=>!kept.l.includes(p.i));count()}wave()}else{s.t=s.sec;s.sp=.2;s.n=0}
 hud()}
function wave(){const w=act_.waves[act_.w];for(const p of w.split(',')){const[k,n]=p.split('*');for(let i=0;i<(+n||1);i++)foes.push(foe(k,place()))}
 if(num>3&&allies.length>1&&!act_.free&&!act_.soft)for(let i=0;i<allies.length>>1;i++){const k=foes[Math.random()*foes.length|0].t;foes.push(foe(/brute|ent|gun/.test(k)?foes[0].t:k,place()))} // a team draws a bigger crowd
 if(act_.w&&act_.barks)bark(act_.barks[act_.w-1])}
function finish(){const m=st.marks[num]||[0,0,0],firstTime=!m[0];m[0]=1;if(!falls)m[2]=1;st.marks[num]=m;const saved_=st.cur?.ls|0;if(num>=st.open)st.open=Math.min(29,num+1);const first=!st.pages.includes(num);st.cur=null;save();mode='panel';chime();
 const last=num==29,has=st.pages.includes(num);const res=()=>{mode='panel';panel(`<h2>${num?`Chapter ${num}: `:''}${L.t}</h2><p>${last?'The end of The Young Pawn.':'Chapter complete.'}</p>
 <div class="res"><div>${mk(1)}<span>${L.done||L.mission}</span></div><div>${mk(has)}<span>${has?'Hidden page found':'A hidden page is still somewhere in this chapter'}</span></div><div>${mk(m[2])}<span>${m[2]?'Never went down'+(saved_&&!falls?`. Last stand kept him up ${saved_==1?'once':saved_+' times'}`:''):`Went down ${falls} ${falls==1?'time':'times'}`}</span></div></div>
 ${sideAll(num)?`<p class="bank">Side quests done: <b>${sideDone(num)} of ${sideAll(num)}</b>.${sideDone(num)<sideAll(num)?' Play again to find the rest.':''}</p>`:''}${spList(num)}${chunkTotal(num)?`<p class="bank"><i class="gem"></i>Eternium found here: <b>${gotIn(num)} of ${chunkTotal(num)}</b>. You have ${st.et} to spend.</p>`:''}${has?quote(num):''}${num==9||num==10?`<p>Lynn has counted ${st.smiles.length} of 6 smiles.</p>`:''}
 ${last?`<p>You have walked the whole road with him. Every scene here is told in full, in the author’s own words, in <b>${BOOK.title}</b>.</p>`:''}
 <div class="row">${last?'<button id="ng2">New Game +</button>':`<button id="nx">${num?`Chapter ${num+1}`:'Chapter 1'}</button>`}${BOOK.url?`<a href="${encodeURI(BOOK.url)}" target="_blank" rel="noopener">${BOOK.button}</a>`:''}${num?KIT():''}<button id="ag">Play again</button><button id="cl">All chapters</button></div>`);kit(res);
 if($('ng2'))$('ng2').onclick=()=>again_(res);if($('nx'))$('nx').onclick=()=>intro(num+1,res);$('ag').onclick=()=>intro(num,res);$('cl').onclick=chapters};st.picked[num]?res():reward(num,res,!num)}
const mk=y=>`<i class="${y?'y':''}" style="background:${y?'#1d6d48':'#c9b48c'};clip-path:polygon(50% 0,100% 50%,92% 72%,62% 72%,72% 100%,28% 100%,38% 72%,8% 72%,0 50%)"></i>`;
// what there is to find in a chapter, and how much of it you have
const tag=(k,a,b,n)=>`<span class="tag${a>=b?' full':''}" title="${n}" aria-label="${n}: ${a} of ${b}"><i class="${k}"></i>${a}/${b}</span>`;
const tally=n=>`<span class="tally">${chunkTotal(n)?tag('gem',gotIn(n),chunkTotal(n),'Eternium chunks'):''}${tag('sq',sideDone(n),sideAll(n),'Side quests')}${tag('pp',+st.pages.includes(n),1,'Hidden page')}</span>`;
const sumOf=f=>LEVELS.reduce((a,_,n)=>a+f(n),0);
const quote=n=>`<blockquote>${LEVELS[n].page[2]}<cite>${n?'Chapter '+n:'Prologue'}: ${LEVELS[n].t}</cite></blockquote>`;

// ---------- panels ----------
function panel(h){$('panel').innerHTML=`<div>${h}</div>`;$('panel').hidden=false;$('panel').scrollTop=0;stickOff();btns();hud()}
function intro(n,back=title){const l=LEVELS[n];mode='panel';$('title').hidden=true;audio();
 panel(`<button id="bk" class="bk">Back</button><div class="intro"><img class="crest" src="art/emblem.png" alt="Emblem of the Power 13"><p class="n">${n?'Chapter '+n:'Prologue'}</p><h2>${l.t}</h2><div class="fx">${l.card.map(k=>faceCard(k,CASTLIST.find(c=>c[0]==k)?.[1]||'')).join('')}</div><p>${l.mission}</p>${tally(n)}<p class="key2"><i class="gem"></i>chunks <i class="sq"></i>side quests <i class="pp"></i>hidden page</p><button id="gobtn">Begin</button>${n?'':'<button id="skip">Skip to Chapter 1</button>'}</div>`);drawCards();
 $('bk').onclick=back;$('gobtn').onclick=()=>start(n);if($('skip'))$('skip').onclick=()=>intro(1,()=>intro(0,back));if(kb)$('gobtn').focus()}
function chapters(){mode='panel';$('title').hidden=true;audio();
 panel(`<button id="bk" class="bk">Back</button><h2>Chapters</h2><p>Finish a chapter to open the next one. The prologue is optional, and earns the same rewards as any chapter: a piece of armor and skill points.</p><ul class="list">${LEVELS.map((l,n)=>{const o=isOpen(n),m=st.marks[n]||[0,0,0];return`<li><button data-n="${n}" ${o?'':'disabled'} class="${o&&!m[0]&&n?'now':''}"><b>${n||'P'}</b><span>${o?l.t+tally(n):'Locked'}</span><span class="mk">${o?m.map((x,i)=>`<i class="${(i==1?st.pages.includes(n):x)?'y':''}"></i>`).join(''):''}</span></button></li>`}).join('')}</ul><p>Three spades to earn in each: finish it, find the hidden page, and never go down.</p><p class="key2"><i class="gem"></i>chunks <i class="sq"></i>side quests <i class="pp"></i>hidden page</p><div class="row">${KIT()}<button id="pg">Pages found</button><button id="cs">Characters</button><button id="cl">Title screen</button></div>`);
 $('panel').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>intro(+b.dataset.n,chapters));$('pg').onclick=()=>pages(chapters);kit(chapters);$('cs').onclick=()=>gallery(chapters);$('cl').onclick=$('bk').onclick=title}
function pages(back){mode='panel';panel(`<h2>Pages from the book</h2><p>One page is hidden in every chapter. It glows faintly. You have ${st.pages.length} of ${LEVELS.length}.</p>${LEVELS.map((l,n)=>st.pages.includes(n)?quote(n):'').join('')}<div class="row"><button id="cl">Back</button></div>`);$('cl').onclick=back}
function gallery(back){mode='panel';panel(`<h2>Characters</h2><div class="cast">${CASTLIST.map(([k,n,ch,t])=>st.open>ch||st.marks[ch]||(st.cur?.n==ch)?`<div>${faceCard(k,n)}<b>${n}</b><p>${t}</p></div>`:`<div><div class="no">?</div><b>Not met yet</b><p>Appears in Chapter ${ch}.</p></div>`).join('')}</div><div class="row"><button id="cl">Back</button></div>`);drawCards();$('cl').onclick=back}
function pause(){if(!/walk|meter/.test(mode))return;const was=mode;mode='panel';const back=()=>{$('panel').hidden=true;mode=was;if(fighting()&&vital()!=P.max){P.hp=Math.max(1,P.hp+vital()-P.max);P.max=vital()}hud();btns()};
 const show=()=>{mode='panel';panel(`<h2>${num?`Chapter ${num}`:'Prologue'}: ${L.t}</h2><p>${L.mission}</p>${goalText?`<p><b>Now:</b> ${goalText}</p>`:''}<div class="found2"><div>${tag('gem',gotIn(num),chunkTotal(num),'Eternium chunks')}Eternium chunks</div><div>${tag('sq',sideDone(num),sideAll(num),'Side quests')}Side quests</div><div>${tag('pp',+st.pages.includes(num),1,'Hidden page')}Hidden page</div></div><div class="row"><button id="cl">Keep playing</button><button id="rs">Restart chapter</button><button id="al">All chapters</button><button id="cs">Characters</button>${num?KIT():''}<button id="pg">Pages found</button>${hist.length?'<button id="hs">Read the dialogue again</button>':''}<button id="sd">Sound: ${st.snd?'on':'off'}</button>${num?'':'<button id="sk">Skip prologue</button>'}</div>`);
 $('cl').onclick=back;$('rs').onclick=()=>start(num);$('al').onclick=chapters;$('cs').onclick=()=>gallery(show);$('pg').onclick=()=>pages(show);kit(show);if($('sk'))$('sk').onclick=()=>intro(1);if($('hs'))$('hs').onclick=()=>{panel(`<button id="bk" class="bk">Back</button><h2>What was said</h2><div class="said">${hist.map(h=>{const n=NAMES[h.w]??(h.w=='note'||h.w=='page'?'':h.w);return`<p>${n?`<b>${n}</b> `:''}${h.t}</p>`}).join('')}</div><div class="row"><button id="cl">Back</button></div>`);$('panel').scrollTop=1e6;$('cl').onclick=$('bk').onclick=show};
 $('sd').onclick=()=>{st.snd=+!st.snd;audio();Snd.mute(!st.snd);$('sd').textContent='Sound: '+(st.snd?'on':'off');save()}};show()}
$('menu').onclick=pause;
function title(){mode='title';$('tot').innerHTML=tag('gem',sumOf(gotIn),sumOf(chunkTotal),'Eternium chunks')+tag('sq',sumOf(sideDone),sumOf(sideAll),'Side quests')+tag('pp',st.pages.length,LEVELS.length,'Hidden pages');$('panel').hidden=true;$('title').hidden=false;const c=st.cur;$('cont').textContent=c?`Continue ${c.n?'Chapter '+c.n:'the prologue'}`:st.marks[29]?'Play again from Chapter 1':`Start Chapter ${st.open}`;$('pro').hidden=!!st.marks[0]||st.open>1;$('ngp').hidden=!st.marks[29];if(st.ng)$('tot').innerHTML=`<span class="tag full">New Game +${st.ng>1?' '+st.ng:''}</span>`+$('tot').innerHTML;hud();btns()}
$('cont').onclick=()=>{const c=st.cur;audio();c&&LEVELS[c.n]?start(c.n,Math.min(c.i,LEVELS[c.n].steps.length-1)):intro(st.marks[29]?1:st.open)};
// New Game +: the whole story again with everything he has learned and earned, against people who hit harder
function again_(back){mode='panel';$('title').hidden=true;audio();panel(`<button id="bk" class="bk">Back</button><h2>New Game +${st.ng?' '+(st.ng+1):''}</h2><p>Play the whole story again from the beginning. Every enemy and every boss is tougher and hits harder than before.</p><h3>He keeps</h3><p>All of his skills and unspent skill points, his armor, his eternium upgrades, and any eternium not yet spent.</p><h3>Starts over</h3><p>Chapters, eternium chunks, hidden pages and side quests. All of them can be earned again, with their rewards.</p><div class="row"><button id="yes">Start New Game +</button><button id="cl">Not now</button></div>`);$('cl').onclick=$('bk').onclick=back;
 $('yes').onclick=()=>{st.free=earned();st.ng=(st.ng|0)+1;Object.assign(st,{open:1,marks:{},cur:null,pages:[],got:{},side:{},smiles:[],offer:{},picked:{},boss:{},all:[],old:[],early:null});save();chime();title()}}
$('ngp').onclick=()=>again_(title);
$('pro').onclick=()=>intro(0);$('chs').onclick=chapters;
// everything you can improve, straight from the title page
function upgrades(){mode='panel';$('title').hidden=true;audio();panel(`${TOP('Upgrades')}<p class="bank"><i class="gem"></i><b>${st.et}</b> eternium to spend, <b>${points()}</b> skill ${points()==1?'point':'points'}</p><div class="row">${KIT()}</div><div class="row"><button id="cl">Title screen</button></div>`);kit(upgrades);$('cl').onclick=$('bk').onclick=title}
$('upg').onclick=upgrades;

// ---------- live scenes ----------
// Characters walk in from out of sight, street fights go on behind you, and people get on with their day.
let hut_=null,rip=0,ripTo=0,wake=[],hzA=0,flyers=[],props=[],veil={a:0,to:0},din=0,carried_=null,cheerT=0;
let cine=[],showT=0,showF=null,war=0,life=[],brawls=[];
function show(t,f){mode='show';showT=t;showF=f;stickOff();btns();hud()}
const inView=(x,y,m=16)=>Math.abs(x-P.x)<W/2+m&&Math.abs(y-P.y)<H/2+m+16;
const dust=(x,y,n,r)=>{for(let i=0;i<n;i++)parts.push({x:x+(Math.random()-.5)*r*2,y:y+(Math.random()-.5)*r,vx:(Math.random()-.5)*60,vy:-20-Math.random()*70,t:.5+Math.random()*1,c:['#c9b8a8','#8a7c88','#5e5260','#a3949c'][i%4]})};
// the way from a tile that cannot be seen (or from start) to x, y
function route(x,y,from){const N=MW*MH,k0=Math.floor((y-2)/T)*MW+Math.floor(x/T),par=new Int32Array(N).fill(-2),q=[k0];par[k0]=-1;const want=from&&Math.floor((from.y-2)/T)*MW+Math.floor(from.x/T);let end=-1,last=k0;
 for(let i=0;i<q.length;i++){const c=q[i],X=c%MW*T+8,Y=Math.floor(c/MW)*T+11;last=c;if(from?c==want:!inView(X,Y)&&!guards.some(p=>p.mel&&Math.hypot(p.x-X,p.y-Y)<40)){end=c;break}for(const n of[c-1,c+1,c-MW,c+MW])if(n>=0&&n<N&&par[n]==-2&&!solid[n]&&free(n%MW*T+8,Math.floor(n/MW)*T+11)){par[n]=c;q.push(n)}}
 if(end<0){if(from)return[[x,y]];end=last}const p=[];for(let c=end;c>=0&&p.length<400;c=par[c])p.push([c%MW*T+8,Math.floor(c/MW)*T+11]);p.push([x,y]);return p}
const far_=p=>{let d=0;for(let i=1;i<p.length;i++)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return d};
function goPath(c,p,sp,then){c.path=p;c.pi=1;c.x=p[0][0];c.y=p[0][1];c.sp_=sp||Math.max(66,Math.min(150,far_(p)/2.2));c.then=then;c.d0=c.d}
function enter(c,sp){const p=route(c.x,c.y);goPath(c,p,sp);return c}
function leave(c,sp=70){if(!inView(c.x,c.y))return c.dead=1;const p=route(c.x,c.y).reverse();goPath(c,[[c.x,c.y],...p],sp,()=>c.dead=1)}
function follow(c,dt){if(!c.path)return;const q=c.path[c.pi];if(!q){c.path=null;c.f=0;c.d=c.d0||0;const f=c.then;c.then=null;f?.();return}if(walk(c,q[0],q[1],c.sp_,dt))c.pi++}
// a change of cast in the middle of a scene: newcomers walk in, the others walk off
function arrive(s){const old=cast,keepers=s.add?old.filter(c=>CROWD.test(c.k)||!s.c.some(a=>(a.k||a[0])==c.k)):[];if(s.add)cast=[];setCast(s.c);for(const c of cast)if(c.lie&&!CROWD.test(c.k)){const o=old.find(q=>q.k==c.k&&q.lie);if(o){c.x=o.x;c.y=o.y}}for(const c of cast){if(c.lie||c.wag||s.pop||L.at&&!inView(c.x,c.y,-4))continue;const o=!s.add&&old.find(q=>q.k==c.k&&!q.lie&&!q.used);const a=o||allies.find(q=>q.k==c.k);if(o){o.used=1;c.vk??=o.vk}if(a&&Math.hypot(a.x-c.x,a.y-c.y)<260){if(Math.hypot(a.x-c.x,a.y-c.y)>3)goPath(c,route(c.x,c.y,a),84);if(c.path){c.x=a.x;c.y=a.y}}else enter(c)}
 if(!s.add)for(const o of old)if(!o.used&&!o.lie&&!o.wag&&!s.pop&&!cast.some(c=>c.k==o.k&&c.lie)&&inView(o.x,o.y)){o.l=null;leave(o);if(!o.dead)cast.push(o)}cast=[...keepers,...cast];once()}
function join(l){const old=allies;setAllies(l);for(const a of allies){const o=old.find(q=>q.k==a.k)||cast.find(c=>c.k==a.k&&!c.lie);if(o){if(Math.hypot(o.x-a.x,o.y-a.y)<240)goPath(a,route(a.x,a.y,o),92);if(a.path){a.x=o.x;a.y=o.y}cast=cast.filter(c=>c!=o)}else enter(a,110)}
 for(const o of old)if(!allies.some(a=>a.k==o.k)&&!cast.some(c=>c.k==o.k)&&inView(o.x,o.y)){const c={...npc(o.k,0,0),x:o.x,y:o.y,d:o.d};leave(c);if(!c.dead)cast.push(c)}}
const actor=k=>chat?.k==k&&!chat.lie?chat:cast.find(c=>c.k==k&&!c.lie)||allies.find(c=>c.k==k);
// one figure crosses to another, then does something
const reach_=(a,x,y,sp)=>{let t=0;return dt=>{t+=dt;const f=walk(a,x,y,sp,dt);if(f||t>2.5){a.x=x;a.y=y;a.f=0;return 1}}};
// a free place left or right of b, on the side away from the player
const wpn=c=>c.wp!==undefined?c.wp:WEP[BASE(c.k)];
const beside=(b,d,me)=>{const s=(b!=P&&b.x>P.x?1:-1)*(me&&b!=P?-1:1); // the player stays on his own side
 const full_=(x,y)=>b==P&&cast.some(c=>!c.lie&&Math.hypot(c.x-b.x-x,c.y-b.y-y)<13);for(const[x,y]of[[s*d,0],[s*d,-8],[s*d,8],[-s*d,0],[-s*d,-8],[0,-d],[-s*d*1.5,0],[s*d*1.5,0]])if(free(b.x+x,b.y+y)&&!full_(x,y)&&(b==P||me||Math.hypot(b.x+x-P.x,b.y+y-P.y)>16))return{x:b.x+x,y:b.y+y};return spot(b.x,b.y,d)};
const pause_=t=>dt=>(t-=dt)<=0;
// people knocked down with {down} can be named again: they get up for their next action
const one=k=>k=='me'||k==P.k?P:actor(k)||[...cast,...allies].find(c=>c.k==k&&c.lie&&c.ok);
const up_=c=>{c.awake=0;if(c.ok&&c.lie){c.lie=0;c.ok=0}else if(c==P&&P.lie)P.lie=0};
// when something happens away from the player, the camera goes there
let eye=null;const watch_=(a,b)=>{const c=b&&b!=P?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a;eye=chat||a==P||b==P||!P.hide&&Math.abs(c.x-P.x)<W*.32&&c.y-P.y>-H*.3&&c.y-P.y<H*.12?null:[c.x,c.y+H*.08]};
const folk=k=>k=='all'?[...cast,...allies].filter(c=>!c.lie&&!c.wag&&LOOK[c.k]):[one(k)].filter(c=>c);
const aim_=(a,b)=>{face(a,b.x-a.x,b.y-a.y);return Math.atan2(b.y-a.y,b.x-a.x)};
// run now, or as soon as whatever is already playing has finished
const then_=f=>{if(cine.length)cine.push(()=>(f(),1));else f()};
const nearTo=(a,b,d)=>{if(Math.hypot(a.x-b.x,a.y-b.y)<d+5)return;let go=null;cine.push(dt=>{if(!go){const q=beside(b,d,a==P);a.path=null;a.ps=null;go=reach_(a,q.x,q.y,84)}return go(dt)})};
// b reels from a blow that came along the angle u
const feel=(b,u,cut)=>{shake=7;pose(b,'reel',.35,{a:u});tone(130,.22,.16,'triangle',50);if(cut){noise('stab');bleed({x:b.x,y:b.y},9);stain(b.x,b.y,5)}else puff(b.x,b.y-13,'#fff1d8',7)};
function blow(a,b,k){const A=one(a);if(!A)return;let B=b?one(b):null;if(b&&!B){if(!GENERIC.test(b)&&!/man|wom/.test(b))return;B={...npc(b,0,0),...beside(P,24),d:0};cast.push(B)}cine.push(()=>{up_(A);if(B)up_(B);watch_(A,B);return 1});if(B)nearTo(A,B,17);
 cine.push(()=>{const u=B?aim_(A,B):[1.57,-1.57,3.14,0][A.d];if(A==P&&k=='slash')P.blades=1;pose(A,k,.42,{a:u});tone(k=='slash'?700:240,.12,.07,'sawtooth',k=='slash'?260:90);return 1},pause_(.15),()=>{if(B)feel(B,aim_(A,B),k=='slash');return 1},pause_(.3))}
const mark=s=>s.split('x').map(Number);
const onCar=(c,x)=>{c.x=x;c.y=36.5*T;c.z=8;c.d=0;c.on=1};
const uncage_=()=>{const o=objs.find(o=>o.door_);if(!o||o.door_==2)return;o.door_=2;const q=mkc(9,46),z=q.getContext('2d');z.fillStyle='#1c1a20';z.fillRect(0,0,9,46);z.fillStyle='#6a6874';z.fillRect(2,2,2,42);z.fillRect(6,2,1,42);o.c=q;o.x+=26;o.y+=5;setSolid(48,29,2,1,0);flow()};
const serp_=()=>cast.find(c=>c.k=='serp'),trail_=e=>{let p=e;for(const s of e.segs){const q=Math.hypot(p.x-s.x,p.y-s.y);if(q>8){s.x+=(p.x-s.x)*(1-8/q);s.y+=(p.y-s.y)*(1-8/q)}p=s}};
const SCENE={
 // {breach rix}: he puts his boot to the warehouse doors, and they leave the wall
 breach(k){const A=one(k);if(!A)return;const x=23.5*T,y=26.6*T;cine.push(reach_(A,x,y+22,92),()=>{A.d=1;eye=[x,y-46];pose(A,'kick',.5,{a:-1.57});tone(700,.1,.06,'sawtooth',160);return 1},pause_(.2),()=>{objs=objs.filter(o=>!o.door);setSolid(20,26,7,1,0);flow();shake=20;flash=.5;fcol='255,220,170';boom();noise('clang',1.6);
  for(const[i,q]of[-1,1].entries())flyers.push({c:doorLeaf(i),x:x+q*28,y:y-8,z:20,vx:q*(20+Math.random()*16),vy:-150-i*26,vz:120+i*24,rot:0,vr:q*(4.6-i),n:0});for(let i=0;i<26;i++)parts.push({x:x+(Math.random()-.5)*90,y:y-8-Math.random()*26,vx:(Math.random()-.5)*110,vy:-40-Math.random()*120,t:.5+Math.random()*.6,c:any_(['#6d4a32','#8d6444','#8b8b96','#c9c9d4'])});dust(x,y-10,46,56);return 1},pause_(1.7),()=>(eye=null,1))},
 // {blast vane 174x636}: point blank. MidKnight leaves the ground and comes down through somebody's wall
 blast(k,at){const A=one(k),[x,y]=mark(at);if(!A)return;cine.push(()=>{up_(A);P.lie=0;pose(A,'raise',.9,{a:aim_(A,P)});tone(120,.6,.2,'sawtooth',760);return 1},pause_(.55),()=>{const u=aim_(A,P);pose(A,'throw',1.4,{a:u});shake=22;flash=1;fcol='255,240,210';boom();boom();tone(900,.7,.16,'sawtooth',60);for(let i=0;i<7;i++)parts.push({z:1,w:5,x:A.x,y:A.y-12,x2:P.x+Math.cos(u+(i-3)*.14)*60,y2:P.y-12+Math.sin(u+(i-3)*.14)*60,t:.4,c:i%2?'#ffb04a':'#fff1d8'});return 1});
  let t=0,x0,y0;cine.push(dt=>{if(!t){x0=P.x;y0=P.y;P.blades=0;P.ps=null}t+=dt;const q=Math.min(1,t/2.2);P.x=x0+(x-x0)*q;P.y=y0+(y-y0)*q;P.z=Math.sin(q*3.14)*58+8*(1-q);P.rot=-q*9.4;P.d=0;eye=[P.x,P.y-P.z*.5];cam={x:eye[0],y:eye[1]};if(Math.random()<.7)parts.push({x:P.x,y:P.y-P.z-10,vx:0,vy:-10,t:.5,c:Math.random()<.5?GRN:'#b9d0f0'});
   if(q==1){P.z=0;P.rot=null;P.hide=1;shake=26;flash=.8;fcol='255,220,170';boom();noise('stab');noise('scream',.5);holeAt(x,y-4);dust(x,y-14,70,40);for(let i=0;i<40;i++)parts.push({x,y:y-14,vx:(Math.random()-.5)*170,vy:-30-Math.random()*110,t:.5+Math.random()*.8,c:any_(['#8a5a4c','#cdb596','#6d4a32','#574b4a'])});return 1}},pause_(1.5))},
 // {mount kyna scar}: rolls behind her and climbs onto her back. {leap kyna scar}: both feet against the blades, and off again
 mount(a,b){const A=one(a),B=one(b);if(!A||!B)return;cine.push(()=>{up_(A);watch_(A,B);B.d=3;return 1},dt=>hopA(dt),()=>{A.d=3;shake=4;return 1},pause_(.12),dt=>hopB(dt),()=>{A.ride=B;A.d=3;A.ps={k:'hug',a:0,t:tm,T:1e9};pose(B,'bow',1e9);noise('thump_',1.5);return 1},pause_(.4),dt=>stabs(dt));
  const hopA=hop_(A,B.x-17,B.y+3,3,.34),hopB=hop_(A,B.x-3,B.y+1,14,.26,13);let t=0,n=0;const stabs=dt=>{t+=dt;if(t>n*.34){n++;A.ps={k:'slash',a:.5,t:tm,T:.3};B.jit=1;shake=8;noise('stab');bleed({x:B.x-4,y:B.y-8},12);stain(B.x-6,B.y,6)}if(t>.8){B.jit=0;B.claws=1;A.wp='';A.ps={k:'hug',a:0,t:tm,T:1e9};tone(1900,.05,.08,'square');setTimeout(()=>tone(1700,.05,.08,'square'),90);return 1}}},
 leap(a,b){const A=one(a),B=one(b);if(!A||!B)return;let go=null;cine.push(()=>{A.ride=0;A.ps={k:'yield',t:tm,T:.8};B.ps=null;shake=10;noise('stab');tone(90,.3,.2,'triangle',36);bleed({x:B.x,y:B.y-6},16);stain(B.x+4,B.y,8);pose(B,'reel',.5,{a:0});return 1},dt=>(go??=hop_(A,B.x-42,B.y+4,20,.5))(dt),()=>{A.d=3;A.ps=null;puff(A.x,A.y-2,'#c9b8a8',6);return 1},pause_(.4))},
 // {veil on} blinds the screen with dust, {veil off} lets it settle
 veil(on){then_(()=>{veil.to=on=='on'?1:0;if(on=='on'){shake=16;boom();noise('blast',1)}});cine.push(()=>veil.a==veil.to||calm&&(veil.a=veil.to,1),pause_(on=='on'?1.1:.2))},
 // {crown king}: the tin crown comes off his head, bounces, and rolls round the turnip
 crown(k){const c=one(k);if(!c)return;then_(()=>{c.vk='kingb';let t=0,rung=0;const x0=c.x,y0=c.y-36,tx=26*T+124,ty=34.4*T+11,p={y:ty+30,t:0,draw:(cx,cy)=>{let x,y,r;const u=p.t;if(u<.55){const q=u/.55;x=x0+(tx-26-x0)*q;y=y0+(ty-y0)*q*q-Math.sin(q*3.14)*20;r=q*7}else if(u<4.2){const q=(u-.55)/3.65,a=3.14-q*12.6,R=1-q*.35;x=tx+Math.cos(a)*27*R;y=ty+Math.sin(a)*8*R;r=-a*3}else{const q=Math.min(1,(u-4.2)/.9);x=tx+Math.cos(-9.46)*17.5;y=ty+Math.sin(-9.46)*5;r=Math.sin(q*26)*.5*(1-q)}
    g.save();g.translate(x-cx|0,y-cy-4|0);g.rotate(r);for(const[k_,a,b,w,h]of[['#120c1c',-7,-1,14,6],['#120c1c',-7,-6,4,8],['#120c1c',-2,-6,4,8],['#120c1c',3,-6,4,8],['#e8bd4a',-6,0,12,4],['#c9973a',-6,3,12,1],['#e8bd4a',-6,-5,2,6],['#e8bd4a',-1,-5,2,6],['#e8bd4a',4,-5,2,6],['#fff1b0',-5,0,3,1]]){g.fillStyle=k_;g.fillRect(a,b,w,h)}g.restore()}};props.push(p);
    tone(1300,.2,.07,'triangle',900);cine.push(dt=>{p.t+=dt;const n=p.t<.55?0:1+Math.floor((p.t-.55)*3);if(n>rung){rung=n;if(p.t<5)tone(1500-n*50,.12,.035,'triangle',1200)}return p.t>5.2})})},
 // {flee lynx 748x250} and {zip vera 748x250}: the same way out, at the speed of a cat and at the speed of a speedster
 flee(k,at,via,sp=175){const c=actor(k);if(!c)return;const[x,y]=mark(at);let t=0;then_(()=>{c.ps=null;c.pose_='';if(allies.includes(c)){allies=allies.filter(q=>q!=c);cast.push(c)}const v_=via?mark(via):0,p=v_?[...route(v_[0],v_[1],c),...route(x,y,{x:v_[0],y:v_[1]})]:route(x,y,c);if(!p.length){c.dead=1;return}goPath(c,[[c.x,c.y],...p],sp,()=>c.dead=1)});cine.push(dt=>{t+=dt;if(c.fast&&c.path){for(let i=0;i<3;i++)parts.push({x:c.x+(Math.random()-.5)*8,y:c.y-4-Math.random()*20,vx:0,vy:-4,t:.7+Math.random()*.9,c:powC(kin(c))})}return c.dead||!c.path||t>4});if(!c.fast)return},
 zip(k,at,via){const c=actor(k);if(!c)return;then_(()=>{c.glow=1;aim_(c,{x:mark(at)[0],y:mark(at)[1]});pose(c,'bow',.3)});cine.push(pause_(.35),()=>{c.fast=1;wake.on=1;shake=6;puff(c.x,c.y-4,powC(kin(c)),16);noise('blast',.5);tone(260,.5,.14,'sawtooth',1500);return 1});SCENE.flee(k,at,via,400);cine.push(pause_(.5))},
 // {emerge mara 236x112 236x140}: a pink light under the sea, then her head, her shoulders, and the man she carries
 emerge(k,a,b){const c=one(k),[x,y]=mark(a),[u,v]=mark(b);if(!c)return;then_(()=>{c.x=x;c.y=y;c.d=0;c.sink=1;c.glow=1;eye=[x,y+H*.06]});let t=0,n=0;cine.push(dt=>{t+=dt;const q=t<1.7?0:Math.min(1,(t-1.7)/2.2),r=Math.max(0,Math.min(1,(t-3.5)/2));if(t>1.7&&!n){n=1;noise('splash',1.6);for(let i=0;i<34;i++)parts.push({x:c.x+(Math.random()-.5)*30,y:c.y-4,vx:(Math.random()-.5)*60,vy:-40-Math.random()*70,t:.5+Math.random()*.5,c:any_(WET)})}c.sink=Math.max(0,1-q*.62-r*.38);c.x=x+(u-x)*r;c.y=y+(v-y)*r;c.f=r>0&&r<1?(t*6)%4:0;if(q>0&&Math.random()<dt*26)parts.push({x:c.x+(Math.random()-.5)*20,y:c.y-6-Math.random()*22,vx:0,vy:34,t:.5,c:any_(WET)});if(r>=1){c.sink=0;c.f=0;return 1}},pause_(.5))},
 // {outof 912x203}: out of the dark mouth of the cave, one after another
 outof(a){const[x,y]=mark(a),to=['912x246','886x258','938x258'],l=[P,...cast.filter(c=>/^(vera|tho)$/.test(c.k))];then_(()=>{for(const c of l){c.x=x;c.y=y;c.murk=1;c.d=0}P.hide=0;eye=[x,y+36]});l.forEach((c,i)=>{let t=-i*.75;const[u,v]=mark(to[i]);const f=dt=>{t+=dt;if(t<0)return;const q=Math.min(1,t/.9),r=Math.max(0,Math.min(1,(t-.7)/1.1));c.murk=1-q;c.x=x+(u-x)*r;c.y=y+14*q+(v-y-14)*r;c.f=(t*7)%4;if(r==1){c.f=0;c.murk=0;return 1}};l[i].f_=f});const run=l.map(c=>c.f_);cine.push(dt=>{for(let i=0;i<run.length;i++)if(run[i]&&run[i](dt))run[i]=0;return run.every(f=>!f)},()=>{eye=null;return 1},pause_(.3))},
 // {trek 720x300}: all three set off together
 trek(at){const[x,y]=mark(at),l=[P,...cast.filter(c=>/^(vera|tho)$/.test(c.k))];let w=null;cine.push(dt=>{w??=l.map((c,i)=>({c,p:route(x-i*18,y+(i%2)*12,c),i:1}));let n=0;for(const o of w){const q=o.p[o.i];if(!q){n++;o.c.f=0;continue}if(walk(o.c,q[0],q[1],62,dt))o.i++}return n==w.length})},
 // {see 480x330} turns the camera, {see off} turns it back. {walk hj to from} brings somebody in at a careful walk
 see(at){then_(()=>{eye=at=='off'?null:mark(at)});cine.push(pause_(at=='off'?.6:.9))},
 walk(k,at,from){if(actor(k))return;const[x,y]=mark(at),[u,v]=mark(from),c={...npc(k,0,0),x:u,y:v};cast.push(c);goPath(c,route(x,y,{x:u,y:v}),52);cine.push(()=>!c.path&&(face(c,-1,0),1))},
 // vines round a broken leg; vines for a house
 brace(k){const c=one(k);if(c)then_(()=>{c.brace=1;c.pose_='sit';for(let i=0;i<20;i++)parts.push({x:c.x+(Math.random()-.5)*20,y:c.y,vx:0,vy:-20-Math.random()*20,t:.6,c:i%2?'#5a9a50':'#ffe640'});tone(140,.6,.1,'triangle',320)})},
 hut(){then_(()=>{hut(tm);shake=3;tone(90,2.4,.1,'sawtooth',240);Snd.ac&&st.snd&&Snd.amb('creak',1.4)});let t=0;cine.push(dt=>{t+=dt;if(Math.random()<dt*7)noise('thump_',.5);return t>3.6})},
 gap(){then_(()=>{pose(P,'slash',.3,{a:.4});P.blades=1;noise('stab');shake=6});cine.push(pause_(.22),()=>{pose(P,'slash',.3,{a:-.6});noise('stab');if(hut_){hut_.cut=1;for(let i=0;i<34;i++)parts.push({x:hut_.x+22+(Math.random()-.5)*24,y:hut_.y+4-Math.random()*14,vx:20+Math.random()*70,vy:-20-Math.random()*50,t:.7,c:i%2?'#3d7a48':'#5a9a50'})}return 1},pause_(.25))},
 vault(k,at){const c=one(k),[x,y]=mark(at);let go=null;cine.push(dt=>(go??=hop_(c,x,y,26,.62))(dt),()=>{c.z=0;shake=6;puff(c.x,c.y-2,'#c9b8a8',12);noise('thump_',1.4);return 1},pause_(.3))},
 // the mushrooms take him: the picture rolls, something breathes in, and he goes down
 faint(){then_(()=>{if(!calm)ripTo=1;for(const d of[0,1100,2100])setTimeout(()=>Snd.ac&&st.snd&&Snd.amb('whoosh',2.2),d);tone(520,3.2,.05,'sine',90);tone(780,3.4,.035,'sine',130)});cine.push(pause_(1.5),()=>{SCENE.down('me');return 1},pause_(1.7))},
 // Jon and the blades. {laid jon} is eased off them, {die jon} is the end of him
 impale(k){const c=one(k);if(!c)return;let go=null;cine.push(()=>{up_(c);c.ps=null;aim_(c,P);pose(c,'raise',.5);return 1},pause_(.35),dt=>{go??=hop_(c,P.x+2,P.y+8,20,.4,1);if(!go(dt))return;c.rot=1.35;c.stuck=1;shake=12;noise('stab');bleed({x:c.x,y:c.y-10},22);stain(P.x,P.y,9);stain(P.x+8,P.y+2,6);tone(80,.5,.2,'triangle',36);return 1},pause_(1.5))},
 laid(k){const c=one(k);if(c)then_(()=>{c.rot=null;c.stuck=0;c.z=0;c.x=P.x+15;c.y=P.y+3;c.lie=1;c.ok=1;c.awake=1;c.t0=tm-9;P.blades=0;stain(c.x-6,c.y,8)})},
 die(k){then_(()=>{const c=cast.find(c=>c.k==k);if(c){c.lie=1;c.ok=0;c.xx=1;grief=1;tone(200,1.2,.08,'sine',60)}})},
 // {dissolve kor tho}: he walks to the body, opens what is left of his mouth, and there is no body
 dissolve(a,b){const A=one(a),C=cast.find(c=>c.k==b&&c.lie)||bodies.find(c=>c.k==b);if(!A||!C)return;let t=0;const s=A.x<C.x?-1:1;cine.push(dt=>go(dt),()=>{eye=[C.x,C.y+H*.06];face(A,C.x-A.x,C.y-A.y);pose(A,'bow',3.4);tone(70,2.6,.14,'sawtooth',44);return 1},pause_(.4),dt=>{t+=dt;const x0=A.x-s*5,y0=A.y-21;for(let i=0;i<3;i++){const q=Math.random();if(t<2.1)parts.push({z:1,w:3,x:x0,y:y0,x2:C.x+(Math.random()-.5)*20,y2:C.y-2,t:.07,c:q<.5?'#0c0a10':q<.85?'#1c1a20':'#4a5a2a'});parts.push({x:C.x+(Math.random()-.5)*30,y:C.y-Math.random()*6,vx:(Math.random()-.5)*8,vy:-14-Math.random()*22,t:.5+Math.random()*.8,c:q<.4?'#d8d4cc':q<.7?'#0c0a10':'#8a9a6a'})}if(Math.random()<dt*14)tone(50+Math.random()*90,.12,.1,'sawtooth',40);if(!C.hs&&(C.hs=1)&&Snd.ac&&st.snd)Snd.amb('steam',2.4);C.melt=Math.min(1,t/2.3);return t>2.5},()=>{cast=cast.filter(c=>c!=C);bodies=bodies.filter(c=>c!=C);for(let i=0;i<46;i++){const u=Math.random()*6.28,d=Math.sqrt(Math.random());B.fillStyle=i%3?'#0c0a10':'#1c1820';B.fillRect(C.x+Math.cos(u)*d*17-3|0,C.y-3+Math.sin(u)*d*7|0,7,3)}return 1},pause_(.5),()=>(eye=null,1));let f=null;const go=dt=>{f??=reach_(A,C.x+s*19,C.y+2,62);return f(dt)}},
 // the noise of the fight next door, and a street that thinks it has won
 cut(){vista.cut=vista.t;cine.push(pause_(calm?1:4.4))},
 din(v){din=+v/10||0;if(!din)cast=cast.filter(c=>!c.vs)},cheers(){cheerT=7},
 panic(){vista.cry=1;vista.hush=1;quakeT=2;shake=14;tone(44,2.4,.3,'sawtooth',26)},
 slide(){cine.push(dt=>{vista.sl=Math.min(1,(vista.sl||0)+dt/(calm?5:11));shake=Math.max(shake,3.5*(1-vista.sl)+.3);if(Math.random()<dt*5)tone(34+Math.random()*26,.5,.16,'sawtooth',22);if(vista.sl>.96&&vista.cry){vista.cry=0;noise('scream',.9);shake=0}return vista.sl==1},pause_(2.6))},
 // the ground, the light and the air: {quake}, {flare r} and {flare off}, {fog on} and {fog off}, {eyes}, {wall 17x22 5x2}, {open}
 quake(){quakeT=1.7;shake=18;boom();tone(48,1.2,.28,'sawtooth',26);if(!vista)dust(P.x,P.y,50,150)},
 crash(){quakeT=1.1;shake=22;flash=1;fcol='255,190,120';boom();tone(60,.8,.3,'sawtooth',22);noise('stab');if(vista)vista.hit=vista.t},
 flare(c){if(c=='off'){flare=null;return}flare={c,t:0};cine.push(pause_(1.6));shake=6;tone(300,1.2,.12,'sawtooth',1500);boom()},
 fog(on){then_(()=>{if(!P.hide)eye=null});cine.push(pause_(on=='on'?2.1:1.3));fogTo=on=='on'?1:0;if(on!='on')fogEyes=0;tone(on=='on'?90:200,1.6,.09,'sawtooth',on=='on'?40:90)},eyes(at){then_(()=>{fogEyes=mark(at)});cine.push(pause_(1.6));tone(70,.8,.1,'sawtooth',50)},
 wall(at,wh,k){const[x,y]=mark(at),[w,h]=mark(wh);then_(()=>{const c=one(k||'dar');if(c)pose(c,'raise',1.4);eye=Math.hypot(x*T-P.x,y*T-P.y)>W*.3?[(x+w/2)*T,(y+h/2)*T]:null;crag(x,y,w,h,tm);flow();quakeT=1;shake=14;boom();dust((x+w/2)*T,(y+h/2)*T,50,w*T*.6)});cine.push(pause_(1.1))},
 open(at,wh){then_(()=>{const[x,y]=mark(at),[w,h]=mark(wh);uncrag(x,y,w,h);flow();shake=9;boom();dust((x+w/2)*T,(y+h/2)*T,40,w*T*.5)})},
 // the colour of somebody's aura changes, on them and in their picture
 aura(k,c,t){then_(()=>{AURA[k]=c;HALO[k]=AC[c];for(const q of[...cast,...allies,...(chat?[chat]:[])])if(q.k==k){q.au=c;q.glow=1}flash=.6;fcol={v:'190,110,255',y:'255,230,90',o:'255,150,50',r:'255,70,80'}[c]||'255,255,255';shake=+t||5;for(const q of[...cast,...allies])if(q.k==k)for(let i=0;i<26;i++){const u=Math.random()*6.28;parts.push({x:q.x+Math.cos(u)*9,y:q.y-12+Math.sin(u)*14,vx:Math.cos(u)*40,vy:-20-Math.random()*60,t:.5+Math.random()*.4,c:powC(c)})}tone(180,1,.12,'triangle',620)})},
 // somebody being carried is laid down: {lay ajax 624x490}
 lay(k,at,g_){const a=one(k);if(a)a.sink=0;if(!a?.load)return;const[x,y]=mark(at),w=a.load;cine.push(reach_(a,x-16,y+6,46),pause_(.5),()=>{a.load=0;pose(a,'reach',1.2,{a:0});cast=cast.filter(c=>c.k!=w);cast.push({...npc(w,0,0),x,y,lie:1,flat:1,...(g_?{ok:1}:{z:14,xx:1})});tone(90,.3,.1,'triangle',50);return 1},pause_(.6))},
 // {pop fel 146x650} is simply there, {gone gold} simply is not, {swap reb3 jon} takes the hood off, {body lynn 122x656} lies there
 pop(k,at){then_(()=>{const[x,y]=mark(at);cast=cast.filter(c=>c.k!=k||c.lie);const c={...npc(k,0,0),x,y};cast.push(c);face(c,P.x-x,P.y-y);puff(x,y-12,k=='gold'?'#ffe9a0':'#8a8290',10)})},
 gone(k){then_(()=>{for(const c of cast)if(c.k==k)puff(c.x,c.y-12,'#ffe9a0',26);cast=cast.filter(c=>c.k!=k)})},
 swap(a,b){then_(()=>{for(const c of cast)if(c.k==a&&!c.gone){cast.push({...npc(b,0,0),x:c.x,y:c.y,d:c.d});c.gone=1;break}cast=cast.filter(c=>!(c.k==a&&c.gone));shake=4})},
 body(k,at){then_(()=>{const[x,y]=mark(at);P.load=0;if(act_)act_.carry=0;cast=cast.filter(c=>c.k!=k);cast.push({...npc(k,0,0),x,y,lie:1,xx:1})})},
 // the fighting in the street stops. {lift ajax scar}: he picks her up
 truce(){for(const c of cast){c.vs=0;c.ps=null}},
 lift(a,b){const A=one(a),B=[...cast].find(c=>c.k==b);if(!A||!B)return;cine.push(reach_(A,B.x,B.y+4,50),()=>{pose(A,'reach',.8,{a:1.57});return 1},pause_(.7),()=>{A.load=b;cast=cast.filter(c=>c!=B);A.ps=null;return 1},pause_(.4))},
 eye(k){const c=one(k)||cast.find(c=>c.k==k);if(c)then_(()=>{eye=[c.x,c.y+H*.08]})},
 drop(k){const a=one(k);if(a)then_(()=>{a.z=26;let t=0;cine.push(dt=>{t+=dt;a.z=Math.max(0,26*(1-(t/.35)**2));if(!a.z){puff(a.x,a.y-2,'#c9b8a8',7);tone(120,.15,.1,'triangle',60);return 1}})})},
 look(k){look=LOOKS[k]||null},burst(k){const f=()=>(GORE.burst(k),1);cine.length?cine.push(f):f()},
 // ---- people doing things. a and b are figures, me is the player, all is everyone in sight
 ...Object.fromEntries(Object.entries({salute:2.6,kneel:1e9,sit:1e9,bow:4,cheer:2.4,wave:1.6,cry:5,laugh:2.2,raise:2.2,yield:3,work:2,guard:3}).map(([n,T])=>[n,k=>then_(()=>{for(const c of folk(k)){up_(c);pose(c,n,T);if(k!='all')watch_(c);if(n=='salute')noise('thump_');if(n=='raise'){c.au_=0;tone(160,.7,.07,'sawtooth',520)}}})])),
 // {wear jol jolp}: a change of clothes. {ice reb}, {thaw reb}, {drown cre}, {air cre}, {bind cry}
 wear(k,v){const f=()=>{for(const c of[...cast,...allies,...(chat?[chat]:[])])if(c.k==k){c.vk=v=='off'?undefined:v;c.wp=v=='off'?undefined:''}};cast.some(c=>c.k==k&&c.path)?f():then_(f)},
 ice(k){SCENE.stat_(k,'ice',1,['#a8dcff','#ffffff'],'clang')},thaw(k){SCENE.stat_(k,'ice',0,['#a8dcff','#ffffff'],'stab')},drown(k){SCENE.stat_(k,'orb',1,WET,'splash')},air(k){SCENE.stat_(k,'orb',0,WET,'splash')},bind(k){SCENE.stat_(k,'bound',1,['#aeb6c6','#ffffff'],'clang')},
 stat_(k,f,v,C,n){const c=one(k);if(c)then_(()=>{c[f]=v;shake=6;noise(n);for(let i=0;i<18;i++)parts.push({x:c.x+(Math.random()-.5)*20,y:c.y-Math.random()*28,vx:(Math.random()-.5)*50,vy:-20-Math.random()*30,t:.5,c:any_(C)})})},
 // {frost 18x3 4x1}: a sheet of ice climbs over a doorway. {break 18x3 4x1} brings it down
 frost(at,wh){const[x,y]=mark(at),[w,h]=mark(wh);then_(()=>{for(let i=0;i<w*2;i++){const q=mkc(12,34),z=q.getContext('2d');for(let j=0;j<32;j++){const v=Math.max(2,(1-j/36)*11|0);z.fillStyle='#4a86a8';z.fillRect(6-(v>>1)-1,33-j,v+2,1);z.fillStyle=j%5?'#a8dcff':'#d8f2ff';z.fillRect(6-(v>>1),33-j,v,1);z.fillStyle='#fff';z.fillRect(6-(v>>1),33-j,1,1)}objs.push({x:(x+i*.5)*T,y:(y+h)*T+i%2,c:q,frost:1})}setSolid(x,y,w,h);shake=8;noise('clang',1.4);tone(1800,.6,.06,'triangle',400);dust((x+w/2)*T,(y+h)*T,20,w*T/2)});cine.push(pause_(.8))},
 break(at,wh){const[x,y]=mark(at),[w,h]=mark(wh);then_(()=>{objs=objs.filter(o=>!o.frost);setSolid(x,y,w,h,0);shake=16;boom();noise('stab');for(let i=0;i<50;i++)parts.push({x:(x+Math.random()*w)*T,y:(y+h)*T-Math.random()*30,vx:(Math.random()-.5)*120,vy:-20-Math.random()*80,t:.5+Math.random()*.6,c:i%2?'#a8dcff':'#ffffff'})});cine.push(pause_(.6))},
 // {clash arc hel 5}: two people fight in front of you, blow for blow, each with what they really have
 clash(a,b,n=4){const A=one(a),B=one(b);if(!A||!B)return;n=calm?2:+n;const mid=()=>eye=[(A.x+B.x)/2,(A.y+B.y)/2+H*.06],spd=c=>SWIFT.test(c.k)||FAST[c.k]?330:c.big>1?150:200;let t0=0;cine.push(()=>{for(const c of[A,B]){up_(c);c.glow=1;c.path=null}mid();return 1});
  const home=[[A.x,A.y],[B.x,B.y]];
  for(let i=0;i<n;i++){const X=i%2?B:A,Y=i%2?A:B,far=POWER[X.k]&&i%3!=1,s=()=>X.x<Y.x?-1:1;let go=null,go2=null;
   if(far){cine.push(dt=>{if(!go){const q=Math.max(34,Math.min(78,Math.abs(X.x-Y.x)))*s();let x=Y.x+(Math.abs(q)<54?64*s():q);if(!free(x,X.y))x=X.x;X.fast=SWIFT.test(X.k);go=reach_(X,x,X.y,spd(X))}mid();if(X.fast)wakeOf(X);return go(dt)},()=>{X.fast=0;const u=aim_(X,Y);aim_(Y,X);pose(X,/^(tri|cre|cuda)$/.test(X.k)&&i%2?'aim':'throw',.5,{a:u,gun:1});return 1},pause_(.14),()=>{const u=aim_(X,Y),f=powOf(X);cast_(X,Y,u,4,.4);noise(f=='water'?'splash':/zap|dark/.test(f)?'zap':'thump_',.8);if(i<n-1&&i%2==0){pose(Y,'guard',.45);puff(Y.x+s()*8,Y.y-13,powC(kin(X)),8);shake=5;tone(300,.2,.09,'sawtooth',80)}else feel(Y,u);return 1},pause_(.34))}
   else{cine.push(dt=>{if(!go){X.fast=SWIFT.test(X.k);go=reach_(X,Y.x+20*s(),Y.y,spd(X))}mid();if(X.fast)wakeOf(X);return go(dt)},()=>{X.fast=0;const u=aim_(X,Y);aim_(Y,X);pose(X,wpn(X)&&wpn(X)!='gun'?'slash':'punch',.34,{a:u});if(i<n-1)pose(Y,'guard',.34);noise('clang',.9);shake=6;for(let j=0;j<8;j++)parts.push({x:(X.x+Y.x)/2,y:X.y-14,vx:(Math.random()-.5)*120,vy:-Math.random()*80,t:.3,c:j%2?'#fff1b0':powC(kin(X))});return 1},pause_(.2),()=>{const u=aim_(Y,X);pose(Y,wpn(Y)&&wpn(Y)!='gun'?'slash':'punch',.34,{a:u});noise('clang',.7);if(i<n-1){X.x+=(X.x<Y.x?-5:5);shake=5}else feel(X,u,1);return 1},pause_(.26))}
   if(i<n-1)cine.push(dt=>{if(!go2){const[x,y]=home[i%2];go2=reach_(X,X.x+(x-X.x)*.6,X.y+(y-X.y)*.6,spd(X))}mid();return go2(dt)})}
  cine.push(()=>(mid(),1),pause_(.15))},
 // {finish sto gar}: the blow that ends it. {hurl tri darek}: they leave the ground and land away from whoever did it
 finish(a,b){const A=one(a),B=one(b);if(!A||!B)return;nearTo(A,B,20);cine.push(()=>{A.glow=1;eye=[(A.x+B.x)/2,B.y+H*.06];pose(A,wpn(A)&&wpn(A)!='gun'?'slash':'punch',.45,{a:aim_(A,B)});return 1},pause_(.16),()=>{shake=16;flash=.7;fcol='255,240,220';boom();noise('stab',1.2);for(let i=0;i<24;i++)parts.push({x:B.x,y:B.y-13,vx:(Math.random()-.5)*160,vy:-20-Math.random()*90,t:.5,c:powC(kin(A))});B.ps=null;B.lie=1;B.ok=1;B.t0=tm;B.glow=0;B.orb=0;watch_(A,B);return 1},pause_(.7))},
 hurl(a,b){const A=one(a),B=one(b);if(!A||!B)return;let t=0,x0,y0,x,y;cine.push(()=>{A.glow=1;const u=aim_(A,B);pose(A,POWER[A.k]?'throw':'punch',.5,{a:u});cast_(A,B,u,6,.4);return 1},pause_(.2),dt=>{if(!t){x0=B.x;y0=B.y;const u=Math.atan2(B.y-A.y,B.x-A.x);let d=0;while(d<74&&free(x0+Math.cos(u)*(d+3),y0+Math.sin(u)*(d+3)))d+=3;x=x0+Math.cos(u)*d;y=y0+Math.sin(u)*d;shake=14;flash=.5;fcol='255,240,220';boom();B.ps=null}t+=dt;const q=Math.min(1,t/.55);B.x=x0+(x-x0)*q;B.y=y0+(y-y0)*q;B.z=Math.sin(q*3.14)*24;B.rot=-q*6.28;eye=[(A.x+B.x)/2,B.y+H*.06];if(q==1){B.z=0;B.rot=null;B.lie=1;B.ok=1;B.awake=1;B.t0=tm-9;shake=9;dust(B.x,B.y,18,14);noise('thump_',1.4);return 1}},pause_(.45))},
 // {serp 42x22}: the lindworm comes down out of the fog. {grab jol}, {bite vera}, {loose jol}, {away 56x20}
 serp(at){const[x,y]=mark(at),X=x*T+26,Y=y*T;let t=0,e=null;cine.push(dt=>{if(!e){cast=cast.filter(c=>c.k!='serp');e={k:'serp',worm:1,d:0,f:0,t0:tm,x:X+150,y:Y-150,segs:Array.from({length:13},(_,i)=>({x:X+150+i*7,y:Y-150-i*7}))};cast.push(e);eye=[X,Y];tone(70,1,.2,'sawtooth',40)}t+=dt;const q=Math.min(1,t/.5);e.x=X+150*(1-q);e.y=Y-150*(1-q);trail_(e);if(q==1){shake=20;boom();dust(X,Y,40,30);return 1}},pause_(.4))},
 grab(k){const c=one(k);if(!c)return;let t=0;cine.push(()=>{const e=serp_();if(e){e.s='wind';e.x=c.x+15;e.y=c.y-6;trail_(e)}c.jit=1;shake=9;noise('scream',.9);return 1},dt=>{t+=dt;c.z=Math.min(16,t*40);return t>.8},()=>{const e=serp_();if(e)e.s='go';return 1})},
 bite(k){const A=one(k);if(!A)return;nearTo(A,serp_()||A,30);cine.push(()=>{const e=serp_();A.glow=1;if(!e)return 1;pose(A,'slash',.4,{a:aim_(A,e)});e.fl=1;shake=8;noise('stab');for(let i=0;i<14;i++)parts.push({x:e.x-8,y:e.y,vx:(Math.random()-.5)*90,vy:-10-Math.random()*60,t:.6,c:BLACK[i%3]});return 1},pause_(.16),()=>{const e=serp_();if(e)e.fl=0;return 1},pause_(.25))},
 loose(k){const c=one(k);if(!c)return;let t=0;cine.push(()=>{const e=serp_();if(e){e.x+=30;e.y-=10;trail_(e)}c.jit=0;return 1},dt=>{t+=dt;c.z=Math.max(0,(c.z||0)-dt*70);if(c.z)return;c.lie=1;c.ok=1;c.awake=1;c.t0=tm-9;shake=6;noise('thump_');return 1},pause_(.4))},
 away(at){const[x,y]=mark(at);cine.push(dt=>{const e=serp_();if(!e)return 1;eye=[e.x,e.y];const n=walk(e,x*T,y*T,300,dt);trail_(e);shake=Math.max(shake,4);if(n){cast=cast.filter(c=>c!=e);return 1}},pause_(.5))},
 // {toss 704x312}: MidKnight is thrown at the thing's head, both blades first
 toss(at){const[x,y]=mark(at);let go=null,X=0,Y=0;cine.push(()=>{const e=serp_();X=e?e.x:x;Y=e?e.y+4:y;P.blades=1;eye=[X,Y];tone(220,.4,.12,'sawtooth',700);return 1},dt=>(go??=hop_(P,X,Y,38,.55))(dt),()=>{const e=serp_();if(e)e.fl=1;shake=22;flash=.7;fcol='60,255,130';boom();noise('stab',1.5);pose(P,'slash',.5,{a:1.5});return 1},pause_(.2),()=>{const e=serp_();if(e)e.fl=0;return 1},pause_(.5));cine.push(()=>{go=null;return 1},dt=>(go??=hop_(P,X-52,Y+18,20,.4,1))(dt),()=>{P.blades=0;shake=6;return 1})},
 // {miss hav me}: a blast that goes past, and takes the wall instead
 miss(a,b){const A=one(a),B=one(b);if(!A||!B)return;cine.push(()=>{up_(A);A.glow=1;pose(A,'raise',.5);tone(120,.5,.2,'sawtooth',700);return 1},pause_(.5),()=>{const q={x:B.x+17,y:B.y+34};pose(A,'throw',.6,{a:aim_(A,B)});cast_(A,q,aim_(A,q),7,.4);shake=20;flash=.8;fcol='255,70,80';boom();dust(q.x,q.y,24,26);holeAt(q.x,q.y);return 1},pause_(.9))},
 // {depart}: the train pulls out with everybody who is standing at its doors
 depart(){let t=0,l=null;cine.push(dt=>{l??=cast.filter(c=>/^(sha|vera|jol|ajax|darek|sab|sto|cry)$/.test(c.k)&&!c.lie);t+=dt;const v=Math.min(150,t*t*11)*dt;for(const o of objs)if(o.car==1)o.x+=v;for(const c of l)c.x+=v;if(!P.hide){P.x+=v;if(t>3)P.hide=1}const S=l.find(c=>c.k=='sha');if(S&&(S.rch=(S.rch||0)-dt)<0){S.rch=.5;pose(S,'reach',.6,{a:3.14})}if(Math.random()<dt*6){noise('thump_',.5);shake=Math.max(shake,3)}if(Math.random()<dt*20&&objs.some(o=>o.car==1)){const o=objs.find(o=>o.car==1);parts.push({x:o.x+Math.random()*300,y:o.y-3,vx:-50,vy:-10,t:.4,c:'#ffe9a0'})}if(t>(calm?2:5.4)){objs=objs.filter(o=>o.car!=1);cast=cast.filter(c=>!l.includes(c));return 1}})},
 // {board darek 316}: up into the open door of the car that is there
 board(k,x){const c=one(k);if(!c)return;const X=+x;cine.push(reach_(c,X,33.5*T,96),()=>{onCar(c,X);noise('thump_',.6);return 1})},
 // {swarm mik 7}: they come at him from every side, and he goes through them
 swarm(k,n=6){const c=one(k);if(!c)return;for(let i=0;i<+n;i++){const u=i*2.1+.6,far=i%3==2;let e=null;cine.push(()=>{const K=any_(REBS),x=c.x+Math.cos(u)*110,y=Math.max(28.4*T,Math.min(33.4*T,c.y+Math.sin(u)*50));e={...npc(K,0,0),x,y};cast.push(e);c.glow=1;eye=[c.x,c.y+H*.06];return 1},dt=>{const q=far?64:18;return walk(e,c.x+Math.cos(u)*q,c.y+Math.sin(u)*q*.4,300,dt)},()=>{const a=aim_(c,e);aim_(e,c);pose(c,far?'throw':'slash',.34,{a});if(far)cast_(c,e,a,4,.26);noise(far?'thump_':'stab',.8);shake=6;return 1},pause_(.13),()=>{bleed(e,9);bodies.push(fall(e,1));cast=cast.filter(q=>q!=e);return 1},pause_(.08))}},
 // {uncage}: the chain melts, and the door swings. {unmake cry}: a palm, a green light, and no head. {haul darek}: MidKnight goes over his shoulder
 uncage(){then_(()=>{uncage_();shake=5;noise('clang',.8);tone(300,.7,.06,'sawtooth',520);for(let i=0;i<16;i++)parts.push({x:48.6*T+(Math.random()-.5)*8,y:29*T,vx:(Math.random()-.5)*30,vy:20+Math.random()*30,t:.6,c:i%2?'#ffe640':'#ff8a2a'})});cine.push(pause_(.7))},
 unmake(k){const c=one(k);if(!c)return;then_(()=>{eye=null;flash=1;fcol='60,255,130';shake=14;boom();for(let i=0;i<60;i++)parts.push({x:c.x,y:c.y-22,vx:(Math.random()-.5)*150,vy:(Math.random()-.7)*120,t:.6+Math.random()*1.3,c:i%4?GRN:'#a81620'});up_(c);GORE.kill(k,'head')});cine.push(pause_(1.6))},
 haul(k){const a=one(k);if(!a)return;cine.push(reach_(a,P.x+5,P.y+2,60),()=>{P.hide=1;a.load='mid';shake=5;noise('thump_');return 1},pause_(.6))},
 // {beat 4}: nothing is said for that many tenths of a second times five
 beat(n){cine.push(pause_(calm?.2:+n/2))},
 // blows: a walks up to b, and b feels it
 hit(a,b){blow(a,b,'punch')},kick(a,b){blow(a,b,'kick')},slash(a,b){blow(a,b,'slash')},
 // from a distance: a bolt in a's own colour, or a shot
 bolt(a,b){const A=one(a),B=one(b);if(!A||!B)return;then_(()=>{up_(A);watch_(A,B);const u=aim_(A,B);pose(A,wpn(A)=='gun'?'aim':'throw',.5,{a:u});tone(300,.3,.1,'sawtooth',70)});cine.push(pause_(.16),()=>{cast_(A,B,aim_(A,B),4,.34);if(POWER[A.k]=='water')noise('splash',1.2);feel(B,aim_(A,B));return 1},pause_(.25))},
 aim(a,b){const A=one(a);if(A)then_(()=>pose(A,'aim',2.6,{a:aim_(A,one(b)||P)}))},
 point(a,b){const A=one(a);if(A)then_(()=>pose(A,'point',2,{a:aim_(A,one(b)||P)}))},
 // hands: reach out to somebody, hand something over, put both arms around them
 reach(a,b){const A=one(a),B=one(b);if(!A||!B)return;nearTo(A,B,15);then_(()=>pose(A,'reach',2.4,{a:aim_(A,B)}))},
 give(a,b){const A=one(a),B=one(b);if(!A||!B)return;nearTo(A,B,18);then_(()=>{pose(A,'reach',1.6,{a:aim_(A,B)});pose(B,'reach',1.6,{a:aim_(B,A)});tone(520,.1,.04,'triangle',780)})},
 hug(a,b){const A=one(a),B=one(b);if(!A||!B)return;nearTo(A,B,11);then_(()=>{pose(A,'hug',1.8,{a:aim_(A,B)});if(b!='me')pose(B,'hug',1.8,{a:aim_(B,A),up:1})})},
 near(a,b){const A=one(a),B=one(b)||cast.find(c=>c.k==b&&c.lie);if(A&&B)nearTo(A,B,20)},turn(a,b){const A=one(a),B=one(b);if(A&&B)then_(()=>aim_(A,B))},
 // off their feet, and back on them
 down(k){const c=one(k);if(c)then_(()=>{shake=5;tone(90,.25,.12,'triangle',40);puff(c.x,c.y-2,'#c9b8a8',7);if(c==P)P.lie=tm;else{c.lie=1;c.t0=tm;c.ok=1;watch_(c)}});if(cine.length)cine.push(pause_(.45))},
  // off their feet with their eyes open
 trip(k){SCENE.down(k);then_(()=>{const c=one(k);if(c)c.awake=1})},
 rise(k){then_(()=>{const c=one(k);if(c){up_(c);c.pose_='';if(c.brace){c.brace=0;for(let i=0;i<14;i++)parts.push({x:c.x+(Math.random()-.5)*14,y:c.y-4,vx:(Math.random()-.5)*20,vy:-8,t:.8,c:'#6a7a4a'})}if(c==P)P.ps=null;puff(c.x,c.y-4,'#c9b8a8',5)}});if(cine.length)cine.push(pause_(.35))},
 go(k){const c=actor(k);if(!c)return;then_(()=>{c.ps=null;if(allies.includes(c)){allies=allies.filter(q=>q!=c);cast.push(c)}leave(c,88)})},spit(k){const c=one(k);if(c)then_(()=>{pose(c,'bow',.7);for(let i=0;i<8;i++)parts.push({x:c.x+4,y:c.y-15,vx:20+Math.random()*25,vy:-6,t:.4,c:'#a81620'})})},
 mood(k){grief=k=='grief'},
 // marks are written in pixels on the map: {come reb 430x362}, {to me 490x370}
 come(k,at,from){if(actor(k))return;const[x,y]=at?at.split('x').map(Number):[],q=at?{x,y}:beside(P,30),c={...npc(k,0,0),x:q.x,y:q.y};cast.push(c);if(from){const[u,v]=from.split('x').map(Number);goPath(c,route(c.x,c.y,{x:u,y:v}),96)}else enter(c,120);cine.push(()=>!c.path&&(face(c,P.x-c.x,P.y-c.y),1))},
 to(k,at){const a=k=='me'?P:actor(k),[x,y]=at.split('x').map(Number);if(a)cine.push(reach_(a,x,y,56),()=>(a.d=0,1))},
 glow(k){const a=actor(k);if(a){a.glow=1;a.jit=1;shake=4;tone(140,.8,.1,'sawtooth',70)}},
 blades(){P.blades=1;flash=.5;fcol='24,170,90';tone(180,.5,.08,'sawtooth',700)},up(){P.lie=P.awake=0;puff(P.x,P.y-6,'#c9b8a8',6)},
 calm(k){const a=actor(k);if(a)a.glow=a.jit=0},
 // the spear goes in, stays in, and comes out. who falls dies where they stood
 stab(k,v){const b=actor(v);if(!b)return;let a=actor(k);const q=beside(b,27);
  if(!a){a={...npc(k,0,0),x:q.x,y:q.y};cast.push(a);enter(a,150);cine.push(()=>!a.path)}else cine.push(reach_(a,q.x,q.y,58));
  let s=null,hit_=0;cine.push(dt=>{if(!s){b.path=null;face(a,b.x-a.x,b.y-a.y);s=a.st={t:0,a:Math.atan2(b.y-a.y,b.x-a.x),hold:v=='ela'?1.7:1.05};if(v=='ela')face(b,a.x-b.x,a.y-b.y)}s.t+=dt;
   if(s.t>.36&&!hit_){hit_=1;s.wet=1;b.jit=1;shake=9;noise('stab');if(v=='ela')noise('scream',.9);for(let i=0;i<3;i++)bleed({x:b.x,y:b.y-(v=='ela'?6:0)},12);stain(b.x,b.y,5)}
   if(hit_&&s.t<s.hold&&Math.random()<dt*16)bleed({x:b.x,y:b.y-(v=='ela'?5:0)},4);
   if(s.t>s.hold&&!b.gone){b.gone=1;b.jit=0;GORE.kill(v,1);noise('stab');if(v=='ela')grief=1}
   if(s.t>s.hold+.9){a.st=null;return 1}})},
 // thrown off their feet and into the nearest wall behind them. They do not get up
 smash(a,k){const B=actor(k);if(!B)return;let t=0,x0,y0,tx,ty,hit_=0;
  cine.push(()=>{const A=one(a);if(A){up_(A);watch_(A,B);pose(A,'throw',.7,{a:aim_(A,B)});for(let i=-2;i<3;i++)parts.push({z:1,w:3,x:A.x,y:A.y-12,x2:B.x,y2:B.y-10+i*4,t:.35,c:powC(kin(A))})}tone(90,.5,.2,'sawtooth',40);return 1},pause_(.12));
  cine.push(dt=>{if(!t){B.path=null;B.ps=null;B.flame=0;x0=tx=B.x;y0=ty=B.y;const A=one(a)||P,rock=(x,y)=>solid[Math.floor(y/T)*MW+Math.floor(x/T)]&&solid[Math.floor(y/T-1)*MW+Math.floor(x/T)],u0=Math.atan2(y0-A.y,x0-A.x);
   // along the line of the blast, away from whoever struck, until there is a wall. A few degrees either way to meet bare stone
   const ray=u=>{let x=x0,y=y0,d=0;while(d<190&&free(x+Math.cos(u)*2,y+Math.sin(u)*2)){x+=Math.cos(u)*2;y+=Math.sin(u)*2;d+=2}return{x,y,d,ok:d>20&&rock(x,y-14)&&rock(x-10,y-14)&&rock(x+10,y-14)}};
   const q=[0,.06,-.06,.12,-.12,.18,-.18,.24,-.24].map(o=>ray(u0+o)),w=q.find(r=>r.ok)||q[0];tx=w.x;ty=w.y;B.d=0;eye=[(P.x+tx)/2,(y0+ty)/2+H*.08];shake=8}
   t+=dt;const q=Math.min(1,t/.3);B.x=x0+(tx-x0)*q;B.y=y0+(ty-y0)*q;if(!hit_){B.z=Math.sin(q*1.57)*15;B.rot=-.9*q}
   if(q==1&&!hit_){hit_=1;B.rot=null;B.xx=1;B.ps={k:'yield',t:tm,T:9};if(ART[k]||k=='lynn')grief=1;shake=16;flash=.5;fcol='255,255,255';noise('stab');tone(70,.4,.3,'triangle',30);bleed({x:tx,y:ty-16},16);puff(tx,ty-24,'#8a8290',12);for(let i=0;i<5;i++)stain(tx+(Math.random()-.5)*8,ty-26+Math.random()*5,4)}
   if(t>.95){const u=Math.min(1,(t-.95)/.55);B.z=15*(1-u*u);if(Math.random()<dt*30)stain(tx+(Math.random()-.5)*3,ty-B.z-10,3);if(u==1){cast=cast.filter(c=>c!=B);allies=allies.filter(c=>c!=B);cast.push({...npc(k,0,0),x:tx,y:ty+2,lie:1,t0:tm,xx:1,au:kin(B)});stain(tx-10,ty+1,6);return 1}}},pause_(.7));
  let r=null;cine.push(dt=>{r??=(eye=null,reach_(P,tx+(P.x<tx?-12:12),ty+9,110));return r(dt)},()=>(face(P,tx-P.x,0),1))},
 strike(k){const a=actor(k);if(!a)return;const u=Math.atan2(a.y-P.y,a.x-P.x);cine.push(reach_(a,P.x+Math.cos(u)*13,P.y+Math.sin(u)*8,60),()=>{face(a,P.x-a.x,P.y-a.y);a.sw=tm;shake=8;tone(120,.25,.2,'triangle',50);puff(P.x,P.y-14,'#ffffff',6);P.lie=tm;return 1},pause_(.8))},
 carry(k){const a=actor(k);if(!a)return;cine.push(reach_(a,P.x+4,P.y+2,50),()=>{P.hide=1;a.load=P.k;leave(a,44);return 1},pause_(1.7))}
};
// a knot of Pawns and rebels, blades out. Somebody goes down now and then, and somebody else runs in
const any_=a=>a[Math.random()*a.length|0],PAWNS=['pwn','pwn2','pwn3','pwn4','pwn5'],REBS=['reb','reb2','reb3','reb4','reb5','rebw','rebb'];
const ARMS={p:['sword','spear','axe','mace','sword','gun',''],r:['club','knife','axe','spear','mace','gun','','']}; // an empty hand is a power
const kitted=(o,k)=>{o[k]=o.set?o[k]:any_(k=='a'?PAWNS:REBS);o['v'+k]=vary(o[k],Math.random()*40|0);o['u'+k]=roll(o[k]);o['w'+k]=o.set?'':any_(ARMS[k=='a'?'p':'r'])};
const pairUp=(n,far,k)=>Array.from({length:n},(_,i)=>{const o={a:k?.[0],b:k?.[1],set:k?1:0,ox:n>1?(i-(n-1)/2)*24:0,oy:n>1?(i%2)*17-8:0,t:Math.random()*6,s:3+Math.random()*2.6,sw:Math.random()<.5?1:-1,ia:1,ib:1,far:!k&&far&&Math.random()<.5?1:0};kitted(o,'a');kitted(o,'b');return o});
function brawl(o,n=2,k,far){return{...o,ps:pairUp(n,far,k),soft:!!k}}
const gapOf=p=>p.far?30:10;
function brawlMove(b,dt){for(const p of b.ps){const w=p.t;p.t+=dt*p.s;p.ia=Math.min(1,p.ia+dt*1.1);p.ib=Math.min(1,p.ib+dt*1.1);if(Math.floor(w/3.14)!=Math.floor(p.t/3.14)){const X=b.x+p.ox,Y=b.y+p.oy;for(let i=0;i<4;i++)parts.push({x:X,y:Y-14,vx:(Math.random()-.5)*90,vy:-Math.random()*60,t:.25,c:i%2?'#fff1b0':'#ffb04a'});if(inView(X,Y,0)&&Math.random()<.35)noise('clang',b.soft?.3:.6);
   // a power or a shot goes across, one way and then the other
   const k_=Math.sin(p.t)>0?'a':'b',z_=(k_=='a'?-1:1)*p.sw;if(!b.soft&&p.ia==1&&p.ib==1&&(p.far||!p['w'+k_]||Math.random()<.3)){const g_=p['w'+k_]=='gun',q=gapOf(p);parts.push({z:1,w:g_?1:3,x:X+z_*(q-6),y:Y-11,x2:X-z_*(q-3),y2:Y-9,t:.2,c:g_?'#fff1b0':powC(p['u'+k_])});for(let i=0;i<5;i++)parts.push({x:X-z_*(q-3),y:Y-10,vx:-z_*30+(Math.random()-.5)*50,vy:-Math.random()*50,t:.35,c:powC(p['u'+k_])})}
   if(!b.soft&&Math.random()<.16&&p.ia==1&&p.ib==1){const r=Math.random()<.65,k=r?'b':'a';if(inView(X,Y)){bodies.push(fall({k:p[k],vk:p['v'+k],au:p['u'+k],x:X+(r?9:-9)*p.sw,y:Y},1));if(bodies.length>18)bodies.shift()}p['i'+k]=0;kitted(p,k)}}}}
function brawlDraw(D,b,cx,cy){for(const p of b.ps){const X=b.x+p.ox,Y=b.y+p.oy;for(const[k,q,i,au,wp,vk]of[[p.a,-1,p.ia,p.ua,p.wa,p.va],[p.b,1,p.ib,p.ub,p.wb,p.vb]]){const s=q*p.sw,lunge=p.far?0:Math.max(0,Math.sin(p.t+(q>0?3.14:0)))**3*6,x=X+s*(gapOf(p)-lunge)+s*(1-i)*46,y=Y+(1-i)*14*q;D.push([y,()=>{const x0=Math.round(x-cx),y0=Math.round(y-cy);const a=(s<0?0:3.14)+(s<0?1:-1)*(p.far?0:-.6+lunge*.24);who({k,vk,au,wp,au_:au,x:X,d:s<0?3:2,f:i<1?tm*8%4:lunge>1?1:0,ps:{k:'duel',a,soft:b.soft,t:tm-.5,T:1}},x0,y0)}])}}}
// ---------- background life ----------
const ZONES={13:['mesa',2,99],17:['taipan',0,4],18:['edge',99,99],20:['foundry',0,6]}; // chapters where fighting goes on around you, between two steps
const zone=()=>{const z=ZONES[num];return L&&z&&z[0]==mapName&&idx>=z[1]&&idx<=z[2]};
const HURT={5:['maddox',.25],13:['mesa',.8],17:['taipan',.6],18:['edge',.8],20:['foundry',.6],27:['hilltown',.7]};
function dress(){const h=HURT[num];if(h&&h[0]==mapName)ruin(h[1])}
const FOLK=['man','wom','man','wom','boy','girl','man','wom'],SPADES=['pwn','pwn2','pwn3','pwn4','pwn5'];
let lifeKey='';
// spectators keep out of the bunker's sparring ring
const inRing=(x,y,m=.9)=>mapName=='bunker'&&Math.hypot((x/T-18)/(7+m),(y/T-14.5)/(5+m))<1;
function populate(){const s=act_||{},k=[num,mapName,envK,war,!!zone(),s.k=='sneak'].join();if(k==lifeKey&&!zone())return;lifeKey=k;life=[];brawls=[];if(!L||s.k=='sneak'||L.show&&cast.some(c=>c.k=='king'))return;
 const street=/maddox|market|square|hilltown|taipan|mesa|foundry/.test(mapName),panic=war||zone()||mapName=='hilltown'&&envK=='fire';
 let who_=null,n=0;const bodyOf=l=>l[Math.random()*l.length|0];if(panic&&street){who_=FOLK;n=war?12:6}else if(street&&/day|dusk|eve|dawn/.test(envK)){who_=FOLK;n=10}else if(mapName=='square'&&num!=21&&num!=24){who_=FOLK;n=4}else if(mapName=='castle'){who_=[...SPADES,'doc'];n=envK=='night'?3:7}else if(/gate|party/.test(mapName)&&/grey|eve/.test(envK)){who_=envK=='eve'?[...FOLK,...SPADES]:SPADES;n=8}else if(mapName=='hall'&&envK=='in'){who_=[...FOLK,...SPADES];n=8}else if(mapName=='bunker'&&envK=='dim'){who_=SPADES;n=3}
 if(!who_)return;const R=reachable();if(R.length<30)return;const any=()=>{const c=R[Math.random()*R.length|0];return{x:c%MW*T+8,y:Math.floor(c/MW)*T+11}};
 const busy=[...cast,...(s.at&&s.at.length==2&&typeof s.at[0]=='number'?[pos(...s.at)]:[]),...(s.x!=null?[pos(s.x,s.y)]:[]),...(s.left||[]),...side.flatMap(o=>[o,...o.at])];
 for(let i=0;i<n;i++){let q=any();for(let j=0;j<60&&(inRing(q.x,q.y)||busy.some(b=>Math.hypot(b.x-q.x,b.y-q.y)<26));j++)q=any();life.push({k:bodyOf(who_),...q,d:Math.random()*4|0,f:0,w:Math.random()*3,panic});{const c=life[life.length-1];if(VARY.test(c.k))c.vk=vary(c.k,(i*7+(Math.random()*7|0))%40);c.au=roll(c.k);if(!panic&&Math.random()<.16)c.fast=1}} // some people in this world do not walk, they are simply somewhere else
 const ok=(q,d)=>Math.hypot(q.x-P.x,q.y-P.y)>d&&!busy.some(b=>Math.hypot(b.x-q.x,b.y-q.y)<d)&&!inRing(q.x,q.y,2.2)&&!brawls.some(b=>Math.hypot(b.x-q.x,b.y-q.y)<120)&&free(q.x-18,q.y)&&free(q.x+18,q.y)&&(!s.box||q.x<s.box[0]*T-20||q.y<s.box[1]*T-20||q.x>(s.box[0]+s.box[2])*T+20||q.y>(s.box[1]+s.box[3])*T+20);
 const put_=(m,d,n2,k)=>{for(let i=0;i<500&&brawls.length<m;i++){const q=any();if(ok(q,d))brawls.push(brawl(q,n2,k,free(q.x-36,q.y)&&free(q.x+36,q.y)))}};
 if(zone())put_(num==13?10:7,86,2);else if(war)put_(4,120,2);else if(mapName=='bunker'&&envK=='dim'||mapName=='gate'&&envK=='grey')put_(2,60,1,['pwn','pwn2'])}
function duels(dt){for(const c of cast){if(!c.vs||c.lie||c.path)continue;const o=typeof c.vs=='object'?c.vs:actor(c.vs);if(!o){c.vs=0;continue}c.vt=(c.vt??Math.random()*1.3)-dt;if(c.vt>0)continue;c.vt=.8+Math.random()*1.2;const u=aim_(c,o),d=Math.hypot(o.x-c.x,o.y-c.y),w=wpn(c),q=inView(c.x,c.y,0)?mode=='talk'?.3:.7:0;
  if(d>34||!w&&Math.random()<.5||Math.random()<.25){const g_=w=='gun';pose(c,g_?'aim':'throw',.45,{a:u});if(g_||!powOf(c))parts.push({z:1,w:g_?1:3,x:c.x+Math.cos(u)*9,y:c.y-12,x2:o.x-Math.cos(u)*4,y2:o.y-10,t:.22,c:g_?'#fff1b0':powC(kin(c))});else if(c.k!='tho'||(c.n_=(c.n_|0)+1)%2)cast_(c,o,u);if(q)noise(c.k=='tho'?c.n_%2?'splash':'vine':'thump_',c.k=='tho'?.5:1)}else{pose(c,w?'slash':'punch',.42,{a:u});if(q)noise('clang',q)}
  puff(o.x,o.y-12,powC(kin(c)),5);if(num==15&&Math.random()<.6)(c.k!='tho'||!(c.n_%2))&&sprout(o.x,o.y,c.k=='tho'?'v':'s');if(!o.ps||o.ps.k!='reel')pose(o,'reel',.32,{a:u})}
 if(act_?.live)for(const c of cast)if(c.go_>0&&!c.lie&&(c.go_-=dt)<=0){const s=act_,e=s.way;c.ps=null;goPath(c,route(e[0]*T,e[1]*T,c),82,()=>{c.dead=1;s.out=(s.out||0)+1;if(act_==s){goalText=`${s.g} (${s.out} of ${s.tot} out)`;hud()}})}else if(c.go_>0&&!c.ps)pose(c,'flail',.8)}
function live(dt){duels(dt);for(const c of[...cast,...allies])follow(c,dt);cast=cast.filter(c=>!c.dead);
 for(const c of cast)if(c.l&&!c.vs&&!c.path&&!c.wag&&!c.lie&&!(near&&Math.hypot(near.x-c.x,near.y-c.y)<2)&&Math.random()<dt*.25){c.d=[0,0,2,3][Math.random()*4|0];if(!c.ps&&!grief&&mode=='walk'&&Math.random()<.5)pose(c,['talk','work'][Math.random()*2|0],1.4)}
 for(const o of side)if(o.go!=1&&!(near&&Math.hypot(near.x-o.x,near.y-o.y)<2)&&Math.random()<dt*.3&&mode=='walk')o.d=[0,2,3][Math.random()*3|0];
 for(const b of brawls)if(inView(b.x,b.y,60))brawlMove(b,dt);
 for(const c of life){if(c.w>0&&!c.panic){c.w-=dt;c.f=0;if(!c.ps&&Math.random()<dt*.35)pose(c,['talk','talk','wave','work','point','laugh','guard'][Math.random()*(/^pwn|seo/.test(c.k)?7:6)|0],1+Math.random()*1.2);continue}c.ps=null;if(!c.to){for(let i=0;i<8;i++){const a=Math.random()*6.28,d=c.panic?70+Math.random()*120:30+Math.random()*80,x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d;if(free(x,y)&&clear(c.x,c.y,x,y)&&![.25,.5,.75,1].some(k=>inRing(c.x+(x-c.x)*k,c.y+(y-c.y)*k))&&!(mode!='walk'&&Math.hypot(x-P.x,y-P.y)<80)&&!(c.panic&&[...brawls,...guards].some(b=>Math.hypot(b.x-x,b.y-y)<44))){c.to=[x,y];break}}if(!c.to){c.w=.4;c.panic&&(c.d=Math.random()*4|0);continue}}
  if(walk(c,c.to[0],c.to[1],c.panic?92:c.fast?118:c.k=='boy'||c.k=='girl'?52:30,dt)){c.to=null;if(!c.panic){c.w=1+Math.random()*4;const o=life.find(o=>o!=c&&Math.hypot(o.x-c.x,o.y-c.y)<30);if(o){face(c,o.x-c.x,o.y-c.y);if(!o.to){face(o,c.x-o.x,c.y-o.y);o.w=2.5;c.w=2.5}}}}}}
function lifeDraw(D,cx,cy){const quiet=fighting();for(const c of life)if(inView(c.x,c.y,30)&&!(quiet&&!c.panic&&Math.hypot(c.x-P.x,c.y-P.y)<50))D.push([c.y,()=>who({k:c.k,vk:c.vk,au:c.au,fast:c.fast,mv:c.to,d:c.d,f:c.f,x:c.x,y:c.y,hop:c.panic?c.w:null,ps:c.panic&&c.f?{k:'flail',t:tm-.5,T:1}:c.ps},Math.round(c.x-cx),Math.round(c.y-cy))]);for(const b of brawls)if(inView(b.x,b.y,50)&&!(quiet&&Math.hypot(b.x-P.x,b.y-P.y)<62))brawlDraw(D,b,cx,cy)}

// ---------- fighting ----------
// hp: health, dm: damage of one blow, sp: speed, w: wind-up, cd: rest between blows. Both grow with the story.
// rg: how far a shot or a bolt carries, want: how far off they like to stand. Guns reach farthest, then the elementals, then blades.
const GUN={want:108,rg:170,ss:125},ELEM={want:62,rg:98,ss:88};
const FOE={reb:{k:REBS.slice(0,5),hp:150,dm:15,sp:54,w:1,cd:.85},quick:{k:['reb2','reb3','reb5'],hp:120,dm:10,sp:108,w:1,cd:.6},brute:{k:['rebb'],hp:220,dm:22,sp:34,w:1,cd:1.3,slam:30},
 gun:{k:['reb','reb4','reb3'],hp:100,dm:13,sp:46,w:1,cd:1.7,shot:'w',...GUN},water:{k:['rebw'],hp:130,dm:20,sp:46,w:1,cd:1.7,shot:'b',n:3,...ELEM},fire:{k:['reb2','reb5'],hp:130,dm:20,sp:46,w:1,cd:1.7,shot:'r',...ELEM},volt:{k:['rebw','reb4'],hp:130,dm:20,sp:52,w:1,cd:1.4,shot:'y',...ELEM},
 pawn:{k:PAWNS,hp:120,dm:13,sp:64,w:1,cd:.8},pquick:{k:['pwn2','pwn4'],hp:110,dm:11,sp:110,w:1,cd:.6},pgun:{k:['pwn2','pwn5'],hp:100,dm:18,sp:50,w:1,cd:1.6,shot:'r',...GUN},daren:{k:['dar'],hp:600,dm:30,sp:38,w:1,cd:1.4,slam:32},civ:{k:['man','wom','boy','girl'],hp:90,sp:58,civ:1},similynx:{k:['lynx'],hp:100,dm:1,sp:104,w:1,cd:.8,mild:1},
 // what lives in the Jungle
 ent:{k:['ent'],hp:260,dm:22,sp:32,w:1,cd:1.4,slam:34,sap:1},plant:{k:['plant'],hp:170,dm:18,sp:15,w:1,cd:1.5,shot:'m',n:2,sap:1,want:70,rg:104,ss:80},snapper:{k:['plant'],hp:120,dm:16,sp:58,w:1,cd:.7,sap:1}};
const MELEE={p:['sword','sword','spear','axe','mace'],r:['club','knife','axe','spear','sword','mace']};
const foe=(k,q)=>{const F_=FOE[k],w=any_(F_.k),h=Math.round(F_.hp*(F_.civ?1:(1+.45*late())*ngHp())),pwn_=/^(pwn|seo)/.test(w),o={t:k,...F_,k:w,...(F_.civ?{au:roll(w)}:{}),...q,d:0,f:0,vk:VARY.test(w)?vary(w,Math.random()*40|0):undefined,hp:h,full:h,s:'go',tm:.3+Math.random()*.6,vx:0,vy:0,r:F_.slam?9:6,in:.5,sd:Math.random()<.5?1:-1,pt:1.2+Math.random()*2.5};
 if(!F_.civ&&!LOOK[w].beast&&k!='daren'){o.wp=/gun/.test(k)?'gun':F_.slam?any_(['mace','axe']):F_.shot?Math.random()<.5?any_(MELEE.r):'':any_(MELEE[pwn_?'p':'r']);
  // a blade in one hand and a power in the other
  if(!F_.shot&&!F_.slam&&num>1&&Math.random()<(num<4?.25:.5))o.pw=any_(/quick/.test(k)?['dash','bolt']:['bolt','dash','quake'])}return o};
// New Game +: every enemy and boss is as sharp as late in the story, tougher, and hits harder. st.ng counts the rounds
// a save from before chapters 16 to 25 were rebuilt: their steps are numbered differently now
function V38(){const c=st.cur;if(c&&c.n>=16)c.i=0;
 for(let n=0;n<LEVELS.length;n++){const t=Object.entries(st.got).reduce((a,[k,v])=>a+(k.split(':')[0]==n?v.filter(x=>typeof x=='number').length:0),0);if(st.pages.includes(n)&&t>=chunkTotal(n)&&!st.all?.includes(n))(st.all??=[]).push(n)}
 st.old=[...(st.all||[])]; // points already earned for finding everything stay earned
 for(const n of[20,21,22,23,24,25]){const o=Object.keys(st.boss).filter(k=>k.split(':')[0]==n);for(const k of o)delete st.boss[k];o.forEach((_,i)=>{const b=BOSSES[n]?.[i];if(b!=null)st.boss[n+':'+b]=1})}
 for(const[a,b]of[['18:hall','18:party'],['22:arena','22:prep'],['23:arena','23:prep'],['24:arena','24:prep'],['25:arena','25:stands']])if(st.got[a]&&!st.got[b])st.got[b]=st.got[a]}
const ngp=()=>Math.min(3,st.ng|0),lv=()=>ngp()?Math.max(num,16+num*.45):num,ngHit=()=>1+.35*ngp(),ngHp=()=>1+.5*ngp(),ngBoss=()=>ngp()?1+.35*ngp()+1.3*Math.max(0,(16-num)/16):1;
const ramp=(a,b)=>Math.max(0,Math.min(1,(lv()-a)/(b-a)));
// how much harder everyone hits, to keep pace with the armor, skills and eternium earned by then
const sting=()=>act_?.lose?1+1.45*ramp(3,18):ngHit()*(act_?.k=='boss'?(1+1.45*ramp(3,18))*(num<4?1.7:2.5):1+(act_?.k=='hold'?.58:1)*(2*ramp(3,13)+2.8*ramp(9,26)));
// With neither armor nor a skill nobody wins a boss fight: blades barely mark the boss, wounds close, and two or three blows end it
const bare=()=>!!num&&act_?.k=='boss'&&!act_.lose&&!worn().some(i=>i)&&!TREE.some(b=>b[2].some(q=>sk(q[0])));
const ease=()=>bare()?1:num<4?1-.12*Math.min(5,stepFalls):1-.08*Math.min(3,stepFalls);
const boss=(b,q)=>({...b,...q,c:auraOf({k:b.k,c:b.c,boss:1}),boss:1,d:0,f:0,hp:Math.round(b.hp*ngBoss()*(b.lo||1)),full:Math.round(b.hp*ngBoss()),s:'go',tm:.9,vx:0,vy:0,r:b.worm?13:b.big?10:7,mi:0,in:.5,bk:(b.say||[]).slice(),segs:b.worm?Array.from({length:13},(_,i)=>({x:q.x+i*9,y:q.y})):null});
// what each boss move is worth, times the boss's own dm
const MOVE={strike:18,hammer:28,dash:22,slam:26,rocks:20,beam:30,shot:13},worth=(e,m)=>MOVE[m]*(e.dm||1);
let fl=null;
function flow(){fl=new Int16Array(MW*MH).fill(-1);const q=[Math.floor((P.y-2)/T)*MW+Math.floor(P.x/T)];fl[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i],v=fl[c]+1;if(v>34)continue;const x=c%MW;for(const n of[x?c-1:-1,x<MW-1?c+1:-1,c-MW,c+MW])if(n>=0&&n<MW*MH&&fl[n]<0&&!solid[n]){fl[n]=v;q.push(n)}}}
function place(r=0){const b=act_?.box;if(act_?.free){const s=act_;s.R??=reachable().map(c=>({x:c%MW*T+8,y:Math.floor(c/MW)*T+11})).filter(q=>!b||q.x>b[0]*T&&q.y>b[1]*T&&q.x<(b[0]+b[2])*T&&q.y<(b[1]+b[3])*T);for(let i=0;i<80;i++){const q=any_(s.R);if(q&&Math.hypot(q.x-P.x,q.y-P.y)>(i<50?84:40)&&foes.every(o=>Math.hypot(o.x-q.x,o.y-q.y)>30))return{...q}}}
 for(let i=0;i<90;i++){const a=Math.random()*6.28,d=r?r+i*.7:i<45&&!b?122+Math.random()*34:72+Math.random()*50+(i-45)*.7,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;const c=Math.floor((y-2)/T)*MW+Math.floor(x/T);if(b&&(x<b[0]*T||y<b[1]*T||x>(b[0]+b[2])*T||y>(b[1]+b[3])*T))continue;if(free(x,y)&&fl[c]>1&&fl[c]<(i<45?20:16))return{x,y}}return spot(P.x,P.y,36)}
function toward(o,tx,ty,sp,dt){let dx=tx-o.x,dy=ty-o.y;const d=Math.hypot(dx,dy);if(d<2){o.f=0;return}
 if(!clear(o.x,o.y,tx,ty)&&fl&&tx==P.x&&ty==P.y){const cx=Math.floor(o.x/T),cy=Math.floor((o.y-2)/T);let b=fl[cy*MW+cx],bx=0,by=0;if(b<0)b=999;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(cy+j)*MW+cx+i,v=fl[n];if(v>=0&&v<b){b=v;bx=i;by=j}}if(bx||by){dx=(cx+bx+.5)*T-o.x;dy=(cy+by)*T+11-o.y}}
 const m=Math.hypot(dx,dy)||1;glide(o,dx/m*sp*dt,dy/m*sp*dt);face(o,dx,dy);o.f=(o.f+dt*sp/9)%4}
function glide(o,x,y){if(free(o.x+x,o.y))o.x+=x;if(free(o.x,o.y+y))o.y+=y}
const late=()=>Math.min(1,lv()/24); // fights get sharper as the story goes on
// who an enemy goes for: MidKnight, whoever he is protecting, or one of his teammates
function target(e){if(ward&&(e.id??=Math.random())<.55)return ward;if(!allies.length||act_.duo)return P;
 // whoever is closest, with MidKnight drawing the eye from a little farther than the others. They look again twice a second, and do not change their mind over a step or two
 if(!(e.tt>0)||e.tg!=P&&!allies.includes(e.tg)){e.tt=.5+Math.random()*.3;const D_=a=>Math.hypot(a.x-e.x,a.y-e.y)*(a==P?.58:1),l=[P,...allies].sort((a,b)=>D_(a)-D_(b));if(!e.tg||e.tg!=P&&!allies.includes(e.tg)||D_(l[0])<D_(e.tg)-10)e.tg=l[0]}
 return e.tg!=P&&!act_.free&&!clear(e.x,e.y,e.tg.x,e.tg.y)?P:e.tg}
const onScreen=e=>Math.abs(e.x-P.x)<W/2-8&&Math.abs(e.y-P.y)<H/2-36;
// a teammate takes a hit: it knocks them back a step, and they carry on
function knock(a,e){a.cd=Math.max(a.cd,.55);pose(a,'reel',.35,{a:Math.atan2(a.y-e.y,a.x-e.x)});puff(a.x,a.y-12,'#fff1d8',5);if(onScreen(a))tone(150,.12,.06,'triangle',70)}
const land=(V,e,d)=>V==P?hurt(d):V==ward?hurtWard():knock(V,e);
// the way to q round whatever stands in between
function seek(o,q,sp,dt){if(q==P||clear(o.x,o.y,q.x,q.y)){o.rt=null;return toward(o,q.x,q.y,sp,dt)}if(!o.rt||(o.rn-=dt)<0){o.rt=route(q.x,q.y,o);o.ri=1;o.rn=.8+Math.random()*.6}const p=o.rt[o.ri];if(!p){o.rt=null;return}if(Math.hypot(p[0]-o.x,p[1]-o.y)<3){o.ri++;return}walk(o,p[0],p[1],sp,dt)}
function shoot(e,a,sp,c,dmg=e.boss?worth(e,'shot'):e.dm){const fx=/gun/.test(e.t)||powOf(e)=='beam'||e.k=='cuda'&&e.m=='volley'?0:powOf(e);c=fx=='water'?'u':auraOf(e)||c||'w';shots.push({x:e.x,y:e.y-8,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,c,t:3,dmg,fx})}
const puff=(x,y,c='#d8c8b8',n=6)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*70,vy:-Math.random()*50,t:.4+Math.random()*.3,c})};
// ---------- blood ----------
const RED=['#8a0f1a','#a81620','#6e0a14'],BLACK=['#17120f','#2a221a','#0c0a08'];
function stain(x,y,r=6,c=RED){const q=[];for(let i=0;i<5+r;i++){const a=Math.random()*6.28,d=Math.sqrt(Math.random())*r;q.push([Math.cos(a)*d*1.3|0,Math.sin(a)*d*.75|0,2+Math.random()*r*.45|0,1+Math.random()*r*.3|0,c[Math.random()*3|0]])}stains.push({x:x+(Math.random()-.5)*6,y:y+(Math.random()-.5)*4,q});if(stains.length>110)stains.shift()}
function bleed(e,n=5){const c=e.worm?BLACK:RED;for(let i=0;i<n;i++)parts.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*110,vy:-20-Math.random()*70,t:.3+Math.random()*.35,c:c[i%3]});if(Math.random()<.6)stain(e.x+(Math.random()-.5)*16,e.y+(Math.random()-.5)*8,3,c)}
function fall(e,how=1){bleed(e,16);stain(e.x-4,e.y-2,9);stain(e.x+4,e.y-1,7);tone(110,.35,.1,'triangle',45);const b={...npc(e.k,0,0),x:e.x,y:e.y,lie:how,t0:tm,au:kin(e),vk:e.vk};return b}
// A line of story text can start with an action in braces, played as the line appears:
// {tho} dies here. {tho head} beheaded. {darek arm} loses an arm. {vane gone} torn apart. {lynn still} falls, without spectacle. {burst} a wound beside the player, {burst scar} a wound on Scarlett.
const GORE={};
GORE.kill=(k,how=1)=>{const c=cast.find(c=>c.k==k&&!c.lie)||allies.find(c=>c.k==k)||cast.find(c=>c.k==k&&c.ok)||{...npc(k,0,0),...spot(P.x,P.y,18)};cast=cast.filter(q=>q!=c);allies=allies.filter(q=>q!=c);if(how=='still'){cast.push({...npc(k,0,0),x:c.x,y:c.y,lie:1,t0:tm,au:kin(c),vk:c.vk});if(ART[k]||k=='lynn')grief=1;stain(c.x-9,c.y-2,4);shake=5;return}shake=6;if(ART[k]||k=='ela')grief=1;const b=fall(c,how);
 if(how=='gone'){for(let i=0;i<46;i++)parts.push({x:c.x,y:c.y-10,vx:(Math.random()-.5)*150,vy:(Math.random()-.7)*120,t:.6+Math.random()*1.2,c:i%3?GRN:'#a81620'});flash=.8}
 if(how=='head'){stain(c.x-12,c.y,8);bleed(c,14)}
 cast.push(b)};
GORE.burst=k=>{const c=k&&(cast.find(c=>c.k==k)||allies.find(c=>c.k==k)),s=c||spot(P.x,P.y,14);bleed({x:s.x,y:s.y},20);stain(s.x,s.y,9);shake=6;tone(120,.3,.1,'sawtooth',50)};
// All damage is a number. d is what the blow is worth in chapter 1; it grows with the story, and armor takes its share off.
// After a fall the same fight hits a little softer, up to three times, and more kindly in the first chapters.
function hurt(d=16){if(P.dash>0&&sk('ctr')&&fighting()&&!(P.ctr>0)){P.ctr=1.5;tone(1000,.18,.07,'triangle',1600);puff(P.x,P.y-12,GRN,8)}if(P.inv>0||P.dash>0||mode!='walk'||!fighting())return;
 // the blow never lands: a half step out of its way
 if(!bare()&&Math.random()*100<evade()){P.inv=.5;const a=Math.random()*6.28;for(const u of[a,a+3.14,a+1.57]){const x=P.x+Math.cos(u)*9,y=P.y+Math.sin(u)*6;if(free(x,y)){P.x=x;P.y=y;break}}num_(P.x,P.y-34,'MISS','#cfe6ff');tone(900,.12,.05,'sine',1700);puff(P.x,P.y-8,'#cfe6ff',5);return}
 const v=Math.max(1,Math.round(d*(bare()?2.6:1)*sting()*(1+.5*late())*(1-block())*ease()*(.9+Math.random()*.2)));P.hp-=v;num_(P.x,P.y-34,v,'#ff6a5a',v>=20);P.inv=.6;shake=v>=20?9:6;tone(130,.3,.12,'sawtooth',60);if(soak())tone(1400,.08,.05,'square',500);puff(P.x,P.y-10,'#c01824',8);stain(P.x,P.y,4);
 if(P.hp<=0&&act_.lose){P.hp=1;flash=.9;fcol='255,60,50';hud();return endBoss()}
 if(P.hp<=0&&sk('last')&&!act_.ls){act_.ls=1;P.hp=Math.round(P.max*.075*sk('last'));P.inv=2;stood();bark('mid|Get up.')}hud();if(P.hp<=0)down()}
const stood=()=>{st.cur.ls=(st.cur.ls|0)+1;save();flash=.8;fcol='24,170,90';chime();toast('Last stand. That does not count as going down.')};
const mend=()=>{if(sk('wind')&&P.hp<P.max){const v=Math.min(5*sk('wind'),P.max-P.hp);P.hp+=v;num_(P.x,P.y-34,Math.ceil(v),GRN);chime();for(let i=0;i<10;i++)parts.push({x:P.x+(Math.random()-.5)*14,y:P.y-4,vx:0,vy:-50-Math.random()*30,t:.6,c:GRN});hud()}};
function hurtWard(d=14){if(!ward||ward.inv>0)return;d=Math.round(d*ease());ward.hp-=d;ward.inv=.7;num_(ward.x,ward.y-34,d,'#ffb06a');if(ward.hp<=0&&sk('last')&&!act_.ls){act_.ls=1;ward.hp=Math.round(ward.full*.4);ward.inv=2;stood()}if(ward.hp<=0)down(`note|${NAMES[ward.k]} goes down. You were too far away. Try again, closer this time.`)}
// numbers that jump off whoever was hit
let nums=[];
const num_=(x,y,v,c='#fff',big=0)=>{nums.push({x:x+(Math.random()-.5)*10,y,v:String(v),c,big,t:.8});if(nums.length>24)nums.shift()};
const DIG=['0e11131519110e','040c040404040e','0e11010204081f','1f02040201110e','02060a121f0202','1f101e0101110e','0608101e11110e','1f010204080808','0e11110e11110e','0e11110f01020c'].map(h=>h.match(/../g).map(q=>parseInt(q,16)));Object.assign(DIG,{'!':[4,4,4,4,4,0,4],M:[17,27,21,21,17,17,17],I:[14,4,4,4,4,4,14],S:[15,16,16,14,1,1,30]});
function numDraw(cx,cy){for(const n of nums){const s=n.big?2:1,bo=n.big==3?1:0,w=n.v.length*6*s-s,p=1-n.t/.8,X=Math.round(n.x-cx-w/2),Y=Math.round(n.y-cy-(calm?6:16*(1-(1-p)**3)));g.globalAlpha=Math.min(1,n.t*4);for(const pass of[0,1]){g.fillStyle=pass?n.c:'#120c1c';[...n.v].forEach((c,i)=>DIG[c]?.forEach((row,r)=>{for(let b=0;b<5;b++)if(row>>(4-b)&1)pass?g.fillRect(X+(i*6+b)*s,Y+r*s,s+bo,s+bo):g.fillRect(X+(i*6+b)*s-1-bo,Y+r*s-1-bo,s+2+bo*2,s+2+bo*2)}))}g.globalAlpha=1}}
function down(l){if(act_.side)return sideLost(act_);falls++;stepFalls++;st.cur.falls=falls;save();const s=L.steps[idx],none=bare();foes=[];shots=[];marks=[];beams=[];guards=[];ward=null;act_=null;P.f=0;
 const again=f=>{if(s.k!='boss'||!num)return f();const show_=()=>{mode='panel';panel(`<h2>You went down</h2><p>${none?'<b>Nobody wins this fight without armor or skills.</b> Put on a piece of armor or learn a skill, then go again.':'Armor takes a share off every hit. Skills and eternium make your own hits count.'}</p><div class="row"><button id="ta">Try again</button>${KIT()}</div>`);kit(show_);$('ta').onclick=()=>{$('panel').hidden=true;f()}};show_()};
 say([l||(num<8?'note|You go down. Not for long.':'note|You go down. “Get up,” he tells himself.')],()=>again(()=>fade(()=>{P.x=base.x;P.y=base.y;trail=[];stains=[];bodies=[];setAllies(allies.map(a=>a.k));begin(s);if(/fight|hold|boss/.test(s.k)){P.max=P.hp=vital();hud()}})))}
function hitFoe(e,d,a=0,hv=0,al=0){if(e.hp<=0||e.in>0)return;if(hv!=2)d*=9+Math.random()*2;if(e.civ){if(!e.told){e.told=1;act_.bad=1;bark('note|Unarmed. Let them go.')}return}
 if(e.boss&&e.guard>0&&e.s!='rest'&&!hv){tone(900,.06,.05);puff(e.x,e.y-12,'#ffffff',2);return}
 if(e.boss&&bare()&&hv!=2)d*=.3;
 if(e.boss&&e.s!='rest'&&hv!=2)d*=1-.5*late();
 const cr=hv!=2&&Math.random()<crit();if(cr){d*=critd();tone(1500,.12,.07,'triangle',700);puff(e.x,e.y-14,'#ffd400',9)}
 if(hv==1&&sk('fin')){if(!e.boss&&e.hp<=e.full*.0075*sk('fin'))d=e.hp;else if(e.boss&&e.hp<=e.full*.0075*sk('fin'))d*=2}
 if(!e.boss&&hv!=2)d=Math.min(d,e.full*.45); // nobody goes down in fewer than three blows
 d=Math.max(1,Math.round(d));const was=e.hp;e.hp-=d;if(e.boss&&act_.wake){if(!act_.awk&&e.hp<=e.full*act_.wake)awaken(e);if(hv!=2)e.hp=Math.max(1,e.hp)}num_(e.x,e.y-(e.big?44:34),cr?d+'!':d,cr?'#ffd400':al?'#cfd6e4':hv?'#4ccf8a':'#ffffff',cr?3:hv&&!al);e.fl=.12;if(e.boss&&was>e.full/2&&e.hp<=e.full/2&&e.hp>0)mend();tone(260+Math.random()*80,.09,.08,'square',120);if(act_.soft==1||e.mild||e.sap)puff(e.x,e.y-10,e.sap?'#8fd06a':'#ffe0b0',e.sap?6:3);else bleed(e,e.boss?4:6);if(!e.boss){{const K=hv?230:P.last?190:120;e.vx=Math.cos(a)*K;e.vy=Math.sin(a)*K}if(e.s=='wind'&&(hv||!e.slam&&!e.stg))e.s='go',e.tm=.5,e.stg=num>9}
 if(e.boss&&act_.duo){const l=act_.duo,o=l.find(q=>q!=e);const lo=e.full*(act_.stop||0)*.7;if(act_.stop&&e.hp<lo){o.hp-=lo-e.hp;e.hp=lo}for(const q of l)while(q.bk.length&&q.hp/q.full<=q.bk[0][0])bark(q.bk.shift()[1]);
  if(act_.stop?l.reduce((a,q)=>a+q.hp,0)<=act_.stop*l.reduce((a,q)=>a+q.full,0):l.every(q=>q.hp<=0)){endBoss();return}
  if(e.hp<=0){e.hp=0;foes=foes.filter(q=>q!=e);cast.push(beaten(e));if(e.out)bark(e.out);shake=7;tone(300,.4,.1,'sawtooth',70)}hud();return}
 if(e.boss){while(e.bk.length&&e.hp/e.full<=e.bk[0][0])bark(e.bk.shift()[1]);if(e.hp/e.full<=(act_.stop||0)){e.hp=0;endBoss();return}hud()}
 if(e.hp<=0){if(act_.soft||e.mild||e.sap){puff(e.x,e.y-8,e.sap?'#5a8a3a':'#d8c8b8',e.sap?20:12);if(e.sap)for(let i=0;i<14;i++)parts.push({x:e.x,y:e.y-12,vx:(Math.random()-.5)*90,vy:-30-Math.random()*60,t:.7,c:any_(['#6a4a30','#3f7a3a','#94704a'])});tone(160,.3,.08,'triangle',60)}else{bodies.push(fall(e,Math.random()<.12?'head':1));if(bodies.length>18)bodies.shift()}}}
// one of a pair at the end of a round: Daren's hammer goes to pieces, Rix ends up on the floor
function beaten(e){const c={...npc(e.k,0,0),x:e.x,y:e.y,d:0,vk:e.vk};if(e.hp>0)c.hammer=1;else if(e.k=='dar')puff(e.x,e.y-20,'#8a8a92',26);else{c.lie=1;c.ok=1;c.t0=tm}return c}
function endBoss(){shake=8;flash=.7;tone(420,.6,.1,'sawtooth',80);const s=act_;const e=foes.find(q=>q.boss);if(s.duo)for(const q of foes)q.boss&&cast.push(beaten(q));else if(e&&!e.worm)cast.push(s.kill?fall(e,s.kill):{...npc(e.k,0,0),x:e.x,y:e.y,d:0,au:kin(e),vk:e.vk});if(s.kill=='gone')for(let i=0;i<60;i++)parts.push({x:e.x,y:e.y-10,vx:(Math.random()-.5)*170,vy:(Math.random()-.7)*130,t:.6+Math.random()*1.3,c:i%3?GRN:'#a81620'});if(s.kill)for(const q of foes)if(!q.boss&&!q.civ)bodies.push(fall(q));bossWon();act_=null;foes=[];shots=[];marks=[];beams=[];setTimeout(()=>done(s.l),350);mode='walk'}
// Light attack: quick, one arm at a time. Heavy attack: a short wind-up, then both arms; three times the damage, knocks back and breaks a guard.
function strike(){if(P.cool>0||P.wind>0)return;const n=3+sk('combo');if(!(tm-P.cbt<.75))P.cb=0;P.cbt=tm;P.cb=(P.cb|0)+1;P.last=P.cb>=n;P.cool=(P.last?.5:ME.every)/aspd();swing(0,P.last?ME.last/10+.5*(n-3):ME.light/10);if(P.last)P.cb=0}
function heavy(){if(mode!='walk'||!fighting()||P.cool>0||P.wind>0)return;P.wind=P.windT=ME.wind*(1-.02*sk('swift'));const e=aim(60);if(e){P.aa=e.a;face(P,e.x-P.x,e.y-P.y)}else P.aa=FACE[P.d];tone(150,.26,.07,'sawtooth',420)}
// what armor, skills and eternium add up to
let pow=null;
// MidKnight's own numbers. Damage is for one hit before upgrades, speeds are in pixels a second (16 to a tile)
const ME={hp:150,light:15,last:25,heavy:40,every:.25,wind:.33,crit:.1,critd:1.2,walk:64,run:80,rest:.9,dash:48,dagger:10,recall:3,burst:1500};
const sk=k=>st.sk[k]|0,edge=()=>1+.08*st.up.edge,aspd=()=>Math.max(.4,1+.04*sk('spd')+stat().as/100),dodge=()=>(1+stat().dd/100)*(1+.05*sk('dist')),reach=()=>1+.03*sk('reach'),vital=()=>ME.hp+15*st.up.life+stat().hp,soak=()=>stat().arm+7.5*st.up.arm,regenAt=v=>v?Math.round((1+(v-1)*14/9)*10)/10:0,regen=()=>regenAt(st.up.reg|0),evadeAt=v=>v?Math.round((5+(v-1)*25/9)*10)/10:0,evade=()=>Math.round(evadeAt(st.up.eva|0)*slowOf()*10)/10,block=()=>soak()/(soak()+150);
const FACE=[1.57,-1.57,3.14,0];
function aim(bd){let b=null;const t=(x,y,r)=>{const d=Math.hypot(x-P.x,y-P.y)-r;if(d<bd){bd=d;b={x,y,d,a:Math.atan2(y-P.y,x-P.x)}}};for(const e of foes){if(!e.civ)t(e.x,e.y,e.r);for(const s of e.segs||[])t(s.x,s.y,8)}return b}
function swing(h,m=1){P.hv=h;if(h)P.last=0;P.arm=1-(P.arm|0);P.whirl=h&&sk('whirl');P.atk=P.atkT=(h?P.whirl?.32:.26:.2)/(h?1:aspd());const rc=reach(),b=aim((h?54:48)*rc);
 let a=FACE[P.d];if(b){a=b.a;face(P,b.x-P.x,b.y-P.y);if(b.d>14*rc)for(let i=0;i<(h?6:4);i++)glide(P,Math.cos(a)*2.5,Math.sin(a)*2.5)}P.aa=a;if(h||P.last){tone(420,.16,.09,'sawtooth',90);shake=Math.max(shake,h?3:2)}else tone(700,.07,.04,'sawtooth',300);
 let D=(h?ME.heavy/10*(1+stat().hv/100):m*(1+stat().lt/100))*edge();if(P.ctr>0){D*=1+.1*sk('ctr');P.ctr=0;flash=.25;fcol='24,170,90'}
 const o=P.whirl?0:10*rc,hx=P.x+Math.cos(a)*o,hy=P.y+Math.sin(a)*o,k=h?8:0,q0=P.whirl?34:22+k;for(const e of [...foes]){const R=q0*rc+e.r;if(Math.hypot(e.x-hx,e.y-hy)<R||(e.segs||[]).some(s=>Math.hypot(s.x-hx,s.y-hy)<(25+k)*rc)){hitFoe(e,D,P.whirl?Math.atan2(e.y-P.y,e.x-P.x):a,h?1:0);if(!fighting())return}}
 shots=shots.filter(s=>{if(!s.me&&Math.hypot(s.x-hx,s.y+6-hy)<25){puff(s.x,s.y,GRN,3);tone(1200,.05,.04);return false}return true})}
// Emerald burst: charged by landing hits, it strikes everyone nearby and clears the air of shots
// Burst only exists where the story calls for it: a boss step with wake:.5 hands it to him at half the boss's health. It does 1500 damage.
const hasBurst=()=>!!act_?.awk;
function awaken(e){const s=act_;e.hp=Math.min(e.hp,ME.burst-10); // Burst does 1500, and it has to end this
 s.awk=1;P.bc=1;P.inv=Math.max(P.inv,1.2);flash=1;fcol='24,170,90';shake=10;tone(140,1.1,.16,'sawtooth',900);goalText='Tap Burst';for(let i=0;i<40;i++){const a=Math.random()*6.28;parts.push({x:P.x+Math.cos(a)*30,y:P.y-10+Math.sin(a)*30,vx:-Math.cos(a)*60,vy:-Math.sin(a)*60,t:.5,c:GRN})}hud()}
function burst(){if(mode!='walk'||!fighting()||!hasBurst()||!(P.bc>=1))return;P.bc=0;P.bt=.45;P.inv=Math.max(P.inv,.5);shake=9;tone(200,.6,.16,'sawtooth',50);tone(900,.5,.08,'triangle',200);shots=shots.filter(s=>s.me);
 const near_=e=>act_.wake&&e.boss||Math.hypot(e.x-P.x,e.y-P.y)<82||(e.segs||[]).some(s=>Math.hypot(s.x-P.x,s.y-P.y)<82);
 for(const e of[...foes])if(!e.civ&&near_(e)){if(act_.wake&&e.boss){flash=1;fcol='160,255,200';shake=14;for(let i=-3;i<4;i++)parts.push({z:1,w:7,x:P.x,y:P.y-10+i*4,x2:e.x,y2:e.y-10+i*4,t:.5,c:i%2?GRN:'#a6e8c2'})}hitFoe(e,ME.burst,Math.atan2(e.y-P.y,e.x-P.x),2);if(!fighting())return}}
function power(){if(P.pc>0||!pow)return;const e=[...foes].filter(q=>!q.civ).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];if(!e)return;const a=Math.atan2(e.y-P.y,e.x-P.x);face(P,e.x-P.x,e.y-P.y);P.aa=a;P.pc=pow=='dagger'?ME.recall*(1-.05*sk('drc')):3.2;
 if(pow=='dagger'){for(const o of sk('d4')?[-.33,-.11,.11,.33]:[-.22,0,.22])shots.push({x:P.x,y:P.y-8,vx:Math.cos(a+o)*230,vy:Math.sin(a+o)*230,c:'k',t:2,me:1,dmg:ME.dagger/10*(1+.1*sk('dsh')),back:.42,hit:new Set});tone(900,.2,.08,'sawtooth',400)}
 else{shots.push({x:P.x,y:P.y-8,vx:Math.cos(a)*260,vy:Math.sin(a)*260,c:'g',t:1.4,me:1,dmg:3,big:1,hit:new Set});shake=5;tone(300,.35,.12,'sawtooth',60)}}
function updFight(dt){const s=act_;P.ctr-=dt;if(s.ring)for(const e of[P,...foes]){const[a,b,r]=s.ring,u=(e.x/T-a)/r,v=(e.y/T-b)/(r*.72),d=Math.hypot(u,v);if(d>1){e.x=(a+u/d*r)*T;e.y=(b+v/d*r*.72)*T}}P.atk-=dt;if(P.wind>0&&(P.wind-=dt)<=0){P.cool=.62/aspd();swing(1);if(mode!='walk'||act_!=s)return}P.inv-=dt;P.pc-=dt;if((s.fl=(s.fl||0)-dt)<0){flow();s.fl=.3}
 for(const e of foes){if(e.in>0){e.in-=dt;continue}e.fl-=dt;e.tm-=dt;if(e.vx||e.vy){glide(e,e.vx*dt,e.vy*dt);e.vx*=.86;e.vy*=.86;if(Math.abs(e.vx)+Math.abs(e.vy)<6)e.vx=e.vy=0}
  if(e.civ){const q=s.exit;toward(e,q[0]*T,q[1]*T,e.sp,dt);e.life=(e.life||0)+dt;if(Math.hypot(e.x-q[0]*T,e.y-q[1]*T)<14||e.life>9){e.hp=0;s.safe=(s.safe||0)+1}continue}
  e.tt-=dt;e.pt-=dt;if(Math.hypot(e.x-P.x,e.y-P.y)>230&&!e.worm&&!s.free)Object.assign(e,place());
  const V=target(e),dx=V.x-e.x,dy=V.y-e.y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  if(e.boss&&bare())e.hp=Math.min(e.full,e.hp+e.full*.15*dt);
  if(e.boss){updBoss(e,V,dx,dy,d,a,dt);if(mode!='walk'||act_!=s)return;continue}
  if(e.root>0){e.root-=dt;e.f=0;if(e.s=='go')e.tm=Math.max(e.tm,.25);if(e.s!='wind')continue}
  const gun=/gun/.test(e.t),see=V!=P||onScreen(e),cl=clear(e.x,e.y,V.x,V.y),room=V!=P||foes.filter(q=>q.s=='wind'&&q.vp).length<(lv()>12?5:4);
  if(e.s=='go'){const want=e.want||(e.slam?22:15),rg=e.rg||(e.slam?26:20),sp=e.sp*(1+.18*late());
   if(d>want||!cl||e.shot&&!see)seek(e,V,sp,dt);else{e.f=0;face(e,dx,dy);if(e.shot&&d<want*.55)glide(e,-dx/d*sp*.7*dt,-dy/d*sp*.7*dt),e.f=(tm*6)%4;else if((e.shot||e.sp>90)&&e.sp>20&&e.tm>.15){glide(e,-dy/d*e.sd*sp*.45*dt,dx/d*e.sd*sp*.45*dt);e.f=(tm*6)%4;if(Math.random()<dt*.5)e.sd*=-1}}
   if(e.tm<=0&&cl&&see&&room){e.vp=V==P;e.mel=0;
    if(e.shot&&!gun&&e.wp&&d<22){e.mel=1;e.s='wind';e.tm=e.w;e.a=a} // the blade, when somebody gets too close for the power
    else if(e.pw&&e.pt<=0&&d>26&&d<(e.pw=='bolt'?94:e.pw=='dash'?82:78)){e.mv=e.pw;e.s='wind';e.tm=e.pw=='dash'?.45:.6;e.a=a;tone(260,.2,.04,'triangle',560)}
    else if(d<rg){e.s='wind';e.tm=e.w;e.a=a}}}
  else if(e.s=='lunge'){glide(e,Math.cos(e.a)*250*dt,Math.sin(e.a)*250*dt);face(e,Math.cos(e.a),Math.sin(e.a));e.f=(e.f+dt*16)%4;if(d<15&&!e.hitp){e.hitp=1;pose(e,'slash',.25,{a});land(V,e,e.dm);if(mode!='walk'||act_!=s)return}if(e.tm<=0){e.s='go';e.tm=.5}}
  else if(e.s=='wind'&&e.tm<=0){const mv=e.mv;e.mv=0;if(mv){e.pt=2.4+Math.random()*2.6;e.s='go';e.stg=0;e.tm=.5+Math.random()*.4;if(mv=='bolt'){pose(e,'throw',.35,{a});shoot(e,a,98,0,e.dm*.9);tone(420,.15,.05,'sawtooth',160)}else if(mv=='quake'){pose(e,'raise',.6);marks.push({x:V.x,y:V.y,r:21,t:0,T:.68,c:auraOf(e),d:e.dm*1.1})}else{e.s='lunge';e.tm=.32;e.a=a;e.hitp=0;tone(200,.2,.06,'sawtooth',600)}continue}
   pose(e,e.shot&&!e.mel?gun?'aim':'throw':'slash',.3,{a,gun:1});if(e.shot&&!e.mel){const n=e.n||1;for(let i=0;i<n;i++)shoot(e,a+(i-(n-1)/2)*.28,e.ss||88,e.shot);tone(gun?700:420,.1,.05,'square',gun?120:200);if(gun)puff(e.x+Math.cos(a)*12,e.y-11+Math.sin(a)*8,'#ffe9a0',3)}else if(e.slam){shake=5;tone(80,.3,.14,'sawtooth',30);marks.push({x:e.x,y:e.y,r:e.slam,t:0,T:.01,go:1,c:auraOf(e)});for(const q of allies)if(Math.hypot(q.x-e.x,q.y-e.y)<e.slam)knock(q,e);if(ward&&Math.hypot(ward.x-e.x,ward.y-e.y)<e.slam)hurtWard();if(Math.hypot(P.x-e.x,P.y-e.y)<e.slam)hurt(e.dm)}else{const R=25+17*late();if(d>20&&d<R+8)glide(e,Math.cos(a)*(d-16)*late(),Math.sin(a)*(d-16)*late());if(d<R)land(V,e,e.dm);glide(e,Math.cos(a)*6,Math.sin(a)*6)}if(mode!='walk'||act_!=s)return;e.s='go';e.stg=0;e.tm=e.cd*(1-.6*late())*(.8+Math.random()*.5)}}
 for(const e of foes)for(const o of foes)if(e!=o&&(!e.boss||s.duo)){const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy);if(d<13&&d>0)glide(e,dx/d*20*dt,dy/d*20*dt)}
 if(s.heckle&&s.live)for(const c of cast){const h=s.heckle[c.k];if(!h||c.lie)continue;c.hk=(c.hk??h+Math.random()*2)-dt;if(c.hk<.55&&!c.wd){c.wd=1;pose(c,'raise',.6);if(onScreen(c))tone(200,.4,.06,'triangle',420)}if(c.hk<0){c.hk=h+Math.random()*2;c.wd=0;const u=Math.atan2(P.y-8-c.y+12,P.x-c.x);face(c,P.x-c.x,P.y-c.y);pose(c,'throw',.4,{a:u});const f=c.k=='ajax'?'scrap':'fire';shots.push({x:c.x+Math.cos(u)*12,y:c.y-10,vx:Math.cos(u)*(f=='fire'?128:104),vy:Math.sin(u)*(f=='fire'?128:104),c:'o',t:3,dmg:11,fx:f});noise('thump_')}}
 for(const m of marks){if(m.go){m.t+=dt;continue}m.t+=dt;if(m.t>=m.T){m.go=1;m.t=0;shake=4;tone(90,.25,.1,'sawtooth',35);if(m.fx=='water'){noise('splash',.9);for(let i=0;i<24;i++)parts.push({x:m.x+(Math.random()-.5)*m.r,y:m.y,vx:(Math.random()-.5)*50,vy:-60-Math.random()*110,t:.5+Math.random()*.3,c:any_(WET)})}else {if(m.fx=='ice'||m.fx=='fire'||m.fx=='dark'){const C={ice:['#e8f6ff','#8fd0ff','#ffffff'],fire:['#ff8a2a','#ffe08a','#c8321e'],dark:['#07060a','#d6d6e2','#2a2830']}[m.fx];for(let i=0;i<20;i++)parts.push({x:m.x+(Math.random()-.5)*m.r*1.4,y:m.y+(Math.random()-.5)*m.r*.7,vx:(Math.random()-.5)*30,vy:-40-Math.random()*70,t:.4+Math.random()*.3,c:any_(C)});noise(m.fx=='dark'?'zap':'thump_',.6)}else puff(m.x,m.y,'#c9b8a8',8)}if(Math.hypot(P.x-m.x,P.y-m.y)<m.r+2)hurt(m.d)}}marks=marks.filter(m=>!(m.go&&m.t>.25));
 for(const b of beams){b.t+=dt;if(b.t>b.T&&!b.on){b.on=1;b.fx=='water'?noise('splash',1.5):tone(500,.4,.12,'sawtooth',90);shake=5}if(b.on&&b.fx=='water')for(let i=0;i<3;i++){const u=Math.random()*b.l;parts.push({x:b.x+Math.cos(b.a)*u,y:b.y+Math.sin(b.a)*u,vx:(Math.random()-.5)*70+Math.cos(b.a)*60,vy:-20-Math.random()*50,t:.35+Math.random()*.3,c:any_(WET)})}if(b.on&&b.t<b.T+.35){const dx=P.x-b.x,dy=P.y-6-b.y,u=dx*Math.cos(b.a)+dy*Math.sin(b.a),v=Math.abs(-dx*Math.sin(b.a)+dy*Math.cos(b.a));if(u>0&&u<b.l&&v<8)hurt(b.d)}}beams=beams.filter(b=>b.t<b.T+.35);
 for(const q of shots){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.back!=null){q.back-=dt;if(q.back<0){const a=Math.atan2(P.y-8-q.y,P.x-q.x);q.vx=Math.cos(a)*260;q.vy=Math.sin(a)*260;if(!q.ret){q.ret=1;q.hit.clear()}if(Math.hypot(P.x-q.x,P.y-8-q.y)<9)q.t=0}}
  if(q.me){for(const e of foes)if(!q.hit.has(e)&&(Math.hypot(e.x-q.x,e.y-8-q.y)<e.r+(q.big?9:6)||(e.segs||[]).some(s=>Math.hypot(s.x-q.x,s.y-8-q.y)<13))){q.hit.add(e);const f=e.guard;e.guard=0;hitFoe(e,q.dmg*edge(),Math.atan2(q.vy,q.vx));e.guard=f;if(act_!=s)return;if(q.big){q.t=0;puff(q.x,q.y,GRN,12)}}}
  else{if(Math.hypot(P.x-q.x,P.y-8-q.y)<8){q.t=0;hurt(q.dmg);if(mode!='walk')return}if(ward&&Math.hypot(ward.x-q.x,ward.y-8-q.y)<8){q.t=0;hurtWard();if(mode!='walk')return}if(q.t>0)for(const a of allies)if(Math.hypot(a.x-q.x,a.y-8-q.y)<8){q.t=0;knock(a,{x:q.x-q.vx,y:q.y-q.vy});break}}
  if(q.back==null&&hit(q.x,q.y+6))q.t=0}shots=shots.filter(q=>q.t>0);
 if(updAllies(s,dt))return;if(s.raid)updRaid(s,dt);
 if(ward){ward.inv-=dt}
 if(act_!=s||mode!='walk')return; // the fight ended while the enemies were moving
 foes=foes.filter(e=>e.hp>0);
 if(s.k=='fight'&&foes.length<=(s.raid?3:0)){if(s.w<s.waves.length-1){s.w++;mend();wave()}else if(!foes.length&&!s.left?.length&&!s.raid?.exit)return winFight(s)}
 if(s.k=='boss'&&s.sec){s.t+=dt;const N=Math.ceil(s.sec-s.t);if(N!=s.N){s.N=N;goalText=`${s.g} (${Math.max(0,N)}s)`;hud()}if(N<=0)return endBoss()}
 if(s.k=='hold'){if(!s.half&&s.t<s.sec/2){s.half=1;mend()}s.t-=dt;s.sp-=dt;const N=Math.ceil(s.t);if(N!=s.N){s.N=N;goalText=`${s.g} (${Math.max(0,N)}s)`;hud();if(s.barks&&N%9==0)bark(s.barks[s.n++%s.barks.length])}
  if(s.sp<0&&foes.length<(s.max||5)){s.sp=(s.ev||1.5)*(1-.25*late());const l=s.types,k=l[Math.random()*l.length|0];foes.push(foe(k,k=='civ'&&s.src?{x:s.src[0]*T+Math.random()*30,y:s.src[1]*T+Math.random()*50}:place()))}
  if(s.t<=0){if(s.bad&&s.mercy)s.l=[...s.mercy,...s.l];return winFight(s)}}
}
const WET=['#2f78c8','#5aa8ec','#a8dcff','#ffffff'];
// something thrown from one figure to another
function cast_(a,b,u,w=3,t=.24){parts.push({z:1,fx:powOf(a),w,x:a.x+Math.cos(u)*9,y:a.y-12,x2:b.x,y2:b.y-9,t,T:t,c:powOf(a)=='water'?'#5aa8ec':powC(kin(a)||auraOf(a)),au:kin(a)});if(powOf(a)=='water')for(let i=0;i<9;i++)parts.push({x:b.x,y:b.y-9,vx:Math.cos(u)*40+(Math.random()-.5)*80,vy:Math.sin(u)*30-20-Math.random()*50,t:.35+Math.random()*.2,c:any_(WET)})}
// what a runner leaves in the air
function wakeOf(a){const q=powOf(a),c=q=='water'?0:powC(kin(a)||auraOf(a));for(let i=0;i<2;i++)parts.push({x:a.x+(Math.random()-.5)*8,y:a.y-3-Math.random()*20,vx:0,vy:q=='water'?20:-3,t:.25+Math.random()*.3,c:c||any_(WET)});if(q=='zap'&&Math.random()<.4)parts.push({z:1,w:1,x:a.x,y:a.y-2,x2:a.x+(Math.random()-.5)*26,y2:a.y+(Math.random()-.5)*10,t:.12,c})}
// Teammates pick their own enemies, spread out, close in, trade blows and throw what they have. They do not wait for the player.
// what each of them throws: it is drawn as the thing it is, water as water and lightning as lightning
// water, zap (lightning), fire, ice, dark (black fire with black lightning running through it), beam (from the eyes), acid, metal, shove (bare force)
const POWER={jon:'water',hj:'water',sab:'water',tho:'water',cuda:'water',rip:'water',le3:'water',jac:'zap',jol:'zap',ajax:'zap',arc:'zap',vera:'bolt',darek:'fire',pyr:'fire',cha:'fire',cre:'fire',tha:'fire',le2:'fire',cry:'ice',cria:'ice',sto:'dark',tri:'beam',hel:'beam',dead:'beam',kor:'acid',ath:'metal',hard:'shove',verus:'shove',hav:'shove',heng:'shove',vane:'shove'},powOf=c=>c.pw_||POWER[c.k]||{water:'water',fire:'fire',volt:'zap'}[c.t];
const FAST={jol:104,jac:112,vera:114},ZIPS=/^(vera|jac)$/,SWIFT=/^(jac|hj|jon|tri|cuda|gar)$/,THROWS=/^(ajax|jol|jac|darek|sab|tho|cha|df|sto|dead|rea|ath|mik|hard|pyr)$/;
function updAllies(s,dt){const l=foes.filter(q=>!q.civ&&!(q.in>0)&&q.hp>0);
 for(const[i,a]of allies.entries()){a.cd-=dt;a.tt-=dt;const sp=FAST[a.k]||72,n=Math.hypot(P.x-a.x,P.y-a.y);a.fast=sp>90;
  if(!s.free&&n>250){Object.assign(a,spot(P.x,P.y,24+i*6));a.rt=null}
  if(!a.tg||!l.includes(a.tg)||!(a.tt>0)){a.tt=2.4+Math.random()*2;let b=1e9;a.tg=null;for(const q of l){const v=Math.hypot(q.x-a.x,q.y-a.y)+80*allies.filter(o=>o!=a&&o.tg==q).length+Math.random()*30;if(v<b){b=v;a.tg=q}}a.rng=/^(darek|sab)$/.test(a.k)&&Math.random()<.6}
  const e=a.tg;if(!e){if(n>40+i*9)seek(a,P,sp,dt);else a.f=0;continue}
  const dx=e.x-a.x,dy=e.y-a.y,d=Math.hypot(dx,dy)||1,u=Math.atan2(dy,dx),cl=clear(a.x,a.y,e.x,e.y),R=e.r+13,far_=a.k=='tho'||a.rng,seen=onScreen(a);
  if(a.k=='jac'&&seen&&!calm&&Math.random()<dt*9){const q=Math.random()*6.28;parts.push({z:1,w:1,x:a.x+Math.cos(q)*7,y:a.y-12+Math.sin(q)*10,x2:a.x+Math.cos(q+1)*13,y2:a.y-12+Math.sin(q+1)*14,t:.09,c:AC.y})}
  if(a.zp>0){a.zp-=dt;face(a,dx,dy);glide(a,dx/d*Math.min(360*dt,d),dy/d*Math.min(360*dt,d));a.f=(a.f+dt*18)%4;wakeOf(a);if(d>R+6&&a.zp>0)continue;a.zp=0;a.cd=-.01}
  if(a.bk>0){a.bk-=dt;face(a,dx,dy);glide(a,-dx/d*300*dt,-dy/d*300*dt);a.f=(a.f+dt*18)%4;wakeOf(a);continue}
  if(a.ps?.k!='reel'){if(far_?d>104||!cl:d>R+4||!cl)seek(a,e,sp,dt);else if(far_&&d<58){glide(a,-dx/d*sp*.8*dt,-dy/d*sp*.8*dt);face(a,dx,dy);a.f=(a.f+dt*6)%4}else{face(a,dx,dy);a.sd??=i%2?1:-1;glide(a,-dy/d*a.sd*sp*.4*dt,dx/d*a.sd*sp*.4*dt);a.f=(a.f+dt*5)%4;if(Math.random()<dt*.6)a.sd*=-1}}
  if(a.cd<0&&cl&&(d<R+10||(far_||ZIPS.test(a.k))&&d<140||THROWS.test(a.k)&&d<104)){
   // a speedster is across the gap before the eye catches up; half the time she throws first
   if(ZIPS.test(a.k)&&d>R+10&&a.shot_){a.shot_=0;a.zp=.45;if(seen)noise(a.k=='jac'?'zap':'thump_',.5);continue}
   const near_=d<R+10&&!far_,w=wpn(a),fx=powOf(a);a.cd=(a.fast?.8:1.05)+Math.random()*.5;face(a,dx,dy);pose(a,near_?w?'slash':'punch':w=='gun'?'aim':'throw',.38,{a:u});
   if(a.k=='tho'&&(a.n_=(a.n_|0)+1)%2){sprout(e.x,e.y,'v');if(!e.boss){e.root=1.3;if(e.s=='go')e.f=0}for(let j=0;j<8;j++)parts.push({x:e.x+(Math.random()-.5)*16,y:e.y,vx:(Math.random()-.5)*30,vy:-30-Math.random()*40,t:.5,c:j%2?'#5a9a50':'#3d7a48'});if(seen)noise('vine',.8)}
   else if(!near_||/^(ajax|jol|jac)$/.test(a.k)){cast_(a,e,u,near_?2:3);if(seen&&fx&&!near_)noise({water:'splash',zap:'zap'}[fx]||'thump_',.45)}
   if(a.k=='jac'){const o=l.filter(q=>q!=e&&Math.hypot(q.x-e.x,q.y-e.y)<64&&clear(e.x,e.y,q.x,q.y))[0];if(o){parts.push({z:1,fx:'zap',w:2,x:e.x,y:e.y-9,x2:o.x,y2:o.y-9,t:.22,c:AC.y});hitFoe(o,.5,Math.atan2(o.y-e.y,o.x-e.x),0,1);if(act_!=s)return 1}}
   if(seen&&near_&&Math.random()<.6)noise('clang',.35);
   hitFoe(e,e.boss?.5:(near_?1.5:far_?1.35:1.1)*(1+.5*late())*(s.rush?2.6:1),u,0,1);if(act_!=s)return 1;if(ZIPS.test(a.k)){if(near_){if(Math.random()<.6){a.bk=.24;a.cd=.35;a.shot_=0}else a.shot_=1}else a.shot_=1}if(near_&&Math.random()<.35)a.tt=0}}
 for(const a of allies)for(const o of[...allies,P])if(o!=a){const dx=a.x-o.x,dy=a.y-o.y,d=Math.hypot(dx,dy);if(d<22&&d>0)glide(a,dx/d*34*dt,dy/d*34*dt)}}
// the fight goes on without him: everybody still on their feet is paired off where they stand
function carry_(){const A=allies.map(a=>({...npc(a.k,0,0),x:a.x,y:a.y,d:a.d})),B=foes.filter(f=>f.hp>0).map(f=>({...npc(f.k,0,0),x:f.x,y:f.y,vk:f.vk,wp:f.wp,au:f.au}));for(const a of A){let b=B.filter(q=>!q.vs).sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y))[0];const q=spot(a.x,a.y,24);if(!b){const k=any_(REBS.slice(0,5));B.push(b={...npc(k,0,0),...q,vk:vary(k,Math.random()*40|0)})}else if(Math.hypot(b.x-a.x,b.y-a.y)>60){b.x=q.x;b.y=q.y}a.vs=b;b.vs=a}carried_=[...A,...B.filter(b=>b.vs)]}
// looking for things in the middle of a fight: walk over them
function updRaid(s,dt){s.since+=dt;for(const p of s.left)if(Math.hypot(P.x-p.x,P.y-p.y)<16){s.since=0;s.left=s.left.filter(q=>q!=p);kept.l.push(p.i);chime();puff(p.x,p.y-8,'#8fe0ff',10);bark(s.raid.each?.[p.i]);count();if(!s.left.length){s.rush=!s.raid.exit;goalText=s.raid.then||goalText;hud();if(s.raid.exit)setTimeout(()=>{if(act_==s)bark(s.raid.told)},1900)}break}
 if(s.raid.exit){if(foes.length<5&&(s.rs=(s.rs||0)-dt)<0){s.rs=2.2;foes.push(foe(any_(['reb','reb','quick','gun']),place()))}if(!s.left.length&&Math.hypot(P.x-s.raid.exit[0]*T,P.y-s.raid.exit[1]*T)<20){carry_();winFight(s);cast=carried_;allies=[];return}return}
 if(!foes.length&&s.left.length&&!s.calm){s.calm=1;s.since=9;bark(s.raid.clear)}}
function winFight(s){if(s.side)return sideWon(s);P.wind=0;for(const a of allies)a.fast=0;foes=[];shots=[];marks=[];beams=[];P.hp=P.max;act_=null;setTimeout(()=>done(s.l),420)}
function updBoss(e,V,dx,dy,d,a,dt){
 if(e.segs){let p=e;for(const s of e.segs){const q=Math.hypot(p.x-s.x,p.y-s.y);if(q>8){s.x+=(p.x-s.x)*(1-8/q);s.y+=(p.y-s.y)*(1-8/q)}p=s}}
 if(e.s=='go'){const far=e.far||20;const mate=act_.duo?.find(o=>o!=e&&o.hp>0);if(mate&&e.flank&&d>12){const u=Math.atan2(P.y-mate.y,P.x-mate.x),X=P.x+Math.cos(u)*(far-3),Y=P.y+Math.sin(u)*(far-3);free(X,Y)&&clear(e.x,e.y,X,Y)&&Math.hypot(X-e.x,Y-e.y)>5?toward(e,X,Y,e.sp,dt):d>far?toward(e,V.x,V.y,e.sp,dt):(e.f=0,face(e,dx,dy))}else if(d>far)toward(e,V.x,V.y,e.sp,dt);else if(e.far&&d<far-24)glide(e,-dx/d*e.sp*dt,-dy/d*e.sp*dt),face(e,dx,dy);else{e.f=0;face(e,dx,dy)}
  if(e.tm<=0&&mate&&/wind|do/.test(mate.s))e.tm=.2;
  if(e.tm<=0){let m=e.moves[e.mi++%e.moves.length];if(m=='blitz'){m='dash';e.chain=2}e.m=m;e.s='wind';e.a=a;const hard=(e.hp/e.full<.5?.74:.88)*(1-.12*late());e.tm={dash:.65,volley:.5,ring:.8,slam:.15,rocks:.15,beam:.15,wave:.7,call:.5,strike:.42,spin:.6,hammer:.85}[m]*hard;if(m=='beam')e.a=a;if(m=='strike'&&d>30||m=='hammer'&&d>34){e.s='go';e.tm=.25}tone(240,.18,.05,'triangle',480)}}
 else if(e.s=='wind'){if(e.tm<=0){const c=auraOf(e)||'r';e.s='rest';e.tm=(e.rest||.75)*(1-.15*late())*(e.hp<e.full/2?.75:.9);pose(e,/dash|strike|hammer/.test(e.m)||e.m=='slam'&&WEP[e.k]=='great'?'slash':e.m=='call'?'point':/ring|spin|slam|rocks/.test(e.m)?'raise':e.m=='volley'&&/^(tri|cuda|cre)$/.test(e.k)?'aim':'throw',e.m=='dash'?.42:.4,{a,gun:1});switch(e.m){
   case'dash':e.s='do';e.tm=.42;e.hitp=0;break;
   case'strike':if(d<30)land(V,e,worth(e,'strike'));glide(e,Math.cos(a)*7,Math.sin(a)*7);e.tm=.45;break;
   case'hammer':shake=6;tone(80,.3,.14,'sawtooth',30);marks.push({x:e.x,y:e.y,r:e.slam,t:0,T:.01,go:1,c:auraOf(e)});if(Math.hypot(P.x-e.x,P.y-e.y)<e.slam)hurt(worth(e,'hammer'));e.tm=1;break;
   case'volley':for(let i=-1;i<2;i++)shoot(e,a+i*.3,100,c);break;
   case'ring':for(let i=0;i<11;i++)shoot(e,a+i*.571,72,c);shake=3;break;
   case'spin':e.sp0=0;for(let i=0;i<4;i++)setTimeout(()=>{if(foes.includes(e)&&mode=='walk')for(let j=0;j<4;j++)shoot(e,a+i*.4+j*1.571,84,c)},i*170);break;
   case'slam':marks.push({x:V.x,y:V.y,r:32,t:0,T:.75,c,fx:powOf(e),d:worth(e,'slam')});e.tm=1.2;break;
   case'rocks':for(let i=0;i<4;i++)marks.push({x:V.x+(i?Math.cos(i*2.1)*40:0),y:V.y+(i?Math.sin(i*2.1)*34:0),r:20,t:-i*.14,T:.72,c:powOf(e)=='water'?'u':c,fx:powOf(e),d:worth(e,'rocks')});e.tm=1.3;break;
   case'beam':beams.push({x:e.x,y:e.y-(powOf(e)=='beam'?17:10),a,l:230,t:0,T:.66,c:powOf(e)=='water'?'u':c,fx:powOf(e),d:worth(e,'beam')});e.tm=1.35;break;
   case'wave':{const gap=Math.floor(Math.random()*5)+1,n=8;for(let i=0;i<n;i++)if(Math.abs(i-gap)>0){const o=(i-(n-1)/2)*15;shots.push({x:e.x-Math.sin(a)*o,y:e.y-8+Math.cos(a)*o,vx:Math.cos(a)*78,vy:Math.sin(a)*78,c,t:3,dmg:worth(e,'shot')})}break}
   case'call':for(const k of(e.adds||'reb,reb').split(','))if(foes.length<5)foes.push(foe(k,place()))}
   if(!/dash|strike|hammer/.test(e.m)){const q=powOf(e);q=='water'&&e.m!='beam'?noise('splash',.8):q=='zap'?noise('zap',1):tone(300,.2,.08,'sawtooth',90)}}else if(e.m=='dash'&&e.tm>.25)e.a=a}
 else if(e.s=='do'){const x=e.x,y=e.y;glide(e,Math.cos(e.a)*(e.ds||230)*dt,Math.sin(e.a)*(e.ds||230)*dt);face(e,Math.cos(e.a),Math.sin(e.a));e.f=(e.f+dt*14)%4;if(d<e.r+9&&!e.hitp){e.hitp=1;land(V,e,worth(e,'dash'))}if(SWIFT.test(e.k))wakeOf(e);if(e.tm<=0||(Math.hypot(e.x-x,e.y-y)<.4)){if(e.chain>0){e.chain--;e.s='wind';e.m='dash';e.a=a;e.tm=.36}else{e.s='rest';e.tm=e.rest||.8}}}
 else if(e.s=='rest'){e.f=0;if(e.tm<=0){e.s='go';e.tm=(e.gap||.45)*(1-.6*late())*(.7+Math.random()*.6)}}
}

// ---------- street ball and tag ----------
function startStick(){game={me:0,them:0,first:0,wait:0};cast=cast.filter(c=>!['tom','pip','boy','girl','lynn'].includes(c.k)||c.l);allies=[];resetBall()}
function resetBall(){P.x=22.5*T;P.y=38*T;P.dash=0;game.ball={x:31*T,y:38*T,held:0};game.kids=['tom','pip','boy','girl'].map((k,i)=>npc(k,36+(i%2)*3,35.5+i*1.7,2));game.pal=npc('lynn',23,36);game.wait=.8;goalText=`Stick ’Em: you ${game.me}, them ${game.them}`;hud()}
const pile=()=>['boy+|STICK! Stick, stick, I’m stuck!','note|Flat on the cobblestones with three kids on top of him, hood knocked back, face open to the sky.','midh+pile|…','lynn+|I KNEW it! I knew you could smile!','tom|That don’t count, he barely—'];
function updStick(dt){const G=game,b=G.ball;if(G.wait>0){G.wait-=dt;return}
 P.x=Math.max(21.4*T,Math.min(43.6*T,P.x));P.y=Math.max(35.4*T,Math.min(42.3*T,P.y));
 if(!b.held&&Math.hypot(P.x-b.x,P.y-b.y)<11){b.held=1;tone(500,.1)}
 const sp=47+G.me*8-Math.min(G.them,5)*4,near2=[...G.kids].sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,2);
 for(const[i,k]of G.kids.entries()){let tx,ty;if(b.held&&near2.includes(k)){tx=P.x+14*(i%2);ty=P.y+(i-1.5)*9;if(Math.hypot(P.x-k.x,P.y-k.y)<26){tx=P.x;ty=P.y}}else{tx=(37+(i%2)*2)*T;ty=(36+i*1.7)*T+Math.sin(tm*2+i)*8}
  walk(k,tx,ty,k.stun>0?(k.stun-=dt,8):sp*(1-.07*i),dt);
  if(b.held&&Math.hypot(P.x-k.x,P.y-k.y)<(P.dash>0?14:7)&&!(k.stun>0)){if(P.dash>0){k.stun=1.1;continue}b.held=0;G.them++;shake=4;tone(140,.3,.1);const f=!G.first;G.first=1;G.wait=9;say(f?pile():['pip+|STICK! You’re stuck! Those are the rules!'],resetBall);return}}
 walk(G.pal,b.x-30,b.y-20,50,dt);
 if(b.held&&P.x>42.6*T){b.held=0;G.me++;chime();G.wait=9;const f=!G.first;G.first=1;const won=G.me>1;say([...(f?['note|You cross the line, and all of them hit you at once.',...pile()]:[]),'lynn+|'+(won?'We won! We WON! Take that, Tommin!':'YES! One more!')],won?()=>{game=null;fade(()=>{idx++;step()})}:resetBall)}}
// Capture the flag. Three rounds. Red plays as a team, and blue is three people. MidKnight can slow them down; he cannot be everywhere.
function startTag(s){s.r=-1;cast=cast.filter(c=>!/^(jol|ajax|darek|rix|dar)$/.test(c.k));allies=[];tagRound(s)}
function tagRound(s){s.r++;s.u=0;s.fl=0;s.hits=0;s.pin=0;s.wall=null;s.j='wait';s.said={};const B=pos(s.hx,s.hy),R=pos(s.x,s.y),at=(k,o,x,y,d)=>({...npc(k,0,0,d),x:o.x+x,y:o.y+y});P.x=B.x+22;P.y=B.y-14;P.lie=0;P.ps=null;P.d=3;trail=[];
 s.o={rix:at('rix',B,46,-26,3),dar:at('dar',B,s.r==1?52:16,s.r==1?4:12,3),jol:at('jol',R,-34,16,2),ajax:at('ajax',R,-14,30,2),darek:at('darek',R,-40,-6,2)};if(s.r>1)Object.assign(s.o.ajax,{x:R.x+16,y:R.y+16}),Object.assign(s.o.darek,{x:R.x-26,y:R.y+20});
 goalText=['Round 1 of 3: guard the blue flag. Dash into whoever comes for it','Round 2 of 3: stop Joltra. Dash into her','Round 3 of 3: take the red flag yourself'][s.r];hud()}
function updTag(s,dt){const o=s.o,B=pos(s.hx,s.hy),R=pos(s.x,s.y),D_=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),once_=(k,f)=>{if(!s.said[k]){s.said[k]=1;f()}},go=(a,x,y,sp)=>a.lie||a.ps?.k=='reel'?0:walk(a,x,y,sp,dt),floor_=(a,b)=>{const u=aim_(a,b);pose(a,wpn(a)?'slash':'punch',.4,{a:u});b.lie=1;b.ok=1;b.t0=tm;shake=6;puff(b.x,b.y-6,'#c9b8a8',9);tone(100,.3,.13,'triangle',40)},zap=(a,b)=>{const u=aim_(a,b);pose(a,'throw',.45,{a:u});parts.push({z:1,w:4,x:a.x,y:a.y-12,x2:b.x,y2:b.y-10,t:.35,c:powC(kin(a))});pose(b,'reel',.6,{a:u});shake=8;tone(300,.4,.12,'sawtooth',60)};
 s.u+=dt;const u=s.u,mid_={x:(B.x+R.x)/2-6,y:(B.y+R.y)/2};for(const k in o)if(k!='jol')o[k].fast=0;o.jol.fast=1;if(s.pin>0&&(s.pin-=dt)<=0){P.lie=0;P.ps=null}
 if(u<1.1)return;once_('go',()=>{tone(620,.25,.08,'square',900);bark(['rix|Stay at the base. And stay out of my way.','rix|Again! Straight through!','mid|I’ll take the flag. Just hold them.'][s.r])});
 // the seam: Rix always runs the centre, alone, and Joltra is always faster
 if(!o.rix.lie){go(o.rix,mid_.x,mid_.y,92);if(s.r==1)go(o.dar,mid_.x-26,mid_.y+18,70)}
 if(s.j=='wait'&&u>1.4)s.j=s.r==1?'flag':'rix';
 const J=o.jol,spd=s.r?128:120;
 if(J.stun>0){J.stun-=dt;J.f=0}
 else if(s.j=='rix'){if(o.rix.lie)s.j='flag';else if(go(J,o.rix.x+12,o.rix.y-2,spd)||D_(J,o.rix)<17){floor_(J,o.rix);bark(s.r?'note|Joltra goes through Rix without breaking stride.':'note|Joltra drops Rix into a stack of crates.');s.j='flag'}}
 else if(s.j=='flag'){if(s.r==2&&!s.said.pin&&u<11){go(J,mid_.x+20,mid_.y-10,spd)}else if(go(J,B.x+3,B.y+3,spd)||D_(J,B)<9){s.fl=1;s.j='home';tone(500,.2,.08,'triangle',900);bark(['jol|Got it! Bye!','jol|Too slow! Love you!','jol|Got it!'][s.r])}}
 else if(s.j=='home'){if(go(J,R.x-8,R.y+6,s.r?118:104)||D_(J,R)<12){chime();s.o.jol.f=0;s.said={};const r=s.r;return say(s.q[r],r<2?()=>fade(()=>tagRound(s)):()=>done(s.l))}}
 // he can knock her off her feet, twice in a round. She gets up
 if(P.dash>0&&D_(P,J)<15&&!(J.stun>0)&&s.hits<2&&s.j!='rix'){s.hits++;J.stun=1.5;pose(J,'reel',.6,{a:aim_(P,J)});puff(J.x,J.y-10,'#fff1d8',9);tone(150,.25,.1,'triangle',60);shake=5;if(s.fl){s.fl=0;s.j='flag';bark('jol|Ow! Okay, good one! Give it back!')}else bark('jol|Whoa! Okay! He’s quick!')}
 // round one: Daren's wall, and what Ajax thinks of it
 if(s.r==0){if(u>1.8)once_('wall',()=>{s.wall={x:o.dar.x+42,y:o.dar.y+4,t:tm};pose(o.dar,'raise',.9);shake=6;tone(70,.5,.15,'sawtooth',30);dust(s.wall.x,s.wall.y,14,20)});
  if(s.wall){go(o.ajax,s.wall.x+20,s.wall.y+2,84);if(D_(o.ajax,s.wall)<24){pose(o.ajax,'punch',.5,{a:3.14});dust(s.wall.x,s.wall.y-10,40,26);shake=12;boom();s.wall=null;bark('ajax|Knock knock, bud!')}}
  go(o.darek,o.dar.x+4,o.dar.y-22,74);if(!o.dar.lie&&D_(o.darek,o.dar)<26)floor_(o.darek,o.dar)}
 else if(s.r==1){for(const[a,b]of[[o.ajax,o.dar],[o.darek,o.rix]])if(!b.lie){go(a,b.x+15,b.y,88);if(D_(a,b)<22)floor_(a,b)}once_('sab',()=>bark('sab|You’re being beaten by coordination, not strength.'))}
 else{ // round three: half a reach from the flag
  if(!s.said.pin){if(D_(P,R)<78&&!(P.dash>0))go(o.darek,P.x+(P.x<R.x?16:-16),P.y+8,40);
   if(D_(P,R)<27)once_('pin',()=>{zap(o.ajax,P);P.x-=Math.sign(R.x-P.x||1)*6;s.pin=2.6;setTimeout(()=>{if(act_==s&&s.r==2){P.lie=tm;aim_(o.darek,P);pose(o.darek,'guard',1.6);tone(90,.3,.14,'triangle',40)}},420);bark('darek|Down. Stay down.');s.j=s.j=='home'?'home':'flag'})}
  else if(!P.lie||D_(o.darek,P)>15)go(o.darek,P.x+12,P.y+4,120);
  if(!o.dar.lie&&u>4){go(o.ajax,s.said.pin?o.ajax.x:R.x+12,s.said.pin?o.ajax.y:R.y+14,60)}}
 if(s.pin>0){P.x-=0}}

// ---------- sneaking ----------
function sees(p){if(p.mel)return Math.hypot(P.x-p.x,(P.y-p.y)*1.15)<p.r;const dx=P.x-p.x,dy=P.y-p.y,d=Math.hypot(dx,dy);if(d>66)return 0;let a=Math.atan2(dy,dx)-p.a;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>.48&&d>10)return 0;return clear(p.x,p.y,P.x,P.y)}

// ---------- movement ----------
const hit=(x,y)=>{const i=Math.floor(x/T),j=Math.floor(y/T);return i<0||j<0||i>=MW||j>=MH||solid[j*MW+i]};
const free=(x,y)=>!hit(x-4,y-4)&&!hit(x+4,y-4)&&!hit(x-4,y)&&!hit(x+4,y);
const clear=(x,y,X,Y)=>{const d=Math.hypot(X-x,Y-y);for(let i=4;i<d;i+=4)if(hit(x+(X-x)*i/d,y+(Y-y)*i/d-2))return 0;return 1};
const face=(o,dx,dy)=>{o.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)};
function walk(o,tx,ty,sp,dt){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<2){o.f=0;return 1}const m=Math.min(d,sp*dt);o.x+=dx/d*m;o.y+=dy/d*m;face(o,dx,dy);o.f=(o.f+dt*8)%4;return 0}
const keys={};let kb=0,joy=null;
// The movement wheel stays in the bottom right corner. Two quick taps on it, or two quick swipes the same way, are a dash.
const wheel=$('stick'),knob=wheel.firstElementChild;let tapT=-9,flick=null,sw=null;
const clock=()=>performance.now()/1000,canDash=()=>mode=='walk'&&(fighting()||!!game||/run|tag|chase/.test(act_?.k||''));
function stickOff(){joy=sw=null;knob.style.transform='';wheel.classList.remove('on')}
function steer(e){let x=e.clientX-joy.x,y=e.clientY-joy.y;const d=Math.hypot(x,y)||1,R=joy.r,m=Math.min(d,R);x*=m/d;y*=m/d;joy.m=m/R;joy.dx=m<7?0:x/R;joy.dy=m<7?0:y/R;knob.style.transform=`translate(${x}px,${y}px)`}
function swipe(e){const t=clock();if(joy.m<.35){sw={x:e.clientX,y:e.clientY,t,back:1};return}if(!sw||sw.done)return;const x=e.clientX-sw.x,y=e.clientY-sw.y;if(Math.hypot(x,y)<18)return;sw.done=1;if(t-sw.t>.22){flick=null;return}
 const a=Math.atan2(y,x);if(flick&&t-flick.t<.5&&Math.cos(a-flick.a)>.7){flick=null;if(canDash())dash(a)}else flick={a,t}}
wheel.addEventListener('pointerdown',e=>{e.preventDefault();kb=0;audio();if(mode!='walk'||joy)return;const q=wheel.getBoundingClientRect(),t=clock();joy={id:e.pointerId,x:q.left+q.width/2,y:q.top+q.height/2,r:q.width*.4,t,sx:e.clientX,sy:e.clientY};try{wheel.setPointerCapture(e.pointerId)}catch{}wheel.classList.add('on');steer(e);sw={x:e.clientX,y:e.clientY,t};
 if(t-tapT<.3){tapT=-9;if(canDash())dash(joy.m>.3?Math.atan2(joy.dy,joy.dx):null)}});
wheel.addEventListener('pointermove',e=>{if(joy&&e.pointerId==joy.id){steer(e);swipe(e)}});
cv.addEventListener('pointerdown',()=>{kb=0;audio();if(mode=='meter')press()});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(meter)meter.hold=0;if(joy&&e.pointerId==joy.id){tapT=n=='pointerup'&&clock()-joy.t<.22&&Math.hypot(e.clientX-joy.sx,e.clientY-joy.sy)<12?clock():-9;stickOff()}});
addEventListener('contextmenu',e=>e.preventDefault());
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d'};
addEventListener('keydown',e=>{kb=1;const k=KM[e.key]||KM[e.key.toLowerCase()];if(k)keys[k]=1;
 if((e.key==' '||e.key=='Enter'||e.key=='e')&&!(e.target.tagName=='BUTTON'&&!e.target.classList.contains('rd'))){e.preventDefault();if(e.repeat)return;audio();if(mode=='talk')next();else if(mode=='meter')press();else act()}
 if(mode=='talk'&&(e.key=='Backspace'||e.key=='ArrowLeft')){e.preventDefault();reread()}
 if(mode=='walk'){if(e.key=='Shift')dash();if(e.key.toLowerCase()=='x'&&fighting())power();if(e.key.toLowerCase()=='f'&&!e.repeat)heavy();if(e.key.toLowerCase()=='c')burst()}
 if(e.key=='Escape'){if(mode=='panel'&&($('bk')||$('cl')))($('bk')||$('cl')).click();else pause()}});
addEventListener('keyup',e=>{const k=KM[e.key]||KM[e.key.toLowerCase()];if(k)keys[k]=0;if(meter)meter.hold=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;stickOff()});
const btn=(i,f)=>$(i).addEventListener('pointerdown',e=>{e.preventDefault();audio();f()});
btn('act',()=>mode=='meter'?press():act());btn('dash',dash);btn('pow',power);btn('hvy',heavy);btn('bst',burst);
function press(){if(!meter?.on)return;meter.hold=1;if(meter.mash){meter.v=Math.min(1,meter.v+.12);tone(200+meter.v*300,.06,.05)}}
// a: the way to go. Without one it follows the wheel, or the way he faces when he is standing still
function dash(a=null){if(mode!='walk'||P.dc>0)return;P.dd=a??(joy&&joy.m>.15||keys.l||keys.r||keys.u||keys.d?null:FACE[P.d]);P.dash=.26;P.dc=ME.rest;P.dsp=ME.dash/.26*dodge();tone(300,.15,.05,'sawtooth',700)}
function act(){if(mode!='walk')return;if(game)return dash();if(fighting())return strike();near?.f()}
// ---------- eternium ----------
// Chunks are strewn through every place you can walk around in, always in the same spots for a given chapter.
let chunks=[],hid=[]; // hid: things to search. Some hold a chunk, some hold nothing
const ROAM=/^(go|pick|sneak|lamps)$/;
function roams(n){const l=LEVELS[n];let m=l.map;const r=new Set;for(const s of l.steps){if(s.k=='scene')m=s.map;if(ROAM.test(s.k)&&m!='home')r.add(m)}return r}
// how many chunks each chapter holds, prologue first. They are shared out between the places in it
const CHUNKS=[4,1,2,3,2,3,5,1,1,7,4,5,1,3,7,3,3,3,7,5,1,8,5,5,5,5,5,3,10,8];
const BIG=/maddox|market|taipan|foundry|square|mesa|hilltown|gate|castle|jungle|ravine|party|edge/,lots={};
function lotsOf(n){if(lots[n])return lots[n];const r=[...roams(n)];if(!r.length)r.push(LEVELS[n].map);const o={};for(const m of r)o[m]=BIG.test(m)?3:2;let d=CHUNKS[n]-r.reduce((a,m)=>a+o[m],0);for(let i=0;d;i++){const m=r[d>0?i%r.length:r.length-1-i%r.length];if(d<0&&!o[m])continue;o[m]+=Math.sign(d);d-=Math.sign(d)}return lots[n]=o}
const lot=(m,n=num)=>lotsOf(n)[m]|0,chunkTotal=n=>CHUNKS[n];
const gotIn=n=>Object.entries(st.got).reduce((a,[k,v])=>a+(k.split(':')[0]==n?Math.min(lot(k.split(':')[1],n),v.filter(x=>typeof x=='number').length):0),0);
function reachable(){const px=Math.floor(P.x/T),py=Math.floor((P.y-2)/T),seen=new Uint8Array(MW*MH),q=[py*MW+px];seen[q[0]]=1;for(let i=0;i<q.length;i++){const c=q[i],x=c%MW;for(const n of[x?c-1:-1,x<MW-1?c+1:-1,c-MW,c+MW])if(n>=0&&n<MW*MH&&!seen[n]&&!solid[n]&&free((n%MW)*T+8,Math.floor(n/MW)*T+11)){seen[n]=1;q.push(n)}}return q}
function strew(){const key=num+':'+mapName;chunks=[];hid=[];sides();for(const l of lamps)if(l.set&&l.off)l.set(1);if(!lot(mapName))return;
 let sd=num*7919+[...mapName].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);sd=Math.abs(sd)%2147483646+1;const R=()=>(sd=sd*16807%2147483647)/2147483647;
 const q=reachable().filter(c=>mapName!='maze'||c<33*MW); // nothing to rummage for in the cavern where Vane waits
 const ok=q.sort((a,b)=>a-b).filter(c=>{const X=c%MW*T+8,Y=Math.floor(c/MW)*T+11;return!objs.some(o=>o.y>Y&&o.y-o.c.height<Y&&X>o.x-6&&X<o.x+o.c.width+6)&&Math.hypot(X-L.at[0]*T,Y-L.at[1]*T)>40});
 const got=st.got[key]||[],put_=[],need=lot(mapName);for(let i=0;i<1400&&put_.length<need+2&&ok.length;i++){const c=ok[R()*ok.length|0],p={x:c%MW*T+8,y:Math.floor(c/MW)*T+11,i:put_.length};if(put_.every(o=>Math.hypot(o.x-p.x,o.y-p.y)>(i<600?120:i<1100?60:20))&&!side.some(o=>[o,...o.at].some(q=>Math.hypot(q.x-p.x,q.y-p.y)<34)))put_.push(p)}
 // in the streets one of them is inside a lamp that has gone dark
 let rest=put_.slice(1);const posts=lamps.filter(l=>l.set);if(need>1&&/maddox|market|foundry|square|mesa|gate|party/.test(mapName)&&posts.length&&!LEVELS[num].steps.some(s=>s.k=='lamps')){const l=posts[R()*posts.length|0];l.id=1;if(!got.includes(1))l.set(0);rest=rest.filter(p=>p.i!=1)}
 const K=/hall|castle|bunker|war|ware|cellar|arena|camp|prep|stands|party/.test(mapName)?['sack','chest','jar']:/jungle|forest|hills|lake|field|bluff|falls|cave|ravine|tunnel/.test(mapName)?['stump','cairn','sack']:['sack','jar','cairn'];
 chunks=put_.slice(0,1).filter(p=>!got.includes(p.i));hid=rest.map(p=>({...p,k:K[R()*3|0],has:p.i<need&&!got.includes(p.i),done:p.i<need&&got.includes(p.i)}))}
function search(h){h.done=1;tone(180,.18,.07,'triangle',90);puff(h.x,h.y-6,'#c9b8a8',7);if(!h.has)return bark(['note|Nothing but dust.','note|Empty.','note|A spider, and it was here first.'][h.i%3]);keep(h.i,1);chime();for(let i=0;i<12;i++)parts.push({x:h.x,y:h.y-8,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,t:.6,c:EL[h.i%2?'o':'b'][i%2]});bark('note|A chunk of eternium, tucked out of sight.')}
const keep=(id,n)=>{const k=num+':'+mapName;(st.got[k]??=[]).push(id);st.et+=n;save();tellAll();$('et').classList.add('up');setTimeout(()=>$('et').classList.remove('up'),500);hud()};
function wave_(l){l.off=0;P.wv=.5;P.wa=Math.atan2(l.y+14-P.y,l.x-P.x);face(P,l.x-P.x,l.by-P.y);tone(330,.3,.06,'triangle',990);setTimeout(()=>{l.set(1);l.woke=1;for(let i=0;i<14;i++)parts.push({x:l.x,y:l.y+4,vx:(Math.random()-.5)*60,vy:-20-Math.random()*40,t:.5+Math.random()*.4,c:EL[l.c][i%2]})},140);
 if(l.id&&!(st.got[num+':'+mapName]||[]).includes(l.id)){keep(l.id,1);bark('note|The lamp answers his aura. A loose chunk of eternium drops from its housing.')}
 const s=act_;if(s?.k=='lamps'&&s.left.includes(l)){s.left=s.left.filter(q=>q!=l);count();if(!s.left.length){const a=act_;act_=null;setTimeout(()=>done(a.l),500)}}}
// ---------- armor ----------
// A piece is {s: slot, w: weight, r: rarity}. Nothing here changes how he looks in the world.
const SLOTS=['helmet','chestplate','greaves','pants','boots'],WT=['Light','Medium','Heavy'],RAR=['Common','Uncommon','Rare','Legendary'],RC=['#ff9a2e','#4f94ff','#ffe640','#ffffff'];
const armOf=i=>[[1,3,5,7],[5,6,9,12],[8,12,16,20]][i.w][i.r]+(i.s==1?[1,2,5][i.w]:0);
const asOf=i=>[[2,4,7,10],[0,0,0,0],[-2,-4,-6,-8]][i.w][i.r],ddOf=i=>[[4,6,8,10],[0,0,0,0],[-6,-7,-8,-10]][i.w][i.r],hvOf=i=>[[0,0,0,0],[1,2,3,5],[3,7,10,15]][i.w][i.r],crOf=i=>[[1,2,3,5],[0,1,2,3],[0,0,0,0]][i.w][i.r],ltOf=i=>[[3,5,7,9],[1,1,2,2],[0,0,0,0]][i.w][i.r]+(i.s==1?[3,1,0][i.w]:0),hpOf=i=>i.w==1?[15,25,40,50][i.r]:0;
// five pieces of one weight, of any rarity, add this
const SETS=[['cr',15,'+15% critical chance'],['as',10,'+10% attack speed'],['arm',20,'+20 armor']],setOf=()=>{const w=worn();return w.length>4&&w.every(i=>i&&i.w==w[0]?.w)?w[0].w:-1};
const worn=()=>st.worn.map(i=>st.bag[i]);
// each piece of medium or heavy armor takes a share off the chance to evade: 30% at the top in light, 20% in medium, 10% in heavy
const slowOf=()=>worn().reduce((a,i)=>a-(i?i.w/15:0),1);
function stat(){const r={arm:0,as:0,dd:0,hv:0,cr:0,hp:0,lt:0};for(const i of worn())if(i){r.arm+=armOf(i);r.as+=asOf(i);r.dd+=ddOf(i);r.hv+=hvOf(i);r.lt+=ltOf(i);r.cr+=crOf(i);r.hp+=hpOf(i)}const f=SETS[setOf()];if(f)r[f[0]]+=f[1];return r}
const nameOf=i=>`${WT[i.w]} ${SLOTS[i.s]}`,pc=n=>(n>0?'+':'−')+Math.abs(n)+'%';
// what changes if you swap c (what you wear now) for i
const VAL=[['armor',armOf,''],['health',hpOf,''],['critical chance',crOf,'%'],['attack speed',asOf,'%'],['light damage',ltOf,'%'],['heavy damage',hvOf,'%'],['dodge distance',ddOf,'%']];
const versus=(i,c)=>`<span class="vs">${VAL.map(([n,f,u])=>{const a=f(i),b=c?f(c):0,d=a-b;return a||b?`<span>${a>0?'+':a<0?'−':''}${Math.abs(a)}${u} ${n}</span><i class="${d>0?'up_':d<0?'dn':''}">${d?`${d>0?'▲':'▼'} ${Math.abs(d)}${u}`:'same'}</i>`:''}).join('')}</span>`;
const sells=i=>[2,4,6,8][i.r];
function sell(k){const i=st.bag[k];if(!i||st.worn.includes(k))return;st.et+=sells(i);st.bag.splice(k,1);st.worn=st.worn.map(q=>q>k?q-1:q);save();tone(700,.15,.06,'triangle',1100)}
const attrs=i=>[`+${armOf(i)} armor`,hpOf(i)&&`+${hpOf(i)} health`,crOf(i)&&`${pc(crOf(i))} critical chance`,asOf(i)&&`${pc(asOf(i))} attack speed`,ltOf(i)&&`${pc(ltOf(i))} light attack damage`,hvOf(i)&&`${pc(hvOf(i))} heavy attack damage`,ddOf(i)&&`${pc(ddOf(i))} dodge distance`].filter(Boolean).join('<br>');
const icons={};function icon(i,s){const k=i?i.s+'-'+i.w+'-'+i.r:'e'+s;if(icons[k])return icons[k];const c=mkc(18,18),q=c.getContext('2d'),C=i?['#94602f','#c3c8d4','#34313c'][i.w]:'#5a4d68',d=dark(C,.7),l=i?.w==2?'#6a6676':dark(C,.45),R=(k,x,y,w,h)=>{q.fillStyle=k;q.fillRect(x+1,y+1,w,h)};
 const S=[()=>{R(C,3,3,10,8);R(C,5,2,6,1);R(d,10,3,3,8);R('#17111d',5,7,6,2);R('#17111d',7,9,2,3);R(C,3,11,3,3);R(d,10,11,3,3)},()=>{R(C,4,3,8,11);R(d,9,3,3,11);R(C,1,3,4,4);R(d,11,3,4,4);R('#17111d',6,3,4,2);R(l,7,6,2,7);R(l,4,11,8,1)},()=>{for(const x of[2,9]){R(C,x,2,5,12);R(d,x+3,2,2,12);R(C,x-1,2,6,3);R(l,x,8,5,1);R(l,x,12,5,1)}},()=>{R(C,3,2,10,4);R(C,3,6,4,8);R(d,9,6,4,8);R(l,3,4,10,1);R(l,3,10,4,1);R(l,9,10,4,1)},()=>{for(const x of[1,9]){R(C,x,3,4,8);R(C,x,10,6,3);R(d,x+3,3,1,7);R(l,x,13,6,1);R(l,x,6,4,1)}}][i?i.s:s];S();
 if(i?.w==2){R(C,7,0,2,2);for(const[x,y]of[[2,4],[13,4],[4,12],[11,12]])R('#17111d',x,y,1,1)}if(i?.w==0)R('#5e3a1a',4,9,8,1);
 const o=mkc(26,26),z=o.getContext('2d'),tint=(k,n)=>{const m=mkc(26,26),y=m.getContext('2d');for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(Math.hypot(a,b)<=n+.3)y.drawImage(c,4+a,4+b);y.globalCompositeOperation='source-in';y.fillStyle=k;y.fillRect(0,0,26,26);return m};
 if(i){z.globalAlpha=.4;z.drawImage(tint(RC[i.r],4),0,0);z.globalAlpha=1;z.drawImage(tint(RC[i.r],3),0,0)}z.drawImage(tint('#0f0b14',1),0,0);z.drawImage(c,4,4);return icons[k]=o.toDataURL()}
const card=(i,tag,at='',note='',c)=>`<${tag} class="piece" ${at} style="--c:${RC[i.r]}"><img src="${icon(i)}" alt=""><span><b>${nameOf(i)}</b><em>${RAR[i.r]}</em>${c===undefined?`<small>${attrs(i)}</small>`:versus(i,c)}${note}</span></${tag}>`;
// Rarity rises with the story: chances of common, uncommon, rare, legendary
const ODDS=[[5,[85,15,0,0]],[10,[60,35,5,0]],[16,[30,50,18,2]],[22,[10,40,40,10]],[29,[0,20,50,30]]];
const rarity=n=>{const o=ODDS.find(o=>n<=o[0])[1];let r=0,x=Math.random()*100;while(r<3&&x>=o[r]){x-=o[r];r++}return r};
const LIFT=[8,16,22]; // eternium to raise a piece to uncommon, rare, legendary
function offerFor(n){if(st.offer[n])return st.offer[n];const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},s=mix([0,1,2,3,4]),w=mix([0,1,2]);
 st.offer[n]=[0,1,2].map(i=>({s:s[i],w:w[i],r:rarity(n)}));save();return st.offer[n]}
const waiting=()=>LEVELS.map((_,n)=>n).filter(n=>st.marks[n]?.[0]&&!st.picked[n]);
const wearing=(c,s)=>`<small class="was">${c?`Compared with your ${RAR[c.r].toLowerCase()} ${nameOf(c).toLowerCase()}`:`No ${SLOTS[s]} on yet`}</small>`;
const totals=()=>{const s=stat(),e=edge();return[['health',vital()],['damage blocked',Math.round(block()*100),'%'],['light damage',Math.round(ME.light*e*(1+s.lt/100))],['heavy damage',Math.round(ME.heavy*e*(1+s.hv/100))],['critical chance',+(crit()*100).toFixed(1),'%'],['attack speed',Math.round(aspd()*100),'%'],['dodge distance',Math.round(dodge()*100),'%'],['evade chance',evade(),'%']]};
// i: the piece to try on. Nothing is saved
function tryOn(i){const a=totals(),w=st.worn[i.s];st.bag.push(i);st.worn[i.s]=st.bag.length-1;const b=totals();st.worn[i.s]=w;st.bag.pop();const l=a.map(([n,v,u=''],k)=>v!=b[k][1]?`<li><span>${n}</span><b>${v}${u} → <i class="${b[k][1]>v?'up_':'dn'}">${b[k][1]}${u}</i></b></li>`:'').join('');return l?`<ul class="try">${l}</ul>`:'<p>Nothing changes while he wears it.</p>'}
function reward(n,then,keep){mode='panel';panel(`<h2>${keep?'Armor for MidKnight':'Choose your armor'}</h2><p>${keep?'The prologue earned one of these three. Mira is too small for it, so it waits in the bag for MidKnight.':`${n?`Chapter ${n}`:'The prologue'} earned MidKnight one of these three. Choose one, then confirm. He puts it on right away, and anything it replaces goes in the bag.`}</p><div class="pieces">${offerFor(n).map((i,k)=>card(i,'button',`data-a="${k}"`,keep?'':wearing(worn()[i.s],i.s),keep?undefined:worn()[i.s]||null)).join('')}</div>`);
 // tapping a piece only marks it. The button underneath takes it
 const L_=[...$('panel').querySelectorAll('[data-a]')],box=document.createElement('div');box.className='sure';box.innerHTML='<p>Tap a piece to look at it. Nothing is taken until you confirm.</p>';$('panel').firstElementChild.append(box);
 L_.forEach(b=>b.onclick=()=>{const i=offerFor(n)[b.dataset.a];L_.forEach(q=>q.classList.toggle('on',q==b));tone(500,.1);box.innerHTML=`<h3>${RAR[i.r]} ${nameOf(i).toLowerCase()}</h3>${keep?'':tryOn(i)}<div class="row"><button id="ok">Confirm: take this one</button></div>`;box.scrollIntoView({block:'end',behavior:calm?'auto':'smooth'});
  $('ok').onclick=()=>{st.picked[n]=1;delete st.offer[n];st.bag.push(i);if(!keep)st.worn[i.s]=st.bag.length-1;save();chime();then()}})}
function sums(){const s=stat(),b=Math.round(block()*100),e=edge();return`<div class="sums"><div><b>${vital()}</b>health</div><div><b>${regen()}</b>health back a second</div><div><b>${+soak().toFixed(1)}</b>armor</div><div><b>${b}%</b>damage blocked</div><div><b>${Math.round(ME.light*e*(1+s.lt/100))}</b>light damage</div><div><b>${Math.round(ME.heavy*e*(1+s.hv/100))}</b>heavy damage</div><div><b>${Math.round(aspd()*100)!=100?pc(Math.round(aspd()*100-100)):'0%'}</b>attack speed</div><div><b>${+(crit()*100).toFixed(1)}%</b>critical chance</div><div><b>${Math.round(critd()*100)}%</b>critical damage</div><div><b>${s.dd?pc(s.dd):'0%'}</b>dodge distance</div><div><b>${evade()}%</b>evade chance</div></div>`}
// the top of all three upgrade screens: the way back, and everything MidKnight's numbers add up to
const TOP=t=>`<button id="bk" class="bk">Back</button><h2>${t}</h2>${sums()}`;
function armory(back){mode='panel';const w=waiting();panel(`${TOP('Armor')}${w.length?`<button id="wt">Choose armor from ${w[0]?`Chapter ${w[0]}`:'the prologue'}${w.length>1?` (${w.length} waiting)`:''}</button>`:''}<p class="bank">${setOf()<0?`Five pieces of one weight give a set bonus. ${SETS.map((q,i)=>`${WT[i]}: ${q[2]}`).join('. ')}.`:`Full ${WT[setOf()].toLowerCase()} set: <b>${SETS[setOf()][2]}</b>`}</p><p>Armor takes a share off the damage of every hit. You earn a piece at the end of every chapter, and from some side quests. Tap a piece to compare, sell or improve it. Light armor is brown, medium is silver and heavy is black. The halo is the rarity.</p><div class="pieces">${SLOTS.map((n,s)=>{const i=worn()[s],m=st.bag.filter(q=>q.s==s).length;return i?card(i,'button',`data-s="${s}"`,`<small class="was">${m>1?`Tap to change or improve. ${m} to choose from.`:i.r<3?'Tap to improve.':''}</small>`):`<${m?'button':'div'} class="piece none" ${m?`data-s="${s}"`:''}><img src="${icon(null,s)}" alt=""><span><b>No ${n}</b>${m?`<small class="was">${m} in your bag. Tap to choose.</small>`:''}</span></${m?'button':'div'}>`}).join('')}</div><p class="key">${RAR.map((r,i)=>`<i style="border-color:${RC[i]}"></i>${r}`).join(' ')}</p><div class="row"><button id="cl">Back</button></div>`);
 if($('wt'))$('wt').onclick=()=>reward(w[0],()=>armory(back));$('cl').onclick=$('bk').onclick=back;
 $('panel').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>slot(+b.dataset.s,back))}
let sure=-1;
function slot(s,back){const c=worn()[s]||null;panel(`${TOP(SLOTS[s][0].toUpperCase()+SLOTS[s].slice(1))}<p class="bank"><i class="gem"></i><b>${st.et}</b> ${st.et==1?'chunk':'chunks'} to spend</p><p>Tap a piece to wear it. The arrows compare it with what you have on.</p><div class="pieces">${st.bag.map((i,k)=>[i,k]).filter(([i])=>i.s==s).sort((a,b)=>(st.worn[s]==b[1])-(st.worn[s]==a[1])||b[0].r-a[0].r||b[0].w-a[0].w).map(([i,k])=>{const on=st.worn[s]==k;return`<div class="lift">${card(i,'button',`data-k="${k}"`,on?'<small class="was">Wearing this now</small>':'',on?undefined:c)}<div>${i.r<3?`<button data-r="${k}" ${st.et<LIFT[i.r]?'disabled':''}>Raise to ${RAR[i.r+1].toLowerCase()}: ${LIFT[i.r]} <i class="gem"></i></button>`:''}${on?'':`<button data-x="${k}" class="sell">${sure==k?`Tap again to sell`:`Sell for ${sells(i)} <i class="gem"></i>`}</button>`}</div></div>`}).join('')}</div><div class="row"><button id="cl">Back</button></div>`);$('cl').onclick=$('bk').onclick=()=>armory(back);
 const again=()=>{const y=$('panel').scrollTop;slot(s,back);$('panel').scrollTop=y},all=(q,f)=>$('panel').querySelectorAll(q).forEach(b=>b.onclick=()=>f(b));
 all('[data-k]',q=>{sure=-1;st.worn[s]=+q.dataset.k;save();tone(500,.12);again()});
 all('[data-x]',q=>{const k=+q.dataset.x;if(sure!=k){sure=k;return again()}sure=-1;sell(k);st.bag.some(i=>i.s==s)?again():armory(back)});
 all('[data-r]',q=>{const i=st.bag[q.dataset.r];if(i.r>2||st.et<LIFT[i.r])return;st.et-=LIFT[i.r];i.r++;save();chime();again()})}
// A piece earned from a side quest
function gift(c_){const i={s:Math.random()*5|0,w:Math.random()*3|0,r:rarity(num)};st.bag.push(i);const k=st.bag.length-1,c=worn()[i.s]||null;save();
 return()=>{mode='panel';const out=()=>{$('panel').hidden=true;mode='walk';hud();btns()};panel(`<h2>You got armor</h2>${c_?`<p class="bank"><i class="gem"></i>And <b>${c_}</b> ${c_==1?'chunk':'chunks'} of eternium</p>`:''}${num?'':'<p>Far too big for Mira. She wraps it up and keeps it safe, for MidKnight.</p>'}<div class="pieces">${card(i,'div','',num?wearing(c,i.s):'',num?c:undefined)}</div><div class="row">${num?'<button id="wr">Put it on</button>':''}<button id="cl">${num?'Keep it in the bag':'Keep it safe'}</button>${num?`<button id="sl">Sell for ${sells(i)} <i class="gem"></i></button>`:''}</div>`);if(num){$('wr').onclick=()=>{st.worn[i.s]=k;save();tone(500,.12);out()};$('sl').onclick=()=>{sell(k);out()}}$('cl').onclick=out}}
// ---------- skills ----------
// [key, name, what it does, levels, cost of a level, what a level adds up to]. Skills with ten levels cost a point a level.
const PC=(a,s='+',b=0)=>v=>s+(b+a*v)+'%';
const TREE=[['Blades','',[['spd','Quick hands','Attack faster.',10,1,PC(4)],['reach','Long blades','Blades reach farther.',10,1,PC(3)],['crit','Critical chance','How often a hit lands as a critical.',10,1,PC(4.5,'',10)],['cdmg','Critical damage','How hard a critical hit lands, next to a normal one.',10,1,PC(15,'',120)],['swift','Swift heavy','Heavy attacks land sooner.',10,1,PC(2)],['fin','Finishing move','A heavy attack kills an enemy outright once its health is this low. Bosses take double damage from it at the very end.',10,1,PC(.75,'')],['combo','Longer combo','One more hit in the light combo, and a harder last hit.',3,2],['whirl','Whirlwind','Heavy attacks strike everyone around you.',1,3]]],
['Aura','',[['dsh','Sharper daggers','Daggers do more damage.',10,1,PC(10)],['drc','Quick recall','Daggers are ready again sooner.',10,1,PC(5)],['d4','Fourth dagger','Throw one more dagger.',1,3]]],
['Survival','',[['dist','Long dash','Dash farther.',10,1,PC(5)],['ctr','Counter','Dash through an attack and your next hit does more damage.',10,1,PC(10)],['wind','Second wind','Get health back between rounds, or halfway through a long fight.',10,1,v=>'+'+5*v+' health'],['last','Last stand','Once in each fight, get back up with some health instead of falling.',10,1,PC(7.5,'')]]]];
const crit=()=>Math.min(1,ME.crit+.045*sk('crit')+stat().cr/100),critd=()=>ME.critd+.15*sk('cdmg');
// ---------- skill points: one for finishing a chapter, one for every boss fight, one for finding everything in a chapter ----------
const BOSSES=LEVELS.map(l=>l.steps.flatMap((s,i)=>s.k=='boss'&&l.steps[i+1]?.k!='boss'?[i]:[])); // rounds in a row are one fight
const foundAll=n=>sideDone(n)>=sideAll(n)&&(!!st.all?.includes(n)||st.pages.includes(n)&&gotIn(n)>=chunkTotal(n));
const bossPts=n=>st.marks[n]?.[0]?BOSSES[n].length:BOSSES[n].filter(i=>st.boss[n+':'+i]).length;
const FIN=n=>n==9||n==17?2:1; // points for finishing a chapter
const earned=()=>(st.free|0)+LEVELS.reduce((a,_,n)=>a+(st.marks[n]?.[0]?FIN(n):0)+bossPts(n)+(foundAll(n)||st.old?.includes(n)?1:0),0);
function toast(t){let e=$('toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;place_();e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3200)}
function bossWon(){const b=BOSSES[num];if(!b.includes(idx)||st.marks[num]?.[0]||st.boss[num+':'+idx])return;st.boss[num+':'+idx]=1;save();toast('Boss fight done: +1 skill point')}
const tellAll=()=>{if(foundAll(num)&&!st.old?.includes(num)){chime();toast('Everything done: +1 skill point')}};
const spList=n=>{const f=st.marks[n]?.[0]?FIN(n):0,b=bossPts(n),B=BOSSES[n].length,a=+foundAll(n);return`<p class="bank">Skill points from this chapter: <b>${f+b+a} of ${FIN(n)+B+1}</b></p><div class="res"><div>${mk(f)}<span>Chapter finished</span></div>${B?`<div>${mk(b>=B)}<span>${B>1?`Boss fights won: ${b} of ${B}`:'Boss fight won'}</span></div>`:''}<div>${mk(a)}<span>${a?'Everything found and every side quest done':'Find the hidden page and all the eternium, and do every side quest, for one more'}</span></div></div>`};
const DAG=/^(dsh|drc|d4)$/,daggers=()=>!!st.dag||st.open>21; // learned in Chapter 21
const spent=()=>TREE.reduce((a,b)=>a+b[2].reduce((c,q)=>c+sk(q[0])*q[4],0),0),points=()=>earned()-spent();
function skills(back){mode='panel';const p=points();panel(`${TOP('Skills')}<p class="bank"><b>${p}</b> ${p==1?'point':'points'} to spend</p><p>You earn a point for finishing a chapter, one for every boss fight, and one for doing everything in a chapter: the hidden page, all the eternium and every side quest. Learn any open skill, in any order.</p>${TREE.map(([n,note,l],b)=>{return`<h3>${n}</h3>${note?`<p>${note}</p>`:''}${l.map(([k,t,x,m,c,f],i)=>{const v=sk(k),no=DAG.test(k)&&!daggers();return`<div class="up${no?' no':''}"><div><b>${t}</b><p>${no?'Opens when MidKnight learns to shape daggers, in Chapter 21.':x}</p>${f&&!no?`<small class="lv">Level ${v} of ${m}. ${v||/^c/.test(k)&&k!='ctr'?`Now <b>${f(v)}</b>`:''}${v<m?`${v||k=='crit'||k=='cdmg'?', next':'First level:'} <b>${f(v+1)}</b>`:''}</small>`:''}<span class="pips">${Array.from({length:m},(_,q)=>`<i class="${q<v?'y':''}"></i>`).join('')}</span></div><button data-u="${k}" data-c="${c}" ${no||v>=m||p<c?'disabled':''}>${no?'Locked':v>=m?'Learned':`${c} ${c==1?'point':'points'}`}</button></div>`}).join('')}`}).join('')}<div class="row"><button id="cl">Back</button>${spent()?'<button id="rsk">Take all points back</button>':''}</div>`);
 const again=()=>{const y=$('panel').scrollTop;save();skills(back);$('panel').scrollTop=y};$('panel').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{if(points()<+b.dataset.c)return;st.sk[b.dataset.u]=sk(b.dataset.u)+1;chime();again()});if($('rsk'))$('rsk').onclick=()=>{st.sk={};again()};$('cl').onclick=$('bk').onclick=back}
const kit=b=>{if(!$('ar1'))return;$('ar1').onclick=()=>armory(b);$('sk1').onclick=()=>skills(b);$('et1').onclick=()=>forge(b)};
const KIT=()=>`<button id="ar1">Armor${waiting().length?` (${waiting().length} waiting)`:''}</button><button id="sk1">Skills${points()>0?` (${points()} to spend)`:''}</button><button id="et1">Eternium upgrades</button>`;
const UPS=[['edge','Blade edge','Every hit does 8% more damage.','damage'],['life','Vitality','15 more health.','health'],['arm','Armor plating','7.5 more armor. Armor takes a share off every hit.','armor'],['reg','Health regen','Health comes back every second, all through a fight.','regen'],['eva','Evade chance','A chance that a hit misses you altogether.','evade']];
const COST=[1,2,3,4,5,6,7,8,9,10];
function forge(back){mode='panel';panel(`${TOP('Eternium')}<p class="bank"><i class="gem"></i><b>${st.et}</b> ${st.et==1?'chunk':'chunks'} to spend</p><p>One chunk lies in the open in every place you can explore. The rest are hidden: search sacks, jars and stones, and wave a hand at lamps that have gone dark. Side quests pay in chunks too. You can also spend them on the rarity of your armor.</p>${UPS.map(([k,n,t])=>{const v=st.up[k]|0,c=COST[v];return`<div class="up"><div><b>${n}</b><p>${t}</p>${/reg|eva/.test(k)?(q=>`<small class="lv">${v?`Now <b>${q(v)}</b>`:''}${v<10?`${v?', next':'First level:'} <b>${q(v+1)}</b>`:''}</small>`)(k=='reg'?v=>regenAt(v)+' a second':v=>evadeAt(v)+'%'):''}<span class="pips">${COST.map((_,i)=>`<i class="${i<v?'y':''}"></i>`).join('')}</span></div><button data-u="${k}" ${c==null||st.et<c?'disabled':''}>${c==null?'Full':`${c} <i class="gem"></i>`}</button></div>`}).join('')}<h3>Found so far</h3><ul class="found">${LEVELS.map((l,n)=>isOpen(n)&&chunkTotal(n)?`<li><span>${n?'Chapter '+n:'Prologue'}</span><b>${gotIn(n)} of ${chunkTotal(n)}</b></li>`:'').join('')}</ul><div class="row"><button id="cl">Back</button></div>`);
 $('panel').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,v=st.up[k]|0,c=COST[v];if(c==null||st.et<c)return;st.et-=c;st.up[k]=v+1;save();chime();const y=$('panel').scrollTop;forge(back);$('panel').scrollTop=y});$('cl').onclick=$('bk').onclick=back}

// ---------- side quests ----------
// The words are in quests.js. go: 0 not started, 1 on it, 2 go back to them, 3 done
let side=[],sideN=0;
const sideAll=n=>(SIDE[n]||[]).filter(q=>!q.off).length,sideDone=n=>(SIDE[n]||[]).filter((q,i)=>!q.off&&st.side[n+':'+i]).length;
function sides(){side=[];const l=(SIDE[num]||[]).map((q,i)=>({q,i})).filter(o=>o.q.m==mapName&&!o.q.off);if(!l.length)return;const R=reachable(),snap=([x,y])=>{let b=null,d=1e9;for(const c of R){const X=c%MW*T+8,Y=Math.floor(c/MW)*T+11,e=Math.hypot(X-x*T,Y-y*T);if(e<d){d=e;b={x:X,y:Y}}}return b};
 for(const{q,i}of l)side.push({q,i,k:q.k,d:0,f:0,...(q.vk&&!st.side[num+':'+i]?{vk:q.vk,wp:''}:{}),...snap(q.p),go:st.side[num+':'+i]?3:0,at:(q.t||[]).map((p,i)=>({...snap(p),i})),left:[],put:[]})}
const inTime=o=>idx>=o.q.s[0]&&idx<=o.q.s[1],sideOn=()=>act_&&!act_.live&&!game&&/^(go|pick|lamps|fight)$/.test(act_.k);
const sideNow=()=>side.filter(o=>inTime(o)&&(o.go==1||o.go==2)).sort((a,b)=>b.n-a.n)[0];
const sideText=o=>o.go==2?`Side quest: go back to the ${NAMES[o.k].toLowerCase()}`.replace('the old harmon','old Harmon'):`Side quest: ${o.q.go}${o.at.length>1?` (${o.at.length-o.left.length}/${o.at.length})`:''}`;
function sideTalk(o){const q=o.q;chat=o;face(o,P.x-o.x,P.y-o.y);if(o.go==1)return say([`note|${q.go}.`]);if(o.go==2)return say(q.ok,()=>sideEnd(o));
 say(q.ask,()=>{if(!q.t)return sideEnd(o);o.go=1;o.n=++sideN;o.left=o.at.slice();hud()})}
function sideTake(o,p){const q=o.q,e=q.e?.[p.i]||[];if(q.foe)return say(e,()=>{const s={k:'fight',side:o,p,waves:[q.foe],soft:q.soft,held:act_,goal:goalText,base};act_=s;base={x:P.x,y:P.y};P.max=P.hp=vital();goalText=q.go;engage()});sideGot(o,p,e)}
function sideGot(o,p,e){const q=o.q;o.left=o.left.filter(x=>x!=p);chime();o.n=++sideN;if(q.f)o.fol={k:q.it,x:p.x,y:p.y,d:0,f:0};if(/spotc|gloves/.test(q.it))o.put.push(p);hud();const fin=()=>{if(o.left.length)return;if(q.there)return sideEnd(o);o.go=2;hud()};e.length?say(e,fin):fin()}
function sideBack(s){act_=s.held;goalText=s.goal;base=s.base;P.blades=0;P.wind=P.atk=0;foes=[];shots=[];marks=[];beams=[];P.hp=P.max;hud()}
function sideWon(s){sideBack(s);sideGot(s.side,s.p,s.side.q.won||[])}
function sideLost(s){const b=base;sideBack(s);say(['note|You go down. They laugh, and leave you there. Catch your breath and try again.'],()=>fade(()=>{const q=spot(b.x,b.y,40);P.x=q.x;P.y=q.y;trail=[];setAllies(allies.map(a=>a.k))}))}
function sideEnd(o){o.go=3;o.fol=null;const k=num+':'+o.i,r=o.q.r;if(st.side[k])return hud();st.side[k]=1;chime();tellAll();if(r=='armor'){st.et+=o.q.c|0;return gift(o.q.c)()}st.et+=r;save();$('et').classList.add('up');setTimeout(()=>$('et').classList.remove('up'),500);hud();bark(`note|Side quest done. ${r} ${r==1?'chunk':'chunks'} of eternium.`)}
function sideMove(dt){for(const o of side)if(o.fol&&inTime(o)){const q=trail[trail.length-11*(allies.length+1)-6];if(q)walk(o.fol,q[0],q[1],92,dt);else o.fol.f=0}}
function sideDraw(D,cx,cy){for(const o of side)if(inTime(o)){const at=(k,x,y,i=0)=>D.push([y,()=>item(k,x-cx|0,y-cy|0,i)]);if(o.k!='cubk'||o.go<3)D.push([o.y,()=>who(o,Math.round(o.x-cx),Math.round(o.y-cy))]);if(o.go==1&&!/spotc|gloves/.test(o.q.it))o.left.forEach(p=>at(o.q.it,p.x,p.y,p.i));o.put.forEach(p=>at(o.q.it=='spotc'?'wax':o.q.it,p.x,p.y));if(o.fol)D.push([o.fol.y,()=>LOOK[o.fol.k]?who(o.fol,Math.round(o.fol.x-cx),Math.round(o.fol.y-cy)):item(o.fol.k,o.fol.x-cx|0,o.fol.y-cy-(o.fol.f%2|0)|0,0,o.fol.d==2)])}}
function sideLight(lg,cx,cy){for(const o of side)if(inTime(o)){if(o.go<3)gl(lg,'p',o.x-cx,o.y-cy-10,30,.6);if(o.go==1)for(const p of o.left)gl(lg,'p',p.x-cx,p.y-cy-6,26,.6);for(const p of o.put)gl(lg,'w',p.x-cx,p.y-cy-10,34,.8)}}
// gold marks: ! has a quest, ? wants it brought back, an arrow for what you are looking for
function sideGuide(cx,cy){if(!sideOn())return;const b=Math.sin(tm*4)*2|0,pts=[];for(const o of side)if(inTime(o)){if(o.go==1)o.left.forEach(p=>pts.push([p,1]));else if(o.go<3)pts.push([o,o.go?2:0])}
 let far=null,fd=1e9,seen=0;for(const[p,m]of pts){const X=p.x-cx|0,Y=p.y-cy-(m==1?26:42)|0;if(X>6&&X<W-6&&Y>4&&Y<H-10){if(m)seen=1;if(near&&Math.hypot(near.x-p.x,near.y-p.y)<2)continue;g.fillStyle='#120c1c';if(m==1){tri(X,Y+b+1,6.5,1.57);g.fillStyle='#ffd23a';tri(X,Y+b,4.5,1.57)}else{const R=(x,y,w,h)=>g.fillRect(X+x,Y+b+y,w,h);R(-4,-5,9,14);g.fillStyle='#ffd23a';if(m){R(-2,-4,5,2);R(1,-3,2,4);R(-1,0,3,2);R(-1,1,2,2);R(-1,5,2,2)}else{R(-1,-4,3,7);R(-1,5,3,2)}}}else{const d=Math.hypot(p.x-P.x,p.y-P.y)+0;if(m&&d<fd){fd=d;far=p}}}
 if(far)edgeArrow(far,cx,cy,'#ffd23a',.75)}
function findNear(){let b=null,bd=24;const t=(x,y,n,f,k=0)=>{const d=Math.hypot(P.x-x,P.y-y)-k;if(d<bd){bd=d;b={x,y,n,f}}},s=act_;
 if(s&&(s.k=='go'||s.k=='sneak')&&!s.r)t(s.x*T,s.y*T,s.n,()=>done(s.l),6);
 for(const h of hid)if(!h.done&&!s?.live)t(h.x,h.y,'Search',()=>search(h),2);
 for(const l of lamps)if(l.off)t(l.x,l.by+3,'Wave',()=>wave_(l),12);
 if(s?.k=='pick'&&s.n)s.left.forEach(p=>t(p.x,p.y,s.n,()=>take(p),4));
 if(s&&s.k!='sneak'&&!s.live)for(const c of cast)if(c.l&&!c.wag)t(c.x,c.y,c.n||'Talk',()=>{if(!c.n)face(c,P.x-c.x,P.y-c.y);const v=c.seen++;chat=c;const l=Array.isArray(c.l[0])?c.l[Math.min(v,c.l.length-1)]:c.l;say(l)});
 if(sideOn())for(const o of side)if(inTime(o)&&o.go<3){t(o.x,o.y,'Talk',()=>sideTalk(o),2);if(o.go==1)for(const p of o.left)t(p.x,p.y,o.q.n,()=>sideTake(o,p),4)}
 return b}
function take(p){const s=act_;s.left=s.left.filter(q=>q!=p);chime();if(s.go){const o={...npc(s.item,0,0),x:p.x,y:p.y,go:s.go};cast.push(o)}const ls=s.each?.[s.order?s.tot-s.left.length-1:p.i]||[];count();const fin=()=>{if(!s.left.length)done(s.l)};ls.length?say(ls,fin):fin()}

function btns(){wheel.hidden=mode!='walk'||!!kb;const w=mode=='walk',f=w&&fighting(),a=$('act');a.hidden=!(w&&(near||game||f))&&mode!='meter';if(!a.hidden){a.textContent=mode=='meter'?(meter.mash?'Tap':'Hold'):game?'Dash':f?'Light':near.n;a.classList.toggle('cool',w&&!!game&&P.dc>0)}const v=$('hvy');v.hidden=!f;v.classList.toggle('cool',P.cool>.3||P.wind>0);
 const d=$('dash');d.hidden=!(f||w&&/run|tag|chase/.test(act_?.k||''));d.classList.toggle('cool',P.dc>0);const p=$('pow');{const q=$('bst');q.hidden=!(f&&hasBurst());q.classList.toggle('cool',!(P.bc>=1));q.classList.toggle('new',!!act_?.awk&&P.bc>=1)}p.hidden=!(f&&pow);if(!p.hidden){p.textContent=pow=='dagger'?'Daggers':'Bolt';p.style.fontSize=pow=='dagger'?'15px':'';p.classList.toggle('cool',P.pc>0)}}
// caught on a corner, a crate or a post: slip round it if there is a way past within a step to either side
function around(u,v,n){if(Math.abs(u)>Math.abs(v)){u=Math.sign(u);v=0}else{v=Math.sign(v);u=0}for(let o=1;o<15;o++)for(const q of[1,-1]){const x=P.x-v*q*o,y=P.y+u*q*o;if(!free(x,y)||!free(x+u*5,y+v*5)||!free(P.x-v*q*o/2,P.y+u*q*o/2))continue;const k=Math.min(o,n),X=P.x-v*q*k,Y=P.y+u*q*k;if(free(X,Y)){P.x=X;P.y=Y}return}}
// nobody stays inside a wall
function unstick(){if(free(P.x,P.y))return;for(let r=2;r<160;r+=2)for(let a=0;a<6.28;a+=.4){const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(free(x,y)){P.x=x;P.y=y;return}}}
// ---------- chapter 15 ----------
// What Vera and the similynx left behind them, from the log to the hole: prints, cuts, torn vines, and her glow still in the air
const TRAIL=[[47.6,29],[48,27],[46,20],[50,12],[57,14.9]];
// Chapter 14: five pairs of boots went through here, all the way from one thing worth looking at to the next
function bootway(){if(objs.booted||mapName!='jungle')return;objs.booted=1;const keep=seed;seed=1414;const F_=(c,x,y,w,h)=>{B.fillStyle=c;B.fillRect(x|0,y|0,w,h)};
 for(const l of[[[5,40],[12,36],[14,24],[24,22]],[[27,25],[30,30],[38,32],[44,32]]])for(let i=1;i<l.length;i++){const a=pos(...l[i-1]),b=pos(...l[i]),p=route(b.x,b.y,a);let d=0,n=0;for(let j=1;j<p.length;j++){const[x0,y0]=p[j-1],[x1,y1]=p[j],q=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/q,uy=(y1-y0)/q;for(let k=0;k<q;k+=4){const x=x0+ux*k,y=y0+uy*k;F_(pick(['#4a3a28','#54422e','#3f3122']),x-8+rnd()*6,y-3+rnd()*4,8+rnd()*6|0,3);if((d+=4)%12==0){const o=(n++%2?1:-1)*(3+n%3*3),X=x-uy*o,Y=y+ux*o,v=Math.abs(uy)>.6;boot_(F_,X,Y,v)}
   if(d%68==0){const o=rnd()<.5?1:-1,X=x+o*14,Y=y;for(let m=0;m<8;m++)F_(m%2?'#2a5c38':'#3d7a48',X+m*1.6*o,Y-m*.4+Math.sin(m)*2,3,2);F_('#d8c890',X-1,Y,3,2)}}}}
 seed=keep}
const boot_=(R,x,y,v)=>{if(v){R('#140e0a',x-2,y-4,4,5);R('#140e0a',x-1,y+2,3,2);R('#8a6e4a',x-2,y+4,4,1)}else{R('#140e0a',x-4,y-1,5,3);R('#140e0a',x+2,y-1,2,3);R('#8a6e4a',x-4,y+2,8,1)}};
function trackway(){if(objs.some(o=>o.maw)||mapName!='jungle')return;maw();const keep=seed;seed=4711;wake=[];for(let i=1;i<TRAIL.length;i++){const a=pos(...TRAIL[i-1]),b=pos(...TRAIL[i]);wake.push(...route(b.x,b.y,a).map(p=>[p[0],p[1],i]))}
 const F_=(c,x,y,w,h)=>{B.fillStyle=c;B.fillRect(x|0,y|0,w,h)};let d=0,n=0;for(let i=1;i<wake.length;i++){const[x0,y0]=wake[i-1],[x1,y1]=wake[i],l=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/l,uy=(y1-y0)/l;for(let q=0;q<l;q+=4){const x=x0+ux*q,y=y0+uy*q;F_(pick(['#4a3a28','#54422e','#3f3122']),x-7+rnd()*6,y-3+rnd()*4,7+rnd()*5|0,3);if((d+=4)%16==0){const s=n++%2?1:-1,X=x-uy*s*4,Y=y+ux*s*3;F_('#140e0a',X-2,Y-3,4,6);F_('#7a6040',X-2,Y+3,4,1);F_('#140e0a',x+uy*s*8-1,y-ux*s*6-1,3,3);F_('#140e0a',x+uy*s*8-2,y-ux*s*6-3,1,1);F_('#140e0a',x+uy*s*8+2,y-ux*s*6-3,1,1)}
   if(d%52==0){const s=rnd()<.5?1:-1,X=x+s*13,Y=y+rnd()*4;for(let j=0;j<9;j++)F_(j%2?'#2a5c38':'#3d7a48',X+j*1.6*s,Y-j*.5+Math.sin(j)*2,3,2);F_('#d8e0a0',X-1,Y,3,2);F_('#8a5a34',X+4*s,Y+4,7,1)}}}
 seed=keep;strew()}
function wakeDraw(cx,cy){const s=act_,i=s?.k=='pick'?s.tot-s.left.length+1:s?.k=='talk'||mode=='talk'?1:4;wake.forEach(([x,y,n],j)=>{if(n>i||n<i-1||j%2)return;const X=x-cx,Y=y-cy-9;if(X<-20||Y<-20||X>W+20||Y>H+20)return;const a=calm?.3:.2+.22*Math.max(0,Math.sin(j*.55-tm*7));gl(g,'o',X,Y,n==i?13:9,a);if(n==i&&!calm){g.fillStyle='#ffb050';g.globalAlpha=a*1.6;g.fillRect(X-5+Math.sin(j*3+tm)*6|0,Y+Math.sin(j*7)*8|0,5,1);g.globalAlpha=1}})}
// the shelter: vines that climb each other. t0 is when they started
function hut(t0){hut_={t:t0,x:9.6*T,y:29*T};const h=hut_,q=()=>Math.min(1,(tm-h.t)/3.4),stalk=(X,Y,n,i,lean)=>{if(n<2)return;for(let j=0;j<n;j+=2){const x=X+Math.sin(j*.22+i*1.7)*2.2+lean*j;g.fillStyle='#10241a';g.fillRect(x-2|0,Y-j-2|0,5,3);g.fillStyle=i%3?'#2f6a3c':'#44804a';g.fillRect(x-1|0,Y-j-2|0,3,2);if((j+i*5)%12==0){g.fillStyle=i%2?'#5a9a50':'#3d7a48';g.fillRect(x+(i%2?2:-5)|0,Y-j-3|0,4,3)}}};
 // seen from the front with the near wall kept low, so that you can see who is inside. The way out faces the falls
 props.push({hut:1,y:h.y-27,draw(cx,cy){const X=h.x-cx,Y=h.y-cy-24,u=q();for(const s of[-1,1]){const x=X+s*62;g.fillStyle='#1c1410';g.fillRect(x-5|0,Y-52,10,56);g.fillStyle='#4a3626';g.fillRect(x-4|0,Y-52,6,55)}for(let i=0;i<27;i++){const k=i/26*2-1,open=k>.34&&k<.72;stalk(X+k*54,Y+Math.sqrt(1-k*k)*-3,(open?0:46-k*k*10)*Math.max(0,Math.min(1,u*1.7-i%5*.12)),i,-k*.12)}
   const r=Math.max(0,u*2-1);if(r)for(let i=0;i<46*r;i++){const k=((i*17)%46)/45*2-1;g.fillStyle='#10241a';g.fillRect(X+k*60-7|0,Y-50+k*k*9+(i%4)*3|0,14,6);g.fillStyle=['#2f6a3c','#3d7a48','#24552f','#5a9a50'][i%4];g.fillRect(X+k*60-6|0,Y-50+k*k*9+(i%4)*3|0,12,4)}}});
 props.push({hut:1,y:h.y+13,draw(cx,cy){const X=h.x-cx,Y=h.y-cy+12,u=q();for(let i=0;i<30;i++){const k=i/29*2-1;if(h.cut&&k>.2&&k<.62)continue;stalk(X+k*58,Y-(1-Math.sqrt(1-k*k*.96))*26,(9+k*k*34)*Math.max(0,Math.min(1,u*1.7-i%4*.14)),i+3,-k*.1)}
   if(u>.7)for(let i=0;i<15;i++){const k=i/14*2-1;if(h.cut&&k>.2&&k<.62)continue;g.fillStyle='#10241a';g.fillRect(X+k*57-5|0,Y-(1-Math.sqrt(1-k*k*.96))*26-9-k*k*30|0,11,5);g.fillStyle=i%2?'#3d7a48':'#2f6a3c';g.fillRect(X+k*57-4|0,Y-(1-Math.sqrt(1-k*k*.96))*26-9-k*k*30|0,9,3)}
   if(u<1&&!calm)gl(g,'y',X,Y-24,60,.25*Math.sin(u*3.14))}})}
// the waterfall never stands still
function fallsDraw(cx,cy){const X=20*T-cx,Y=T-cy,w=8*T,h=8*T,t=calm?0:tm;if(Y+h<-60||Y>H)return;g.save();g.beginPath();g.rect(X-4,Y,w+8,h+6);g.clip();for(let i=0;i<70;i++){const x=(i*37)%w,l=10+i%5*9,y=((i*53+t*(120+i%4*46))%(h+l))-l;g.fillStyle=['#ffffff','#9fbcd6','#e4f0fa','#b4cce0'][i%4];g.fillRect(X+x|0,Y+y|0,1+i%3,l)}g.restore();
 for(let i=0;i<38;i++){const q=(t*(.35+i%5*.06)+i*.137)%1,s=4+q*16;g.fillStyle=`rgba(226,238,248,${.42*(1-q)})`;g.fillRect(X-10+(i*29)%(w+20)+Math.sin(i*5)*q*20-s/2|0,Y+h+5-q*24+(i%4)*3-s/2|0,s|0,s*.6|0)}for(let i=0;i<4;i++){const q=(t*.4+i/4)%1;g.strokeStyle=`rgba(200,222,240,${.45*(1-q)})`;g.lineWidth=1;g.beginPath();g.ellipse(X+w/2,Y+h+10+q*36,w*.5+q*34,8+q*22,0,.1,3.04);g.stroke()}}
// leaves close to the eye, sliding past faster than the ground does, thickest at the edges of the picture
let canC=null;function canopy(cx,cy){if(!canC){canC=[0,1,2].map(n=>{const c=mkc(96,120),q=c.getContext('2d'),R=(k,x,y,w,h)=>{q.fillStyle=k;q.fillRect(x|0,y|0,w,h)};for(let i=0;i<7;i++){const a=.25+i*.24+n*.07,l=62+((i*37+n*19)%34);for(let j=0;j<l;j++){const u=j/l,x=Math.cos(a+u*.35)*j,y=Math.sin(a+u*.35)*j,w=Math.sin(u*3.14)*(9+n*2)+1;R('#07140d',x-w/2-1,y-1,w+2|0,3);R(i%2?'#0f2a1b':'#123322',x-w/2,y,w|0,1);R('#1c4a30',x,y,1,1)}}for(let v=0;v<2+n;v++){const x=8+v*21+n*5;for(let j=0;j<70+v*17;j++){R('#07140d',x+Math.sin(j*.12+v)*3-1,j,4,1);R('#1a4029',x+Math.sin(j*.12+v)*3,j,2,1);if(j%13==5)R('#24552f',x+Math.sin(j*.12+v)*3+(j%2?2:-4),j,5,3)}}return c})}
 const open=mapName=='falls'&&P.y<34*T,m=calm?0:1;for(let i=0;i<8;i++){const s=i%2?1:-1,h=150,Y=((i>>1)*h+i*31-cy*1.25)%(h*4),y=(Y<-130?Y+h*4:Y)+Math.sin(tm*.8+i)*2*m,sh=Math.sin((i*53+cx*.02))*12+(open?120:18);if(y>H||y<-130)continue;g.save();g.translate(s<0?-sh:W+sh,y);g.scale(-s,1);g.globalAlpha=.94;g.drawImage(canC[i%3],0,0);g.restore()}g.globalAlpha=1}
// how far down the cave he is, 0 at the first chamber and 1 at the last: the air turns purple as he goes
const DEEP=[[13,9],[21,9.5],[21.5,18],[30,23],[34,23.5],[37,19.6]];
function deep(){let t=0,best=1e9,at=0;for(let i=1;i<DEEP.length;i++){const[a,b]=DEEP[i-1],[c,d]=DEEP[i],l=Math.hypot(c-a,d-b),x=P.x/T,y=P.y/T,q=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l/l)),e=Math.hypot(x-a-(c-a)*q,y-b-(d-b)*q);if(e<best){best=e;at=t+l*q}t+=l}return at/t}
function hazeDraw(){const a=hzA,r=g.createRadialGradient(W/2,H*.45,20,W/2,H*.45,H*.62);r.addColorStop(0,`rgba(140,50,220,${a*.34})`);r.addColorStop(1,`rgba(96,16,180,${Math.min(.92,a*.95)})`);g.fillStyle=r;g.fillRect(0,0,W,H);for(let i=0;i<40*a;i++){g.fillStyle=i%3?'#d8a0ff':'#a868e0';g.globalAlpha=.35+.4*Math.sin(tm*2+i);const s=i%4?1:2;g.fillRect((i*67+(calm?0:tm*(5+i%4*3)))%W|0,(i*41+(calm?0:Math.sin(tm*.7+i)*12))%H|0,s,s)}g.globalAlpha=1}
// the whole picture goes soft and rolls like water
let ripC=null;function ripDraw(){if(!ripC||ripC.width!=W||ripC.height!=H)ripC=mkc(W,H);const q=ripC.getContext('2d'),e=rip*rip*(3-2*rip);q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H);for(let y=0;y<H;y+=2){const d=Math.hypot(1,(y-H*.42)/60),x=(Math.sin(y*.075-tm*6.5)*9+Math.sin(y*.19+tm*4)*4)*e;g.drawImage(ripC,0,y,W,2,x|0,y+(Math.sin(y*.05+tm*5)*3*e|0),W,2)}
 for(let i=0;i<5;i++){const u=(tm*.45+i/5)%1;g.strokeStyle=i%2?'#e8c8ff':'#b566ff';g.globalAlpha=(1-u)*.55*e;g.lineWidth=2;g.beginPath();g.ellipse(W/2,H*.44,u*W*.95+4,u*H*.42+3,0,0,7);g.stroke()}g.globalAlpha=1;g.fillStyle=`rgba(110,30,190,${e*.3})`;g.fillRect(0,0,W,H)}
// Thorn's vines and the other one's stone, for as long as they fight each other
function sprout(x,y,k){props.push({y:y+1,end:tm+.8,draw(cx,cy){const u=Math.sin(Math.min(1,(tm-this.end+.8)/.8)*3.14);for(let i=-2;i<3;i++){const h=(k=='s'?17-Math.abs(i)*3:20-Math.abs(i)*4)*u;for(let j=0;j<h;j++){const w=k=='s'?Math.max(1,5*(1-j/h)|0):2,X=x-cx+i*5+(k=='s'?i*j*.12:Math.sin(j*.5+i)*2);g.fillStyle='#120c1c';g.fillRect(X-w/2-1|0,y-cy-j|0,w+2,1);g.fillStyle=k=='s'?(j>h*.6?'#a8a4b0':'#77747e'):i%2?'#3d7a48':'#5a9a50';g.fillRect(X-w/2|0,y-cy-j|0,w,1)}}}})}
// ---------- things that fly, roll and hang in the air ----------
function flyMove(dt){for(const f of flyers){f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vr*dt;f.z+=f.vz*dt;f.vz-=300*dt;if(f.z<=0){f.z=0;puff(f.x,f.y,'#c9b8a8',7);noise('thump_',1.6);shake=Math.max(shake,5);if(Math.abs(f.vz)<70||f.n++>1){f.done=1;B.save();B.translate(f.x|0,f.y|0);B.rotate(f.rot);B.scale(1,.86);B.fillStyle='#0c081255';B.fillRect(-f.c.width/2+2|0,-f.c.height/2+3|0,f.c.width,f.c.height);B.drawImage(f.c,-f.c.width/2|0,-f.c.height/2|0);B.restore()}else{f.vz*=-.34;f.vx*=.5;f.vy*=.5;f.vr*=.4}}}flyers=flyers.filter(f=>!f.done)}
// a jump from where c stands to x,y, h pixels high, in t seconds
const hop_=(c,x,y,h,t,z1=0)=>{let q=0,x0,y0,z0;return dt=>{if(!q){x0=c.x;y0=c.y;z0=c.z||0;c.path=null}q=Math.min(1,q+dt/t);c.x=x0+(x-x0)*q;c.y=y0+(y-y0)*q;c.z=z0+(z1-z0)*q+Math.sin(q*3.14)*h;return q==1}};
// a hole in the front of a house, the size and shape of a boy
function holeAt(x,y){const keep=seed;seed=x*31+y|0;const F_=(c,a,b,w,h)=>{B.fillStyle=c;B.fillRect(a|0,b|0,w|0,h|0)};for(let i=0;i<34;i++){const a=rnd()*6.28,r=11+rnd()*5;F_('#1a1420',x+Math.cos(a)*r*.95-3,y-12+Math.sin(a)*r-2,8,7);F_(pick(['#8a5a4c','#6f4a40','#cdb596','#574b4a']),x+Math.cos(a)*r*.95-2,y-12+Math.sin(a)*r-1,6,5)}for(let j=-14;j<=12;j++){const u=Math.sqrt(1-(j/15)**2)*(10+rnd()*2);F_('#0e0a16',x-u,y-12+j,u*2,1);if(j>-6)F_('#5a3420',x-u*.7,y-12+j,u*1.3,1);if(j>2)F_('#a8642c',x-u*.45,y-12+j,u*.9,1)}for(let i=0;i<26;i++){F_('#1a1420',x-24+rnd()*48,y+2+rnd()*13,6,4);F_(pick(['#8a5a4c','#6f4a40','#cdb596','#6d4a32']),x-23+rnd()*46,y+3+rnd()*11,4,2)}seed=keep}
function veilDraw(){const a=veil.a;g.fillStyle=`rgba(206,196,180,${Math.min(1,a*1.15)})`;g.fillRect(0,0,W,H);for(let i=0;i<34;i++){const x=((i*61+tm*(26+i%5*14))%(W+120))-60,y=(i*37+Math.sin(tm+i)*14)%H,s=22+i%6*9;g.fillStyle=i%3?`rgba(228,220,206,${.5*a})`:`rgba(150,138,126,${.4*a})`;g.fillRect(x-s|0,y-s*.35|0,s*2,s*.7|0);g.fillRect(x-s*.6|0,y-s*.6|0,s*1.2|0,s*1.2|0)}}
function update(dt){
 flyMove(dt);props=props.filter(p=>!p.end||tm<p.end);if(rip!=ripTo)rip+=Math.sign(ripTo-rip)*Math.min(Math.abs(ripTo-rip),dt*(ripTo?.45:.3));{const z=L?.steps[idx]?.haze?deep()*.95+.05:0;hzA+=(z-hzA)*Math.min(1,dt*2)}if(veil.a!=veil.to)veil.a+=Math.sign(veil.to-veil.a)*Math.min(Math.abs(veil.to-veil.a),dt*(veil.to?2.6:.55));
 tm+=dt;band(dt);if(cine.length){if(cine[0](dt))cine.shift();if(!cine.length&&mode=='talk')$('dlg').hidden=false}shake=Math.max(0,shake-dt*14);if(quakeT>0){quakeT-=dt;if(!calm)shake=Math.max(shake,9);if(Math.random()<dt*7)tone(40+Math.random()*30,.3,.12,'sawtooth',24)}if(flare)flare.t+=dt;fogA+=Math.sign(fogTo-fogA)*Math.min(Math.abs(fogTo-fogA),dt*.55);flash=Math.max(0,flash-dt*1.5);if(vista)vista.t+=dt;if(barkT>0&&(barkT-=dt)<=0){$('bark').hidden=true;$('goal').hidden=!goalText;place_()}
 if(typing<full.length&&mode=='talk'&&!cine.length){typing=Math.min(full.length,typing+dt*75);$('txt').textContent=full.slice(0,typing|0)}
 for(const p of parts){p.t-=dt;if(!p.z){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt}}parts=parts.filter(p=>p.t>0);for(const n of nums)n.t-=dt;nums=nums.filter(n=>n.t>0);
 for(const c of cast)if(c.go&&mode!='panel'){if(walk(c,c.go[0]*T,c.go[1]*T,62,dt))c.dead=1}cast=cast.filter(c=>!c.dead);if(!vista&&/walk|talk|show/.test(mode))live(dt);if(mode=='show'&&(showT-=dt)<=0){mode='walk';const f=showF;showF=null;hud();f?.()}
 if(mode=='meter')return updMeter(dt);
 if(mode!='walk')return;
 unstick();if(act_?.pin>0)P.dash=0;let dx=(keys.r|0)-(keys.l|0),dy=(keys.d|0)-(keys.u|0);if(joy){dx=joy.dx;dy=joy.dy}if(act_?.pin>0)dx=dy=0;if(P.dash>0&&P.dd!=null){dx=Math.cos(P.dd);dy=Math.sin(P.dd)}
 if(regen()&&!bare()&&fighting()&&P.hp>0&&P.hp<P.max){const o=Math.ceil(P.hp);P.hp=Math.min(P.max,P.hp+regen()*dt);if(Math.ceil(P.hp)!=o)hud()}
 const m=Math.hypot(dx,dy);P.cool-=dt;P.dc-=dt;P.dash-=dt;
 if(m>.05){const s=(P.dash>0?P.dsp||200:(act_?.slow?44:act_?.k=='chase'?116:/^(run|dodge|tag|stick)$/.test(act_?.k)?ME.run:ME.walk)*(P.atk>0||P.wind>0?.5:1))*dt*(P.dash>0?1:Math.min(1,act_?.k=='chase'&&m>.3?1:m))/m,nx=P.x+dx*s,ny=P.y+dy*s;const ox=P.x,oy=P.y;if(free(nx,P.y))P.x=nx;if(free(P.x,ny))P.y=ny;if(Math.hypot(P.x-ox,P.y-oy)<s*m*.3)around(dx/m,dy/m,s*m);if(!(P.atk>0||P.wind>0))face(P,dx,dy);P.f=(P.f+dt*8*Math.max(.5,Math.min(1,m)))%4;
  trail.push([P.x,P.y]);if(trail.length>90)trail.shift()}else P.f=0;
 if(!fighting())allies.forEach((a,i)=>{if(a.path)return;const q=trail[trail.length-11*(i+1)];if(!q){a.f=0;return}if(Math.hypot(P.x-a.x,P.y-a.y)>110+i*20){a.x=q[0];a.y=q[1]}if(m>.05)walk(a,q[0],q[1],86,dt);else a.f=0});
 sideMove(dt);const s=act_;
 if(s){
  if(s.live){updFight(dt);if(mode!='walk'){btns();return}}
  else if(s.wait){const q=pos(...s.at);if(Math.hypot(P.x-q.x,P.y-q.y)<34){base={x:P.x,y:P.y};if(s.pre){const pr=s.pre;s.pre=null;say(pr,engage)}else engage()}}
  else if(s.k=='pick'&&!s.n){for(const p of s.left)if(Math.hypot(P.x-p.x,P.y-p.y)<14){take(p);break}}
  else if((s.k=='go'||s.k=='dodge')&&s.r){if(Math.hypot(P.x-s.x*T,P.y-s.y*T)<s.r)return done(s.l)}
  else if(s.k=='run'){s.t-=dt;if(!calm)shake=Math.max(shake,1.6);const N=Math.ceil(s.t);if(N!=s.N){s.N=N;goalText=`${s.g} (${N}s)`;hud();if(N%3==0)tone(60,.4,.08,'sawtooth',35)}if(Math.hypot(P.x-s.x*T,P.y-s.y*T)<26)return done(s.l);if(s.t<=0)return down(s.fail)}
  else if(s.k=='chase'){const o=s.o,q=s.pts[o.i],d=Math.hypot(P.x-o.x,P.y-o.y);if(!q){if(d<26){cast=cast.filter(c=>c!=o);return done(s.l)}o.f=0}else if(d<(o.i==1&&!o.on?56:130)){o.fast=1;o.on=1;if(walk(o,q[0]*T,q[1]*T,d<34?112:d<56?s.sp+22:s.sp-14,dt))o.i++}else{o.f=0;face(o,P.x-o.x,P.y-o.y)}}
  else if(s.k=='tag'){updTag(s,dt);if(mode!='walk'||!act_){btns();return}}
 }
 for(const p of guards){if(p.turn){p.a=-1.57+Math.sin(tm*.7)*1.5;p.d=Math.cos(p.a)<-.5?2:Math.cos(p.a)>.5?3:1}
  else if(p.wait>0){p.wait-=dt;p.f=0}else{const q=p.pts[p.i];if(Math.hypot(q.y-p.y,q.x-p.x)>2)p.a=Math.atan2(q.y-p.y,q.x-p.x);if(walk(p,q.x,q.y,27,dt)){p.i=(p.i+1)%p.pts.length;p.wait=1}}
  if(p.mel)brawlMove(p,dt);
  if(sees(p)){tone(700,.25,.1);shake=5;say((s.caught||['seo|You there! Curfew! Move along!','mid|Too close. Go around.']).map(l=>p.k=='seo2'||p.k=='pwn2'?l.replace(/^(seo|pwn)\|/,p.k+'|'):l),()=>fade(()=>{P.x=base.x;P.y=base.y;trail=[];allies.forEach((a,i)=>Object.assign(a,spot(P.x,P.y,16+i*5)))}));return}}
 if(game){updStick(dt);if(mode!='walk'){btns();return}}
 const pg=L?.page;if(pg&&!st.pages.includes(num)&&!game&&(pg[3]||L.map)==mapName&&Math.hypot(P.x-pg[0]*T,P.y-pg[1]*T)<13){st.pages.push(num);save();chime();tellAll();const pre=foes.length;if(pre)bark('note|Page found. Read it at the end of the chapter.');else return say(['page|'+pg[2],`note|A page from the book, ${num?'Chapter '+num:'the prologue'}.`])}
 P.wv-=dt;for(const c of chunks)if(Math.hypot(P.x-c.x,P.y-c.y)<13){c.got=1;keep(c.i,1);tone(880,.12,.06,'triangle',1500);for(let i=0;i<10;i++)parts.push({x:c.x,y:c.y-6,vx:(Math.random()-.5)*70,vy:-Math.random()*60,t:.5,c:EL[c.i%2?'o':'b'][i%2]});if(st.et==1&&!st.up.edge&&!st.up.life)bark('note|Eternium. Spend chunks on upgrades from the menu.')}chunks=chunks.filter(c=>!c.got);
 near=game||fighting()?null:findNear();btns()}
function updMeter(dt){const v=meter;if(!v.on)return;
 if(v.mash){v.v=Math.max(0,v.v-.3*dt);if(v.v>.95){v.r++;v.v=0;flash=.4;shake=8;tone(110,.4,.16,'sawtooth',40);if(v.r>=v.mash){v.on=0;return endMeter()}bark(v.barks?.[v.r-1])}return}
 v.v+=(v.hold?.85:-.6)*dt;v.v=Math.max(0,Math.min(1,v.v));v.c=.55+.2*Math.sin(tm*(v.sp||1.1));v.in=Math.abs(v.v-v.c)<(v.w||.17);v.n=Math.max(0,v.n+(v.in?dt:-dt*.5));
 const c=Math.floor(v.n);if(c>(v.last||0))tone(400+c*140,.2);v.last=c;
 if(v.n>=3){v.on=0;flash=1;tone(1400,.4,.1,'sawtooth',200);if(v.big){boom();shake=16;fcol='24,170,90'}endMeter()}}
function endMeter(){meter.done=1;mode=vista?'vista':'walk';btns();say(act_.l,()=>vista?fade(()=>{vista=null;meter=null;idx++;step()}):(meter=null,idx++,step()))}

// ---------- drawing ----------
const glow={};for(const[k,c]of[['b','120,210,255'],['w','255,190,105'],['r','255,70,80'],['g','14,168,84'],['p','255,240,200'],['v','190,110,255'],['y','255,240,90'],['k','14,168,84'],['d','150,150,166'],['o','255,150,50'],['m','255,130,195'],['u','80,140,255']]){const c2=mkc(64,64),q=c2.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.35,`rgba(${c},.55)`);r.addColorStop(1,`rgba(${c},0)`);q.fillStyle=r;q.fillRect(0,0,64,64);glow[k]=c2}
const gl=(q,k,x,y,r,a=1)=>{if(r<=0)return;q.globalAlpha=a;q.drawImage(glow[k],x-r,y-r,r*2,r*2);q.globalAlpha=1};
const drops=Array.from({length:90},()=>[Math.random(),Math.random(),.7+Math.random()*.6]);
const white={};function whiten(k,d,f,na){const i=k+d+f+(na?'n':'');if(white[i])return white[i];const c=mkc(SW,SH),q=c.getContext('2d');q.drawImage(sprite(k,d,f,na),0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,SW,SH);return white[i]=c}
// ---------- auras: everyone's colour from the book, drawn as an outline while they fight ----------
// r red, o orange, y yellow, u blue, m pink, v purple, g green, w white, d black (a black flame with a thin pale edge)
const AC={r:'#ff4a3e',o:'#ff9a2e',y:'#ffe640',u:'#4f94ff',m:'#ff80c8',v:'#b566ff',g:GRN,w:'#f4f6ff',d:'#07060a'};
// the colour of a power: the aura of whoever used it
const powC=c=>c=='d'?'#15131a':AC[c]||'#ff4a3a';
const rings={};function ring(k,d,f,na,c,n){const i=k+d+f+(na|0)+c+n;if(rings[i])return rings[i];const o=mkc(SW,SH),q=o.getContext('2d'),s=sprite(k,d,f,na);
 for(let x=-n;x<=n;x++)for(let y=-n;y<=n;y++)if(Math.abs(x)+Math.abs(y)<=n)q.drawImage(s,x,y);q.globalCompositeOperation='source-in';q.fillStyle=n>3?'#c9c9d6':AC[c];q.fillRect(0,0,SW,SH);return rings[i]=o}
// An arm drawn from the shoulder, with the blade strapped along the forearm and running past the wrist.
function line(x,y,a,from,to,w,c){g.fillStyle=c;const o=w>>1;for(let i=from;i<=to;i++)g.fillRect(Math.round(x+Math.cos(a)*i)-o,Math.round(y+Math.sin(a)*i)-o,w,w)}
function blade(x,y,a,n){line(x,y,a,-3,n,4,AC.g);line(x,y,a,-3,n-1,2,'#08060c');line(x,y,a,n,n+2,2,AC.g)}
function arm(x,y,a,n,bl){const K=LOOK[P.k];line(x,y,a,0,7,4,'#120c1c');line(x,y,a,0,5,2,K.top);line(x,y,a,6,7,3,K.skin);if(bl)blade(x+Math.cos(a)*7,y+Math.sin(a)*7,a,n)}
function arms(X,Y,back){const rc=reach();const bl=P.blades&&/^mid/.test(P.k),side=P.d>1,s=P.d==2?-1:1,up=P.d==1;
 if(P.atk>0||P.wind>0){const p=P.wind>0?0:1-P.atk/P.atkT,[sx,sy]=shoulder(P.k,P.f),y=Y-sy,sh=side?[X-1,X+1]:[X-sx,X+sx],arm_=(x,a,n)=>{if((up||above(a))==!!back)arm(x,y,a,n,bl)};
  if(P.wind>0||P.hv){for(const i of[0,1]){const q=i?1:-1,a=P.wind>0?P.aa+q*(1.5+(1-P.wind/(P.windT||.26))*.9):(P.whirl?P.aa+(i?3.14:0)+p*6.28:P.aa+q*2.4*(1-Math.min(1,p*1.6)));arm_(sh[i],a,14*rc)}
   if(p>0&&!back){g.globalAlpha=.75*(1-p);g.strokeStyle=bl?AC.g:'#fff1d8';g.lineWidth=4;g.beginPath();P.whirl?g.arc(X,y,(bl?25:15)*rc,P.aa,P.aa+6.28*p):g.arc(X,y,(bl?25:15)*rc,P.aa-1.7*p-.3,P.aa+1.7*p+.3);g.stroke();g.globalAlpha=1}}
  else{const q=P.arm?1:-1,a0=P.aa+q*1.25,a=a0-q*2.3*Math.min(1,p*1.25);arm_(sh[P.arm?0:1],side?(s>0?.9:2.24):P.arm?1.9:1.24,9);
   if(!back){g.globalAlpha=.6*(1-p*.6);g.strokeStyle=bl?AC.g:'#fff1d8';g.lineWidth=P.last?4:2;g.beginPath();g.arc(sh[P.arm?1:0],y,(bl?21:12)*rc,a0,a,q>0);g.stroke();g.globalAlpha=1}arm_(sh[P.arm?1:0],a,13*rc)}return}
 if(!bl)return;const b=Math.floor(P.f)%2;
 if(side){if(back)blade(X+4*s,Y-8+b,s>0?.45:2.69,9);else blade(X,Y-8+b,s>0?.7:2.44,10)}
 else if(!back)for(const q of[-1,1])blade(X+6*q,Y-8+b,q>0?1.1:2.04,8)}
// Rix's spear: upright at his side, level when he aims, and driven forward when he stabs
function spear(c,X,Y){const s=c.st||(c.ps?.k=='slash'?{t:.3+(tm-c.ps.t),a:c.ps.a||0,hold:.5}:0),wind=c.s=='wind'||c.s=='do';let a=-1.57,o=0,x=X+(c.d==2?-8:8),y=Y-11;if(s){a=s.a;x=X;o=s.t<.3?-9*s.t/.3:s.t<.4?-9+28*(s.t-.3)/.1:s.t<s.hold?19:Math.max(0,19-60*(s.t-s.hold))}else if(wind){a=c.a||0;x=X;o=c.s=='do'?10:-4}
 const L_=(f,t,w,k)=>line(x+Math.cos(a)*o,y+Math.sin(a)*o,a,f,t,w,k);L_(-15,17,4,'#120c1c');L_(-14,14,2,'#8d6a4c');L_(14,20,3,'#d8dce6');L_(20,21,1,'#ffffff');if(s?.wet)L_(12,20,2,'#a81620')}
// Daren's hammer: a head of solid rock, on his shoulder until he swings it
function hammer(c,X,Y){const l=c.d==2||c.s=='wind'&&Math.cos(c.a||0)<0?-1:1,sw=c.ps?.k=='slash'?tm-c.ps.t:c.sw?tm-c.sw:9;let a=-1.15;if(c.s=='wind')a=-1.9;else if(c.s=='rest'&&c.m=='hammer'&&c.tm>.55||sw<.35)a=.45;const x=X+l*6,y=Y-12,dx=Math.cos(a)*l,dy=Math.sin(a),A=Math.atan2(dy,dx),L_=(f,t,w,k)=>line(x,y,A,f,t,w,k);L_(-4,11,4,'#120c1c');L_(-3,11,2,'#6d6d74');L_(8,16,10,'#120c1c');L_(9,15,8,'#7d7d86');L_(9,15,2,'#a5a5b0');L_(14,15,8,'#5d5d66')}
// ---------- gestures ----------
// Anyone can hold a pose for a moment: pose(c,'punch',.4,{a:angle}). {hit}, {salute}, {kneel} and the rest in story.js use these.
const pose=(c,k,T=.4,o)=>{if(c)c.ps={k,t:tm,T,...o};return c};
const WEP={reb:'club',reb2:'knife',reb3:'axe',reb4:'spear',reb5:'club',rebb:'mace',pwn:'sword',pwn2:'sword',pwn3:'axe',pwn4:'spear',pwn5:'mace',jol:'baton',bul:'mace',seo:'gun',seo2:'gun',sgt:'gun',scar:'sword',darek:'great',df:'gun',kyna:'claw',rea:'claw',sto:'short',kor:'great',dau:'sword',pyr:'axe',arc:'mace',tri:'gun',cuda:'gun',vera:'broad',he:'sword',cha:'hammer',cry:'axe',niva:'sword',gar:'sword',hel:'great',rip:'baton',cre:'sword',dyn:'maul',tha:'sword',mar:'hammer',mik:'knife',sha:'knife',le1:'sword',mid:'blade',midh:'blade'};
// what is in the other hand
const OFF={jol:'baton',rip:'baton',sto:'short',arc:'mace',pyr:'axe',kyna:'claw',rea:'claw',scar:'gun',niva:'shield',mik:'knife',sha:'knife'},offOf=c=>c.wp===undefined?OFF[c.k]:0;
// what runs along the steel: black fire and white sparks for Stormskull, lightning for Arcline, and so on
const LIT={sto:['#07060a','#ffffff','#2a2830','#c9c9d6'],arc:['#ffe640','#ffffff'],pyr:['#ff8a2a','#ffe08a','#c8321e'],cre:['#ff8a2a','#ffe08a','#c8321e'],darek:['#ff9a2e','#ffe08a'],dau:['#ff9a2e','#ffffff'],rip:['#5aa8ec','#c8ecff'],cry:['#a8dcff','#ffffff'],tha:['#ff8a2a','#ffe08a'],cha:['#ff8a2a','#ffe08a','#c8321e'],jol:['#ff80c8','#ffffff']},LEN={great:20,sword:13,short:10,axe:12,mace:12,baton:8,hammer:14};let lit_=null;
function limb(k,x,y,a,n=7){const K=LOOK[k]||LOOK.man;n=Math.round(n);line(x,y,a,0,n,4,'#120c1c');line(x,y,a,0,n-2,2,K.top);line(x,y,a,n-1,n,3,K.skin)}
function wep(w,x,y,a,au){wep_(w,x,y,a,au);const n=LEN[w];if(lit_&&n&&!calm)for(let i=0;i<5;i++){const q=n*(.3+.75*Math.random());g.fillStyle=lit_[Math.random()*lit_.length|0];g.fillRect(x+Math.cos(a)*q+(Math.random()-.5)*4|0,y+Math.sin(a)*q+(Math.random()-.5)*4-Math.random()*3|0,2,2)}}
function wep_(w,x,y,a,au){const L_=(f,t,q,c)=>line(x,y,a,f,t,q,c);
 if(w=='great'){L_(-4,21,5,'#120c1c');L_(-4,0,2,'#6d4a30');line(x+Math.cos(a)*2,y+Math.sin(a)*2,a+1.57,-4,4,3,'#c9a03a');L_(4,19,3,'#aeb6c6');L_(4,20,1,'#f2f5fb')}
 else if(w=='sword'){const n=13;L_(-2,n,3,'#120c1c');L_(-2,1,1,'#6d4a30');L_(1,2,3,'#c9a03a');L_(3,n-1,1,'#e4e8f2')}
 else if(w=='broad'){L_(-4,18,6,'#120c1c');L_(-4,0,2,'#6d4a30');line(x+Math.cos(a),y+Math.sin(a),a+1.57,-4,4,3,'#c9a03a');L_(3,16,4,'#aeb6c6');L_(4,16,2,'#e4e8f2');L_(4,13,1,'#8f98aa');L_(17,17,2,'#f2f5fb')}
 else if(w=='wood'){const n=14;L_(-2,n,4,'#120c1c');L_(-1,n-1,2,'#a8743c');L_(3,n-2,1,'#d8a868')}
 else if(w=='short'){L_(-2,10,3,'#120c1c');L_(-2,1,1,'#3a3030');L_(1,2,3,'#6a6874');L_(3,9,1,'#4a4856');L_(9,10,1,'#d6d6e2')}
 else if(w=='shield'){g.fillStyle='#120c1c';g.fillRect(x-5|0,y-7|0,11,14);g.fillStyle='#b02a34';g.fillRect(x-4|0,y-6|0,9,11);g.fillStyle='#e8e4e6';g.fillRect(x-1|0,y-4|0,3,6);g.fillRect(x-3|0,y-2|0,7,2)}
 else if(w=='hammer'||w=='maul'){L_(-4,14,3,'#120c1c');L_(-3,10,1,'#8d6a4c');L_(9,16,9,'#120c1c');L_(10,15,7,w=='maul'?'#6a6a74':'#8b8b96');L_(10,15,2,'#c9c9d4');if(w=='maul')for(const o of[-1.57,1.57])line(x+Math.cos(a)*12,y+Math.sin(a)*12,a+o,4,7,2,'#d6d6e2')}
 else if(w=='knife'){L_(-1,7,3,'#120c1c');L_(1,6,1,'#e4e8f2')}
 else if(w=='club'){L_(-2,10,3,'#120c1c');L_(-1,6,1,'#8d6a4c');L_(6,9,3,'#6d4a30')}
 else if(w=='mace'){L_(-2,12,3,'#120c1c');L_(-1,8,1,'#8d6a4c');L_(8,13,7,'#120c1c');L_(9,12,5,'#8b8b96')}
 else if(w=='axe'){L_(-3,13,3,'#120c1c');L_(-2,12,1,'#8d6a4c');for(const s of[1])line(x+Math.cos(a)*10,y+Math.sin(a)*10,a+1.57*s,-1,6,6,'#120c1c'),line(x+Math.cos(a)*10,y+Math.sin(a)*10,a+1.57*s,0,5,4,'#aeb6c6'),line(x+Math.cos(a)*10,y+Math.sin(a)*10,a+1.57*s,4,5,5,'#eef2fa')}
 else if(w=='spear'){L_(-9,17,3,'#120c1c');L_(-8,12,1,'#8d6a4c');L_(12,16,3,'#d8dce6');L_(16,17,1,'#ffffff')}
 else if(w=='baton'){const c=powC(au);L_(-1,9,4,'#120c1c');L_(0,3,2,'#4a4658');L_(4,8,2,c);L_(6,7,1,'#ffffff')}
 else if(w=='claw'){for(const o of[-.28,0,.28]){line(x,y,a+o,0,8,2,'#120c1c');line(x,y,a+o,1,7,1,'#e4e8f2')}}
 else if(w=='gun'){L_(-1,8,4,'#120c1c');L_(0,7,2,'#7d7d86');L_(7,8,2,powC(au))}
 else if(w=='blade')blade(x,y,a,9);
 else{const c=powC(au);g.globalAlpha*=.8;L_(-1,3,5,c);g.globalAlpha=1;L_(0,2,2,'#ffffff')}}
// a run of water between two points: dark edge, blue body, a pale crest, and foam that travels along it
function surge_(x,y,x2,y2,w,am,k=1){const l=Math.hypot(x2-x,y2-y)||1,ux=(x2-x)/l,uy=(y2-y)/l,at=q=>{const s=Math.sin(q*.09-tm*22)*am*Math.min(1,q/18);return[x+ux*q-uy*s,y+uy*q+ux*s]},n=l*k;for(const[c,e]of[['#123a6a',w+3],['#2f78c8',w],['#5aa8ec',w*.55]])for(let q=0;q<n;q+=2){const[X,Y]=at(q),r=e*(1+.22*Math.sin(q*.21-tm*15));g.fillStyle=c;g.fillRect(X-r/2|0,Y-r/2|0,Math.max(1,Math.ceil(r)),Math.max(1,Math.ceil(r)))}for(let i=0;i<n/7;i++){const q=(i*7.3+tm*190)%n,[X,Y]=at(q),o=Math.sin(i*2.4)*w*.4;g.fillStyle=i%2?'#ffffff':'#c8ecff';g.fillRect(X-uy*o|0,Y+ux*o|0,2+i%2,2)}}
function torrent(b,cx,cy){const X=b.x-cx,Y=b.y-cy,c=Math.cos(b.a),s=Math.sin(b.a);g.globalCompositeOperation='source-over';if(!b.on){const u=b.t/b.T;for(let i=0;i<14;i++){const q=i/14*6.28+tm*9,r=(1-u)*26+5;g.fillStyle=WET[i%4];g.fillRect(X+c*8+Math.cos(q)*r|0,Y+s*8+Math.sin(q)*r*.7|0,2,2)}g.fillStyle='#5aa8ec';g.globalAlpha=.35+.4*u;for(let q=14;q<b.l;q+=9)g.fillRect(X+c*q-1|0,Y+s*q-1+Math.sin(q-tm*9)*1.5|0,3,2);g.globalAlpha=1}else{const u=Math.min(1,(b.t-b.T)/.12);surge_(X,Y,X+c*b.l,Y+s*b.l,11,3,u);for(let i=0;i<10;i++){const q=(i*31+tm*260)%(b.l*u);g.fillStyle='#ffffff';g.fillRect(X+c*q-s*(i%2?8:-8)|0,Y+s*q+c*(i%2?8:-8)|0,2,2)}}g.globalCompositeOperation='lighter'}
// one shard of ice, base at x, y
function icicle(x,y,h){for(let i=0;i<h;i++){const w=Math.max(1,(1-i/h)*5|0);g.fillStyle=i<1?'#4a7a9a':'#a8dcff';g.fillRect(x-w/2|0,y-i|0,w,1);g.fillStyle='#ffffff';g.fillRect(x-w/2|0,y-i|0,1,1)}}
// a power held on a line: ice, black fire and lightning, a beam from the eyes, acid, metal, or bare force
function rayDraw(fx,X,Y,X2,Y2,w,au,on=1){const l=Math.hypot(X2-X,Y2-Y)||1,ux=(X2-X)/l,uy=(Y2-Y)/l,c=powC(au),R=(k,q,s,o=0)=>{g.fillStyle=k;g.fillRect(X+ux*q-uy*o-s/2|0,Y+uy*q+ux*o-s/2|0,Math.max(1,s|0),Math.max(1,s|0))},J=Math.random;
 if(!on){for(let q=8;q<l;q+=9)R(fx=='ice'?'#8fd0ff':fx=='water'?'#5aa8ec':c,q,3);return}
 if(fx=='ice'){for(let q=4;q<l;q+=3)R('#3a6a8a',q,w*.7+2);for(let q=4;q<l;q+=3)R('#a8dcff',q,w*.7);for(let q=8;q<l;q+=8){const a=Math.atan2(uy,ux)+(q/8%2?.9:-.9);line(X+ux*q,Y+uy*q,a,0,w,2,'#e8f6ff')}for(let i=0;i<l/16;i++)R('#ffffff',J()*l,2,(J()-.5)*w);return}
 if(fx=='dark'){for(let q=4;q<l;q+=3){const s=w*(.7+.5*Math.sin(q*.5-tm*26));R('#c9c9d6',q,s+3);}for(let q=4;q<l;q+=3){const s=w*(.7+.5*Math.sin(q*.5-tm*26));R('#07060a',q,s+1,Math.sin(q*.2+tm*18)*2)}for(const k of['#ffffff','#5a5866']){g.strokeStyle=k;g.lineWidth=1;g.beginPath();g.moveTo(X,Y);for(let q=10;q<l;q+=9)g.lineTo(X+ux*q+(J()-.5)*w*1.6,Y+uy*q+(J()-.5)*w*1.6);g.lineTo(X2,Y2);g.stroke()}return}
 if(fx=='acid'){for(let q=4;q<l;q+=3){R('#2a3a10',q,w*.7+2,Math.sin(q*.4+tm*20)*2)}for(let q=4;q<l;q+=5)R(q%2?'#9ac83a':'#0c0e08',q,w*.5,Math.sin(q*.4+tm*20)*2);return}
 if(fx=='metal'){for(let q=6;q<l;q+=9){const a=Math.atan2(uy,ux);line(X+ux*q,Y+uy*q,a,0,6,3,'#1c1a20');line(X+ux*q,Y+uy*q,a,0,5,2,'#aeb6c6')}return}
 if(fx=='shove'){g.strokeStyle=c;for(let q=10;q<l;q+=12){const a=Math.atan2(uy,ux);g.lineWidth=3;g.beginPath();g.arc(X+ux*(q-6),Y+uy*(q-6),w*1.6+q*.05,a-.9,a+.9);g.stroke()}return}
 // a beam: straight, solid, and too bright in the middle
 for(const[k,s]of[[au=='d'?'#d6d6e2':'#120c1c',w+3],[c,w],[au=='d'?'#07060a':'#ffffff',Math.max(1,w*.4)]]){g.strokeStyle=k;g.lineWidth=s;g.beginPath();g.moveTo(X,Y);g.lineTo(X2,Y2);g.stroke()}g.fillStyle=c;for(let i=0;i<7;i++)g.fillRect(X2+(J()-.5)*w*4|0,Y2+(J()-.5)*w*4|0,2,2)}
function fxDraw(p,cx,cy){const X=p.x-cx,Y=p.y-cy,X2=p.x2-cx,Y2=p.y2-cy,w=p.w||3,l=Math.hypot(X2-X,Y2-Y)||1,k=p.T?1-Math.max(0,p.t)/p.T:.5;
 if(/^(ice|dark|beam|acid|metal|shove)$/.test(p.fx)){const q=Math.min(1,k*3);return rayDraw(p.fx,X,Y-(p.fx=='beam'?6:0),X+(X2-X)*q,Y-(p.fx=='beam'?6:0)+(Y2-Y+(p.fx=='beam'?6:0))*q,p.fx=='beam'?w+1:w+3,p.au)}
 if(p.fx=='water')return surge_(X,Y,X2,Y2,w+1,2.5,Math.min(1,k*2.4));
 if(p.fx=='zap'){for(const[c,v,j]of[[p.c,w+1,11],[p.c,1,17],['#ffffff',1,7]]){g.strokeStyle=c;g.lineWidth=v;g.beginPath();g.moveTo(X,Y);const n=Math.max(3,l/11|0);for(let i=1;i<n;i++)g.lineTo(X+(X2-X)*i/n+(Math.random()-.5)*j,Y+(Y2-Y)*i/n+(Math.random()-.5)*j);g.lineTo(X2,Y2);g.stroke()}return}
 if(p.fx=='fire'){for(let q=6;q<l*Math.min(1,k*2.6);q+=4){const s=3+q/l*9,n=Math.sin(q*1.7+tm*30)*s*.4;for(const[c,m]of[['#c8321e',1],['#ff8a2a',.7],['#ffe08a',.35]]){const z=Math.max(1,s*m);g.fillStyle=c;g.fillRect(X+(X2-X)*q/l-z/2+n*.5|0,Y+(Y2-Y)*q/l-z/2-n*.6-(1-m)*2|0,Math.ceil(z),Math.ceil(z))}}return}
 // energy: a short bright dart, not a line
 const a=Math.atan2(Y2-Y,X2-X),q=l*Math.min(1,k*1.5);if(k<.7){line(X,Y,a,Math.max(0,q-15),q,5,p.c);line(X,Y,a,Math.max(0,q-11),q,3,'#ffd9a0');line(X,Y,a,Math.max(0,q-6),q,1,'#ffffff')}else{const r=3+(k-.7)*34;g.strokeStyle=p.c;g.lineWidth=2;g.beginPath();g.arc(X2,Y2,r,0,7);g.stroke()}}
function fxShot(q,X,Y){const a=Math.atan2(q.vy,q.vx);if(q.fx=='water'){for(let i=4;i>=0;i--){const s=[8,7,5,4,2][i],o=Math.sin(tm*20+i)*1.4;for(const[c,m]of[['#123a6a',2],['#2f78c8',0],['#8fd0ff',-3]])if(s+m>0){g.fillStyle=c;g.fillRect(X-Math.cos(a)*i*4-Math.sin(a)*o-(s+m)/2|0,Y-Math.sin(a)*i*4+Math.cos(a)*o-(s+m)/2|0,s+m,s+m)}}g.fillStyle='#ffffff';g.fillRect(X-1|0,Y-2|0,2,2);return}
 if(q.fx=='fire'){for(let i=4;i>=0;i--)for(const[c,m]of[['#c8321e',0],['#ff8a2a',-2],['#ffe08a',-5]]){const s=9-i*1.6+m;if(s>0){g.fillStyle=c;g.fillRect(X-Math.cos(a)*i*4-s/2+Math.sin(tm*30+i*2)*1.3|0,Y-Math.sin(a)*i*4-s/2-i|0,Math.ceil(s),Math.ceil(s))}}return}
 if(q.fx=='ice'){line(X,Y,a,-7,7,5,'#2a5a7a');line(X,Y,a,-6,6,3,'#a8dcff');line(X,Y,a,-2,8,1,'#ffffff');return}
 if(q.fx=='dark'){for(let i=4;i>=0;i--){const s=10-i*1.7,o=Math.sin(tm*30+i*2)*1.6;g.fillStyle='#c9c9d6';g.fillRect(X-Math.cos(a)*i*4-s/2-1+o|0,Y-Math.sin(a)*i*4-s/2-1|0,s+2|0,s+2|0)}for(let i=4;i>=0;i--){const s=10-i*1.7,o=Math.sin(tm*30+i*2)*1.6;g.fillStyle='#07060a';g.fillRect(X-Math.cos(a)*i*4-s/2+o|0,Y-Math.sin(a)*i*4-s/2|0,s|0,s|0)}g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.moveTo(X-8,Y+(Math.random()-.5)*12);g.lineTo(X,Y+(Math.random()-.5)*6);g.lineTo(X+8,Y+(Math.random()-.5)*12);g.stroke();return}
 if(q.fx=='acid'){for(let i=3;i>=0;i--){const s=8-i*1.6;g.fillStyle=i%2?'#0c0e08':'#7aa82a';g.fillRect(X-Math.cos(a)*i*4-s/2|0,Y-Math.sin(a)*i*4-s/2+Math.sin(tm*20+i)|0,s|0,s|0)}return}
 if(q.fx=='metal'){g.save();g.translate(X|0,Y|0);g.rotate(tm*16);g.fillStyle='#1c1a20';g.fillRect(-6,-3,12,6);g.fillStyle='#aeb6c6';g.fillRect(-5,-2,10,4);g.restore();return}
 if(q.fx=='zap'){g.strokeStyle=powC(q.c);for(const[k,w]of[[powC(q.c),4],['#ffffff',1]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(X-Math.cos(a)*12,Y-Math.sin(a)*12);g.lineTo(X-4+(Math.random()-.5)*8,Y+(Math.random()-.5)*8);g.lineTo(X+Math.cos(a)*6,Y+Math.sin(a)*6);g.stroke()}return}
 if(q.fx=='scrap'){g.save();g.translate(X|0,Y|0);g.rotate(tm*13);g.fillStyle='#120c1c';g.fillRect(-9,-3,18,6);g.fillStyle='#8b8b96';g.fillRect(-8,-2,16,4);g.fillStyle='#c9c9d4';g.fillRect(-8,-2,16,1);g.fillStyle='#8a4a2e';g.fillRect(3,-1,4,3);g.restore();return}
 const c=powC(q.c);for(let i=0;i<3;i++){const b=a+(i-1)*.5;line(X,Y,b+3.14,0,9+Math.random()*7|0,i==1?3:1,c)}g.fillStyle='#fff';g.fillRect(X-2|0,Y-2|0,4,4)}
// still inside the dark of a cave mouth
function shade(c,X,Y){g.globalAlpha=Math.max(0,1-c.murk);g.drawImage(sprite(c.k,c.d,Math.floor(c.f)%4,0),X-14,Y-34);g.globalAlpha=1}
// somebody in the sea up to c.sink of their height, with their aura shining through the water
function sunk(c,X,Y){const u=calm?.8:.7+.25*Math.sin(tm*3.4),v=1-c.sink;g.save();g.globalCompositeOperation='lighter';gl(g,'m',X,Y-2,30+v*22,(.55+.4*v)*u);gl(g,'m',X,Y+3,16,.8*u);g.restore();if(c.sink<.98){g.save();g.beginPath();g.rect(X-50,Y-90,100,90);g.clip();who(c,X,Y+Math.round(c.sink*42));g.restore()}for(let i=0;i<3;i++){const q=calm?.3+i*.25:(tm*.45+i/3)%1;g.strokeStyle=i%2?'#ffd0ec':'#d8ecff';g.globalAlpha=(1-q)*.8;g.lineWidth=1;g.beginPath();g.ellipse(X,Y,9+q*24,3+q*8,0,0,7);g.stroke()}g.globalAlpha=1}
// a broad sword that hangs from her belt whenever it is not in her hand
function hipSword(X,Y,d){const[x,y,a]=d==0?[X+6,Y-13,1.2]:d==1?[X-6,Y-13,1.94]:d==2?[X+2,Y-12,.62]:[X-2,Y-12,2.52],L_=(f,t,w,c)=>line(x,y,a,f,t,w,c);L_(-5,16,5,'#120c1c');L_(-4,-1,2,'#6d4a30');L_(1,15,3,'#5a3a26');L_(2,14,1,'#8a5a36');L_(15,15,3,'#c9a03a');line(x,y,a+1.57,-3,3,2,'#c9a03a')}
// arms for a pose or for an enemy about to strike, drawn over the figure
// Arms hang from the shoulder: below the chin, just outside the body, lower on a child, wider on somebody big.
const shoulder=(k,f=0,big=0)=>{const K=LOOK[k]||LOOK.man,m=big?1.2:1;return[Math.round((6+(K.fat?3:K.big?1:0))*m),Math.round((K.kid?8:11)*m)-Math.floor(f)%2,(K.kid?.85:1)*m]};
const ARMED=/^(slash|punch|aim|throw|raise|cheer|flail|yield|wave|reach|point|hug|salute|cry|laugh|talk|work|guard|hold|duel)$/;
const above=a=>Math.sin(a)<-.35; // a lifted arm passes behind the head, not across the face
// lay 0 is drawn before the body, lay 1 after it. The body itself is drawn without arms, so there are never more than two.
// Darek's greatsword is always with him: in his hands when he fights, across his back when he does not
function backSword(X,Y,d){const[x,y,a]=d==0?[X-11,Y-30,.88]:d==1?[X+11,Y-30,2.26]:d==2?[X+3,Y-31,1.27]:[X-3,Y-31,1.87],L_=(f,t,w,c)=>line(x,y,a,f,t,w,c);L_(0,31,5,'#120c1c');L_(1,6,2,'#6d4a30');L_(0,1,3,'#c9a03a');line(x+Math.cos(a)*8,y+Math.sin(a)*8,a+1.57,-5,5,4,'#120c1c');line(x+Math.cos(a)*8,y+Math.sin(a)*8,a+1.57,-4,4,2,'#c9a03a');L_(10,29,3,'#aeb6c6');L_(10,30,1,'#f2f5fb')}
function limbs(c,X,Y,ps,p,lay){if(LOOK[c.k]?.beast)return;const side=c.d>1,s=c.d==2?-1:1,[sx,sy,m]=shoulder(c.k,c.f,c.big),y=Y-sy+(ps?.k=='cry'?2:0),au=kin(c),w=wpn(c),off=offOf(c),L_=side?X-s:X-sx,R_=side?X+s:X+sx,used={};lit_=c.au_&&LIT[c.k]||null;
 const l=(x,a,n=7,fr=0)=>{used[x]=1;if((c.d==1||!fr&&above(a)?0:1)!=lay)return 0;limb(c.k,x,y,a,n*m);return 1},A=(x,a,n=7,h,fr)=>{if(l(x,a,n,fr)&&h)wep(h==1?w:h,x+Math.cos(a)*n*m,y+Math.sin(a)*n*m,a,au)},M=a=>s<0?3.14-a:a;
 const go=()=>{
 if(!ps){ // winding up
  const a=c.a??[1.57,-1.57,3.14,0][c.d];if((c.shot&&!c.mel||c.mv&&c.mv!='dash')&&!c.boss)return A(side?X+s:Math.cos(a)<0?L_:R_,a,7,/gun/.test(c.t)?'gun':'aura');
  if(w=='great'&&(!c.boss||!/volley|ring|wave|beam|call/.test(c.m))){const q=Math.cos(a)<0?1:-1,b=(c.m=='slam'?-1.57:a+q*2.1)+Math.sin(tm*40)*.05;l(q>0?R_:L_,b,6);return A(q>0?L_:R_,b,8,1)}
  if(c.boss&&!/dash|strike/.test(c.m)){const q=.2*Math.sin(tm*22);if(side){A(X-s,M(-.45+q),8,'aura',1);return A(X+s,M(-.1-q),8,'aura',1)}A(L_,-2.2+q,8,'aura');return A(R_,-.94-q,8,'aura')}
  const q=Math.cos(a)<0?1:-1;if(off)A(side?X-s:q>0?R_:L_,a-q*(side?.5:.9)+Math.sin(tm*40)*.06,7,off);return A(side?X+s:q>0?L_:R_,a+q*(side?2.75:2)+Math.sin(tm*40)*.06,7,1)}
 const a=ps.a??[1.57,-1.57,3.14,0][c.d],q=Math.cos(a)<-.01?-1:1,fr=side?X+s:q<0?L_:R_,bk=side?X-s:q<0?R_:L_,ez=Math.min(1,p*2.2);
 switch(ps.k){
  case'slash':{const b=a-q*(2-3.1*ez);if(off)A(bk,a+q*(1.7-2.6*Math.min(1,p*1.5)),8,off);else A(bk,side?M(2.2):q<0?.9:2.24,6);A(fr,b,8,1);if(p<.7&&lay){g.globalAlpha=.7*(1-p);g.strokeStyle=powC(au);g.lineWidth=3;g.beginPath();g.arc(fr,y,w=='great'?26:w=='broad'?23:17,a-q*2,b,q<0);g.stroke();g.globalAlpha=1}}break;
  case'punch':{const n=p<.3?4:p<.6?10:7;l(bk,side?M(1.9):q<0?1:2.14,6);if(l(fr,a,n,1)&&p>.3&&p<.6&&!c.plain){g.fillStyle=powC(au);g.fillRect(Math.round(fr+Math.cos(a)*(n+2)*m)-2,Math.round(y+Math.sin(a)*(n+2)*m)-2,4,4)}}break;
  case'aim':A(fr,a,8,w=='gun'||ps.gun?'gun':1,side);break;
  case'throw':{const b=a-q*1.7*(1-ez);A(bk,b-q*.3,7,'aura');A(fr,b,8,'aura')}break;
  case'raise':{const r=Math.min(1,p*4),v=Math.sin(tm*7)*.08;if(side){A(X-s,M(1.2-r*1.9+v),8,'aura');A(X+s,M(1.2-r*1.5-v),8,'aura',1)}else{A(L_,1.9+r*2.2+v,8,'aura');A(R_,1.24-r*2.2-v,8,'aura')}}break;
  case'cheer':{const v=Math.sin(tm*11)*.25;if(side){A(X-s,M(-.25+v),9,0,1);A(X+s,M(-.5-v),9,0,1)}else{A(L_,-2+v,8);A(R_,-1.14+v,8)}}break;
  case'flail':{const v=Math.sin(tm*15)*.5;if(side){A(X-s,M(2.6+v),7);A(X+s,M(-.1+v),7,0,1)}else{A(L_,-2.5+v,7);A(R_,-.64+v,7)}}break;
  case'yield':if(side){A(X-s,M(-.2),9,0,1);A(X+s,M(-.55),9,0,1)}else{A(L_,-2.1,7);A(R_,-1.04,7)}break;
  case'wave':A(R_,side?M(-.45+Math.sin(tm*13)*.3):-1.1+Math.sin(tm*13)*.4,side?9:8,0,side);break;
  case'reach':case'point':A(fr,a,Math.max(4,9*Math.min(1,p*5)),0,1);break;
  case'hug':if(side){A(X-s,a-.2,8,0,1);A(X+s,a+.2,8,0,1)}else{A(L_,c.d?-1.1:1.1,8,0,1);A(R_,c.d?-2.04:2.04,8,0,1)}break;
  case'salute':{const r=Math.min(1,p*7);if(side)l(X+s,M(1.4-r*1.1),5,1);else l(R_,1.57+r*1.45,7,1)}break;
  case'cry':if(side)l(X+s,M(-.75),6,1);else{l(L_,-.85,6,1);l(R_,-2.29,6,1)}if(lay&&Math.random()<.12)parts.push({x:c.x+(Math.random()-.5)*6,y:c.y-sy-8,vx:(Math.random()-.5)*8,vy:4,t:.4,c:'#9fd4ff'});break;
  case'laugh':if(side)l(X+s,M(.75),6,1);else{l(L_,.75,6,1);l(R_,2.39,6,1)}break;
  case'talk':{const v=Math.sin(tm*7+(c.x||0));A(R_,side?M(v>0?.1+v*.3:.9):v>0?-.2+v*.3:.8,6,0,1)}break;
  case'work':{const v=Math.abs(Math.sin(tm*6));if(side){A(X-s,M(.7-v*.6),7,0,1);A(X+s,M(.9-v*.7),7,0,1)}else{A(L_,1.2-v*.5,7);A(R_,1.94+v*.5,7)}}break;
  case'hold':{const b=side?M(.8):q<0?2.2:.94;if(l(fr,b,5,1))wep(w,fr+Math.cos(b)*6,y+Math.sin(b)*5,-1.57+(q>0?.42:-.42),au);if(off){const v=side?M(2.2):q<0?.94:2.2;if(l(bk,v,5))wep(off,bk+Math.cos(v)*6,y+Math.sin(v)*5,off=='shield'?0:-1.57+(q>0?-.42:.42),au)}}break;
  case'duel':{const n=6;if(l(X+s,a,n,1)){const x0=X+s+Math.cos(a)*n,y0=y+Math.sin(a)*n;if(ps.soft){line(x0,y0,a,-1,11,3,'#120c1c');line(x0,y0,a,0,10,1,'#c9a878')}else wep(w||'aura',x0,y0,a,au);if(off&&l(X-s,a+.5,5))wep(off,X-s+Math.cos(a+.5)*5,y+Math.sin(a+.5)*5,a+.4,au)}}break;
  case'guard':if(side)A(X+s,M(-.4),6,1,1);else{A(L_,-2.2,6,1);if(w!='gun')A(R_,-.94,6,off||(w&&!/great|mace|axe|hammer|maul/.test(w)?1:0))}break}};
 go();lit_=null;if(!side&&lay)for(const x of[L_,R_])if(!used[x])limb(c.k,x,y,1.57,6*m)}
let spk='',spkO=null;
const talks=c=>mode=='talk'&&spk&&!cine.length&&typing<full.length&&(c.me?spkO==P:spkO==c);
// kneeling, sitting and bowed figures are the same drawing with the legs folded or the head lowered
function put_(i,X,Y,k,ps,hop,a){const y=Y-34-hop;if(k=='kneel'||k=='sit'){const o=k=='sit'?7:5;g.drawImage(i,0,0,SW,34-o,X-14,y+o,SW,34-o);g.drawImage(i,0,34-o,SW,38-34+o,X-14,Y,SW,4)}
 else if(k=='bow'||k=='cry'){g.drawImage(i,0,20,SW,18,X-14,y+20,SW,18);g.drawImage(i,0,0,SW,20,X-14,y+2,SW,20)}else g.drawImage(i,X-14,y)}
function carried(c,X,Y){const l=c.d==3?-1:1;g.save();g.translate(X,Y-15);g.scale(l,1);g.rotate(1.42);g.drawImage(sprite(c.load,0,0,0,/^mid/.test(c.load)?0:'x'),-14,-22);g.restore();for(const q of[-1,1]){line(X+q*7,Y-14,1.57-q*.9,0,6,4,'#120c1c');line(X+q*7,Y-14,1.57-q*.9,0,5,2,LOOK[c.k].skin)}}
// nameless people are dressed from the wardrobe the first time they are seen, and keep those clothes
const VARY=/^(pwn[2-5]?|reb[2-5wb]?|seo2?|sgt|man|wom|boy|girl)$/;
const dressed=c=>{if(!VARY.test(c.k)||c.vk===0)return c.vk||c.k;return c.vk??=vary(c.k,Math.abs(Math.sin((c.x/16|0)*41.31+(c.y/16|0)*17.17+num*3.7)*9999|0)%40)};
// himself, outside himself: blue, and the stone shows through him
let astC=null;function astral(o){astC??=mkc(60,60);const q=astC.getContext('2d');q.clearRect(0,0,60,60);q.drawImage(sprite('mida',o.d,Math.floor(o.f)%4,0),16,14);return astC}
function who(c,X,Y){const k=c.k,v=dressed(c);if(v==k)return who_(c,X,Y);kin(c);c.k=v;try{who_(c,X,Y)}finally{c.k=k}}
function who_(c,X,Y){if(c.z)Y-=Math.round(c.z);let ps=c.ps,pp=0;if(ps){pp=(tm-ps.t)/ps.T;if(pp>=1||pp<0){c.ps=ps=null}}if(ps&&/slash|punch|kick/.test(ps.k)&&!calm){const u=Math.sin(Math.min(1,pp*1.6)*3.14)*4;X+=Math.round(Math.cos(ps.a||0)*u);Y+=Math.round(Math.sin(ps.a||0)*u)}if(ps?.k=='reel'&&!calm){const u=Math.sin(pp*3.14)*5;X+=Math.round(Math.cos(ps.a)*u);Y+=Math.round(Math.sin(ps.a)*u)}const tk=!ps&&!c.lie&&talks(c),big=c.big&&!c.worm,F_=Math.floor(c.f)%4,spear_=c.k=='rix'||c.k=='dar'&&(c.slam||c.hammer),L0=c.lie||c.worm||c.na?0:ps?ARMED.test(ps.k)&&!(spear_&&/slash|guard/.test(ps.k))&&[ps,pp]:c.s=='wind'&&(c.boss||c.t)?!spear_&&[null,0]:wpn(c)&&!c.me&&!spear_&&c.au_&&!LOOK[c.k].beast&&(c.boss||c.ally||c.vs||fighting())?[{k:'hold',a:c.d==2?3.14:c.d==3?0:1.57},.5]:tk&&[{k:'talk'},.5],na=c.na||!!L0,LM=l=>L0&&limbs(c,X,Y-hop-(c.stage?6:0),L0[0],L0[1],l),s=c.fl>0?whiten(c.k,c.d,F_,na):sprite(c.k,c.d,F_,na,c.xx||c.lie&&!c.ok?'x':c.lie&&!c.awake?'z':kin(c)),onBack=c.k=='darek'&&!c.lie&&!(L0&&(!L0[0]||/^(slash|hold|aim|guard|duel)$/.test(L0[0].k))),put=i=>big?g.drawImage(i,X-17,Y-41-hop,34,46):put_(i,X,Y-(c.stage?6:0),c.low?'kneel':ps?.k||(c.pose_||''),ps,hop);if(c.jit&&!calm)X+=Math.round(Math.sin(tm*50)*1.2);g.fillStyle='#120c1c66';g.fillRect(X-6,Y-2,12,3);const hop=calm?0:c.hop!=null?Math.abs(Math.sin(tm*5+c.hop))*2|0:tk?Math.abs(Math.sin(tm*8))*1.6|0:ps&&/cheer|laugh/.test(ps.k)?Math.abs(Math.sin(tm*(ps.k=='laugh'?14:9)))*(ps.k=='laugh'?2:5)|0:ps?.k=='hug'&&ps.up?Math.sin(pp*3.14)*7|0:0;if(c.in>0)g.globalAlpha=Math.max(0,1-c.in*2);
 if(c.au_&&!c.lie){const A=g.globalAlpha;g.globalAlpha=A*(calm||c.au_=='d'?.85:.5+.3*Math.sin(tm*9+(c.x||0)));if(c.au_=='d'){put(ring(c.k,c.d,F_,na,'d',4));g.globalAlpha=A;put(ring(c.k,c.d,F_,na,'d',3));if(!calm&&c.x!=null&&Math.random()<.3)parts.push({x:c.x+(Math.random()-.5)*16,y:c.y-6-Math.random()*22,vx:(Math.random()-.5)*6,vy:-26,t:.5,c:Math.random()<.8?'#07060a':'#d6d6e2'})}else{put(ring(c.k,c.d,F_,na,c.au_,3));g.globalAlpha=A;put(ring(c.k,c.d,F_,na,c.au_,2))}}
 if((c.fast||c.sp>90&&c.t)&&F_&&!c.lie&&!calm){const A=g.globalAlpha,q=c.d==2?1:c.d==3?-1:0,v=c.d==1?1:c.d==0?-1:0;for(const n of[2,1]){g.globalAlpha=A*(n==1?.4:.2);put_(ring(c.k,c.d,F_,na,auraOf(c)||'y',1),X+q*7*n,Y+v*6*n,'',null,hop)}g.globalAlpha=A} // a speedster leaves himself behind
 const onHip=c.k=='vera'&&!c.lie&&!(L0&&(!L0[0]||/^(slash|hold|aim|guard|duel)$/.test(L0[0].k))),low_=c.pose_=='sit'?-5:hop;if(onHip&&c.d!=1)hipSword(X,Y-low_,c.d);
 if(onBack&&c.d!=1)backSword(X,Y-hop,c.d);if(c.load&&c.d==1)carried(c,X,Y);LM(0);
 if(c.lie){if(c.melt>0){g.globalAlpha=Math.max(0,1-c.melt*1.1)}if(c.blood){g.fillStyle='#6e0a14';g.fillRect(X-15,Y-5,26,7);g.fillStyle='#8a0f1a';g.fillRect(X-12,Y-7,20,8);g.fillRect(X-18,Y-2,8,3)}g.save();{const p=c.t0&&!calm?Math.min(1,(tm-c.t0)/.42):1;g.translate(X,Y-4);g.rotate(1.57*p*p)}
  if(c.lie=='head'){g.drawImage(s,0,20,SW,18,-14,-4,SW,18);g.fillStyle='#a81620';g.fillRect(-4,-5,7,3);g.restore()}
  else if(c.lie=='gone'){g.drawImage(s,0,27,SW,11,-14,3,SW,11);g.fillStyle='#a81620';g.fillRect(-4,1,8,3);g.restore()}
  else{if(c.flat){g.restore();g.save();g.translate(X,Y-4);g.rotate(1.57)}g.drawImage(s,-14,-24);g.restore();if(c.lie=='arm'){g.fillStyle='#120c1c';g.fillRect(X+15,Y-1,10,5);g.fillStyle='#7a4a30';g.fillRect(X+16,Y,8,3);g.fillStyle='#a81620';g.fillRect(X+15,Y,2,3)}}}else if(c.rot!=null){g.save();g.translate(X,Y-15);g.rotate(c.rot);g.drawImage(s,-14,-19);g.restore()}else put(s);if(onHip&&c.d==1)hipSword(X,Y-low_,1);if(onBack&&c.d==1)backSword(X,Y-hop,1);LM(1);g.globalAlpha=1;if(ps?.k=='kick'){const a=ps.a??0,n=pp>.25&&pp<.7?12:5;line(X,Y-5,a,0,n,4,'#120c1c');line(X,Y-5,a,0,n-1,2,LOOK[c.k].leg)}
 if(c.load&&c.d!=1)carried(c,X,Y);
 if(c.stuck){for(const q of[-4,3]){line(X+q,Y-13,-1.45-q*.03,0,13,4,'#a81620');line(X+q,Y-13,-1.45-q*.03,2,12,2,'#120c1c')}}
 if(c.brace)for(let i=0;i<4;i++){g.fillStyle='#10241a';g.fillRect(X+1,Y-9+i*3,9,3);g.fillStyle=i%2?'#5a9a50':'#2f6a3c';g.fillRect(X+2,Y-9+i*3,7,2)}
 if(c.claws&&!c.lie)for(const o of[-3,2]){line(X-3,Y-17+o,3.5,0,11,3,'#120c1c');line(X-3,Y-17+o,3.5,0,10,1,'#e4e8f2')}
 if(c.k=='rix'&&!c.lie)spear(c,X,Y);if(c.k=='dar'&&!c.lie&&(c.slam||c.hammer))hammer(c,X,Y);
 if(c.ice&&!c.lie){g.globalAlpha=.62;g.fillStyle='#a8dcff';g.fillRect(X-10,Y-32,20,33);g.globalAlpha=1;g.fillStyle='#ffffff';g.fillRect(X-8,Y-30,2,22);g.fillRect(X+4,Y-26,1,14);for(const o of[-9,-3,4,9])icicle(X+o,Y+2,9)}
 if(c.orb&&!c.lie){g.globalAlpha=.6;g.fillStyle='#2f78c8';g.beginPath();g.arc(X,Y-24,11,0,7);g.fill();g.globalAlpha=1;g.strokeStyle='#a8dcff';g.lineWidth=1;g.beginPath();g.arc(X,Y-24,11+Math.sin(tm*8),0,7);g.stroke();g.fillStyle='#ffffff';for(let i=0;i<3;i++)g.fillRect(X-5+i*5,Y-20-(tm*18+i*7)%14|0,2,2)}
 if(c.bound&&!c.lie)for(const o of[-17,-12,-7]){g.fillStyle='#120c1c';g.fillRect(X-9,Y+o-1,18,5);g.fillStyle='#aeb6c6';g.fillRect(X-8,Y+o,16,3);g.fillStyle='#f2f5fb';g.fillRect(X-8,Y+o,16,1)}
 if(c.flame){const h=3+Math.sin(tm*9)*2|0;g.fillStyle='#ff9a3a';g.fillRect(X+7,Y-14-h,2,h+2);g.fillStyle='#ffe9a0';g.fillRect(X+7,Y-13,2,2)}
 if(c.s=='wind'){g.fillStyle='#120c1c';g.fillRect(X-2,Y-36,5,9);g.fillStyle='#ff5a4a';g.fillRect(X-1,Y-35,3,4);g.fillRect(X-1,Y-30,3,2)}
 if(c.t&&!c.boss&&c.hp<c.full&&!c.civ){g.fillStyle='#120c1c';g.fillRect(X-7,Y-29,14,3);g.fillStyle='#e0404a';g.fillRect(X-6,Y-28,12*c.hp/c.full|0,1)}}
const gearC={};function gearPic(r){if(gearC[r])return gearC[r];const n=r*2+7,c=mkc(n,n),q=c.getContext('2d'),m=n/2,D=(k,R0,t)=>{q.fillStyle=k;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x+.5-m,b=y+.5-m,d=Math.hypot(a,b),w=Math.cos(Math.atan2(b,a)*(r>8?10:8))>0?t:0;if(d<R0+w)q.fillRect(x,y,1,1)}};
 D('#22161a',r,3);D(BR[1],r-1,3);D(BR[2],r-2,0);D(BR[1],r-3.4,0);D('#22161a',r*.34+1,0);D(BR[2],r*.34,0);q.fillStyle='#22161a';for(let i=0;i<4;i++)q.fillRect(m+Math.cos(i*1.571+.78)*r*.6-1|0,m+Math.sin(i*1.571+.78)*r*.6-1|0,2,2);return gearC[r]=c}
function worm(e,cx,cy){if(fighting()){g.fillStyle=AC.r;g.globalAlpha=calm?.8:.65+.25*Math.sin(tm*9);e.segs.forEach((s,i)=>{const r=8+((e.segs.length-1-i)*.55|0);g.fillRect((s.x-cx|0)-r,(s.y-cy-4|0)-r,r*2,r*2)});g.fillRect((e.x-cx|0)-16,(e.y-cy-6|0)-15,32,28);g.globalAlpha=1}[...e.segs].reverse().forEach((s,i)=>{const r=5+i*.55|0,X=s.x-cx|0,Y=s.y-cy-4|0;g.fillStyle='#140f12';g.fillRect(X-r-1,Y-r-1,r*2+2,r*2+3);g.fillStyle=e.fl>0?'#fff':i%2?'#5a5a52':'#4a4a46';g.fillRect(X-r,Y-r,r*2,r*2);g.fillStyle='#77776a';g.fillRect(X-r+1,Y-r,r,2);if(i%3==0){g.fillStyle='#c42b3c';g.fillRect(X-2,Y-1,4,3)}});
 const X=e.x-cx|0,Y=e.y-cy-6|0,l=Math.cos(e.a||0)<0?-1:1;g.fillStyle='#140f12';g.fillRect(X-14,Y-13,28,24);g.fillStyle=e.fl>0?'#fff':'#66665a';g.fillRect(X-13,Y-12,26,20);g.fillStyle='#8a8a78';g.fillRect(X-13,Y-12,26,4);g.fillStyle='#ff3a3a';g.fillRect(X+l*4-2,Y-6,5,3);g.fillStyle='#f0e6d0';for(let i=0;i<5;i++)g.fillRect(X-11+i*5,Y+6,2,e.s=='wind'?7:4);if(e.s=='wind'){g.fillStyle='#ff5a4a';g.fillRect(X-1,Y-24,3,5);g.fillRect(X-1,Y-18,3,2)}}
const near2=l=>l.set&&Math.hypot(P.x-l.x,P.y-l.by)<44; // lamps brighten as an aura passes
function draw(){
 if(mode=='title'){g.fillStyle='#101410';g.fillRect(0,0,W,H);return}
 if(vista){g.fillStyle='#07050c';g.fillRect(0,0,W,H);g.save();if(shake>0&&!calm)g.translate((Math.random()-.5)*shake|0,(Math.random()-.5)*shake|0);drawVista();g.restore();if(flash>0){g.fillStyle=`rgba(200,240,255,${flash*.6})`;g.fillRect(0,0,W,H)}return}
 if(!L||!bg){g.fillStyle='#120c1c';g.fillRect(0,0,W,H);return}
 const lk=look||eye,fx_=lk?lk[0]:P.x,fy_=lk?lk[1]:P.y-10+(mode=='talk'?H*.1:0);if(!cam||calm||!lk&&!cam.go)cam={x:fx_,y:fy_};else{cam.x+=(fx_-cam.x)*.07;cam.y+=(fy_-cam.y)*.07}cam.go=lk||cam.go&&Math.hypot(cam.x-fx_,cam.y-fy_)>2;
 let cx=Math.round(cam.x-W/2),cy=Math.round(cam.y-H/2);cx=W>MW*T?-(W-MW*T)/2|0:Math.max(0,Math.min(MW*T-W,cx));cy=H>MH*T?-(H-MH*T)/2|0:Math.max(0,Math.min(MH*T-H,cy));
 if(shake>0&&!calm){cx+=(Math.random()-.5)*shake|0;cy+=(Math.random()-.5)*shake|0}
 g.fillStyle='#120c1c';g.fillRect(0,0,W,H);g.drawImage(bg,-cx,-cy);for(const e of gears){const X=e.x-cx,Y=e.y-cy;if(X<-20||Y<-20||X>W+20||Y>H+20)continue;const c=gearPic(e.r);g.save();g.translate(X|0,Y|0);g.rotate(calm?0:tm*e.s);g.drawImage(c,-c.width/2|0,-c.width/2|0);g.restore()}
 if(/maddox|market/.test(mapName))for(let i=0;i<46;i++){const x=(i*97+Math.sin(tm+i)*6)%(MW*T),y=30*T+10+(i*37)%36;if((x>10*T-14&&x<13*T+4)||(x>47*T-14&&x<50*T+4))continue;g.fillStyle=i%3?'#3f5f86':'#7f9dbb';g.fillRect(x-cx|0,y-cy,8+(i%4)*3,1)}
 for(const[x,y,w,h,b]of waters)if(!b)for(let i=0;i<w*h/900;i++){const X=x+(i*53+Math.sin(tm+i)*5)%Math.max(8,w-10),Y=y+6+(i*29+tm*4)%Math.max(4,h-8);if(waters.some(q=>q[4]&&X>q[0]-12&&X<q[0]+q[2]&&Y>q[1]&&Y<q[1]+q[3]))continue;g.fillStyle=i%3?'#3f5f86':'#7f9dbb';g.fillRect(X-cx|0,Y-cy|0,6+(i%4)*2,1)}
 for(const s of stains){const X=s.x-cx|0,Y=s.y-cy|0;if(X<-30||Y<-30||X>W+30||Y>H+30)continue;for(const[a,b,w,h,c]of s.q){g.fillStyle=c;g.fillRect(X+a,Y+b,w,h)}}
 if(mapName=='falls')fallsDraw(cx,cy);if(mapName=='vision')visionRings(cx,cy);if(wake.length&&mapName=='jungle'&&L.steps[idx]?.trail&&(idx||wake.on))wakeDraw(cx,cy);
 if(L.show&&mapName=='maddox'&&cast.some(c=>c.k=='king'))stage(cx,cy);
 if(game){g.fillStyle='#fff1d8aa';for(let y=35;y<42;y++)g.fillRect(42.6*T-cx,y*T-cy+3,2,9)}
 for(const m of marks){const r=m.r*(m.go?1:Math.max(0,Math.min(1,m.t/m.T)));g.strokeStyle=powC(m.c);g.fillStyle=powC(m.c)+(m.go?'aa':'44');g.lineWidth=1;g.beginPath();g.ellipse(m.x-cx,m.y-cy,m.r,m.r*.8,0,0,7);g.stroke();g.beginPath();g.ellipse(m.x-cx,m.y-cy,Math.max(1,r),Math.max(1,r*.8),0,0,7);g.fill();if(m.go&&m.fx=='ice')for(let i=-2;i<3;i++)icicle(m.x-cx+i*m.r*.36,m.y-cy+(i%2)*4,14-Math.abs(i)*3)}
 for(const e of foes)if(e.boss&&e.s=='wind'&&e.m=='dash'){g.strokeStyle='#ff4a3a88';g.lineWidth=e.r*1.6;g.beginPath();g.moveTo(e.x-cx,e.y-cy);g.lineTo(e.x-cx+Math.cos(e.a)*95,e.y-cy+Math.sin(e.a)*95);g.stroke()}else if(e.slam&&e.s=='wind'){g.fillStyle=powC(auraOf(e))+'55';g.beginPath();g.ellipse(e.x-cx,e.y-cy,e.slam,e.slam*.8,0,0,7);g.fill()}
 for(const p of guards)if(p.mel){g.fillStyle='#ff3a2a2e';g.strokeStyle='#ff5a4acc';g.lineWidth=1;g.setLineDash([4,4]);g.lineDashOffset=calm?0:tm*9;g.beginPath();g.ellipse(p.x-cx,p.y-cy-3,p.r,p.r*.87,0,0,7);g.fill();g.stroke();g.setLineDash([])}
 const dark_=fogEyes&&fogA>.5,D=[];for(const o of objs)if(o.x-cx<W&&o.x+o.c.width-cx>0&&o.y-cy<H+60&&o.y-cy>-4)D.push([o.high?o.y+30:o.y,()=>{const cover=o.c.height>40&&!o.high&&P.y<o.y&&P.y>o.y-o.c.height+6&&P.x>o.x-2&&P.x<o.x+o.c.width+2;if(cover)g.globalAlpha=.5;if(o.crag){const h=o.c.height,q=Math.max(1,h*Math.min(1,(tm-o.t0)/.7)|0);g.drawImage(o.c,0,0,o.c.width,q,Math.round(o.x-cx),Math.round(o.y-cy-q),o.c.width,q)}else g.drawImage(o.c,Math.round(o.x-cx),Math.round(o.y-cy-o.c.height));g.globalAlpha=1}]);
 const pe=c=>D.push([c.worm?c.y-16:c.murk>0?c.y+40:c.y,()=>c.murk>0?shade(c,c.x-cx|0,c.y-cy|0):c.worm?worm(c,cx,cy):c.sink>0&&idx<14?sunk(c,Math.round(c.x-cx),Math.round(c.y-cy)):who(c,Math.round(c.x-cx),Math.round(c.y-cy))])
 for(const c of cast){if(!c.wag)c.au_=(c.glow||c.vs)&&!c.lie&&auraOf(c);if(c.cling&&!c.path){c.x=P.x+8;c.y=P.y+1;c.d=2;c.low=1;c.ps={k:'hug',a:3.14,t:tm-.5,T:1}}if(c.ride){c.x=c.ride.x-3;c.y=c.ride.y+1}if(dark_)continue;c.wag?D.push([c.y,()=>(c.wag==2?wreck:wagon)(c.x-cx|0,c.y-cy|0)]):pe(c)}guards.forEach(p=>p.mel?brawlDraw(D,p,cx,cy):pe(p));lifeDraw(D,cx,cy);bodies.forEach(pe);const lit=fighting();for(const c of[...allies,...foes,...(ward?[ward]:[])])c.au_=(lit||c.glow)&&auraOf(c);if(!dark_)allies.forEach(pe);foes.forEach(pe);if(ward)pe(ward);if(game){game.kids.forEach(pe);pe(game.pal)}if(act_?.k=='tag'&&act_.o){const s=act_,F_=(x,y,c)=>D.push([y,()=>flag(x-cx|0,y-cy|0,c)]);for(const c of Object.values(s.o))c.au_=auraOf(c),pe(c);F_(s.x*T,s.y*T,'#d83a44');s.fl?F_(s.o.jol.x-7,s.o.jol.y+1,'#3a7ad8'):F_(s.hx*T,s.hy*T,'#3a7ad8');if(s.wall){const w=s.wall,q=Math.min(1,(tm-w.t)*3);D.push([w.y,()=>{for(let i=0;i<5;i++){const h=(18+i*7%11)*q|0,x=w.x-cx-6+i%2*5|0,y=w.y-cy-24+i*7|0;g.fillStyle='#17151a';g.fillRect(x-1,y-h-1,13,h+3);g.fillStyle='#66636f';g.fillRect(x,y-h,11,h+1);g.fillStyle='#918e9b';g.fillRect(x,y-h,3,h)}}])}}
 if(act_?.k=='pick'||act_?.raid&&act_.left)for(const p of act_.left)D.push([p.y,()=>item(act_.raid?act_.raid.item:act_.show?act_.show[p.i]:act_.item,p.x-cx|0,p.y-cy|0,p.i)]);
 for(const h of hid)D.push([h.y,()=>{if(h.done)g.globalAlpha=.5;thing(h.k,h.x-cx|0,h.y-cy|0);g.globalAlpha=1}]);sideDraw(D,cx,cy);
 for(const f of flyers)D.push([f.y+f.z*2,()=>{g.fillStyle='#0c081255';g.fillRect(f.x-cx-f.c.width/2|0,f.y-cy-2|0,f.c.width,5);g.save();g.translate(f.x-cx|0,f.y-cy-f.z|0);g.rotate(f.rot);g.drawImage(f.c,-f.c.width/2|0,-f.c.height/2|0);g.restore()}]);
 for(const p of props)D.push([p.y,()=>p.draw(cx,cy)]);
 D.push([P.y+(P.z>0?999:P.murk>0?41:0),()=>{if(P.hide)return;if(P.murk>0)return shade(P,P.x-cx|0,P.y-cy|0);const X=Math.round(P.x-cx),Y=Math.round(P.y-cy);if(P.lie)return who({k:P.k,d:0,f:0,lie:1,ok:1,t0:P.lie,awake:P.awake},X,Y);if(P.inv>0&&(tm*16|0)%2&&fighting())g.globalAlpha=.45;if(P.dash>0){g.globalAlpha=.4;g.drawImage(sprite(P.k,P.d,1),X-14-(P.d==3?8:P.d==2?-8:0),Y-34)}const wv=P.wv>0&&!lit,na=wv||lit&&(P.atk>0||P.wind>0);if(lit)arms(X,Y,true);{const o={k:mapName=='vision'?'mida':P.k,d:P.d,f:P.f,na,x:P.x,y:P.y,me:1,z:P.z,rot:P.rot,ps:P.ps,au_:(lit||wv)&&g.globalAlpha==1&&auraOf(P)};if(mapName=='vision'){gl(g,'b',X,Y-14,30,.55);g.save();g.globalAlpha=1;const c_=astral(o);g.globalAlpha=calm?.6:.55+.12*Math.sin(tm*2.4);g.drawImage(c_,X-30,Y-48-(calm?3:3+Math.sin(tm*1.8)*2|0));g.restore()}else who(o,X,Y);if(!o.ps)P.ps=null}if(lit)arms(X,Y,false);if(wv){const s=P.d==2?-1:P.d==3?1:Math.cos(P.wa)<0?-1:1;const w_=(s>0?-.55:3.69)+Math.sin(tm*18)*.25,x_=P.d>1?X+s:X+s*6;arm(x_,Y-11,w_,0,0);if(P.d<2)arm(X-s*6,Y-11,1.57,0,0);gl(g,auraOf(P)||'g',x_+Math.cos(w_)*9,Y-11+Math.sin(w_)*9,9,.8)}g.globalAlpha=1;
  if(game?.ball.held)ball(X,Y-28);if(act_?.carry){g.save();g.translate(X,Y-15);g.rotate(1.57);g.drawImage(sprite(act_.carry,0,0,0,'x'),-12,-23);g.restore()}}]);
 if(game&&!game.ball.held)D.push([game.ball.y,()=>ball(Math.round(game.ball.x-cx),Math.round(game.ball.y-cy)-3)]);
 D.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 for(const c of chunks){const X=c.x-cx|0,Y=c.y-cy-3-(calm?0:Math.sin(tm*3+c.i)*1.5)|0,e=EL[c.i%2?'o':'b'];if(X<-9||Y<-14||X>W+9||Y>H+14)continue;g.fillStyle='#120c1c66';g.fillRect(X-5,c.y-cy-1|0,10,3);for(const[a,b,w,h]of[[-1,-10,3,1],[-3,-9,7,3],[-5,-6,11,5],[-4,-1,9,2]]){g.fillStyle='#17111d';g.fillRect(X+a-1,Y+b-1,w+2,h+2)}for(const[a,b,w,h]of[[-1,-10,3,1],[-3,-9,6,3],[-4,-6,9,5],[-3,-1,7,1]]){g.fillStyle=e[0];g.fillRect(X+a,Y+b,w,h)}g.fillStyle=e[2];g.fillRect(X+2,Y-7,3,6);g.fillStyle=e[1];g.fillRect(X-2,Y-8,2,5)}
 if(P.bt>0){P.bt-=1/60;const r=82*(1-P.bt/.45);g.globalAlpha=Math.max(0,P.bt/.45);g.strokeStyle=GRN;g.lineWidth=7;g.beginPath();g.ellipse(P.x-cx,P.y-cy-6,r,r*.85,0,0,7);g.stroke();g.strokeStyle='#bff0d2';g.lineWidth=2;g.stroke();g.globalAlpha=1}
 const pg=L.page,hasPg=pg&&!st.pages.includes(num)&&(pg[3]||L.map)==mapName;
 if(hasPg){const X=pg[0]*T-cx|0,Y=pg[1]*T-cy-8+Math.sin(tm*3)*2|0;g.fillStyle='#7d5a3a';g.fillRect(X-4,Y-5,9,11);g.fillStyle='#fff6e0';g.fillRect(X-3,Y-4,7,9);g.fillStyle='#c42b3c';g.fillRect(X-2,Y-2,5,1);g.fillStyle='#a8906a';g.fillRect(X-2,Y,5,1);g.fillRect(X-2,Y+2,3,1)}
 for(const c of [...chimneys,...(act_?.smoke?[{x:58*T,y:26*T,b:1},{x:60*T,y:25*T,b:1}]:[])])for(let i=0;i<5;i++){const a=(tm*.22+i/5+c.x*.01)%1,s=(c.b?8:3)+a*(c.b?22:8);g.fillStyle=c.b?`rgba(30,22,38,${.7*(1-a)})`:`rgba(205,190,200,${.4*(1-a)})`;g.fillRect(c.x-cx+Math.sin(a*5+i)*5+a*8-s/2|0,c.y-cy-a*(c.b?80:34)-s/2|0,s|0,s|0);if(c.b&&i<3){g.fillStyle=i%2?'#ffb03a':'#ff5a2a';g.fillRect(c.x-cx+i*6-8|0,c.y-cy-4-Math.abs(Math.sin(tm*7+i))*8|0,5,8)}}
 for(const q of shots){if(q.fx){fxShot(q,q.x-cx,q.y-cy);continue}const X=q.x-cx|0,Y=q.y-cy|0,k=q.c=='k',r=q.big?5:k?2:3,c=k?AC.g:powC(q.c);g.fillStyle='#120c1c';g.fillRect(X-r-2,Y-r-2,r*2+4,r*2+4);g.fillStyle=c;g.fillRect(X-r-1,Y-r-1,r*2+2,r*2+2);g.fillStyle=k?'#07040c':q.c=='d'?'#d6d6e2':'#ffffff80';g.fillRect(X-(r>>1),Y-(r>>1),r>1?(r>>1)*2:1,r>1?(r>>1)*2:1)}
 for(const p of parts)if(p.fx)fxDraw(p,cx,cy);else if(p.z){g.strokeStyle=p.c;g.lineWidth=p.w||2;g.beginPath();g.moveTo(p.x-cx,p.y-cy);for(let i=1;i<5;i++)g.lineTo(p.x+(p.x2-p.x)*i/5-cx+(Math.random()-.5)*9,p.y+(p.y2-p.y)*i/5-cy+(Math.random()-.5)*9);g.lineTo(p.x2-cx,p.y2-cy);g.stroke()}else{g.fillStyle=p.c;g.fillRect(p.x-cx|0,p.y-cy|0,2,2)}
 // light
 lg.globalCompositeOperation='source-over';lg.fillStyle=env.amb;lg.fillRect(0,0,W,H);lg.globalCompositeOperation='lighter';
 for(const c of chunks)gl(lg,c.i%2?'o':'b',c.x-cx,c.y-cy-6,30,.7);
 for(const c of cast){if(c.wag==2)gl(lg,'w',c.x-cx,c.y-cy-20,130+(calm?0:Math.sin(tm*9)*6),.9);else if(c.au_){gl(lg,'p',c.x-cx,c.y-cy-10,26,.5);gl(lg,c.au_,c.x-cx,c.y-cy-10,40,.5)}}if(act_?.raid)for(const p of act_.left||[])gl(lg,'b',p.x-cx,p.y-cy-8,30+(calm?0:Math.sin(tm*3)*4),.9);
 sideLight(lg,cx,cy);
 if(env.night){for(const l of lamps){if(l.off)continue;const X=l.x-cx,Y=l.y-cy;if(X>-90&&Y>-90&&X<W+90&&Y<H+90)gl(lg,l.c,X,Y+(l.r==62?18:0),l.r*(l.set&&near2(l)?1.18:1),env.night*(l.r>50?near2(l)?1:.85:.7))}
  if(!P.hide)gl(lg,'p',P.x-cx,P.y-cy-8,54,.4*env.night);if(mapName=='maze'){gl(lg,'p',P.x-cx,P.y-cy-8,88,.8);gl(lg,'g',P.x-cx,P.y-cy-8,74,.35)}if(L.show&&cast.some(c=>c.k=='king'))for(let i=0;i<4;i++)gl(lg,'w',(27+i*3.7)*T-cx,35.5*T-cy,76+Math.sin(tm*7+i*2)*3,.75)}
 if(fighting())for(const c of[...allies,...foes,...(ward?[ward]:[])])if(c.au_&&!(c.in>0)){gl(lg,'p',c.x-cx,c.y-cy-10,28,.6);gl(lg,c.au_,c.x-cx,c.y-cy-10,36,.4)};
 if(P.blades&&/^mid/.test(P.k)){gl(lg,'p',P.x-cx,P.y-cy-10,28,.5);gl(lg,'g',P.x-cx,P.y-cy-8,70,.35)};for(const q of shots)gl(lg,q.c=='k'?'g':q.c,q.x-cx,q.y-cy,24,.35);
 g.globalCompositeOperation='multiply';g.drawImage(lc,0,0);g.globalCompositeOperation='lighter';
 if(env.night)for(const l of lamps)if(l.r==62&&!l.off){const X=l.x-cx,Y=l.y-cy;if(X>-30&&Y>-30&&X<W+30&&Y<H+30)gl(g,l.c,X,Y,near2(l)?21:15,(near2(l)?.9:.7)*env.night)}
 for(const c of chunks)gl(g,c.i%2?'o':'b',c.x-cx,c.y-cy-7,11+Math.sin(tm*3+c.i)*2,.45);
 if(hasPg)gl(g,'p',pg[0]*T-cx,pg[1]*T-cy-8,16+Math.sin(tm*3)*2,.5);
 if(P.blades&&/^mid/.test(P.k))gl(g,'g',P.x-cx,P.y-cy-10,30,.08);for(const q of shots)gl(g,q.c=='k'?'g':q.c,q.x-cx,q.y-cy,q.big?14:9,.22);
 for(const e of foes)if(e.boss)gl(g,e.au_||e.c||'r',e.x-cx,e.y-cy-12,e.s=='wind'?34:26,e.s=='wind'?.2:.08);
 for(const b of beams){if(b.fx=='water'){torrent(b,cx,cy);continue}if(b.fx){g.globalCompositeOperation='source-over';rayDraw(b.fx,b.x-cx,b.y-cy,b.x-cx+Math.cos(b.a)*b.l,b.y-cy+Math.sin(b.a)*b.l,b.on?9:2,b.c,b.on);g.globalCompositeOperation='lighter';continue}const w=b.on?9:2;g.strokeStyle=powC(b.c);g.globalAlpha=b.on?.9:.5;g.lineWidth=w;g.beginPath();g.moveTo(b.x-cx,b.y-cy);g.lineTo(b.x-cx+Math.cos(b.a)*b.l,b.y-cy+Math.sin(b.a)*b.l);g.stroke();if(b.on){g.strokeStyle=b.c=='d'?'#07040c':'#fff';g.lineWidth=3;g.stroke()}g.globalAlpha=1}
 for(const p of guards)if(!p.mel){const X=p.x-cx,Y=p.y-cy-6,r=g.createRadialGradient(X,Y,4,X,Y,68);r.addColorStop(0,'rgba(255,190,90,.6)');r.addColorStop(1,'rgba(255,170,70,.12)');g.fillStyle=r;g.beginPath();g.moveTo(X,Y);g.arc(X,Y,68,p.a-.48,p.a+.48);g.fill()}
 g.globalCompositeOperation='source-over';
 if(env.fog)for(let i=0;i<16;i++){const x=((i*83+tm*(4+i%3*3))%(W+160))-80,y=(i*61)%H;g.fillStyle='rgba(190,200,220,.09)';g.fillRect(x-70|0,y|0,150,18);g.fillRect(x-40|0,y+10|0,120,18)}
 if(env.rain){g.fillStyle='#b9d0f070';for(const d of drops){const y=((d[1]+(calm?0:tm*d[2]*1.6))%1)*H,x=((d[0]-(calm?0:tm*.25))%1+1)%1*W;g.fillRect(x|0,y|0,1,6)}}
 if(/jungle|falls/.test(mapName))canopy(cx,cy);if(fogA>0)fogDraw(cx,cy);if(flare)flareDraw();if(veil.a>0)veilDraw();if(hzA>.02)hazeDraw();if(rip>0)ripDraw();
 if(dread())dreadDraw();numDraw(cx,cy);
 if(meter){g.fillStyle='#0c071499';g.fillRect(0,0,W,H);drawMeter(W/2|0,H*.45|0)}
 if(mode=='walk'){sideGuide(cx,cy);guide(cx,cy)}
 if(near&&mode=='walk'){const X=near.x-cx|0,Y=near.y-cy-34|0;g.fillStyle='#120c1c';g.fillRect(X-4,Y-1,9,9);g.fillStyle='#fff1d8';g.fillRect(X-3,Y,7,7);g.fillStyle='#8c1f2f';g.fillRect(X,Y+1,1,3);g.fillRect(X,Y+5,1,1)}
 if(flash>0){g.fillStyle=`rgba(${fcol},${flash*.7})`;g.fillRect(0,0,W,H)}
}
function guide(cx,cy){const s=act_;if(!s||game)return;let q=null;if(s.live){if(!s.raid||s.left.length&&s.since<9)return;q=!s.left.length?s.raid.exit&&pos(...s.raid.exit):[...s.left].sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]}else if(s.maze&&(s.lost=(s.lost||0)+1/60)<100)return;else if(s.wait)q=pos(...s.at);else if(s.k=='pick'){if(!s.hide)q=[...s.left].sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]}else if(s.k=='chase')q=s.o;else if(s.k=='tag')q=s.r>1?pos(s.x,s.y):pos(s.hx,s.hy);else if(s.x!=null)q=pos(s.x,s.y);if(!q)return;
 const X=Math.round(q.x-cx),y0=Math.round(q.y-cy),b=calm?0:Math.sin(tm*4)*2|0;
 if(X>8&&X<W-8&&y0>40&&y0<H-6){ // in sight: a ring on the ground at the very spot, and the arrow straight above it, clear of anybody standing there
  const tall=[...cast,...side].some(c=>!c.lie&&Math.hypot(c.x-q.x,c.y-q.y)<15)||s.k=='chase'||s.k=='tag',Y=y0-(tall?44:24);g.strokeStyle=GRN;g.lineWidth=1;g.globalAlpha=calm?.7:.45+.35*Math.sin(tm*4);g.beginPath();g.ellipse(X,y0-2,10,5,0,0,7);g.stroke();g.globalAlpha=1;g.fillStyle='#120c1c';tri(X,Y+b+1,7,1.57);g.fillStyle=GRN;tri(X,Y+b,5,1.57)}
 else edgeArrow(q,cx,cy,GRN,1)}
// out of sight: on the edge of the screen, on the straight line from where MidKnight is drawn to where it is
function edgeArrow(q,cx,cy,col,k){const x0=14,x1=W-14,y0=H>W?58:44,y1=H>W?H-98:H-18,sx=Math.max(x0+1,Math.min(x1-1,P.x-cx)),sy=Math.max(y0+1,Math.min(y1-1,P.y-cy-10)),a=Math.atan2(q.y-cy-4-sy,q.x-cx-sx),c=Math.cos(a),s=Math.sin(a),m=Math.min(c>.001?(x1-sx)/c:c<-.001?(x0-sx)/c:1e9,s>.001?(y1-sy)/s:s<-.001?(y0-sy)/s:1e9),x=sx+c*m,y=sy+s*m;g.fillStyle='#120c1c';tri(x,y,9*k,a);g.fillStyle=col;tri(x,y,6*k,a)}
const tri=(x,y,r,a)=>{g.beginPath();for(let i=0;i<3;i++)g.lineTo(x+Math.cos(a+i*2.094)*r,y+Math.sin(a+i*2.094)*r);g.fill()};
const ball=(x,y)=>{g.fillStyle='#120c1c';g.fillRect(x-4,y-4,9,9);g.fillStyle='#b8703c';g.fillRect(x-3,y-3,7,7);g.fillStyle='#e0a060';g.fillRect(x-2,y-3,3,2);g.fillStyle='#6b3a20';g.fillRect(x,y-3,1,7)};
const flag=(x,y,c)=>{g.fillStyle='#120c1c';g.fillRect(x-1,y-25,3,26);g.fillStyle=c;const w=Math.sin(tm*5)*1.5|0;g.fillRect(x+2,y-24,12,4);g.fillRect(x+2,y-20+w,9,4)};
// things people ask for in side quests: rows of [colour, x, y, w, h] on a dark outline
const THING={shieldw:[['#120c1c',-8,-17,16,17],['#7d8694',-7,-16,14,13],['#aeb6c6',-6,-15,5,11],['#8a2434',-2,-14,4,10],['#7d8694',-4,-4,8,3]],staff:[['#120c1c',-2,-24,4,25],['#8d6444',-1,-23,2,23],['#c9973a',-2,-24,4,2],['#c9973a',-2,-2,4,2]],sack:[['#a08058',-6,-10,12,10],['#c2a274',-5,-9,4,7],['#7a5e3c',-3,-13,6,3],['#c42b3c',-3,-11,6,1]],jar:[['#9a5a3c',-5,-10,10,10],['#c07850',-4,-9,3,7],['#6b3a26',-3,-13,6,3]],chest:[['#6b4226',-8,-10,16,10],['#8a5c3a',-8,-10,16,4],['#b07c34',-8,-6,16,1],['#e2b35c',-1,-7,3,4]],stump:[['#6b4a30',-7,-8,14,8],['#c9a878',-6,-10,12,4],['#8d6a4c',-3,-9,6,2]],cairn:[['#6a6872',-8,-5,9,5],['#7d7a86',0,-6,8,6],['#93909c',-4,-10,8,5]],apple:[['#c42b3c',-4,-8,8,7],['#f08a7a',-3,-7,2,2],['#5a3a24',0,-10,1,3],['#6fa04a',1,-10,3,2]],pin:[['#f3f0ee',-1,-9,2,2],['#f3f0ee',-3,-7,6,3],['#f3f0ee',-1,-4,2,3]],kit:[['#f3ece0',-7,-10,14,9],['#c9bca8',-7,-3,14,2],['#c42b3c',-1,-9,3,7],['#c42b3c',-3,-7,7,3]],sword:[['#c9ccd6',-8,-5,11,2],['#8d6a4c',3,-5,5,2],['#e8bd4a',2,-7,2,6]],key:[['#e8bd4a',-6,-7,5,5],['#120c1c',-4,-5,1,1],['#e8bd4a',-1,-5,8,2],['#e8bd4a',4,-3,2,2]],gloves:[['#c42b34',-7,-7,5,6],['#8a1c24',-7,-2,5,2],['#c42b34',2,-7,5,6],['#8a1c24',2,-2,5,2]],blanket:[['#4a78b8',-8,-8,16,7],['#e8e0d0',-8,-6,16,1],['#36588a',-8,-3,16,2]],sheet:[['#f6f2ea',-8,-7,16,6],['#c9c4d0',-5,-4,11,1],['#dcd8e0',-8,-2,16,1]],purse:[['#8a5c3a',-5,-8,10,7],['#5b3b28',-3,-10,6,2],['#e8bd4a',-1,-6,3,3]],kite:[['#e04a5a',-6,-14,6,6],['#ffd24a',0,-14,6,6],['#4a9ad8',-6,-8,6,6],['#5ac08a',0,-8,6,6],['#f3e6cc',-1,-2,2,4]],marble:[['#6cc8f5',-3,-5,5,5],['#eafcff',-2,-4,2,2]],flask:[['#7fb8d8',-4,-8,8,7],['#c9e8f8',-3,-7,2,5],['#8d6a4c',-2,-12,4,4]],boot:[['#6b4226',-4,-11,6,8],['#6b4226',-4,-4,10,3],['#33201a',-4,-1,11,1]],crate:[['#8d6a4c',-8,-13,16,12],['#5b3b28',-8,-8,16,1],['#5b3b28',-1,-13,2,12],['#b08a62',-8,-13,16,1]],wood:[['#7a5234',-8,-4,15,3],['#5b3b28',-6,-7,13,3],['#c9a878',6,-4,2,3]],lamp:[['#c98a3a',-4,-12,8,2],['#ffe08a',-3,-10,6,7],['#c98a3a',-4,-3,8,2],['#c98a3a',-1,-14,2,2]],shroom:[['#6cc8f5',-5,-9,10,4],['#c9f0ff',-3,-8,2,2],['#e8e0d0',-1,-5,3,4]],stone:[['#8a8a98',-7,-5,14,4],['#b4b4c2',-7,-5,14,1]],medal:[['#c42b3c',-2,-11,4,5],['#e8bd4a',-3,-6,6,5],['#fff1b0',-2,-5,2,2]],hammer:[['#8d6a4c',-1,-9,2,9],['#9a9aa8',-6,-13,12,5],['#c9c9d4',-6,-13,12,1]],crystal:[['#6cc8f5',-4,-9,4,8],['#eafcff',-3,-8,1,5],['#ff9a2e',1,-7,4,6]],bolt:[['#9a9aa8',-7,-5,12,3],['#c9c9d4',5,-7,3,7]],
 cat:[['#8a8a94',-6,-7,10,5],['#8a8a94',3,-11,6,6],['#8a8a94',3,-13,2,2],['#8a8a94',7,-13,2,2],['#8a8a94',-8,-11,2,6],['#6a6a74',-5,-2,2,2],['#6a6a74',2,-2,2,2],['#ffe640',7,-9,1,1]],dog:[['#9a6238',-7,-9,12,6],['#9a6238',4,-13,7,6],['#5b3b28',4,-13,2,5],['#9a6238',-9,-12,2,4],['#7a4a28',-6,-3,2,3],['#7a4a28',2,-3,2,3],['#120c1c',10,-11,1,2]],goat:[['#eee8dc',-7,-11,13,7],['#eee8dc',5,-15,6,6],['#8a8076',5,-18,2,3],['#8a8076',8,-18,2,3],['#c9c0b0',-6,-4,2,4],['#c9c0b0',3,-4,2,4],['#c9c0b0',8,-9,2,3],['#120c1c',9,-13,1,1]],hen:[['#c9703a',-5,-8,9,6],['#c9703a',2,-12,4,5],['#e03a3a',3,-14,2,2],['#e8bd4a',6,-10,2,1],['#8a4a24',-7,-10,3,4],['#e8bd4a',-2,-2,1,2],['#e8bd4a',1,-2,1,2]]};
function thing(k,X,Y,fl){const f=(x,w)=>fl?-x-w:x;g.fillStyle='#120c1c';for(const[,x,y,w,h]of THING[k])g.fillRect(X+f(x,w)-1,Y+y-1,w+2,h+2);for(const[c,x,y,w,h]of THING[k]){g.fillStyle=c;g.fillRect(X+f(x,w),Y+y,w,h)}}
function item(k,X,Y,i,fl){if(THING[k])return thing(k,X,Y,fl);const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(X+x|0,Y+y|0,w,h)};
 if(LOOK[k])return who({k,d:0,f:0,hop:k=='wom'||k=='man'?i:null},X,Y);
 if(k=='gem'){R('#120c1c',-8,-13,16,14);R('#7a5234',-7,-12,14,12);R('#c42b3c',-2,-8,4,4);R('#8fe0ff',-6,-15,4,4);R('#8fe0ff',2,-16,3,5);return}
 if(k=='bun'){R('#5b3b28',-7,-6,14,6);R('#e8a23a',-5,-10,10,5);R('#ffe9a0',-4,-10,4,1);return}
 if(k=='wax'){R('#3a3040',-2,-10,4,10);R('#f3e6cc',-2,-15,4,6);R('#777',0,-17,1,2);return}
 if(k=='lock'){R('#1c1a20',-9,-13,18,14);R('#7a7668',-8,-12,16,12);R('#9a9688',-6,-12,7,4);return}
 if(k=='track'){R('#0e0c10',-7,-4,3,5);R('#0e0c10',-2,-6,3,7);R('#0e0c10',3,-4,3,5);R('#ff8ac0',-6,-3,1,1);return}
 if(k=='prints'){R('#3f3122',-13,-9,27,15);R('#54422e',-10,-11,20,18);for(const[x,y]of[[-7,-3],[2,-8]]){R('#140e0a',x,y,5,5);R('#140e0a',x+1,y+6,3,3);R('#8a6e4a',x,y+9,5,1)}for(const[x,y]of[[-9,-9],[9,-2],[5,3]]){R('#140e0a',x,y,3,3);R('#140e0a',x-2,y-2,1,2);R('#140e0a',x+1,y-3,1,2);R('#140e0a',x+4,y-2,1,2)}return}
 if(k=='boots'||k=='ferns'||k=='slashed'||k=='wet'||k=='bank'){R('#3f3122',-17,-12,34,20);R('#54422e',-13,-14,27,23);R('#4a3a28',-15,-9,31,13);
  const F2=(x,y,a=0)=>{R('#140e0a',x-1,y,a?8:5,a?5:7);R('#2a1e14',x,y+1,a?6:3,a?3:5);R('#140e0a',a?x+8:x,a?y:y+8,a?3:3,a?5:3);R('#8a6e4a',x-1,y+(a?5:11),a?12:5,1)};
  if(k=='boots'){F2(-12,-10);F2(-4,-5);F2(4,-11);F2(9,-3);for(const[a,b,w,h]of[[-7,3,11,3],[-9,5,7,2],[2,4,5,3]]){R('#3a0a12',a,b+1,w,h);R('#c42b3c',a,b,w,h)}R('#7a1a28',-4,4,4,1)}
  if(k=='ferns'){F2(-9,-4);F2(3,-10);for(const q of[-1,1])for(let j=0;j<11;j++){R('#10241a',q*(9+j)-2,-6+j*.5+Math.sin(j)*2-1,5,5);R(j%2?'#3d7a48':'#5a9a50',q*(9+j)-1,-6+j*.5+Math.sin(j)*2,3,3)}R('#120c1c',-9,-15,19,4);R('#7a5a3a',-8,-14,8,2);R('#7a5a3a',2,-13,8,2);R('#e8d0a0',0,-14,2,3)}
  if(k=='slashed'){F2(-3,-3);F2(5,-10);for(const[x,h]of[[-15,17],[-10,12],[12,15]]){R('#120c1c',x-1,-h-1,5,h+3);R('#2f6a3c',x,-h,3,h+1);R('#e4efb0',x,-h,3,2)}for(const[x,y]of[[-13,3],[-1,7],[9,5]]){R('#120c1c',x-1,y-1,10,4);R('#3d7a48',x,y,8,2);R('#e4efb0',x,y,2,2)}for(let i=0;i<17;i++)R('#f4f8ff',-11+i*1.3,-13+i*.7,2,1)}
  if(k=='wet'){for(const[x,y]of[[-12,-11],[-3,-6],[6,-12]]){R('#140e0a',x-1,y-1,8,10);R('#2f5f86',x,y,6,8);R('#8fc4e8',x+1,y+1+(calm?0:Math.sin(tm*2+x)|0),4,1);R('#140e0a',x,y+10,6,4);R('#2f5f86',x+1,y+11,4,2)}R('#8a6e4a',-13,4,28,1)}
  if(k=='bank'){F2(-13,-11,1);F2(-6,-3,1);for(let i=0;i<4;i++){R('#140e0a',4+i,-11+i*5,13,2);R('#7a6040',4+i,-9+i*5,13,1)}R('#5f8fb0',12,3,6,3);R('#8fc4e8',13,3,4,1)}return}
 if(k=='cuts'){for(const[x,h]of[[-12,16],[-5,11],[3,14],[10,9]]){R('#120c1c',x-1,-h-1,6,h+2);R('#2f6a3c',x,-h,4,h);R('#44804a',x,-h,1,h);R('#e4efb0',x,-h,4,2);R('#e4efb0',x,-h+5,4,1)}for(const[x,y]of[[-16,1],[-2,2],[8,1],[14,-2]]){R('#120c1c',x-1,y-1,10,4);R('#3d7a48',x,y,8,2);R('#e4efb0',x,y,2,2)}for(let i=0;i<20;i++){R('#ffffff',-13+i*1.4,-15+i*.55,2,1);R('#ffd9a0',-11+i*1.3,-7+i*.4,2,1)}return}
 if(k=='vines'){for(let i=0;i<30;i++){const x=-15+i,y=-14+Math.sin(i/29*3.14)*9;if(i>13&&i<17)continue;R('#120c1c',x,y-1,2,5);R(i%3?'#2f6a3c':'#5a9a50',x,y,2,3);if(i%5==0)R('#c9a878',x,y+1,2,1)}for(const s of[-1,1])for(let j=0;j<9;j++){R('#120c1c',s*3-1+s*j*.2,-5+j,4,1);R('#c9a878',s*3+s*j*.2,-5+j,2,1)}R('#120c1c',-17,-18,4,20);R('#4a3626',-16,-17,2,18);R('#120c1c',14,-18,4,20);R('#4a3626',15,-17,2,18);R('#c87020',2,-1,6,2);return}
 if(k=='leaf'){R('#c9a03a',-1,-14,2,14);R('#e8c04a',-5,-14,10,5);R('#7a1a28',-3,-13,6,3);return}
 if(k=='map'){R('#120c1c',-8,-11,16,11);R('#efe2c6',-7,-10,14,9);R('#a8845a',-5,-7,8,1);R('#c42b3c',1,-6,4,3);return}
 if(k=='spot')return;
 R('#120c1c',-6,-12,12,12);R('#efe2c6',-5,-11,10,10);R('#c42b3c',-2,-9,4,4)}
function stage(cx,cy){const X=26*T-cx,Y=34.4*T-cy;g.fillStyle='#6d1f33';g.fillRect(X+8,Y-34,136,34);for(let i=0;i<9;i++){g.fillStyle='#4f1428';g.fillRect(X+12+i*16,Y-34,5,34)}g.fillStyle='#8d6a4c';g.fillRect(X,Y,152,16);g.fillStyle='#5b3b28';g.fillRect(X,Y+14,152,10);for(let i=0;i<10;i++){g.fillStyle='#ffd27a';g.fillRect(X+5+i*15,Y+10-(Math.sin(tm*8+i)>0?1:0),2,4)}g.fillStyle='#8a5c3a';g.fillRect(X+118,Y+2,12,9);g.fillStyle='#f3e3e8';g.fillRect(X+120,Y-5,8,7);g.fillStyle='#b06aa0';g.fillRect(X+120,Y-5,8,3);g.fillStyle='#6fa04a';g.fillRect(X+122,Y-9,4,4)}
// Reaper's fog: it takes the torches, the platform and everybody on it, and leaves a boy with a small green light
function fogDraw(cx,cy){const X=P.x-cx,Y=P.y-cy-10,r=Math.max(W,H),q=g.createRadialGradient(X,Y,6+(1-fogA)*r,X,Y,46+(1-fogA)*r*1.3);q.addColorStop(0,'rgba(6,5,12,0)');q.addColorStop(.5,'rgba(6,5,12,.72)');q.addColorStop(1,'rgba(4,3,8,.97)');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<26;i++){const a=i*2.4+tm*(.1+i%4*.06),d=34+(i*37)%120+(1-fogA)*160,x=X+Math.cos(a)*d*1.2,y=Y+Math.sin(a)*d,s=26+i%5*9;g.fillStyle=i%2?'rgba(30,26,44,.34)':'rgba(10,8,18,.5)';g.fillRect(x-s|0,y-7|0,s*2,14);g.fillRect(x-s*.6|0,y-13|0,s*1.2|0,26)}
 g.globalCompositeOperation='lighter';gl(g,'g',X,Y+4,34,.3*fogA);g.globalCompositeOperation='source-over';if(fogEyes&&fogA>.6){const b=calm||tm%3.4>.14,x=fogEyes[0]-cx|0,y=fogEyes[1]-cy-20|0;for(const s of[-1,1]){gl(g,'p',x+s*4,y,9,.55);if(b){g.fillStyle='#ffffff';g.fillRect(x+s*4-2,y-1,4,3)}}}}
// a flare: its colour gets into everything
const FLARE={w:['235,240,255','255,255,255'],d:['14,12,20','30,28,40'],r:['255,52,60','255,20,40'],v:['190,90,255','140,40,255'],y:['255,214,70','255,170,20']};
function flareDraw(){const f=flare,[a,b]=FLARE[f.c]||FLARE.r,k=Math.min(1,f.t*5)*(1-.6*Math.max(0,Math.min(1,(f.t-5)/3)))*(.86+(calm?0:.1*Math.sin(f.t*5)));g.globalCompositeOperation='multiply';g.fillStyle=`rgba(${a},${.88*k})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';const q=g.createRadialGradient(W*.5,H*.1,4,W*.5,H*.1,H*.9);q.addColorStop(0,`rgba(${a},${.75*k})`);q.addColorStop(.12,`rgba(${b},${.42*k})`);q.addColorStop(1,`rgba(${b},${.16*k})`);g.fillStyle=q;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
// the carriage on its side, burning
function wreck(X,Y){const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(X+x|0,Y+y|0,w|0,h|0)};R('#0c0812aa',-30,-4,62,8);R('#120c1c',-27,-27,54,28);R('#5b3b28',-26,-26,52,8);R('#7a5234',-26,-18,52,17);for(let i=0;i<5;i++)R('#4a2e20',-26+i*11,-26,2,25);R('#120c1c',-10,-22,18,13);R('#2a1a1c',-8,-20,14,9);R('#b07c34',-26,-19,52,1);R('#c42b34',14,-15,8,8);R('#120c1c',16,-13,4,4);
 for(const x of[-24,20]){R('#120c1c',x-7,-41,15,15);R('#6d4a32',x-5,-39,11,11);R('#120c1c',x-3,-37,7,7);R('#8a8078',x-1,-41,2,15);R('#8a8078',x-7,-35,15,2)}
 for(const[x,h,s]of[[-19,15,1],[-8,20,2],[6,13,3],[17,18,4]]){const k=h+(calm?0:Math.sin(tm*9+s*2)*4);R('#ff5a2a',x-4,-24-k,9,k);R('#ff9a3a',x-3,-23-k*.75,7,k*.75);R('#ffe9a0',x-1,-22-k*.4,3,k*.4)}for(let i=0;i<5;i++){const a=(tm*.3+i/5)%1,s=5+a*16;g.fillStyle=`rgba(24,18,30,${.6*(1-a)})`;g.fillRect(X-6+Math.sin(a*5+i)*8-s/2|0,Y-40-a*56-s/2|0,s|0,s|0)}}
function wagon(X,Y){const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)};R('#120c1c',-15,-30,30,32);R('#6d4a32',-13,-10,26,9);R('#8a8078',-13,-28,26,18);R('#a39a90',-13,-28,26,5);R('#5f5760',-3,-23,1,13);R('#5f5760',7,-23,1,13);R('#2a1c1c',-17,-9,5,12);R('#2a1c1c',12,-9,5,12);R('#4a3028',-6,-46,12,17);R('#2a1c1c',-5,-50,10,7)}
function drawVista(){const v=vista,t=calm?0:tm;if(v.k=='mesa')return mesa(v.t);if(v.k=='ride')return ride(t,v);skyline(g,W,H,t,v.k!='lesson',v.duo,v.k=='lesson'?.6:.8);if(v.k=='lesson'&&meter)drawMeter(W/2|0,Math.min(H*.6+26,H-118)|0)}
// Mesa, seen from the bluffs: a harbor city on the coast, hills behind it and the sea in front.
// The tallest tower of the fortress puts a beam into the ground and drags it along the landward side, from shore to shore. Then the whole coast slides into the water.
let mesaC=null;
const coastY=(x,w,h)=>h*.57-h*.035*Math.sin(x/w*3.3)+Math.sin(x*.11)*2.4+Math.sin(x*.037+1)*3,cutX=w=>[w*.05,w*.95];
// how far back the cut runs: down to the shore at both ends, behind the last street in the middle
const cutY=(x,w,h)=>{const[a,b]=cutX(w),q=Math.max(0,Math.min(1,(x-a)/(b-a))),u=Math.min(1,Math.min(q,1-q)*7);return coastY(x,w,h)*(1-u)+(h*.385+Math.sin(x*.19)*3+Math.sin(x*.071)*4)*u};
function mesaLayers(w,h){const mk_=f=>{const c=mkc(w,h),q=c.getContext('2d'),R=(k,x,y,a,b)=>{q.fillStyle=k;q.fillRect(x|0,y|0,Math.max(0,a|0),Math.max(0,b|0))};f(q,R);return c};let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,[a,b]=cutX(w);
 // the country behind the city, and the raw cliff that is left when it has gone
 const land=mk_((q,R)=>{for(let x=0;x<w;x++){const end=Math.max(0,1-Math.max(0,x-w*.8)/(w*.2)),y=h*.36-(h*.055*Math.abs(Math.sin(x*.021+.6))+h*.02*Math.sin(x*.09))*end;const c=cutY(x,w,h),lim=x>a&&x<b?c-1:h;R('#3a1a2c',x,y-h*.02*end,1,Math.min(h*.1,lim-y));R('#4a2a30',x,y+h*.012,1,Math.min(h*.1,lim-y-h*.012));if(x>a&&x<b){R('#5a4632',x,y+h*.03,1,c-y-h*.03);const d=9+5*Math.sin(x*.4);for(let j=0;j<d;j++)R(['#7a5a40','#5f4430','#8a6a4a','#4a3428'][(j+(x>>2))%4],x,c+j,1,1)}else{R('#5a4632',x,y+h*.03,1,coastY(x,w,h)-y-h*.03);R('#9a8260',x,coastY(x,w,h)-3,1,3)}}for(let i=0;i<w*.7;i++){const x=r()*w,y=h*.37+r()*h*.02;R(r()<.5?'#3a4430':'#6a5238',x,y,3+r()*4,2)}}),
 // the city and the ground it stands on
 city=mk_((q,R)=>{for(let x=a|0;x<b;x++){const c=cutY(x,w,h),y=coastY(x,w,h);R('#7a6248',x,c,1,y-c);R('#5f4a38',x,y-6,1,6);R('#c9b48c',x,y-8,1,2)}
  castleOf(q,w*.5,h*.415,h*.235,w,1.2,1);
  for(let row=0;row<8;row++){const y0=h*.405+row*h*.021;for(let x=a+8+row%2*5;x<b-10;x+=9+r()*6){const y=y0+Math.sin(x*.05+row)*2;if(y<cutY(x,w,h)+10||y>coastY(x,w,h)-9||row<1&&Math.abs(x-w*.5)<w*.2)continue;const W_=8+r()*7|0,h_=9+r()*9+row*.7|0,k=['#e0d0b4','#d8bfa0','#c9a982','#e8dcc4','#cbbfa4'][r()*5|0];R('#120c14',x-1,y-h_-1,W_+2,h_+2);R(k,x,y-h_,W_,h_);R('#00000038',x+W_*.6,y-h_,W_*.4,h_);const f=r();if(f<.6)for(let i=0;i<4;i++)R(i%2?'#8a3c26':'#b5583a',x-1+i,y-h_-i,W_+2-i*2,1);else if(f<.75){R('#2f8a94',x+1,y-h_-3,W_-2,3);R('#2f8a94',x+3,y-h_-5,W_-6,2)}else R('#a8946e',x-1,y-h_,W_+2,2);for(let i=2;i<W_-2;i+=4)for(let j=4;j<h_-3;j+=5)if(r()<.55)R('#ffcf7a',x+i,y-h_+j,2,2);if(r()<.09){R('#ff8a2a',x+2,y-h_-7,5,7);R('#ffe08a',x+3,y-h_-4,2,4)}}}
  for(let i=0;i<5;i++){const x=w*(.18+i*.155),y=coastY(x,w,h);R('#4a3428',x,y-3,3,13);R('#6d4e3a',x-1,y-4,5,2);R('#4a3428',x+7,y+3,9,3);R('#e8dcc4',x+11,y-6,1,9);R('#e8dcc4',x+12,y-5,4,5)}});
 return{w,h,land,city}}
function mesa(t){const v=vista,R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},hz=H*.36|0;if(!mesaC||mesaC.w!=W||mesaC.h!=H)mesaC=mesaLayers(W,H);
 const s=g.createLinearGradient(0,0,0,hz);s.addColorStop(0,'#1c0a18');s.addColorStop(1,'#a02a34');g.fillStyle=s;g.fillRect(0,0,W,hz+2);R('#152240',0,hz,W,H);
 const k=v.sl||0,tip=H*.415-H*.235*1.262,cx=W*.5,[a,b]=cutX(W),cut=v.cut!=null?Math.max(0,Math.min(1,(t-v.cut)/4)):0;
 for(let i=0;i<110;i++)R(i%4?'#22365a':'#6f8fb0',(i*47+t*(8+i%3*5))%(W+20)-10,hz+3+(i*23)%(H*.42),6+i%5*3,1);
 g.drawImage(mesaC.land,0,0);
 const X=a+(b-a)*cut;if(cut>0&&k<.3){g.globalAlpha=1-k/.3;g.lineWidth=5;for(let x=a;x<X;x+=4){g.strokeStyle=(x/4|0)%2?'#ff5a3a':'#ffc08a';g.beginPath();g.moveTo(x,cutY(x,W,H));g.lineTo(x+4,cutY(x+4,W,H));g.stroke()}g.globalAlpha=1}
 if(k<1){g.save();if(k>0){g.beginPath();g.moveTo(-60,-60);g.lineTo(W+60,-60);g.lineTo(W+60,H*.6);for(let x=W;x>=0;x-=6)g.lineTo(x,coastY(x,W,H)+3);g.lineTo(-60,H*.6);g.fill;g.clip();g.translate(cx+Math.sin(k*3)*4,H*.5+(k<.12?k*20:2.4+((k-.12)/.88)**1.5*H*.56));g.rotate((k<.12?0:(k-.12)*.3)+(calm?0:Math.sin(t*31)*.004*(1-k)));g.translate(-cx,-H*.5)}g.drawImage(mesaC.city,0,0);if(k>0){g.globalAlpha=Math.min(.5,k*.8);g.globalCompositeOperation='source-atop';g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.restore()}
 // the cut, glowing, and the beam that makes it
 if(cut<1)gl(g,'r',cx,tip,18+22*Math.min(1,t)+4*Math.sin(t*20),.95);
 if(cut>0&&cut<1){const y=cutY(X,W,H);for(const[w,c]of[[11,'rgba(255,40,40,.35)'],[6,'#ff3a36'],[2,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(cx,tip);g.lineTo(X,y);g.stroke()}gl(g,'r',X,y,30,.95);gl(g,'w',X,y,14,.9);for(let i=0;i<5;i++)R('#c9b8a8',X+(Math.random()-.5)*24,y-Math.random()*22,3,3)}
 // the sea coming in over it
 if(v.cry&&!k&&!calm)for(let i=0;i<14;i++)R('#c9b8a8',a+Math.random()*(b-a),H*.42+Math.random()*H*.13,3,3);
 if(k>0){if(k<1)for(let x=0;x<W;x+=3){const y=coastY(x,W,H),u=Math.sin(Math.min(1,k*1.04)*3.14),h=u*(7+17*Math.abs(Math.sin(x*.13+t*2.6)*Math.sin(x*.057-t*1.3)))+Math.random()*4*u;R('#6f94b8',x,y-h*.55,3,h*.55+3);R('#a9c4d8',x,y-h*.8,3,h*.35);R('#e4f0fa',x,y-h,3,2+h*.12)}if(k<1)for(let i=0;i<18;i++){const q=(t*.5+i/18)%1,z=6+q*20;g.fillStyle=`rgba(196,180,164,${.45*(1-q)*(1-k*.6)})`;g.fillRect(a+(i*53)%(b-a)-z/2|0,H*.47+k*H*.08-q*46-z/2|0,z|0,z|0)}
  for(let i=0;i<70*k;i++)R(['#6d4a32','#b5583a','#c9b48c','#0c0a10','#e8dcc4'][i%5],(i*61+t*4)%W,H*.45+(i*17)%(H*.15)+(calm?0:Math.sin(t*2+i)*1.5),4+i%4*2,2);if(k>.9&&!calm)for(let i=0;i<12;i++){const q=(t*.7+i/12)%1;R('#cfe0ea',W*.3+(i*37)%(W*.4),H*.5-q*5,2,2)}}
 if(k==1&&st.snd&&Snd.ac&&!((v.hs=(v.hs||0)-1/60)>0)){v.hs=3.4;Snd.amb('wave',1.1);if(Math.random()<.6)Snd.amb('wind',.9);if(Math.random()<.35)Snd.amb('creak',.5)}
 const y1=H*.66|0;for(let x=0;x<W;x+=4){const y=y1+Math.sin(x*.05)*5+Math.sin(x*.21)*2;R('#0c0a10',x,y,4,H);R('#2a3324',x,y,4,2)}for(const[i,q]of['sab','jol','ajax','darek','mid'].entries()){const X=(W/2-52+i*26)|0,Y=y1+8+(i%2)*3;g.drawImage(sprite(q,1,0),X-14,Y-34)}}
// Chapter 4, the ride home: the side of the carriage cut away, everybody on the two benches, rain and roofs going by
function ride(t,v){const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},gy=H*.52|0,hit=v.hit!=null?t-v.hit:-1,go=hit>=0?v.hit*60+Math.min(hit,.5)*30:t*60;
 const s=g.createLinearGradient(0,0,0,gy);s.addColorStop(0,'#0c0a1c');s.addColorStop(1,'#2c2648');g.fillStyle=s;g.fillRect(0,0,W,gy);
 for(const[sp,c,l,n]of[[.18,'#171430','#6d5a3c',0],[.45,'#221c3a','#ffb765',1]])for(let i=0;i<14;i++){const w=34+(i*13)%22,x=((i*46-go*sp)%644+644)%644-60,h=70+(i*37)%60+n*14;R(c,x,gy-h,w,h);for(let j=0;j<5;j++)R(c,x+j*3,gy-h-j*2,w-j*6,2);for(let j=0;j<6;j++)if((i*7+j*3)%4==0)R(l,x+6+(j%3)*9,gy-h+12+(j>>1)*18,4,6)}
 R('#2a2536',0,gy,W,H);for(let j=0;j<9;j++)for(let i=0;i<W/18+2;i++)R((i+j)%3?'#383148':'#443b56',i*18-(go*1.1+j*7)%18,gy+4+j*8,15,5);R('#5a6a8a55',0,gy+18,W,2);
 const bob=calm||hit>=0?0:Math.round(Math.sin(t*9)*1.2),a=hit<0?0:Math.min(1.5,hit*hit*7),lift=hit<0?0:Math.sin(Math.min(1,hit/.6)*3.14)*26;
 g.save();g.translate(W/2|0,gy+10+bob-lift|0);g.rotate(a);
 // body, roof, chimney
 R('#120c1c',-88,-86,176,80);R('#6d4a32',-86,-84,172,76);R('#8d6444',-86,-84,172,4);R('#2a1a24',-81,-77,162,60);R('#3a2430',-81,-77,162,5);R('#120c1c',-92,-92,184,8);R('#4a3028',-90,-91,180,5);R('#c9973a',-90,-87,180,1);R('#120c1c',62,-116,14,26);R('#4a4356',64,-114,10,24);
 for(const x of[-52,0,52]){R('#0e1230',x-11,-73,22,22);if(!calm)for(let i=0;i<5;i++)R('#7f9dbb',x-10+(i*9+t*30)%20,-73+(i*13+t*90)%20,1,4);R('#8d6444',x-12,-74,24,2);R('#8d6444',x-12,-51,24,2);R('#8d6444',x-1,-73,2,22)}
 const sw=calm?0:Math.sin(t*4)*3;R('#c9973a',sw-1,-76,2,6);R(hit<0?'#ffe08a':'#3a2a30',sw-3,-70,7,8);
 const seat=(k,x,y)=>who({k,d:0,f:0,x:0,y:0,pose_:'sit',hop:spk==k&&typing<full.length?0:null},x,y);
 R('#5a2430',-80,-34,160,8);['ajax','scar','jol','darek'].forEach((k,i)=>seat(k,-57+i*38,-24));R('#120c1c',-81,-23,162,3);R('#6a2a38',-80,-22,160,6);['sab','dar','rix','mid'].forEach((k,i)=>seat(k,-57+i*38,-10));
 R('#120c1c',-88,-15,176,11);R('#7a5234',-86,-14,172,8);R('#c9973a',-86,-14,172,1);if(hit<0)gl(g,'w',sw,-62,70,.4);
 for(const x of[-58,58]){for(let q=0;q<2;q++){g.fillStyle=q?'#8a6a48':'#120c1c';g.beginPath();g.arc(x,2,q?14:17,0,7);g.fill()}g.fillStyle='#2a1c1c';g.beginPath();g.arc(x,2,10,0,7);g.fill();for(let i=0;i<4;i++){const q=go*.09+i*.785;line(x,2,q,-12,12,2,'#8a6a48')}R('#c9973a',x-2,0,5,5)}
 g.restore();
 for(let i=0;i<4;i++){const q=(t*.6+i/4)%1;g.fillStyle=`rgba(190,180,200,${.4*(1-q)})`;const z=6+q*18;if(hit<0)g.fillRect(W/2+68-q*90-z/2|0,gy-108-q*30-z/2|0,z|0,z|0)}
 if(hit>=0){const q=Math.min(1,hit/.9);gl(g,'w',W/2-70,gy-20,40+q*170,1-q*.5);for(let i=0;i<46;i++){const u=i*2.4,d=hit*(60+i*7);R(['#ff9a3a','#ffe9a0','#6d4a32','#ff5a2a'][i%4],W/2-66+Math.cos(u)*d,gy-24+Math.sin(u)*d*.8+hit*hit*60,4+i%3*2,4)}if(hit>.7&&hit<1.2){g.globalAlpha=Math.min(1,(hit-.7)*2);R('#000',0,0,W,H);g.globalAlpha=1}
  // when the dust comes down it is lying on its side in the street, burning
  if(hit>=1.2){R('#07060f',0,0,W,H);for(let i=0;i<9;i++){const h=60+i*37%70;R('#141128',i*46-20,gy-h,44,h);R('#1b1734',i*46-20,gy-h,44,3)}R('#1c1928',0,gy,W,H);for(let j=0;j<16;j++)for(let i=0;i<W/18+2;i++)R((i*3+j)%4?'#242033':'#2f2a42',i*18-(j%2)*9,gy+4+j*8,15,5);gl(g,'o',W/2,gy+20,130,.5);for(let i=0;i<9;i++)R('#4a2e20',W/2-70+i*47%150,gy+44+i*13%30,9,3);wreck(W/2|0,gy+42|0);const k=2.2-hit;if(k>0){g.globalAlpha=k;R('#000',0,0,W,H);g.globalAlpha=1}}}
 g.fillStyle='#b9d0f060';for(const d of drops)g.fillRect(((d[0]-(calm?0:t*.5))%1+1)%1*W|0,((d[1]+(calm?0:t*d[2]*1.6))%1)*H|0,1,7)}
// the circle in his vision, turning on the floor
function visionRings(cx,cy){const X=22*T-cx,Y=17*T-cy,t=calm?0:tm;g.save();g.translate(X,Y);g.scale(1.25,1);for(const[r,s,n]of[[150,.12,16],[112,-.2,12],[74,.3,10],[38,-.5,6]]){g.strokeStyle='#c9973a';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.strokeStyle='#ffe08a';g.lineWidth=1;g.beginPath();g.arc(0,0,r-4,0,7);g.stroke();for(let i=0;i<n;i++){const a=i/n*6.283+t*s,x=Math.cos(a)*r|0,y=Math.sin(a)*r|0,R=(u,v,w,h)=>{g.fillStyle='#8a5c1e';g.fillRect(x+u,y+v+1,w,h);g.fillStyle='#ffe08a';g.fillRect(x+u,y+v,w,h)};[()=>{R(-5,-5,2,10);R(-5,-5,9,2);R(2,-1,2,6)},()=>{R(-1,-6,2,12);R(-5,-2,10,2)},()=>{R(-5,-5,10,2);R(-5,3,10,2);R(-1,-5,2,10)},()=>{R(-4,-5,2,8);R(3,-3,2,8);R(-4,1,8,2)}][i%4]()}}g.restore();g.globalCompositeOperation='lighter';gl(g,'w',X,Y,210,.22+.08*Math.sin(t*2));g.globalCompositeOperation='source-over'}
function drawMeter(cx,by){const v=meter,R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},w=Math.min(W-40,150),x=cx-w/2;
 if(v.mash){R('#120c1c',x-2,by-2,w+4,15);R('#3a2a48',x,by,w,11);R(GRN,x,by,v.v*w,11);for(let i=0;i<v.mash;i++){R('#120c1c',cx-v.mash*8+i*16,by+20,12,12);R(v.r>i?GRN:'#5b4a78',cx-v.mash*8+i*16+2,by+22,8,8)}return}
 const F_=v.done?1:v.v;if(v.scene=='lesson'){const hy=by+58,tips=[[-20,16],[-11,3],[0,0],[11,4],[21,20]];R('#120c1c',cx-17,hy+27,37,28);R('#eec09a',cx-15,hy+28,33,26);R('#d79f7c',cx+10,hy+28,8,26);tips.forEach(([a,b])=>{R('#120c1c',cx+a-4,hy+b-1,10,34-b+5);R('#eec09a',cx+a-2,hy+b+1,6,34-b+4);R('#5aa0d8',cx+a-2,hy+b+1,6,3)});gl(g,'b',cx+1,hy,14+F_*34,.35+F_*.6);
  g.strokeStyle='#dff6ff';g.lineWidth=1;const bolt=(x1,y1,x2,y2,j)=>{g.beginPath();g.moveTo(x1,y1);for(let i=1;i<6;i++)g.lineTo(x1+(x2-x1)*i/6+(Math.random()-.5)*j,y1+(y2-y1)*i/6+(Math.random()-.5)*j);g.lineTo(x2,y2);g.stroke()};if(F_<.75)tips.forEach(([a,b],i)=>{if(i<4&&Math.random()>F_)bolt(cx+a+1,hy+b,cx+tips[i+1][0]+1,hy+tips[i+1][1],6)});if(F_>.35)bolt(cx+1,hy,cx+1+(Math.random()-.5)*8,hy-10-F_*26,9)}
 else{gl(g,'g',cx,by+56,16+F_*46,.4+F_*.6);for(let i=0;i<14;i++){const a=i*.45+tm*2,r=44-F_*34+Math.sin(tm*3+i)*3;R('#8affc0',cx+Math.cos(a)*r,by+56+Math.sin(a)*r,2,2)}if(v.shape){R('#08060c',cx-3,by+56-14*F_,6,28*F_);R(GRN,cx-4,by+56-14*F_,1,28*F_)}}
 if(v.on){const q=v.w||.17;R('#120c1c',x-2,by-2,w+4,13);R('#3a2a58',x,by,w,9);R(v.in?GRN:'#69c8f0',x+(v.c-q)*w,by,q*2*w,9);R('#fff',x+v.v*w-1,by-4,3,17);for(let i=0;i<3;i++){R('#120c1c',cx-20+i*15,by-18,11,11);R(v.n>=i+1?GRN:'#5b4a78',cx-18+i*15,by-16,7,7)}}}
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;update(dt);draw();requestAnimationFrame(loop)}

// ---------- start ----------
title();
const hot=window.claude?.hot;hot?.snapshot?.(()=>{save();return{on:mode!='title'&&!!st.cur}});
const boot=d=>{if(d?.on&&st.cur)$('cont').click()};hot?.ready?hot.ready(boot):boot(hot?.data);
requestAnimationFrame(loop);
// older saves: whoever is past the lesson keeps the dagger skills, anyone else gets the points back
delete st.sk.burst; // was a skill once: its points go back
// saves from before skills had ten levels: keep at least the same strength
if(!st.boss){st.boss={};if(st.cur&&BOSSES[st.cur.n])for(const i of BOSSES[st.cur.n])if(i<st.cur.i)st.boss[st.cur.n+':'+i]=1;
 const X={spd:2,reach:3,swift:10,fin:9,dsh:5,drc:8,dist:5,ctr:5,wind:4,last:6};for(const k in st.sk)if(X[k])st.sk[k]=Math.min(10,st.sk[k]*X[k]);
 st.free=Math.max(0,-points()); // whatever the new prices ask beyond the points earned is a gift, so nobody gets weaker
 save()}
// saves from before the balance sheet: eternium levels change to the nearest that is at least as strong, and what they cost less comes back
if(!st.bal){st.bal=1;const o=[3,5,8,12,16],sum=(a,n)=>a.slice(0,n).reduce((x,y)=>x+y,0);for(const[k,a,b]of[['edge',.12,.08],['life',20,15],['arm',10,7.5]]){const v=st.up[k]|0,w=Math.min(10,Math.ceil(v*a/b-.01));st.et+=Math.max(0,sum(o,v)-sum(COST,w));st.up[k]=w}st.up.reg|=0;
 // chapters where everything had been found stay found
 st.all=LEVELS.map((_,n)=>n).filter(n=>st.pages.includes(n)&&[...roams(n)].every(m=>(st.got[n+':'+m]||[]).filter(x=>typeof x=='number').length>=(BIG.test(m)?3:2)));save()}
// chapters 4 to 15 were staged again: whoever stood in the middle of one starts it from the beginning, and won boss fights stay won
if(!st.v32){st.v32=1;const o={4:[3],5:[3],7:[1],8:[3],11:[7],12:[9],13:[1],14:[1],15:[10]};for(const n in o)if(st.boss[n+':'+o[n][0]]){delete st.boss[n+':'+o[n][0]];const b=BOSSES[n];st.boss[n+':'+b[b.length-1]]=1}if(st.cur&&st.cur.n>3&&st.cur.n<16)st.cur.i=0;save();if(mode=='title')title()}
if(!st.v35){st.v35=1;if(st.boss['15:17']){delete st.boss['15:17'];st.boss['15:'+BOSSES[15].at(-1)]=1}if(st.v34&&st.cur?.n==15&&st.cur.i>10)st.cur.i++;save()}
if(!st.v34){st.v34=1;if(st.boss['15:14']){delete st.boss['15:14'];st.boss['15:'+BOSSES[15].at(-1)]=1}if(st.cur?.n==15||st.cur?.n==4)st.cur.i=0;save()}
if(!st.v38){st.v38=1;V38();save()}
if(st.cur?.n==21&&st.cur.i>=LEVELS[21].steps.findIndex(s=>s.pow=='dagger'))st.dag=1;if(!daggers())for(const k in st.sk)if(DAG.test(k))delete st.sk[k];
}
