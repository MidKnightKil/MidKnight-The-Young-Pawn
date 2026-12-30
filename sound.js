// Music and noise, all made on the fly. The game says which mood fits the scene, and the band changes.
/* A mood: bpm, chords (one per bar: midi note, 1 minor / 0 major), and sixteen steps a bar for
   k kick, s snare, h hat, b bass (r root, 5 fifth, 8 octave), and m melody (steps up the scale, . rests). v loudness, w bass and lead sounds */
const MOODS={
 title:{bpm:72,ch:[[50,1],[46,0],[53,0],[48,0]],b:'r.......5.......',m:'0...2...4...2...',v:.8,w:['triangle','triangle']},
 calm:{bpm:96,ch:[[55,0],[50,0],[52,1],[48,0]],k:'x.......x.......',h:'....x.......x...',b:'r...5...r...5...',m:'4.2.0.2.4.4.5.4.',v:.75,w:['triangle','triangle']},
 dusk:{bpm:74,ch:[[45,1],[53,0],[48,0],[55,0]],b:'r.......8...5...',m:'0..2..4...2.....',v:.75,w:['triangle','sine']},
 night:{bpm:60,ch:[[45,1],[41,0],[45,1],[40,1]],b:'r...............',m:'4.......2...1...',v:.7,w:['sine','sine']},
 rain:{bpm:62,ch:[[50,1],[46,0],[43,1],[45,1]],b:'r.......5.......',m:'2...1...0.......',v:.7,w:['triangle','sine']},
 keep:{bpm:70,ch:[[50,1],[50,1],[48,0],[45,1]],k:'x...............',b:'r.......r...5...',m:'0.....2.....1...',v:.7,w:['triangle','triangle']},
 hall:{bpm:66,ch:[[38,1],[46,0],[43,1],[45,0]],k:'x...x.x.x...x...',s:'............x.xx',b:'r.......r.......',m:'0.......4...3...',v:.85,w:['sawtooth','triangle']},
 march:{bpm:92,ch:[[45,1],[43,0],[41,0],[43,0]],k:'x.......x.......',s:'....x..x....x.xx',b:'r...r...5...r...',m:'0...4...3...2...',v:.8,w:['triangle','triangle']},
 hope:{bpm:80,ch:[[48,0],[55,0],[57,1],[53,0]],b:'r.......5.......',m:'0.2.4.7.4.2.4...',v:.75,w:['triangle','triangle']},
 play:{bpm:124,ch:[[55,0],[60,0],[50,0],[55,0]],k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.5.8.5.r.5.8.5.',m:'4.4.2.4.7...5.4.',v:.75,w:['triangle','square']},
 wild:{bpm:78,ch:[[40,1],[40,1],[43,0],[38,0]],k:'x..x......x.....',h:'...x..x....x..x.',b:'r.....r.........',m:'4.....5...2.....',v:.75,w:['sine','triangle']},
 sneak:{bpm:100,ch:[[40,1],[40,1],[41,0],[40,1]],h:'x...x...x...x.x.',b:'r..r....r..r..5.',m:'........0..1....',v:.75,w:['triangle','sine']},
 tense:{bpm:112,ch:[[38,1],[39,0],[38,1],[41,0]],k:'x.......x.......',b:'r.r.r.r.r.r.r.r.',m:'0.......1.......',v:.8,w:['sawtooth','triangle']},
 battle:{bpm:144,ch:[[40,1],[36,0],[43,0],[38,0]],k:'x...x...x...x.x.',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.rr8.r.r.rr8.5.',m:'0...2.4...3.2...',v:1,w:['sawtooth','square']},
 riot:{bpm:152,ch:[[38,1],[38,1],[41,0],[37,0]],k:'x..x..x.x..x..x.',s:'....x..x....x.xx',h:'xxx.xxx.xxx.xxx.',b:'rrr.rrr.r8r.rr5.',m:'7..5..4...3...1.',v:1.05,w:['sawtooth','sawtooth']},
 boss:{bpm:160,ch:[[36,1],[36,1],[44,0],[43,0]],k:'x.x.x.x.x.x.x.xx',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx',b:'r.rrr.8.r.rrr.5.',m:'0.0.4...3.3.7.5.',v:1.05,w:['sawtooth','square']},
 chase:{bpm:172,ch:[[45,1],[43,0],[41,0],[40,0]],k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.x.x.x.x.x.x.',b:'r.r.8.r.r.r.8.5.',m:'0.2.4.2.0.2.5.4.',v:.95,w:['sawtooth','triangle']},
 arena:{bpm:126,ch:[[43,0],[43,0],[48,0],[50,0]],k:'x...x...x...x...',s:'....x..x....x.xx',b:'r...r.r.5...r.r.',m:'0..0..4...4.5.7.',v:.9,w:['sawtooth','sawtooth']},
 // a heartbeat (L and D are its two halves) over a low, sour drone that never resolves
 dread:{bpm:150,ch:[[33,1],[33,1],[34,1],[33,1]],heart:'L..D....L..D....',v:1},
 grief:{bpm:48,ch:[[45,1],[41,0],[38,1],[40,1]],b:'r...............',m:'4...2...1...0...',v:.85,w:['sine','triangle'],pad:2},
 // nothing but one low breath: the water after Mesa has gone under it
 hush:{bpm:30,ch:[[33,1],[32,1]],b:'r...............',v:.4,w:['sine','sine']},
 // a tune of its own for every chapter, for whenever nobody is fighting. c0 is the prologue
 c0:{bpm:104,ch:[[55,0],[60,0],[52,1],[50,0]],k:'x.......x...x...',h:'..x...x...x...x.',b:'r...5...8...5...',m:'4.5.7.5.4.2.4...',v:.75,w:['triangle','triangle']},
 c1:{bpm:76,ch:[[50,1],[45,1],[46,0],[45,0]],k:'x...............',s:'............x.x.',b:'r.......5.......',m:'0...2...4..5....',v:.8,w:['triangle','triangle']},
 c2:{bpm:88,ch:[[40,1],[43,0],[38,0],[40,1]],k:'x.....x.........',s:'........x.......',b:'r...r...5...r...',m:'0..2..3...2.....',v:.8,w:['triangle','square']},
 c3:{bpm:68,ch:[[53,0],[50,1],[46,0],[48,0]],b:'r.......5...8...',m:'2...4...5...4.2.',v:.75,w:['triangle','sine']},
 c4:{bpm:92,ch:[[40,1],[41,0],[40,1],[38,1]],k:'x..x............',h:'......x.......x.',b:'r.....r...5.....',m:'0.......3...1...',v:.8,w:['triangle','sine']},
 c5:{bpm:64,ch:[[43,1],[39,0],[46,0],[41,0]],b:'r.......5.......',m:'4.....2...1.0...',v:.8,w:['triangle','triangle']},
 c6:{bpm:84,ch:[[52,1],[48,0],[55,0],[50,0]],h:'x...x...x...x...',b:'r.....5.........',m:'2..4..2...0.....',v:.7,w:['triangle','triangle']},
 c7:{bpm:54,ch:[[37,1],[38,0],[37,1],[36,1]],k:'x.........x.....',b:'r...............',m:'0.........1.....',v:.8,w:['sine','sine']},
 c8:{bpm:58,ch:[[47,1],[43,0],[38,0],[42,0]],b:'r.......8.......',m:'4...3...2...0...',v:.75,w:['triangle','sine']},
 c9:{bpm:112,ch:[[57,0],[50,0],[52,0],[57,0]],k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r...5...8...5...',m:'0.2.4.4.5.4.2.0.',v:.72,w:['triangle','triangle']},
 c10:{bpm:98,ch:[[53,0],[58,0],[48,0],[53,0]],k:'x.....x...x.....',h:'....x.......x...',b:'r..5..8..5..r...',m:'4..4..5..7..4...',v:.72,w:['triangle','square']},
 c11:{bpm:70,ch:[[42,1],[45,0],[40,0],[41,0]],b:'r.....r...5.....',m:'4...4...2...1...',v:.8,w:['triangle','triangle']},
 c12:{bpm:80,ch:[[43,1],[41,0],[39,0],[38,0]],k:'x...x.......x...',s:'..............xx',b:'r...r...r...5...',m:'0...0.2.3.......',v:.8,w:['triangle','triangle']},
 c13:{bpm:108,ch:[[38,1],[46,0],[41,0],[45,0]],k:'x..x....x..x....',s:'........x.......',b:'r.r...r.5...r...',m:'7...5...4...3...',v:.85,w:['sawtooth','triangle']},
 c14:{bpm:82,ch:[[45,1],[45,1],[43,0],[40,1]],k:'x..x..x...x.....',h:'..x...x..x....x.',b:'r.....5.........',m:'0..3..4...7.....',v:.75,w:['sine','triangle']},
 c15:{bpm:90,ch:[[43,1],[43,1],[46,0],[41,0]],k:'x.....x..x......',h:'x..x..x..x..x.x.',b:'r..r......5.....',m:'4..5..7...4...3.',v:.75,w:['sine','triangle']},
 c15cave:{bpm:52,ch:[[41,1],[42,0],[41,1],[37,0]],b:'r...............',m:'0.....4.....6...',v:.75,w:['sine','sine']},
 c15vision:{bpm:46,ch:[[49,0],[52,0],[47,0],[54,0]],b:'r.......8.......',m:'0..4..7..4..5...',v:.9,w:['sine','sine'],pad:2},
 c15falls:{bpm:66,ch:[[48,0],[45,1],[41,0],[43,0]],b:'r.......5.......',m:'4...7...5.4.2...',v:.75,w:['triangle','sine']},
 c16:{bpm:62,ch:[[44,1],[40,0],[47,0],[42,1]],h:'........x.......',b:'r.....8.........',m:'2.......1...0...',v:.8,w:['triangle','sine']},
 c17:{bpm:118,ch:[[43,1],[46,0],[41,0],[39,0]],k:'x...x...x...x...',s:'......x.......x.',b:'r.r.r.r.r.r.5.r.',m:'0...3...4...5...',v:.85,w:['sawtooth','triangle']},
 c18:{bpm:96,ch:[[45,1],[41,0],[48,0],[43,0]],k:'x...x...x...x.x.',s:'....x.x.....x.xx',b:'r...r...5...8...',m:'0.0.4...3...2...',v:.85,w:['triangle','triangle']},
 c19:{bpm:50,ch:[[50,1],[48,0],[46,0],[45,0]],b:'r...............',m:'4.....3...2.....',v:.8,w:['sine','triangle'],pad:2},
 c20:{bpm:126,ch:[[40,1],[40,1],[39,0],[43,0]],k:'x.x...x.x.x...x.',s:'....x.......x..x',h:'x...x...x...x...',b:'r.r.r...r.r.5...',m:'0...1...0...3...',v:.9,w:['sawtooth','square']},
 c21:{bpm:60,ch:[[46,1],[45,0],[43,1],[42,0]],h:'x.......x.......',b:'r.........5.....',m:'0...1...4...1...',v:.8,w:['triangle','sine']},
 c22:{bpm:116,ch:[[48,0],[53,0],[55,0],[48,0]],k:'x...x...x.x.x...',s:'....x.......x.x.',b:'r...5...r...8...',m:'0.2.4...4.5.7...',v:.85,w:['triangle','square']},
 c23:{bpm:122,ch:[[45,0],[50,0],[42,1],[52,0]],k:'x..x..x.x..x..x.',s:'....x.......x.xx',b:'r..r..5.r..r..8.',m:'4...5.7...5.4...',v:.88,w:['sawtooth','square']},
 c24:{bpm:86,ch:[[47,1],[46,0],[42,1],[45,0]],k:'x.....x.........',s:'............x...',b:'r...5...r...5...',m:'0...2...3...7...',v:.82,w:['sawtooth','triangle']},
 c25:{bpm:56,ch:[[43,1],[38,1],[39,0],[41,0]],k:'x...............',b:'r.......r.......',m:'2...1...0.......',v:.82,w:['triangle','triangle']},
 c26:{bpm:78,ch:[[52,1],[50,0],[48,0],[47,1]],k:'x.......x.......',h:'....x.......x..x',b:'r...8...5.......',m:'0...4...3.2.....',v:.78,w:['triangle','triangle']},
 c27:{bpm:58,ch:[[39,1],[40,0],[39,1],[35,0]],b:'r.....r.........',m:'0.......1...7...',v:.85,w:['sawtooth','sine']},
 c28:{bpm:74,ch:[[42,1],[41,0],[38,1],[37,0]],h:'x...x...x...x...',b:'r.r.....r.r.....',m:'4.......3.......',v:.82,w:['triangle','sine']},
 c29:{bpm:110,ch:[[45,1],[53,0],[48,0],[52,0]],k:'x...x...x...x...',h:'x.x.x.x.x.x.x.x.',b:'r.r.8.r.r.r.5.r.',m:'0.2.4...7...5.4.',v:.85,w:['sawtooth','triangle']}
};
// What can be heard in the background of each chapter, and about how many seconds apart. A name with a map after it is for that place only.
const PLACE={
 0:'bird:3 hammer:7 dog:16 bell:30 gull:19 kids:12',1:'boots:9 flag:6 bell:26 clink:8',2:'thud:4 clink:6 chain:13 drip:5',3:'boots:12 crow:17 crackle:4 page:9',
 4:'creak:7 rat:9 chain:15 thunder:24 drip:4','4maddox':'thunder:15 train:20',5:'thunder:9 crackle:2 steam:10','5home':'crackle:3 drip:3 creak:11',6:'boots:10 clink:9 wind:12 murmur:8',7:'drip:3 chain:10 stone:16','7castle':'owl:12 wind:8 boots:19',
 8:'bell:18 crow:9 wind:11 chain:20',9:'bird:4 kids:7 hammer:9 dog:18 steam:15',10:'cricket:2 kids:9 dog:14 crackle:5 bell:33',11:'owl:13 thunder:20 dog:17 flag:9','11maze':'drip:2 rat:6 stone:11 wind:9','11ware':'creak:5 rat:8 chain:12',
 12:'boots:7 horn:22 flag:5','12forest':'thunder:12 wolf:17 owl:11 wind:7',13:'gull:5 wave:4 crackle:4','13bunker':'thud:4 clink:7 boots:13','13station':'steam:6 crackle:3 train:14','13bluff':'wave:3 moan:15 wind:7',
 14:'bug:2 frog:6 monkey:10 bird:5','14bunker':'drip:5 clink:7 page:9','14camp':'crackle:2 frog:4 owl:10 bug:4',15:'bug:2.4 monkey:7 bird:4 frog:9 creak:12','15cave':'drip:2.4 spore:5 stone:12 moan:21','15vision':'whoosh:3 spore:4','15falls':'frog:4 bug:3 owl:12 bird:9',
 16:'murmur:6 owl:9 crackle:3 chain:14',17:'train:12 horn:18 crackle:3 dog:13',18:'drum:6 horn:15 boots:6 gull:20','18lake':'frog:3 wave:6 owl:10',19:'bell:14 thunder:18 crow:12 murmur:10',20:'steam:4 hammer:4 gear:3 horn:21',21:'gear:4 whisper:10 owl:14 bell:28',
 22:'horn:13 clap:6 flag:5 drum:11',23:'clap:5 drum:7 clink:8 horn:17',24:'wind:7 crow:9 bell:19 clap:14',25:'page:7 boots:9 thunder:19 bell:24',26:'wind:5 crow:8 wolf:15 gull:22',27:'wind:6 moan:12 owl:9 stone:15','27hilltown':'crackle:2 moan:9 wind:8',28:'chain:7 whisper:8 drip:4 boots:15',29:'drum:5 stone:7 dog:12 steam:9'};
const Snd={ac:null,mood:'',speed:1,quiet:1,crowd:0,riot:0,cheer:0,key:0,turn:0,
 start(){const ac=this.ac=new(window.AudioContext||webkitAudioContext)();this.out=ac.createGain();this.out.gain.value=1.7;const lim=ac.createDynamicsCompressor();this.out.connect(lim).connect(ac.destination);
  const n=this.noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const bed=(type,f,q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(this.out);s.start();return g};
  this.rain=bed('lowpass',1400,.5);
  // a crowd: three bands of murmur, each swelling at its own pace
  this.beds=[[420,1.6,.7],[800,2.2,1.1],[1500,2.6,1.7]].map(([f,q,r])=>{const g=bed('bandpass',f,q),l=ac.createOscillator(),a=ac.createGain();l.frequency.value=r;a.gain.value=0;l.connect(a).connect(g.gain);l.start();return[g,a]});
  this.bus=ac.createGain();this.bus.gain.value=0;this.bus.connect(this.out);this.step=0;this.next=ac.currentTime+.1;setInterval(()=>this.tick(),50)},
 set(mood,speed=1,quiet=1){if(!this.ac)return;this.speed=speed;const t=this.ac.currentTime;if(quiet!=this.quiet){this.quiet=quiet;this.bus.gain.setTargetAtTime(quiet,t+.2,.2)}
  if(mood==this.mood)return;this.mood=mood;const old=this.bus;old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(0,t,.18);setTimeout(()=>old.disconnect(),1500);this.bus=this.ac.createGain();this.bus.gain.value=0;this.bus.gain.setTargetAtTime(quiet,t+.1,.15);this.bus.connect(this.out);this.step=0;this.next=t+.15},
 // riot 0..1: panic and fighting in the streets. cheer 0..1: a crowd enjoying itself
 street(riot,cheer){if(!this.ac||riot==this.riot&&cheer==this.cheer)return;this.riot=riot;this.cheer=cheer;const v=riot*.085+cheer*.04,t=this.ac.currentTime;for(const[g,a]of this.beds){g.gain.setTargetAtTime(v,t,.5);a.gain.setTargetAtTime(v*.55,t,.5)}},
 mute(m){if(this.ac)this.out.gain.setTargetAtTime(m?0:1.7,this.ac.currentTime,.05)},
 tone(ty,f,t,l,v,to,bus=this.bus,cut){const o=this.ac.createOscillator(),a=this.ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+l);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+l);if(cut){const q=this.ac.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q).connect(a)}else o.connect(a);a.connect(bus);o.start(t);o.stop(t+l+.02)},
 hiss(t,l,v,f,type='highpass',bus=this.bus,q=.7){const s=this.ac.createBufferSource(),b=this.ac.createBiquadFilter(),a=this.ac.createGain();s.buffer=this.noise;b.type=type;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+l);s.connect(b).connect(a).connect(bus);s.start(t,Math.random());s.stop(t+l+.02)},
 tick(){const ac=this.ac,M=MOODS[this.mood];if(!M||document.hidden)return;if(this.next<ac.currentTime)this.next=ac.currentTime+.05;const hz=n=>440*2**((n-69)/12),d=15/(M.bpm*this.speed);
  while(this.next<ac.currentTime+.22){const i=this.step%16,own=/^(c\d|title|dread|hush)/.test(this.mood),tn=own?0:this.turn,bar=((this.step>>4)+tn)%M.ch.length,[r0,mi]=M.ch[bar],r=r0+(own?0:this.key),t=this.next,v=M.v;const on=p=>p&&p[i]!='.';
   if(on(M.heart)){const l=M.heart[i]=='L',f=l?62:78,q=l?1:.62;this.tone('sine',f*1.9,t,.2,.85*q,f*.62);this.tone('triangle',f*2.6,t,.09,.3*q,f);this.hiss(t,.07,.13*q,260,'lowpass');if(l){const at=t;setTimeout(()=>this.beatT=at,Math.max(0,(t-ac.currentTime)*1000))}}
   if(M.heart&&i==0){for(const[q,w]of[[0,.075],[1,.05],[6,.03]])this.tone('sawtooth',hz(r+q),t,d*17,w,0,this.bus,190);if(bar%2==0){this.tone('sine',hz(r+48+(bar?1:0)),t,d*30,.02,hz(r+49.5));this.tone('sine',hz(r+49),t,d*30,.016,hz(r+48.6))}
    this.hiss(t+d*2,d*5,.022,700,'bandpass',this.bus,1.4);this.hiss(t+d*9,d*6,.034,480,'bandpass',this.bus,1.2)}
   if(on(M.k)){this.tone('sine',135,t,.24,.34*v,38);this.tone('triangle',70,t,.1,.12*v,40)}
   if(on(M.s)){this.hiss(t,.15,.12*v,1500);this.tone('triangle',190,t,.1,.09*v,110)}
   if(on(M.h))this.hiss(t,.04,i%4?.022*v:.036*v,7000);
   if(on(M.b)){const c=M.b[i],n=r-(r>47?12:0)+(c=='8'?12:c=='5'?7:0),heavy=M.w[0]=='sawtooth';this.tone(M.w[0],hz(n),t,heavy?d*1.9:d*5,(heavy?.13:.15)*v,0,this.bus,heavy?520:0);if(heavy)this.tone('sine',hz(n-(n>40?12:0)),t,d*1.8,.13*v)}
   const mj=(i+tn*4)%16;if(M.m&&M.m[mj]!='.'){const sc=mi?[0,2,3,5,7,8,10,12]:[0,2,4,5,7,9,11,12];this.tone(M.w[1],hz(r+(r<48?24:12)+sc[(+M.m[mj]+(tn>1&&!(i%8)?2:0))%8]),t,d*(M.bpm<80?6:2.6),(/saw|squ/.test(M.w[1])?.022:.05)*v,0,this.bus,2400)}
   if(i==0&&(M.bpm<115||M.pad))for(const q of[0,mi?3:4,7])this.tone('triangle',hz(r+(r<48?12:0)+q),t,d*15,(M.pad?.03:.016)*v);
   this.step++;this.next+=d}},
 // ---------- the background of a place ----------
 // a sound that swells and dies away again: wind, waves, a train going by
 swell(t,l,v,f,type='bandpass',q=1,to){const s=this.ac.createBufferSource(),b=this.ac.createBiquadFilter(),a=this.ac.createGain();s.buffer=this.noise;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.linearRampToValueAtTime(to,t+l*.6);b.Q.value=q;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+l*.4);a.gain.linearRampToValueAtTime(.0001,t+l);s.connect(b).connect(a).connect(this.out);s.start(t,Math.random());s.stop(t+l+.05)},
 amb(k,v=1){const t=this.ac.currentTime+.02,R=Math.random,o=this.out,n=(w,f,at,l,a,to,cut)=>this.tone(w,f,t+at,l,a*v,to,o,cut),h=(at,l,a,f,ty='bandpass',q=1)=>this.hiss(t+at,l,a*v,f,ty,o,q),each=(m,g,f)=>{for(let i=0;i<m;i++)f(i*g*(.85+R()*.3),i)};
  switch(k){
  case'bird':{const f=2100+R()*1500;return each(2+R()*4|0,.14,(a,i)=>n('sine',f*(1+i%2*.18),a,.09,.022,f*(1.25+R()*.3)))}
  case'gull':return each(2+R()*3|0,.34,a=>n('sawtooth',1150,a,.26,.012,720,1900));
  case'crow':return each(2+R()*2|0,.32,a=>{n('sawtooth',620,a,.2,.03,430,1500);h(a,.16,.02,1300)});
  case'owl':n('sine',360,0,.3,.05,330);return n('sine',345,.5,.55,.055,300);
  case'cricket':return each(6,.07,a=>n('sine',4300,a,.04,.008));
  case'bug':{const f=3300+R()*1500;return each(16,.045,(a,i)=>n('triangle',f,a,.035,.004+.006*Math.sin(i/16*3.14)))}
  case'frog':{const f=130+R()*90;return each(3+R()*3|0,.17,a=>{n('sawtooth',f,a,.1,.05,f*1.5,700)})}
  case'monkey':{const f=520+R()*200;return each(5+R()*4|0,.13,(a,i)=>n('triangle',f*(1+i*.07),a,.11,.03,f*(1.35+i*.07)))}
  case'dog':return each(2+R()*2|0,.24,a=>{n('sawtooth',330,a,.13,.04,170,900);h(a,.08,.02,800)});
  case'wolf':return n('triangle',290,0,2.3,.05,440);
  case'kids':return each(4,.16,(a,i)=>n('triangle',620+R()*260,a,.12,.02,540+R()*200));
  case'rat':return each(3,.08,a=>n('sine',3100+R()*700,a,.05,.012,2500));
  case'bell':for(const[m,l,a]of[[1,3.2,.07],[2.4,2.2,.028],[2.98,1.4,.02],[.5,3.4,.05]])n('sine',196*m,0,l,a);return;
  case'hammer':return each(3,.42,a=>{n('triangle',1650,a,.2,.03,1500);n('square',2400,a,.05,.008);h(a,.04,.04,3500,'highpass')});
  case'clink':return each(2,.12,a=>n('triangle',2300+R()*1400,a,.16,.014));
  case'chain':return each(6,.07,a=>{n('square',1500+R()*1600,a,.04,.007);h(a,.03,.02,4200,'highpass')});
  case'boots':return each(6,.36,a=>{n('sine',92,a,.08,.07,48);h(a,.05,.03,700,'lowpass')});
  case'thud':n('sine',110,0,.14,.12,46);return h(0,.07,.05,800,'lowpass');
  case'drum':return each(4,.3,(a,i)=>n('sine',i==3?88:70,a,.34,.12,38));
  case'horn':n('sawtooth',146,0,1.1,.045,150,620);n('sawtooth',219,.05,1.1,.03,222,700);return n('sawtooth',220,1.15,1.5,.04,218,700);
  case'clap':return each(14,.05,a=>h(a+R()*.05,.03,.03,1700+R()*900));
  case'flag':return each(4,.11,a=>h(a,.09,.028,520+R()*300));
  case'page':return h(0,.22,.03,3600,'highpass');
  case'drip':{const f=900+R()*900;n('sine',f,0,.07,.05,f*1.9);return n('sine',f*.98,.16,.06,.018,f*1.8)}
  case'creak':{const f=150+R()*90;return n('sawtooth',f,0,.7,.028,f*1.5,900)}
  case'stone':each(7,.07,a=>h(a,.1,.05,320+R()*260,'lowpass'));return n('sine',52,0,.8,.09,34);
  case'crackle':return each(5,.09,a=>h(a,.02,.05,2400+R()*2600,'highpass'));
  case'steam':return h(0,.9,.035,5200,'highpass');
  case'gear':return each(6,.13,(a,i)=>n('square',i%2?820:640,a,.02,.012));
  case'thunder':this.swell(t,2.6,.3*v,120,'lowpass',.7,70);return n('sine',46,.2,2,.16,26);
  case'wind':return this.swell(t,3.4,.05*v,420,'bandpass',2.2,760);
  case'wave':return this.swell(t,3.6,.085*v,520,'lowpass',.6,900);
  case'train':each(10,.17,(a,i)=>h(a,.08,.012+.02*Math.sin(i/10*3.14),700));n('triangle',392,.4,1.2,.02,388);return n('triangle',494,.4,1.2,.016,490);
  case'murmur':return each(5,.2,a=>n('sawtooth',115+R()*110,a,.16,.02,100+R()*90,650));
  case'whisper':return each(5,.16,a=>h(a,.12,.02,2300+R()*1600,'bandpass',3));
  case'moan':return n('sawtooth',150+R()*50,0,1.7,.024,105,480);
  case'spore':return each(5,.12,(a,i)=>n('sine',[523,659,784,988,1175][i]*(R()<.5?1:.75),a,.8,.02));
  case'whoosh':this.swell(t,2.2,.13*v,240,'bandpass',3.2,1900);return this.swell(t+.7,2,.08*v,1700,'bandpass',4,300)}},
 // voices and noises of a street fight
 // a cry from somewhere in a crowd: a low open vowel that swells and falls. Nothing above 900 Hz, and no hard edge at the start
 scream(v=1){const ac=this.ac,t=ac.currentTime,f=190+Math.random()*170,l=.9+Math.random()*.8,b=ac.createBiquadFilter(),q=ac.createBiquadFilter(),a=ac.createGain();b.type='bandpass';b.frequency.value=520+Math.random()*180;b.Q.value=.8;q.type='lowpass';q.frequency.value=900;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(.1*v,t+l*.35);a.gain.linearRampToValueAtTime(.0001,t+l);b.connect(q).connect(a).connect(this.out);for(const d of[1,1.012,.75]){const o=ac.createOscillator();o.type='triangle';o.frequency.setValueAtTime(f*d,t);o.frequency.linearRampToValueAtTime(f*d*1.16,t+l*.35);o.frequency.linearRampToValueAtTime(f*d*.8,t+l);o.connect(b);o.start(t);o.stop(t+l+.02)}},
 // water: a rush of it, and what falls back
 splash(v=1){const t=this.ac.currentTime;this.swell(t,.55,.16*v,420,'bandpass',.8,1100);this.hiss(t+.18,.4,.07*v,1500,'bandpass',this.out,.7);this.tone('sine',210,t,.22,.08*v,85,this.out)},
 zap(v=1){const t=this.ac.currentTime;for(let i=0;i<4;i++)this.hiss(t+i*.035+Math.random()*.02,.04,.07*v,2200,'bandpass',this.out,1.2);this.tone('sawtooth',150,t,.14,.05*v,70,this.out,900)},
 vine(v=1){const t=this.ac.currentTime;for(let i=0;i<4;i++)this.tone('triangle',150+Math.random()*110,t+i*.05,.09,.05*v,90,this.out);this.hiss(t,.3,.05*v,700,'bandpass',this.out,1)},
 shout(v=1){const t=this.ac.currentTime,f=130+Math.random()*110;for(let i=0;i<1+Math.random()*3;i++){this.tone('sawtooth',f*(1.1+Math.random()*.3),t+i*.17,.16,.07*v,f*.8,this.out,1300);this.hiss(t+i*.17,.12,.03*v,900,'bandpass',this.out,1.2)}},
 clang(v=1){const t=this.ac.currentTime,f=1500+Math.random()*1400;this.tone('square',f,t,.13,.02*v,f*.8,this.out);this.tone('triangle',f*1.51,t,.26,.03*v,0,this.out);this.hiss(t,.05,.05*v,4000,'highpass',this.out)},
 blast(v=1){const t=this.ac.currentTime;this.tone('sine',95,t,1.1,.5*v,24,this.out);this.hiss(t,1.3,.32*v,420,'lowpass',this.out);this.hiss(t+.08,.6,.1*v,1600,'bandpass',this.out)},
 thump_(v=1){const t=this.ac.currentTime;this.tone('sine',120,t,.12,.12*v,50,this.out);this.hiss(t,.05,.06*v,900,'lowpass',this.out)},
 stab(){const t=this.ac.currentTime;this.hiss(t,.09,.25,900,'lowpass',this.out);this.hiss(t+.03,.22,.16,2600,'bandpass',this.out);this.tone('sine',170,t,.2,.25,50,this.out)}
};
