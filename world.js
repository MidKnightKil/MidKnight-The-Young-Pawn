// The places. Each map is built from code when its chapter starts.
let MW=64,MH=46,solid,bg,B,lamps=[],objs=[],chimneys=[],waters=[],mapName='';
const block=(x,y,w,h,v=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<MW&&j<MH)solid[j*MW+i]=v};
const setSolid=block; // game.js has a block() of its own, for armor
const F=(c,x,y,w,h)=>{B.fillStyle=c;B.fillRect(x,y,w,h)};
const TECHS={mesa:1,taipan:0,hilltown:0};
function size(w,h){MW=w;MH=h;solid=new Uint8Array(w*h);lamps=[];objs=[];chimneys=[];waters=[];gears=[];built=[];mapHurt=0;cityN=0;lampN=0;bg=mkc(w*T,h*T);B=bg.getContext('2d');seed=7}
let built=[],mapHurt=0; // buildings on this map, and whether it has been damaged
function loadMap(n,fresh){if(n!=mapName||fresh&&mapHurt){TECH=TECHS[n]??2;TECH_THATCH=n=='hilltown';COAST=n=='mesa';MAPS[n]();mapName=n}}
const houses=[
 [0,0,9,4,'a'],[9,0,8,4,'b'],[17,0,9,4,'c'],[26,0,10,4,'a'],[36,0,9,4,'b'],[45,0,10,4,'d'],[55,0,9,4,'d'],
 [0,7,8,5,'cut'],[0,13,8,5,'b'],[0,19,8,5,'a'],[0,25,8,3,'c'],
 [15,7,6,5,'dye'],[22,7,6,5,'c'],[30,7,6,5,'mill'],[37,7,7,5,'b'],
 [15,24,6,4,'a'],[22,24,6,4,'c'],[31,24,6,4,'b'],[38,24,5,4,'a'],
 [45,7,5,9,'d'],[45,21,5,7,'d'],[55,6,8,6,'d'],[55,13,8,7,'seal'],[55,21,8,7,'dock'],
 [0,35,4,5,'b'],[5,35,7,5,'lynn'],[13,35,6,5,'c'],[46,35,8,6,'a'],[55,35,9,6,'b'],
 [0,43,14,3,'a'],[14,43,14,3,'c'],[28,43,18,3,'b'],[46,43,18,3,'a']];
// ---------- buildings: timber and stone, fitted with brass and eternium ----------
// roof, roof shade, plaster, timber. d is the iron-and-brick of the workshops.
const PAL={a:['#7b4250','#5e2f3f','#cdb596','#4a2c26'],b:['#4d5a7c','#384260','#b9b3aa','#33303c'],c:['#8a5638','#663c28','#d2b083','#4b2f20'],d:['#3f3d4c','#2c2a38','#6d5a55','#2a2430']};
let TECH=2,cityN=0,gears=[]; // TECH 2 Maddox, 1 the other cities, 0 places with next to no eternium
const BR=['#6e4a1e','#b07c34','#e2b35c'];
const E_=['o','b'],EL={o:['#ffb04a','#fff0b8','#c9601c'],b:['#8fdcff','#eafcff','#2f7fc0']};
function pipe(x,y,w,h){F('#22161a',x-1,y-1,w+2,h+2);F(BR[1],x,y,w,h);if(w>h){F(BR[2],x,y,w,1);F(BR[0],x,y+h-1,w,1);for(let i=6;i<w-3;i+=22)F(BR[2],x+i,y-1,3,h+2)}else{F(BR[2],x,y,1,h);F(BR[0],x+w-1,y,1,h);for(let i=4;i<h-3;i+=14)F(BR[2],x-1,y+i,w+2,2)}}
function cell(x,y,c){const e=EL[c];F('#22161a',x-1,y-1,12,17);F(BR[1],x,y,10,3);F(BR[2],x,y,10,1);F(BR[1],x,y+12,10,3);F(e[2],x+1,y+3,8,9);F(e[0],x+2,y+3,6,9);F(e[1],x+3,y+4,2,7);F(BR[0],x+5,y+3,1,9);lamps.push({x:x+5,y:y+7,r:24,c})}
function gauge(x,y){F('#22161a',x,y,7,7);F(BR[2],x+1,y+1,5,5);F('#f3e6cc',x+2,y+2,3,3);F('#a81620',x+3,y+2,1,2)}
function house([x,y,w,h,k]){if(COAST)return coastHouse([x,y,w,h]);
 const kk=PAL[k]?k:{cut:'b',dye:'a',mill:'c',seal:'d',dock:'d',lynn:'c'}[k],P=PAL[kk],X=x*T,Y=y*T,Wd=w*T,H=h*T,fh=30,rh=H-fh,ind=kk=='d',ec=TECH?E_[cityN++%5<3?0:1]:'o',tech=TECH>1||TECH&&cityN%3==0;
 block(x,y,w,h);built.push([x,y,w,h,P]);
 // roof: overlapping tiles, or thatch in the hill towns
 F(P[0],X,Y,Wd,rh);
 if(TECH==0&&k!='d'&&TECH_THATCH){F('#a88a4c',X,Y,Wd,rh);for(let i=0;i<Wd*rh/22;i++)F(pick(['#c2a460','#8c7038','#b5964f','#7a6130']),X+rnd()*(Wd-3)|0,Y+rnd()*(rh-5)|0,1,5);for(let j=11;j<rh;j+=12)F('#6e5628',X,Y+j,Wd,1)}
 else if(ind){for(let i=0;i<Wd;i+=10){F(P[1],X+i,Y,2,rh);F(dark(P[0],1.3),X+i+2,Y,1,rh);for(let j=4;j<rh;j+=12)F('#8a8698',X+i+5,Y+j,1,1)}for(let j=15;j<rh;j+=16)F(P[1],X,Y+j,Wd,1)}
 else for(let j=0;j<rh;j+=6)for(let i=-(j/6%2)*4;i<Wd;i+=8){const a=Math.max(0,i),q=Math.min(8,Wd-a,i+8);if(q<1)continue;F(rnd()<.16?dark(P[0],1.16):P[0],X+a,Y+j,q,5);F(P[1],X+a,Y+j+4,q,1);F(P[1],X+a,Y+j,1,5);if(q>5)F(P[0],X+a+3,Y+j+4,2,1)}
 F(dark(P[0],1.35),X,Y,Wd,2);F('#120c1c55',X+Wd-5,Y,5,rh);F(P[3],X,Y,3,rh);F(P[3],X+Wd-3,Y,3,rh);F('#120c1c',X,Y+rh-1,Wd,2);
 // gabled dormers with a lit window
 const gable=(cx,b)=>{for(let i=0;i<13;i++){F('#1d1420',cx-i-2,b-24+i,i*2+4,1);F(i<11?P[1]:P[3],cx-i-1,b-24+i,i*2+2,1)}for(let i=3;i<13;i++)F(P[2],cx-i+2,b-24+i+1,i*2-4,1);F(P[2],cx-10,b-12,20,11);F(P[3],cx-11,b-12,2,11);F(P[3],cx+9,b-12,2,11);F(P[3],cx-10,b-1,20,1);F('#22161a',cx-5,b-14,10,11);F(EL[ec][0],cx-4,b-13,8,9);F(EL[ec][1],cx-3,b-12,2,3);F('#22161a',cx,b-13,1,9);F('#22161a',cx-4,b-9,8,1);lamps.push({x:cx,y:b-9,r:20,c:ec})};
 if(!ind&&rh>=34&&TECH){const m=X+Wd/2|0;if(Wd>=128){gable(m-34,Y+rh-2);if(rh>=44||!tech)gable(m+26,Y+rh-2)}else gable(m-12,Y+rh-2)}
 // front: stone footing, plaster and dark timbers
 const fy=Y+rh+1;F(P[2],X,fy,Wd,fh-1);
 if(ind){for(let j=0;j<fh-2;j+=5)for(let i=(j/5%2)*5;i<Wd;i+=10){F(dark(P[2],.72),X+i,fy+j+4,10,1);F(dark(P[2],.72),X+i,fy+j,1,4)}F('#4a4656',X,fy+1,Wd,4);for(let i=4;i<Wd;i+=8)F('#9a94a6',X+i,fy+2,1,1)}
 else{for(let i=0;i<Wd/5;i++)F(dark(P[2],.9),X+rnd()*(Wd-4)|0,fy+5+rnd()*14|0,3,1);
  F('#6f6874',X,fy+21,Wd,8);for(let i=0;i<Wd;i+=9){F('#544d5c',X+i,fy+21,1,8);F('#8a8290',X+i+2,fy+22,5,1)}F('#544d5c',X,fy+25,Wd,1);
  F(P[3],X,fy+1,Wd,3);F(P[3],X,fy+19,Wd,2);F(P[3],X,fy,3,21);F(P[3],X+Wd-3,fy,3,21)}
 F('#120c1c55',X,fy,Wd,4);F('#120c1c33',X+Wd-6,fy,6,fh-1);F('#2a1e30',X,Y+H-2,Wd,2);
 const door=(i,c='#5a3626')=>{F('#1d1420',i-2,fy+9,16,20);F('#8a8290',i-2,fy+9,2,20);F('#8a8290',i+12,fy+9,2,20);F('#8a8290',i,fy+7,12,3);F('#1d1420',i,fy+10,12,19);F(c,i+1,fy+11,10,18);F('#00000044',i+4,fy+11,1,18);F('#00000044',i+7,fy+11,1,18);F('#2b2630',i+1,fy+14,10,2);F('#2b2630',i+1,fy+23,10,2);F(BR[2],i+9,fy+19,1,2);if(TECH){F(BR[1],i+15,fy+10,4,2);F(EL[ec][0],i+16,fy+12,2,4);F(EL[ec][1],i+16,fy+12,1,2);lamps.push({x:i+17,y:fy+14,r:16,c:ec})}};
 const win=(i,lit=1)=>{const e=EL[ec];F(P[3],i-2,fy+5,14,15);F('#1d1420',i-1,fy+6,12,13);if(lit){F(e[2],i,fy+7,10,11);F(e[0],i,fy+8,10,9);F(e[1],i+2,fy+9,3,3)}else F('#3a3148',i,fy+7,10,11);for(let q=0;q<10;q+=3)F('#2a1e30aa',i+q,fy+7,1,11);for(let q=2;q<11;q+=4)F('#2a1e30aa',i,fy+7+q,10,1);F('#1d1420',i,fy+7,2,1);F('#1d1420',i+8,fy+7,2,1);if(lit)lamps.push({x:i+5,y:fy+15,r:26,c:TECH?ec:'w'})};
 const brace=(i,f)=>{for(let q=0;q<14;q++)F(P[3],i+(f?q>>1:7-(q>>1)),fy+4+q,2,1)};
 if(k=='seal'||k=='dock'){for(let i=0;i<3;i++){const q=X+10+i*40;F('#211b29',q-1,fy+4,32,fh-5);for(let j=0;j<4;j++)F(k=='seal'?'#4d4658':'#5b4a44',q,fy+5+j*6,30,5);F(BR[1],q-1,fy+3,32,2)}
  if(k=='seal'){F('#8f8a99',X+44,fy+14,42,2);F('#8f8a99',X+60,fy+5,2,22);F('#f3e3c8',X+66,fy+9,10,12);F('#c42b3c',X+68,fy+16,6,3);B.fillStyle='#14101a88';B.beginPath();B.arc(X+30,Y+H,20,Math.PI,0);B.fill()}}
 else if(ind){for(let i=8;i<Wd-12;i+=26){F('#2a1e30',i+X,fy+7,16,14);F(BR[0],i+X,fy+6,16,1);if(rnd()<.55){F(EL[ec][2],X+i+1,fy+8,14,12);F(EL[ec][0],X+i+1,fy+11,14,8);for(let j=4;j<14;j+=4)F('#2a1e30',X+i+j,fy+8,1,12);lamps.push({x:X+i+8,y:fy+14,r:26,c:ec})}else for(let j=0;j<4;j++)F('#574b4a',X+i+1,fy+8+j*3,14,2)}if(x==55&&y==6)chimneys.push({x:X+90,y:Y+12})}
 else{const n=Math.floor(Wd/26),off=(Wd-n*26)/2;for(let i=0;i<n;i++){const q=X+off+i*26+7;if(i){F(P[3],q-9|0,fy,2,21)}i==(n>>1)?door(q,k=='lynn'?'#8c5a34':undefined):win(q,rnd()<.75)}if(off>5){brace(X+3,1);brace(X+Wd-12,0)}}
 if(k=='lynn'){F('#e4d4b4',X+8,fy+4,24,24);F('#c9b48c',X+8,fy+11,24,1);F('#c9b48c',X+8,fy+18,24,1);F('#c9b48c',X+19,fy+4,1,24);F('#8a6b4a',X+9,fy+6,1,1);F('#8a6b4a',X+30,fy+25,1,1)}
 if(k=='cut'){F('#7fd8ff',X+12,fy+12,3,5);F('#c9f0ff',X+18,fy+10,3,7);lamps.push({x:X+16,y:fy+16,r:30,c:'b'})}
 // brass, gears and an eternium cell on the roof
 if(tech&&rh>30){const s=cityN%2,cx=s?X+9:X+Wd-20;cell(cx,Y+8,ec);pipe(cx+3,Y+25,4,rh-14);if(rh>=44)pipe(s?cx+12:X+Math.max(6,Wd-62),Y+12,Math.min(38,Wd-36),4);gauge(cx+1,fy+13)}
 if(tech&&(ind||cityN%2)&&Wd>70){const gx=X+(cityN%4>1?Wd*.3:Wd*.68)|0;gears.push({x:gx,y:Y+rh-3,r:10,s:.5},{x:gx+15,y:Y+rh-9,r:7,s:-.72})}
 if(k!='seal'&&k!='dock'&&k!='d'||k=='a'){const cx=X+Wd-(tech&&!(cityN%2)?38:20),cy=Y+3;F('#22161a',cx-1,cy-1,12,16);F('#8a5a4c',cx,cy,10,14);for(let j=3;j<14;j+=4)F('#6a4238',cx,cy+j,10,1);F(TECH?BR[1]:'#77707e',cx-1,cy,12,3);F('#1a1226',cx+2,cy+1,6,1);if(rnd()<.6||k=='mill')chimneys.push({x:cx+5,y:cy})}
}
let TECH_THATCH=0,COAST=0;
// Mesa, on the coast: whitewashed walls, flat roofs you can sit out on, clay tiles, blue shutters and striped awnings
const SEA=[['#eadfc8','#cdbf9f'],['#e4c9a0','#c2a274'],['#e2b7a0','#bd8f78'],['#d8e0da','#b2beb8'],['#f2ead8','#d2c8b0']],TEAL=['#2f8a94','#3a6fae','#2f7a5a','#b0503a'];
function coastHouse([x,y,w,h]){const X=x*T,Y=y*T,Wd=w*T,H=h*T,fh=30,rh=H-fh,[c,s]=pick(SEA),tl=pick(TEAL),n=cityN++,tiled=n%3==1,fy=Y+rh;block(x,y,w,h);built.push([x,y,w,h,[tiled?'#b5583a':c,s,c,'#7a5a3c']]);
 F(s,X,Y,Wd,rh);
 if(tiled){for(let j=0;j<rh;j+=5)for(let i=0;i<Wd;i+=6){F(rnd()<.2?'#d07a50':'#b9603e',X+i,Y+j,5,4);F('#7e3a26',X+i,Y+j+4,6,1);F('#d98a5e',X+i+1,Y+j,1,3)}F('#8e4630',X,Y,Wd,2);F('#e0a07a',X,Y+rh/2|0,Wd,2)}
 else{ // a roof terrace behind a low wall
  F(c,X,Y,Wd,rh);F(s,X+5,Y+6,Wd-10,rh-10);for(let i=0;i<Wd*rh/160;i++)F(dark(s,.93),X+6+rnd()*(Wd-14)|0,Y+7+rnd()*Math.max(1,rh-14)|0,4,1);F(dark(s,.7),X+5,Y+6,Wd-10,3);F(dark(s,.8),X+5,Y+6,2,rh-10);F(dark(c,1.08),X,Y,Wd,2);
  if(rh>26){const q=X+12+rnd()*(Wd-60)|0;if(n%2){for(let i=0;i<30;i+=5)F(i%10?'#f2ead8':tl,q+i,Y+12,5,14);F('#6d4a32',q,Y+26,1,5);F('#6d4a32',q+29,Y+26,1,5)}else{F('#8d6444',q,Y+10,26,1);for(let i=2;i<24;i+=8)F(pick(['#e9dcc6','#c8485a','#5f86a8','#d9b06a']),q+i,Y+11,6,8)}
   for(const i of[Wd-20,Wd-31]){F('#9a4f34',X+i,Y+rh-15,7,6);F('#4f8a4a',X+i-1,Y+rh-20,9,6);F('#7ab85c',X+i+1,Y+rh-21,3,3)}}
  if(n%5==0&&Wd>100&&rh>40){const q=X+Wd*.62|0,m=Y+20;for(let j=0;j<17;j++){const u=Math.sqrt(17*17-(17-j)**2);F('#2f8a94',q-u|0,m+j,u*2|0,1);F('#7fd0d0',q-u*.6|0,m+j,Math.max(1,u*.35)|0,1)}F(c,q-17,m+17,35,6);F('#e8bd4a',q-1,m-6,2,7)}}
 F('#120c1c55',X+Wd-4,Y,4,rh);F(dark(s,.7),X,fy-1,Wd,2);
 // the front: limewash, a cobalt band at the foot, arched door, shutters
 F(c,X,fy+1,Wd,fh-1);for(let i=0;i<Wd/6;i++)F(dark(c,.94),X+rnd()*(Wd-5)|0,fy+4+rnd()*18|0,4,1);F(tl,X,fy+24,Wd,5);F(dark(tl,.7),X,fy+28,Wd,1);for(let i=3;i<Wd-3;i+=9)F('#7a5a3c',X+i,fy+2,3,3);F('#120c1c33',X,fy+1,Wd,3);F('#120c1c33',X+Wd-5,fy,5,fh-1);
 const N=Math.floor(Wd/26),off=(Wd-N*26)/2;for(let i=0;i<N;i++){const q=X+off+i*26+7|0;if(i==(N>>1)){for(let j=0;j<5;j++)F('#7a4a30',q+4-j,fy+7+j,4+j*2,1);F('#7a4a30',q-1,fy+12,14,17);F(tl,q+1,fy+12,10,17);F(dark(tl,.7),q+6,fy+10,1,19);F('#e8bd4a',q+8,fy+20,1,2);for(let j=0;j<22;j+=4)F(j%8?'#f2ead8':pick(['#c8485a','#d99a3a','#3f7f96']),q-5+j,fy+3,4,5);lamps.push({x:q+16,y:fy+12,r:20,c:'w'})}
  else{const lit=rnd()<.7;F(tl,q-4,fy+7,4,13);F(tl,q+10,fy+7,4,13);F(dark(tl,.7),q-4,fy+11,4,1);F(dark(tl,.7),q+10,fy+11,4,1);F('#4a3424',q,fy+6,10,14);F(lit?'#ffcf7a':'#3a3148',q+1,fy+8,8,11);F('#4a3424',q+5,fy+7,1,12);F('#4a3424',q+1,fy+13,8,1);F('#9a4f34',q-1,fy+20,12,3);F('#c8485a',q,fy+18,2,2);F('#7ab85c',q+3,fy+18,3,2);F('#f0c030',q+7,fy+18,2,2);if(lit)lamps.push({x:q+5,y:fy+15,r:26,c:'w'})}}}
// a grate over the eternium conduit, humming under the street
function grate(x,y,c='b'){const X=x*T|0,Y=y*T|0,e=EL[c];F('#1c1420',X-1,Y-1,20,12);F(BR[0],X,Y,18,10);F('#241a30',X+1,Y+1,16,8);for(let i=0;i<5;i++){F(e[0],X+3+i*3,Y+2,1,6);F(e[1],X+3+i*3,Y+3,1,2)}lamps.push({x:X+9,y:Y+5,r:24,c})}
function maddox(before){ // before: the prologue's market day, with Elara's stand still on the corner
 size(64,46);
 // cobbles
 F('#6a5a6e',0,0,MW*T,MH*T);
 for(let y=0;y<MH*T;y+=5)for(let x=-(y/5%2)*4;x<MW*T;x+=8){F(pick(['#76657a','#7d6b7e','#6f5f74','#82707f','#74637a']),x,y,7,4);if(rnd()<.3)F('#927f8c',x+1,y,4,1)}
 const pave=(x,y,w,h)=>{for(let j=0;j<h*2;j++)for(let i=0;i<w;i++){const o=(j%2)*8;F(pick(['#9a8480','#a38c85','#927d7c']),x*T+i*T+o,y*T+j*8,15,7)}};
 pave(16,14,27,8);pave(21,35,23,7);
 // eternium conduits glow through grates
 for(const[x,y]of[[11,9],[11,20],[30,13],[52,10],[52,24],[24,33],[38,28],[8,33]])grate(x,y,(x+y)%3?'b':'o');
 // canal
 F('#3a2c42',0,30*T-3,MW*T,3*T+6);F('#253a58',0,30*T+4,MW*T,3*T-8);F('#16243c',0,30*T+4,MW*T,5);block(0,30,MW,3);
 for(const bx of[10,47]){F('#1a1226',bx*T-3,30*T-5,54,3*T+10);F('#8d6a4c',bx*T,30*T-5,48,3*T+10);for(let j=0;j<10;j++)F('#6d4e3a',bx*T,30*T-5+j*6,48,1);F('#b08a62',bx*T-3,30*T-7,3,3*T+12);F('#b08a62',bx*T+48,30*T-7,3,3*T+12);block(bx,30,3,3,0)}
 houses.forEach(house);
 // rail platform
 F('#3a2f40',0,4*T,9*T,10);F('#b8a28c',0,4*T+4,9*T,1);F('#b8a28c',0,4*T+8,9*T,1);for(let i=0;i<18;i++)F('#5c4636',i*8+2,4*T+3,3,8);
 // laundry shadows, puddles
 for(const[x,y,w]of[[12,16,20],[33,28,26],[20,5,22],[51,21,24],[17,33,24],[41,40,20],[52,12,18]]){F('#4a5a80',x*T,y*T+3,w,5);F('#4a5a80',x*T+3,y*T+1,w-7,9);F('#a99fc0',x*T+5,y*T+3,6,1)}
 // scorched corner where the bread cart stood
 if(!before){B.fillStyle='#2a1c2caa';B.beginPath();B.moveTo(16.5*T,12*T);B.lineTo(15*T,14.6*T);B.lineTo(18.6*T,14.9*T);B.fill()}
 // street wounds from the ambush
 if(!before)F('#b7a6a6',51*T,16*T,30,12);F('#968488',51*T+6,16*T,1,12);F('#968488',51*T+16,16*T,1,12);
 block(63,0,1,MH);block(0,4,9,1);

 stall(19,17,'#c8485a','#f3e3c8',['#d8462e','#e8a23a','#d8462e','#7aa348','#e8a23a','#c0392b','#e8a23a']);
 stall(24,17,'#3f7f96','#f3e3c8',['#c99a5b','#b98548','#c99a5b','#c99a5b','#b98548','#c99a5b','#b98548']);
 stall(35,17,'#d99a3a','#f3e3c8',['#8b6aa8','#8b6aa8','#d8d0c0','#5f8f58','#5f8f58','#d8d0c0','#8b6aa8']);
 stall(20,21.9,'#5f8f58','#f3e3c8',['#b7674a','#b7674a','#d9b98c','#b7674a','#d9b98c','#b7674a','#d9b98c']);
 stall(36,34.7,'#4d6a9a','#c9d6e4',['#a8c0cc','#8aa6b8','#a8c0cc','#8aa6b8','#a8c0cc','#8aa6b8','#a8c0cc']);
 stall(26,29.6,'#c8485a','#f0c98a',['#d99a4a','#4a2c22','#d99a4a','#d99a4a','#4a2c22','#d99a4a','#d99a4a']);
 // iron post and notice board
 add(30,18.4,10,42,R=>{R('#120e18',3,0,4,40);R('#2f2938',4,0,1,40);R('#120e18',0,38,10,4);R('#4c4458',1,9,8,2);R('#4c4458',0,11,2,4);R('#4c4458',8,11,2,4)});
 add(31.4,18.4,26,30,R=>{R('#241824',2,8,2,22);R('#241824',22,8,2,22);R('#241824',0,0,26,20);R('#5d4a52',1,1,24,18);R('#efe2c6',3,3,6,9);R('#efe2c6',10,3,6,11);R('#efe2c6',17,3,6,8);for(const i of[3,10,17]){R('#7d6450',i+1,5,4,1);R('#7d6450',i+1,7,3,1);R('#c42b3c',i+1,9,4,2)}R('#bfe6f288',4,2,2,14)});
 // low wall at the square edge
 add(39.5,22,58,12,R=>{R('#241824',0,0,58,12);R('#b7a298',1,1,56,5);R('#7d6a70',1,6,56,5);for(let i=8;i<56;i+=10)R('#5d4d58',i,6,1,5)});
 // candles and dried flowers, on the wall behind the corner
 if(before)stall(15.4,14,'#e8a23a','#fff1d8',['#e8a23a','#e8a23a','#e8a23a','#c99a5b','#b98548','#c99a5b','#8a5a34']);else add(15.6,12.9,30,14,R=>{for(const[i,h]of[[2,5],[7,3],[11,6],[17,4],[21,3]]){R('#f6ead9',i,12-h,3,h);R('#d9c3a4',i-1,12,5,2);R('#ffb03a',i+1,10-h,1,2)}R('#4a7fd0',26,6,3,2);R('#c98a7a',25,1,2,4);R('#d9b06a',28,2,2,4);R('#8a7a50',26,8,2,5)},{soft:1});
 lamps.push({x:16.4*T,y:12.4*T,r:34,c:'w'});
 for(const[x,y]of[[14,6.9],[21.2,13],[43.3,16],[9.2,13],[13.3,24],[43.4,29.4],[14.2,34.4],[20.2,34.6],[44.3,38],[29.2,29.5],[4.2,34.4]])lamp(x,y);
 for(const[x,y]of[[50.2,6.8],[50.2,18.9],[53.9,29.4],[45,34.4]])lamp(x,y);
 for(const[x,y]of[[51,9],[53,12],[50,14],[53,15.9],[51,20],[53,22.9],[50,25],[54,26],[44,8],[44,9]])crate(x,y);
 for(const[x,y]of[[8,15],[8,16],[28.9,10],[21.3,9],[37,12.8],[53.2,17],[62,29],[19,37],[45,40]])barrel(x,y);
 // boats
 for(const[x,c]of[[18,'#a8553f'],[34,'#4f7a86'],[56,'#8d6a4c']])add(x,32.3,44,16,(R)=>{R('#1a1226',3,3,38,11);R('#1a1226',0,4,44,6);R(c,2,5,40,4);R(dark(c),4,9,36,4);R('#3a261f',5,4,34,2);R('#c9a878',18,3,3,5)},{soft:1});
 // washing lines
 for(const[x,y,w]of[[28,8.3,32],[8.2,18.6,96],[12.3,38,16]])add(x,y,w,26,R=>{R('#2a1e30',0,2,w,1);for(let i=2;i<w-8;i+=11)R(pick(['#e9dcc6','#b7606f','#5f86a8','#d9b06a']),i,3,8,8+Math.floor(rnd()*5))},{soft:1,high:1});
 // roof ladder
 add(24.4,28.05,12,30,R=>{R('#2a1e30',1,0,2,30);R('#2a1e30',9,0,2,30);for(let i=2;i<30;i+=5)R('#b08a62',1,i,10,2)},{soft:1});
}
// ---------- standing objects: [draw size, base y] ----------
function add(x,y,w,h,draw,o={}){const c=mkc(w,h);const g=c.getContext('2d');draw((col,a,b,d,e)=>{g.fillStyle=col;g.fillRect(a,b,d,e)},g);objs.push({x:x*T,y:y*T,c,...o});if(!o.soft)block(Math.floor(x+(o.in||0)),Math.floor(y-.01),o.bw||Math.max(1,Math.round(w/T)),1)}
function stall(x,y,c1,c2,goods){add(x,y,34,34,R=>{R('#3b2720',2,12,2,22);R('#3b2720',30,12,2,22);R('#6d4a32',1,20,32,10);R('#8d6444',1,20,32,3);R('#2a1a18',1,29,32,2);for(let i=0;i<8;i++)R(i%2?c1:c2,i*4+1,2,4,10);for(let i=0;i<8;i++)R(i%2?dark(c1):dark(c2),i*4+1,11,4,2);goods.forEach((g,i)=>R(g,4+i*4,17,3,4))});objs[objs.length-1].stall=[c1,c2]}
// An eternium lamp: iron post, brass cage, one crystal. It answers a nearby aura, and a dark one wakes at the wave of a hand.
let lampN=0;
function lamp(x,y,c){c=c=='w'?'o':c||E_[lampN++%3==1?0:1];const e=EL[c],pic=on=>{const v=mkc(12,38),q=v.getContext('2d'),R=(k,a,b,w,h)=>{q.fillStyle=k;q.fillRect(a,b,w,h)};
  R('#17111d',5,13,3,24);R('#4a4356',5,13,1,22);R('#17111d',3,34,7,4);R('#4a4356',4,34,5,1);R(BR[1],4,22,5,2);R(BR[2],4,22,5,1);
  R('#17111d',1,2,10,12);R(BR[1],3,0,6,3);R(BR[2],3,0,6,1);R(BR[1],2,12,8,2);R(BR[2],2,12,8,1);
  R(on?e[2]:'#2a2634',2,3,8,9);R(on?e[0]:'#4a4458',4,4,4,7);R(on?e[0]:'#4a4458',3,6,6,3);R(on?e[1]:'#6a6478',4,5,2,4);R(BR[1],2,3,1,9);R(BR[1],9,3,1,9);return v};
 const on=pic(1),off=pic(0),o={x:x*T-2,y:y*T,c:on};objs.push(o); // lamp posts are in nobody's way
 lamps.push({x:x*T+4,y:y*T-30,r:62,c,by:y*T,set(v){this.off=!v;o.c=v?on:off}})}
// brass pipes and gauges along the walls of the Tower
function plumb(x,y,w,c='o'){const X=x*T,Y=y*T|0,W_=w*T;pipe(X,Y,W_,3);pipe(X,Y+6,W_,2);for(let i=20;i<W_-10;i+=76){gauge(X+i,Y-2);if(i+30<W_)cell(X+i+26,Y-5,c)}}
// The loading doors of the warehouse, chained shut. Chapter 4 only: Rix takes them off the wall
function doorLeaf(i){const c=mkc(56,44),q=c.getContext('2d'),R=(k,x,y,w,h)=>{q.fillStyle=k;q.fillRect(x,y,w,h)};R('#17101a',0,0,56,44);for(let x=0;x<5;x++){R(x%2?'#6d4a32':'#7a5438',2+x*11,2,10,40);R('#8d6444',2+x*11,2,1,40);R('#4a3022',5+x*11,8+x*5%13,4,1);R('#4a3022',4+x*11,26+x*7%11,5,1)}for(const y of[6,32]){R('#2a2830',0,y,56,6);R('#6a6874',1,y+1,54,3);for(let x=4;x<54;x+=9)R('#b4b4c2',x,y+2,2,2)}const h=i?6:46;R('#17101a',h-1,17,7,11);R('#8b8b96',h,18,5,9);return c}
function wareDoor(){if(objs.some(o=>o.door))return;add(19.9,27,116,48,(R,g)=>{R('#17101a',0,0,116,48);R('#4a4356',1,1,114,3);g.drawImage(doorLeaf(0),2,4);g.drawImage(doorLeaf(1),58,4);for(let i=0;i<9;i++){R('#17101a',38+i*5,20+(i%2)*3,7,6);R(i%2?'#8b8b96':'#b4b4c2',39+i*5,21+(i%2)*3,5,4);R('#17101a',41+i*5,22+(i%2)*3,1,2)}R('#17101a',53,24,11,12);R('#c9973a',54,25,9,10);R('#17101a',57,28,3,4)},{soft:1});objs[objs.length-1].door=1;block(20,26,7,1)}
function crate(x,y){add(x,y,16,18,R=>{R('#241824',0,0,16,18);R('#9a6d44',1,1,14,8);R('#7a5234',1,9,14,8);R('#5b3b28',1,4,14,1);R('#5b3b28',7,9,1,8)})}
function barrel(x,y){add(x,y,12,16,R=>{R('#241824',0,1,12,15);R('#8a5c3a',1,2,10,13);R('#a87848',2,2,3,13);R('#45404f',0,5,12,2);R('#45404f',0,11,12,2);R('#5b3b28',2,1,8,2)})}

// ---------- building blocks ----------
// floors: [base, tones, tile w, tile h]
const FLOOR={
 slab:['#3d3846',['#4a4454','#4f4959','#463f50','#524b5c'],16,16],red:['#3d3846',['#7a2434','#812838','#742031'],16,16],
 iron:['#2a2c34',['#3f424c','#444752','#3b3e48'],16,8],cobble:['#5f5566',['#706478','#776a7f','#695d71'],8,5],
 town:['#6b5a50',['#85705f','#8c7766','#7d6959'],8,5],soot:['#3e3840',['#524a50','#584f55','#4b434a'],8,5],
 brick:['#2c2834',['#403a4a','#453f50','#3a3444'],12,6],wood:['#4a3226',['#6b4a34','#73503a','#624430'],32,5],
 sand:['#a98a60',['#b5966a','#b08f64','#bb9c70'],24,24],grass:['#33472f',['#3b5236','#37502f','#405a3a'],16,16],
 jungle:['#1f3a2a',['#25442f','#224030','#2b4c34'],16,16],moss:['#2e3a34',['#3a4840','#35443c','#404f44'],14,9],
 mud:['#40342e',['#4a3c34','#463830','#514238'],18,18],cave:['#2c2a3e',['#3a3752','#353350','#403c5a'],14,10],hill:['#4a5644',['#54614c','#4f5c48','#5a6852'],16,16]};
const NAT=['sand','grass','jungle','mud','hill'];
function floor(k,x,y,w,h){const[f,t,a,b]=FLOOR[k];x*=T;y*=T;w*=T;h*=T;B.save();B.beginPath();B.rect(x,y,w,h);B.clip();F(f,x,y,w,h);
 if(NAT.includes(k)){for(let i=0;i<w*h/90;i++){const p=x+rnd()*w|0,q=y+rnd()*h|0;F(pick(t),p,q,4+rnd()*10|0,2+rnd()*3|0)}
  if(k!='sand'&&k!='mud')for(let i=0;i<w*h/260;i++){const p=x+rnd()*w|0,q=y+rnd()*h|0,c=dark(t[2],1.3);F(c,p,q,1,3);F(c,p+2,q-1,1,4);F(c,p+4,q+1,1,2)}
  else for(let i=0;i<w*h/500;i++)F(dark(f,.8),x+rnd()*w|0,y+rnd()*h|0,3,1)}
 else for(let j=0;j<h;j+=b)for(let i=-(j/b%2)*(a>>1);i<w;i+=a){F(pick(t),x+i,y+j,a-1,b-1);if(rnd()<.08)F(dark(pick(t),1.2),x+i+1,y+j,a-4,1)}
 B.restore()}
const WALL={stone:['#17131f','#5b5266','#443d50','#6f6579'],iron:['#111319','#454956','#343844','#5d6272'],brick:['#141019','#54434a','#40333a','#6a565c'],rock:['#14171a','#4d5350','#3a403f','#626a64'],
 cave:['#0d0c18','#3b3858','#2c2a44','#54507a'],earth:['#1c1812','#6a5c48','#52463a','#7f705a'],leaf:['#0f2018','#28533a','#1d3d2c','#36694a']};
// rooms cut out of solid wall: [x,y,w,h,floor?]
function rooms(w,h,wall,fl,list){size(w,h);const[c,f,l,t]=WALL[wall];F(c,0,0,w*T,h*T);block(0,0,w,h);
 for(const[x,y,a,b,k]of list){block(x,y,a,b,0);floor(k||fl,x,y,a,b)}
 const open=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&!solid[y*w+x];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!open(x,y)){const X=x*T,Y=y*T;
  if(open(x,y+1)||(open(x,y+2)&&!open(x,y+1))){const low=open(x,y+1);F(f,X,Y,T,T);
   if(wall=='rock'||wall=='cave'||wall=='leaf'||wall=='earth'){for(let i=0;i<5;i++)F(rnd()<.5?l:t,X+rnd()*12|0,Y+rnd()*14|0,3+rnd()*4|0,2+rnd()*2|0)}
   else for(let j=0;j<16;j+=8){F(l,X,Y+j+7,T,1);F(l,X+(j/8+x)%2*8,Y+j,1,7)}
   if(low)F('#00000055',X,Y+13,T,3);else F(t,X,Y,T,2)}
  else if(rnd()<.1)F(dark(l,.7),X+rnd()*10|0,Y+rnd()*12|0,4,2);
  if(open(x+1,y)&&!open(x,y+1))F(l,X+13,Y,3,T);if(open(x-1,y)&&!open(x,y+1))F(l,X,Y,3,T);if(open(x,y-1))F(l,X,Y,T,2)}
 else if(!open(x,y-1))F('#00000044',x*T,y*T,T,5)}
function land(w,h,fl,edge){size(w,h);floor(fl,0,0,w,h);block(0,0,w,1);block(0,h-1,w,1);block(0,0,1,h);block(w-1,0,1,h)}
function river(x,y,w,h){F('#1f2e44',x*T-3,y*T-3,w*T+6,h*T+6);F('#253a58',x*T,y*T,w*T,h*T);F('#16243c',x*T,y*T,w*T,4);block(x,y,w,h);waters.push([x*T,y*T,w*T,h*T])}
function bridge(x,y,w,h){F('#1a1226',x*T-2,y*T-4,w*T+4,h*T+8);F('#8d6a4c',x*T,y*T-4,w*T,h*T+8);if(w>h)for(let i=0;i<w*T;i+=6)F('#6d4e3a',x*T+i,y*T-4,1,h*T+8);else for(let i=0;i<h*T+8;i+=6)F('#6d4e3a',x*T,y*T-4+i,w*T,1);block(x,y,w,h,0);waters.push([x*T-4,y*T-6,w*T+8,h*T+12,1])}
const leafs={oak:['#1c3324','#2c5236','#3d6d46','#2a1f1a'],pine:['#15291f','#214232','#2f5a42','#241a16'],palm:['#123324','#1e5236','#2f7a4a','#2e221a'],dead:['#2a221e','#3a2e28','#4c3c34','#1f1814']};
function tree(x,y,k='oak',s=1){const w=Math.round(36*s),h=Math.round(48*s),[a,b,c,d]=leafs[k];add(x-w/T/2+.5,y,w,h,R=>{const m=w>>1;R(d,m-3,h*.55|0,6,h*.45|0);R(dark(d,1.4),m-3,h*.55|0,2,h*.45|0);R('#00000044',m-9,h-2,18,2);
 if(k=='pine')for(let i=0;i<4;i++){const q=8+i*(w-10)/4|0;R(a,m-q/2|0,i*h*.17|0,q,h*.22|0);R(b,(m-q/2|0)+1,i*h*.17|0,q-4,h*.17|0);R(c,(m-q/2|0)+2,i*h*.17|0,q/3|0,3)}
 else{for(const[p,q,r]of[[.5,.05,.55],[.12,.2,.5],[.45,.25,.55],[.25,.02,.5]]){R(a,p*w*.9|0,q*h|0,r*w|0,h*.4|0);R(b,(p*w*.9|0)+1,(q*h|0)+1,(r*w|0)-3,h*.33|0)}for(let i=0;i<14*s;i++)R(c,3+rnd()*(w-9)|0,2+rnd()*h*.45|0,4,2);if(k=='palm')for(let i=0;i<5;i++)R(b,4+i*7*s|0,h*.45|0,2,8+rnd()*12|0)}},{in:w/T/2-.5,bw:1})}
function woods(k,n,keep){for(let i=0;i<n*8&&n>0;i++){const x=1+rnd()*(MW-3)|0,y=3+rnd()*(MH-5)|0;if(solid[y*MW+x]||keep.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h))continue;tree(x,y+1,k,.85+rnd()*.5);n--}}
const hem=k=>{for(let x=0;x<MW;x+=2){tree(x,2,k,1.1);tree(x+.5,MH,k,1)}for(let y=4;y<MH;y+=2){tree(0,y,k,1);tree(MW-1,y,k,1)}};
function rock(x,y,s=1){const w=18*s|0,h=16*s|0;add(x,y,w,h,R=>{R('#1c1a22',1,3,w-2,h-3);R('#5a5862',2,3,w-4,h-5);R('#77747e',3,3,w*.5|0,h*.35|0);R('#45434e',w*.5|0,h*.6|0,w*.4|0,h*.3|0)})}
function tent(x,y,c='#8a7452'){add(x,y,44,34,R=>{for(let i=0;i<30;i++){R('#1c1612',21-i*.7|0,i+2,3+i*1.4|0,1);R(i%7?c:dark(c),22-i*.7|0,i+2,1+i*1.4|0,1)}R('#241a16',18,18,8,14);R(dark(c,1.25),22,2,1,30)},{})}
// planks on low legs, where the three who lead the riot stand above the crowd
function platform(x,y){const X=x*T,Y=y*T;F('#120c1c',X-2,Y-2,164,78);F('#6d4a32',X,Y,160,66);for(let i=0;i<8;i++){F('#553823',X,Y+i*8+7,160,1);F('#7d583c',X,Y+i*8,160,1);F('#553823',X+(i*37%150),Y+i*8,1,7)}F('#3a2618',X,Y+66,160,8);for(let i=0;i<6;i++)F('#120c1c',X+4+i*30,Y+66,3,8)}
// the fighting ring raked into the sand of the arena, with a spade at its heart
function ringMark(cx,cy){const g=B,X=cx*T,Y=cy*T;for(const[r,c]of[[92,'#8f7349'],[89,'#c9a878'],[70,'#9c7f52']])for(let i=0;i<720;i++){const a=i/720*6.283;g.fillStyle=c;g.fillRect(X+Math.cos(a)*r|0,Y+Math.sin(a)*r*.62|0,1,1)}for(let i=0;i<12;i++){const a=i/12*6.283;g.fillStyle='#8f7349';for(let r=72;r<88;r++)g.fillRect(X+Math.cos(a)*r|0,Y+Math.sin(a)*r*.62|0,1,1)}
 g.fillStyle='#8a6d43';for(let y=0;y<22;y++){const w=y<16?Math.min(15,y*1.05):0;if(w)g.fillRect(X-w|0,Y-14+y,w*2|0,1)}for(const s of[-1,1])for(let y=0;y<9;y++){const q=Math.sqrt(1-((y-4)/5)**2)*8;g.fillRect(X+s*7-q|0,Y+y-2|0,q*2|0,1)}for(let y=0;y<9;y++)g.fillRect(X-1-(y/2|0),Y+5+y|0,3+2*(y/2|0),1)}
function cage(x,y){add(x,y,80,50,R=>{R('#1c1a20',0,0,80,5);R('#4a4852',1,1,78,3);for(let i=0;i<13;i++)if(i<4||i>8)R('#6a6874',2+i*6,4,2,43);R('#1c1a20',0,46,24,4);R('#1c1a20',56,46,24,4);R('#1c1a20',24,4,2,46);R('#1c1a20',54,4,2,46)},{soft:1});
 add(x+26/16,y+.01,28,46,R=>{R('#1c1a20',0,0,28,3);for(let i=0;i<5;i++)R('#6a6874',1+i*6,2,2,42);R('#1c1a20',0,42,28,4);R('#c9973a',20,20,6,7);R('#3a2a1c',22,22,2,3)},{soft:1,door_:1});
 block(x-1,y-3,7,1);block(x-1,y-2,1,1);block(x+5,y-2,1,1);block(x-1,y-1,7,1)}
// The emblem of the Power 13: a chained raven in a white spade. Small version, drawn pixel by pixel.
// The crow of the Power 13, ivy in its beak and a spiked chain at its neck, drawn at the two sizes it hangs in the world
const EMBI=new Image,EMBS=new Image;EMBI.src='art/crow56.png';EMBS.src='art/crow29.png';
const hang=(i,f)=>i.complete&&i.naturalWidth?f():i.addEventListener('load',f,{once:true});
function banner(x,y){add(x-.55,y+.9,33,52,(R,g)=>{R('#5a4a30',0,0,33,3);R('#e8bd4a',0,0,3,4);R('#e8bd4a',30,0,3,4);R('#1a0a10',1,3,31,42);R('#1a0a10',1,45,12,7);R('#1a0a10',20,45,12,7);R('#8a2032',2,3,29,41);R('#a42c3e',2,3,2,41);R('#6c1626',28,3,3,41);R('#8a2032',2,44,10,7);R('#8a2032',21,44,10,7);R('#c9973a',2,41,29,1);hang(EMBS,()=>g.drawImage(EMBS,2,8))},{soft:1})}
// The large emblem for castle walls and gates
function crest(x,y){const s=56;add(x-.4,y,s+8,s+8,(R,g)=>hang(EMBI,()=>{R('#1a141c',0,0,s+8,s+8);R('#c9973a',1,1,s+6,s+6);R('#4a4152',2,2,s+4,s+4);R('#6c1626',4,4,s,s);R('#8a2032',5,5,s-2,s-2);g.drawImage(EMBI,4,4)}),{soft:1})}
function pillar(x,y){add(x,y,16,44,R=>{R('#17131f',1,0,14,44);R('#6a6076',2,2,12,40);R('#857a92',3,2,3,40);R('#4a4256',11,2,3,40);R('#7a6f88',0,0,16,5);R('#7a6f88',0,38,16,6)})}
function bunk(x,y){add(x,y,16,30,R=>{R('#1c1620',0,4,16,26);R('#5b3b28',1,5,14,24);R('#c9bca8',2,8,12,18);R('#8a3444',2,14,12,12);R('#f0e6d8',3,8,10,5)},{});block(x|0,y-2|0,1,1)}
function table(x,y,w=48,c='#7a5234'){add(x,y,w,20,R=>{R('#1c1218',0,2,w,18);R(c,1,2,w-2,10);R(dark(c,1.2),1,2,w-2,2);R(dark(c,.6),1,12,w-2,4);R(dark(c,.5),2,16,4,4);R(dark(c,.5),w-6,16,4,4)})}
function map_(x,y){table(x,y,64);add(x+.5,y-.45,46,8,R=>{R('#e8d8b0',0,0,46,8);R('#a8845a',4,2,14,1);R('#a8845a',22,4,16,1);R('#c42b3c',38,2,4,4)},{soft:1,high:.1})}
function rack(x,y){add(x,y,34,26,R=>{R('#2a1e1a',0,8,34,3);R('#2a1e1a',0,20,34,3);R('#2a1e1a',2,2,3,24);R('#2a1e1a',29,2,3,24);for(let i=0;i<5;i++){R('#9a9aa8',8+i*5,2,2,20);R('#c9c9d4',8+i*5,2,1,14)}})}
function candle(x,y){add(x,y,10,18,R=>{R('#3a3040',3,8,4,10);R('#f3e6cc',3,3,4,6);R('#ffb03a',4,0,2,3)},{soft:1});lamps.push({x:x*T+5,y:y*T-12,r:40,c:'w'})}
// Havvok in bronze: the swept hair, the pointed beard, plate and cape, a greatsword point down, one boot on a broken blade
function statue(x,y){add(x-.7,y,58,104,R=>{const a='#1c120c',b='#5e4022',c='#8a5f30',d='#b8864a',e='#e6bd78';
 // the block he stands on, and its plaque
 R('#17151b',2,72,54,32);R('#5c5664',3,73,52,30);R('#7a7484',3,73,52,3);R('#48434f',3,98,52,5);R('#17151b',6,68,46,5);R('#8c8696',7,69,44,3);R('#17151b',13,80,32,14);R('#c9973a',14,81,30,12);R('#f0d088',14,81,30,1);for(const[q,l]of[[84,22],[87,18],[90,24]])R('#5a3a14',29-(l>>1),q,l,1);
 // cape
 R(a,12,24,34,44);R('#4a321a',13,25,32,42);R(b,15,26,3,40);R(b,40,26,3,40);
 // legs, the left boot up on the broken sword
 R(a,18,46,10,23);R(c,19,47,8,21);R(d,20,47,2,18);R(a,30,46,10,17);R(c,31,47,8,15);R(d,32,47,2,12);R(a,30,60,13,5);R(b,31,61,11,3);R(a,17,64,12,5);R(b,18,65,10,3);
 R(a,26,65,26,4);R('#c9c0b0',27,66,17,2);R('#8a8274',46,66,5,2);R(a,41,62,3,8);
 // chest, belt, pauldrons, and the spade on his chest
 R(a,16,22,26,26);R(c,17,23,24,24);R(d,18,24,5,20);R(b,36,24,5,22);R(a,17,42,24,3);R(e,27,42,4,3);R(a,9,20,11,11);R(d,10,21,9,9);R(e,10,21,9,2);R(a,38,20,11,11);R(c,39,21,9,9);R(d,39,21,9,2);
 R(e,28,28,2,2);R(e,27,30,4,2);R(e,26,32,6,3);R(e,25,34,3,2);R(e,30,34,3,2);R(e,28,35,2,4);
 // arms down to the sword he leans on
 R(a,10,30,8,16);R(c,11,31,6,14);R(a,14,42,12,6);R(d,15,43,10,4);R(a,40,30,8,14);R(b,41,31,6,12);R(a,32,41,12,6);R(c,33,42,10,4);
 // head: thick neck, square jaw, beard to a point, hair swept back
 R(a,25,17,8,7);R(b,26,18,6,5);R(a,20,3,18,16);R(d,21,6,16,10);R(e,22,7,4,6);R(a,20,2,19,6);R(b,21,2,17,4);R(c,22,1,14,2);R(d,24,1,6,1);R(b,20,6,3,5);R(b,35,6,3,5);
 R(a,24,9,4,2);R(a,31,9,4,2);R('#fff0c8',25,10,2,1);R('#fff0c8',32,10,2,1);R(b,28,11,2,3);R(a,24,14,11,2);R(b,23,15,13,3);R(b,25,18,9,3);R(b,27,21,5,3);R(a,28,24,3,1)},{bw:3})
 // the greatsword stands in front of him
 add(x+.62,y+.02,16,74,R=>{const a='#1c120c';R(a,6,4,5,9);R('#e6bd78',7,4,3,3);R('#5e4022',7,7,3,6);R(a,1,12,15,5);R('#c9973a',2,13,13,3);R(a,5,16,7,52);R('#c9b48c',6,16,5,50);R('#f0e2c0',7,16,1,50);R('#8a6a3c',10,16,1,50);R(a,7,67,3,4)},{soft:1})}
// The bell tower: a square of old stone taller than anything else in the city, a belfry open on every side, and the bell in it
function belltower(x,y){add(x,y,80,190,(R,g)=>{const s=(X,Y,W_,H_,k)=>{R('#17131c',X-1,Y,W_+2,H_);for(let j=0;j<H_;j+=8)for(let i=-(j/8%2)*6;i<W_;i+=12){const u=Math.max(0,i),v=Math.min(W_,i+11);if(v>u)R(['#6d6674','#756e7d','#655e6d'][(i*7+j*3+90)%3],X+u,Y+j,v-u,7)}R('#8d8698',X,Y,3,H_);R('#4c4654',X+W_-4,Y,4,H_)};
 // the roof: a steep slate cone with the spade on top
 for(let i=0;i<40;i++){R('#120e18',39-i,8+i,2+i*2,1);R(i%5?'#3c4660':'#2c344a',40-i,8+i,i*2,1);R('#5a678a',40-i,8+i,Math.max(1,i/4|0),1)}R('#120e18',38,0,4,10);R('#e8bd4a',39,1,2,8);R('#e8bd4a',37,4,6,2);
 R('#17131c',2,47,76,6);R('#8d8698',3,48,74,2);R('#5a5362',3,50,74,2);
 // the belfry, open to the sky, with the bell hanging in it
 R('#17131c',7,53,66,44);R('#2a3450',9,53,62,42);R('#1c2338',9,53,62,8);for(const q of[7,25,49,67]){R('#17131c',q-1,53,8,42);R('#7a7282',q,53,6,42);R('#958d9e',q,53,2,42)}
 R('#3a2618',24,57,32,4);R('#17131c',30,60,20,29);R('#c9973a',36,61,8,3);R('#a87828',33,64,14,8);R('#c9973a',34,64,5,16);R('#a87828',32,71,16,9);R('#e8bd4a',35,65,2,14);R('#8a5c1e',30,79,20,5);R('#f0d088',31,79,16,1);R('#4a3016',38,84,4,5);
 R('#17131c',2,95,76,6);R('#8d8698',3,96,74,2);R('#5a5362',3,98,74,2);
 s(10,101,60,88);R('#17131c',6,150,4,39);R('#5a5362',7,152,3,37);R('#17131c',70,150,4,39);R('#5a5362',70,152,3,37);
 // a clock face under the bell, a slit of a window, and the keeper's door
 g.fillStyle='#17131c';g.beginPath();g.arc(40,117,12,0,7);g.fill();g.fillStyle='#e8dcc0';g.beginPath();g.arc(40,117,10,0,7);g.fill();for(let i=0;i<12;i++)R('#5a3a24',40+Math.cos(i*.5236)*8.4-.5|0,117+Math.sin(i*.5236)*8.4-.5|0,1,1);R('#17131c',40,110,1,8);R('#17131c',40,117,6,1);
 R('#17131c',37,135,6,12);R('#ffcf7a',38,136,4,10);
 R('#17131c',28,158,24,32);R('#8d8698',29,157,22,3);R('#5b3b28',31,161,18,29);R('#7a5438',32,161,3,29);R('#7a5438',39,161,3,29);R('#2a2830',31,168,18,2);R('#2a2830',31,181,18,2);R('#e8bd4a',45,175,2,3)},{bw:5});lamps.push({x:(x+2.5)*T,y:(y-3.2)*T,r:34,c:'w'})}
function sign(x,y,c='#efe2c6'){add(x,y,22,30,R=>{R('#241824',1,6,2,24);R('#241824',19,6,2,24);R('#241824',0,0,22,20);R('#5d4a52',1,1,20,18);R(c,4,3,14,14);R('#c42b3c',8,5,6,5);R('#7d6450',6,12,10,1);R('#7d6450',6,14,8,1)},{})}
function cart(x,y){add(x,y,48,26,R=>{R('#1a1216',1,4,46,16);R('#7a5234',2,5,44,8);R('#5b3b28',2,13,44,5);R('#2a1c1c',6,14,12,12);R('#6d5a4a',9,17,6,6);R('#2a1c1c',30,14,12,12);R('#6d5a4a',33,17,6,6)})}
function train(x,y,n=3){for(let i=0;i<n;i++){add(x+i*6.1,y,96,44,R=>{R('#14101a',0,2,96,40);R('#4a2a34',2,4,92,26);R('#6a3a46',2,4,92,3);for(let j=0;j<5;j+=4){R('#14101a',7+j*18,10,12,11);R('#ffcf7a',8+j*18,11,10,9)}R('#14101a',22,7,50,26);R('#6b4630',24,9,46,20);R('#8a5c3c',24,9,46,3);R('#ffcf7a',44,10,6,2);R('#3a241a',24,27,46,3);R('#2a2630',2,30,92,5);R('#c9973a',22,30,50,1);for(let j=0;j<6;j++){R('#0f0c14',6+j*15,33,10,10);R('#5a5662',9+j*15,36,4,4)}});objs[objs.length-1].car=i?1:2}}
function grave(x,y){add(x,y,16,20,R=>{R('#1c1a20',1,1,14,19);R('#8a8894',2,2,12,17);R('#a6a4b0',3,2,4,16);R('#5a5864',5,8,7,1);R('#5a5864',5,11,5,1)})}
// a jungle floor: leaves, roots and rot, then undergrowth to push through
function litter(){for(let i=0;i<MW*MH*.7;i++){const x=rnd()*MW*T|0,y=rnd()*MH*T|0;F(pick(['#1a3024','#33583c','#2c4a30','#4a3a28','#3f6a44']),x,y,3+rnd()*7|0,1+rnd()*2|0)}for(let i=0;i<MW*MH/26;i++){let x=rnd()*MW*T|0,y=rnd()*MH*T|0,a=rnd()*6.28;for(let j=0;j<14;j++){a+=(rnd()-.5)*.8;x+=Math.cos(a)*4;y+=Math.sin(a)*3;F('#241c16',x|0,(y|0)+1,5,3);F('#4a3a2a',x|0,y|0,5,2)}}}
function fern(x,y,k){const s=k%3;add(x,y,s==1?26:22,s==1?20:15,R=>{const w=s==1?26:22,h=s==1?20:15,c=[['#0e2418','#33703f','#4f9a55'],['#0f2a22','#2a7056','#42987a'],['#1a2614','#587a2c','#7c9c40']][k%5%3];for(let i=0;i<7;i++){const u=(i-3)/3,n=h-2-Math.abs(u)*4;for(let j=0;j<n;j++){const q=j/n,X=w/2+u*(w/2-3)*q**1.3,Y=h-1-Math.sin(q*2.1)*(h-3)*(1-Math.abs(u)*.35);R(c[0],X-1|0,Y|0,s==2?3:4,2);R(c[i%2+1],X|0,Y-1|0,2,1)}}if(k%7==0){R('#e07a9a',w/2-2,3,4,3);R('#ffd0a0',w/2-1,4,2,1)}},{soft:1})}
function brush(n,skip=[]){for(let i=0;i<n*4&&n>0;i++){const x=1+rnd()*(MW-3),y=3+rnd()*(MH-4),c=(y-.1|0)*MW+(x+.7|0);if(solid[c]||waters.some(([a,b,w,h])=>x*T+26>a&&x*T<a+w&&y*T>b&&y*T-14<b+h)||skip.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h))continue;fern(x,y,rnd()*99|0);n--}}
function boulder(x,y,s=1){const w=22*s|0,h=20*s|0;add(x,y,w,h,R=>{for(let j=0;j<h;j++){const u=Math.sqrt(1-Math.max(0,1-(j+1.5)/(h*.62))**2.4)*(w/2-(j%5==3?1:0));R('#17191a',w/2-u,j,u*2,1);if(j<h-2&&u>2){R(j<h*.3?'#7d857f':j<h*.62?'#5f6864':'#434b49',w/2-u+1,j,u*2-2,1);R('#363d3c',w/2+u*.45,j,u*.5,1)}}R('#4a6a3a',w*.28,1,w*.46,3);R('#5f8446',w*.34,1,w*.3,2);R('#4a6a3a',w*.18,4,w*.16,3);R('#2c3331',w*.42,h*.45,1,h*.3);R('#2c3331',w*.42+1,h*.6,w*.16,1);R('#8f9a92',w*.16,h*.36,w*.16,1)},{soft:1})}
// Chapter 15: where the ground gave way under Vera. A hole torn in a mossy shelf of rock, with the roots still hanging into it
function maw(){if(objs.some(o=>o.maw))return;const X=57*T,Y=13*T;for(let i=0;i<80;i++){const a=rnd()*6.28,d=22+rnd()*34;F(pick(['#5a4632','#6d5238','#3f3022','#7a6248']),X+Math.cos(a)*d*1.2|0,Y+8+Math.sin(a)*d*.5|0,3+rnd()*4|0,2+rnd()*2|0)}
 add(53.4,13.3,116,74,(R,g)=>{for(let j=0;j<74;j++){const u=Math.sin(Math.min(1,(j+5)/52)*1.571)*56;R('#15181a',58-u,j,u*2,1);if(j>1&&j<72)R(j<14?'#86986a':j<34?'#7d8780':'#636c69',58-u+2,j,u*2-4,1)}for(let i=0;i<120;i++){const x=6+rnd()*100,y=8+rnd()*60;{const u=Math.sin(Math.min(1,(y+5)/52)*1.571)*56;if(Math.abs(x+4-58)<u-6)R(pick(['#525b58','#959e96','#6a9250','#717a74']),x|0,y|0,4+rnd()*8|0,2)}}for(let i=0;i<40;i++)R(pick(['#4a6a3a','#5f8446','#3a5630']),16+rnd()*84|0,1+rnd()*12|0,4+rnd()*8|0,3);
  for(let j=0;j<46;j++){const u=(j<20?Math.sin((j+2)/22*1.571):1)*(27+Math.sin(j*1.7)*2.4);R('#2c2018',58-u-3,28+j,u*2+6,1);R('#6d5238',58-u-2,28+j,2,1);R(j<30?'#040306':'#0a080e',58-u,28+j,u*2,1);if(j<3)R('#a08058',58-u-2,27+j,u*2+4,1)}
  for(let i=0;i<13;i++){const x=34+i*4,n=9+(i*7)%19;for(let j=0;j<n;j++){R('#2a1e14',x+Math.sin(j*.4+i)*2-1|0,28+j,3,1);R('#7a5a3a',x+Math.sin(j*.4+i)*2|0,28+j,1,1)}}for(let i=0;i<9;i++){R('#2a5c38',31+i*6,26+i%3*2,6,4);R('#3d7a48',32+i*6,25+i%3*2,4,2)}},{soft:1});objs[objs.length-1].maw=1;block(54,9,6,5)}
function shroom(x,y){add(x,y,14,14,R=>{R('#cfc4e8',5,6,4,8);R('#7a3ab0',1,1,12,6);R('#a868e0',2,1,6,3);R('#e8c8ff',4,3,2,1);R('#e8c8ff',9,4,2,1)},{soft:1});objs[objs.length-1].shr=1;lamps.push({x:x*T+7,y:y*T-7,r:44,c:'v'})}
function fire(x,y){add(x,y,16,10,R=>{R('#241a16',0,5,16,5);R('#5b3b28',1,5,14,3);R('#ff8a2a',4,0,8,6);R('#ffe08a',6,2,4,4)},{});lamps.push({x:x*T+8,y:y*T-6,r:80,c:'w'})}
function box(x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)crate(x+i,y+j)}
function blaze(x,y){lamps.push({x:x*T,y:y*T,r:70,c:'r'});chimneys.push({x:x*T,y:y*T,b:1});chimneys.push({x:x*T+20,y:y*T+4,b:1})}

// a town of nine blocks. skip: blocks left open as squares
function town(fl,styles,skip=[],w=9){size(60,42);floor(fl,0,0,60,42);let n=0;
 for(const y of[5,16,27])for(const x of[5,19,33,46])if(!skip.includes(n++))house([x,y,w,6,styles[n%styles.length]]);
 for(const x of[0,8,16,24,32,40,48])house([x,0,8,3,styles[(x/8+1)%styles.length|0]]);
 if(COAST)harbour();else for(const x of[0,10,20,30,40,50])house([x,38,10,4,styles[x/10%styles.length|0]]);
 if(TECH>1)for(const[x,y]of[[16.6,13],[30.6,13],[43,13],[16.6,24],[30.6,24],[43,24],[8,35.6],[37,35.6]])grate(x,y,(x|0)%2?'b':'o');
 block(0,0,1,42);block(59,0,1,42);F('#1a1420',0,0,6,42*T);F('#1a1420',59*T+10,0,6,42*T)}
// the sea front along the bottom of Mesa: a stone quay, boats at their moorings, and open water
function harbour(){const Y=39*T;F('#b9a582',0,Y-14,60*T,14);for(let i=0;i<60*T;i+=14)F('#8f7c5e',i,Y-14,1,14);F('#8f7c5e',0,Y-2,60*T,3);F('#1f5a74',0,Y+1,60*T,3*T);F('#17465c',0,Y+1,60*T,6);block(0,39,60,3);waters.push([0,Y+4,60*T,3*T-4]);
 for(const[x,c]of[[6,'#c8485a'],[14.5,'#e8e0d0'],[25,'#3f7f96'],[37,'#d99a3a'],[47,'#e8e0d0']])add(x,41.6,52,46,R=>{R('#120c1c',25,0,2,34);R('#f2ead8',27,3,15,20);R('#d8ccb0',27,18,15,5);R(c,27,9,15,3);R('#120c1c',2,32,48,12);R(c,3,33,46,4);R(dark(c),5,37,42,5);R('#8d6444',8,31,36,2)},{soft:1});
 for(const x of[3,11,21,32,43,54])add(x,39,8,12,R=>{R('#120c1c',1,0,6,12);R('#6d5a4a',2,1,4,10);R('#e0d0a8',1,4,6,2)},{soft:1})}
const lampsAt=(l,c)=>l.forEach(([x,y])=>lamp(x,y,c));

// worn paving over the sand, down the middle of Mesa's streets
function floorPatch(){for(let y=3;y<38;y++)for(let x=1;x<59;x++)if(!solid[y*MW+x]&&rnd()<.8){F(pick(['#c9b48c','#d2be98','#bfa981']),x*T,y*T,15,7);F(pick(['#c9b48c','#d2be98','#bfa981']),x*T+(y%2)*6-6,y*T+8,15,7)}}
// long tables with food, drink and candles, put out in the castle courtyard on a night of celebration
function feastTable(x,y,w){add(x,y,w,26,R=>{R('#120c1c',0,6,w,20);R('#8a5c3a',1,7,w-2,11);R('#e8dcc4',4,7,w-8,9);R('#c9b99a',4,15,w-8,1);R('#5b3b28',1,18,w-2,3);for(const q of[3,w-8])R('#5b3b28',q,21,5,5);for(let i=8,n=0;i<w-12;i+=11,n++){const k=n%5;if(k==0){R('#c9973a',i,8,9,3);R('#a85a2a',i+1,4,7,5);R('#d98a4a',i+2,4,3,2)}else if(k==1){R('#8a8a98',i+1,5,5,7);R('#d8dce6',i+1,5,2,7);R('#7a1c34',i+2,5,3,1)}else if(k==2){R('#e8a23a',i,8,8,4);R('#ffe0a0',i+1,8,4,1)}else if(k==3){R('#4a7a3a',i+1,3,4,9);R('#7ab05a',i+1,4,1,7);R('#e8dcc4',i+2,1,2,3)}else{R('#c42b3c',i,8,3,3);R('#6fa04a',i+3,8,3,3);R('#e8bd4a',i+5,9,3,3)}}},{});lamps.push({x:x*T+w/2,y:y*T-14,r:64,c:'w'})}
function feast(){for(const o of objs)if(o.feast)return;const n=objs.length;feastTable(16.4,22.6,96);feastTable(29.6,22.6,96);feastTable(22.6,30.4,112);for(const[x,y]of[[14,20.4],[37,20.4],[21,34],[31,34]])barrel(x,y);for(let i=0;i<12;i++){const x=10+i*2.8;add(x,18.6,30,12,R=>{for(let q=0;q<30;q++)R('#3a2a20',q,2+Math.sin(q/29*3.14)*4|0,1,1);for(let q=3;q<28;q+=8)R(['#c42b3c','#e8bd4a','#8a2434','#f3e6cc'][(i+q)%4],q,4+Math.sin(q/29*3.14)*4|0,5,6)},{soft:1,high:1})}for(let i=n;i<objs.length;i++)objs[i].feast=1}
const MAPS={
 maddox(){maddox(0)},market(){maddox(1)},
 hall(){rooms(40,34,'stone','slab',[[6,6,28,16],[17,6,6,16,'red'],[16,22,8,8],[17,22,6,8,'red'],[6,26,28,4]]);
  F('#2a2434',14*T,7*T,12*T,3*T);F('#5b5266',14*T,7*T,12*T,2*T);F('#8a2434',17*T,7*T,6*T,2*T+4);
  for(const x of[8,12,27,31])for(const y of[11,17])pillar(x,y);
  // the gallery above the dais, where the Marked Spades watch
  F('#1b1722',11*T,0,18*T,4*T);F('#4a4256',11*T,8,18*T,3*T);for(let i=0;i<18;i++)F(i%2?'#554c62':'#4f465b',(11+i)*T,24,15,2*T+8);for(const x of[11,15,24,28.4])F('#6f6480',x*T,0,10,3.6*T);F('#8a2434',18.6*T,8,3*T,3*T);
  add(11,4.1,18*T,20,R=>{R('#17111d',0,12,18*T,8);R('#6f6480',0,13,18*T,5);R('#857a92',0,13,18*T,1);R(BR[1],0,2,18*T,3);R(BR[2],0,2,18*T,1);for(let i=2;i<18*T;i+=7){R(BR[0],i,5,2,8);R(BR[2],i,5,1,8)}},{soft:1});
  for(const x of[12.6,27]){lamps.push({x:x*T,y:1.2*T,r:58,c:'o'});F(BR[1],x*T-4,8,8,2);F(EL.o[0],x*T-3,10,6,8);F(EL.o[1],x*T-2,11,2,5)}lamps.push({x:20*T,y:2*T,r:70,c:'o'});
  plumb(6,4.7,5);plumb(29,4.7,5);gears.push({x:7.2*T,y:3.6*T,r:13,s:.35},{x:8.6*T,y:2.9*T,r:9,s:-.5},{x:32.2*T,y:3.6*T,r:13,s:-.35});
  for(const x of[7.6,12,26.4,30.8])banner(x,6);crest(18.4,6.6);lampsAt([[10,8.6],[29.5,8.6],[16,11.4],[23.6,11.4],[10,21],[29.5,21],[15.2,25],[24.4,25],[16,16.6],[23.6,16.6]]);lamps.push({x:20*T,y:7*T,r:80,c:'o'})},
 bunker(){rooms(36,30,'iron','iron',[[4,6,28,17],[16,23,4,5]]);
  const c=(r,f)=>{B.fillStyle=f;B.beginPath();B.ellipse(18*T,14.5*T,r*T,r*.72*T,0,0,7);B.fill()};c(7,'#14161c');c(6.8,'#c9973a');c(6.5,'#14161c');c(6.3,'#55525e');for(let i=0;i<60;i++)F(pick(['#4d4a56','#5f5c68','#5a4648']),(12.4+rnd()*11)*T|0,(11+rnd()*7)*T|0,8,2);
  rack(5,8);rack(9,8);rack(25,8);rack(28.5,8);barrel(5,22);barrel(6,22);crate(30,22);lampsAt([[7.5,7.4],[13.5,7.4],[22,7.4],[27.7,7.4],[4.4,15],[31,15]]);plumb(5,4.7,26);gears.push({x:16.4*T,y:5*T,r:13,s:.4},{x:18.2*T,y:4.6*T,r:9,s:-.58})},
 castle(){rooms(64,40,'stone','slab',[[4,18,56,4],[5,6,12,10],[10,16,2,2],[22,7,9,9,'wood'],[26,16,2,2],[36,6,13,10,'wood'],[42,16,2,2],[53,9,8,9],[6,26,19,8,'wood'],[14,22,2,4],[33,27,15,8],[39,22,2,5],[54,22,4,8]]);
  bunk(6,10);bunk(8,10);bunk(13,10);bunk(15,10);table(24,11.5);add(23,8.8,18,24,R=>{R('#3a2820',0,0,18,24);for(let i=0;i<4;i++)for(let j=0;j<5;j++)R(['#8a3444','#4a6a8a','#7a8a4a','#c9a04a'][(i+j)%4],2+j*3,2+i*5,2,4)});
  map_(40.5,12);for(const x of[7,9,11,17,19,21,23])bunk(x,30);candle(34,29);candle(46,29);candle(38,29);candle(42.4,29);table(39,30.5,40,'#d8cfc0');
  for(const x of[5,20,33,50])banner(x,18);crest(44.4,18.2);crest(12.2,18.2);lampsAt([[8,19],[17.6,19],[31.5,19],[47,19],[58.5,19],[11,8.4],[30,9.4],[38,8],[47,8],[54,11],[7,28],[23.4,28]]);plumb(22,16.7,3.6);plumb(35,16.7,6);plumb(51,16.7,8);for(const x of[6.6,34.4])lamps.push({x:x*T,y:17*T,r:44,c:'o'});gears.push({x:27*T,y:16.6*T+2,r:9,s:.5},{x:41*T+8,y:16.8*T,r:8,s:-.5})},
 war(){rooms(28,24,'stone','slab',[[5,6,18,13],[12,19,4,3]]);const g=B;g.fillStyle='#0b0910';g.beginPath();g.moveTo(14*T,8.4*T);g.bezierCurveTo(22*T,12*T,20*T,16.4*T,15*T,14.6*T);g.lineTo(15.6*T,16.6*T);g.lineTo(12.4*T,16.6*T);g.lineTo(13*T,14.6*T);g.bezierCurveTo(8*T,16.4*T,6*T,12*T,14*T,8.4*T);g.fill();block(9,10,10,5);
  for(const x of[6,9,18,21])banner(x,6);crest(12.4,6.4);lampsAt([[7.4,7.4],[20.2,7.4]]);lamps.push({x:14*T,y:12*T,r:90,c:'o'})},
 ware(){rooms(64,34,'brick','wood',[[4,6,40,20],[20,26,7,6,'cobble'],[44,14,4,3],[48,8,12,14,'cobble']]);
  // the back room, behind a heavy wooden door that stands open
  F('#1a1014',44*T,13*T+2,7,14);F('#6d4a32',44*T+1,13*T+3,5,12);F('#1a1014',44*T,17*T,7,18);F('#6d4a32',44*T+1,17*T+1,5,16);F('#8b8b96',44*T+1,17*T+4,5,2);F('#8b8b96',44*T+1,17*T+11,5,2);for(const[x,y]of[[49,10],[57,10],[58,10],[49,20],[58,20]])crate(x,y);lampsAt([[50.6,10],[56,10]],'w');lamps.push({x:54*T,y:15*T,r:110,c:'w'});for(const[x,y,w,h]of[[7,9,3,2],[14,9,2,3],[22,8,4,2],[31,9,3,2],[38,9,3,2],[7,15,2,3],[13,16,4,2],[30,15,2,3],[36,16,4,2],[8,22,3,2],[15,22,2,2],[31,22,3,2],[39,22,3,2]])box(x,y,w,h);
  lampsAt([[5,8],[19.3,8],[28,8],[43,8],[11.5,20],[34.4,20]],'w')},
 tunnel(){rooms(64,40,'brick','brick',[[3,4,9,6],[12,6,14,3],[23,9,3,12],[23,21,16,3],[14,18,9,3],[8,18,6,6],[36,13,3,8],[34,24,16,11,'cave'],[39,8,10,8,'cave'],[50,28,9,3],[56,18,3,10],[50,14,11,5]]);
  for(const[x,y]of[[4,6],[10,9],[34,30],[47,27],[35,33],[8,23]])barrel(x,y);for(const[x,y]of[[34,31.2],[46,33],[48,33],[9,19.9],[51,16]])crate(x,y);
  candle(5,6);candle(24,14);candle(30,23);candle(41,26);candle(37,16);candle(58,16);candle(53,30);candle(41,11);for(const[x,y]of[[16,6],[23,16],[38,30],[56,22]])lamps.push({x:x*T,y:y*T,r:46,c:'b'})},
 // The maze under the warehouse, Chapter 11: 9 by 5 junctions, one way through, and a cavern with a single mouth at the end.
 maze(){const A='011101010110001100110101110010110110101111110',B='101011011000110001110101001101000100000000000',R=[[30,34,16,11,'cave']];
  for(let y=0;y<5;y++)for(let x=0;x<9;x++){const X=3+x*5,Y=4+y*6;R.push([X,Y,3,3]);if(+A[y*9+x])R.push([X+3,Y,2,3]);if(+B[y*9+x])R.push([X,Y+3,3,3])}R.push([33,31,3,3]);
  rooms(50,48,'brick','brick',R);barrel(30,44);barrel(31,45);crate(44,35);crate(45,44);crate(30,42);
  for(const[x,y]of[[4,4],[14,4],[24,4],[39,4],[19,16],[44,16],[29,22],[9,28],[34,28],[44,28],[4,22]])candle(x,y);candle(37.4,34);candle(42,34);candle(30.2,34);
  for(const[x,y]of[[38,39],[34.5,30],[43,42],[33,42]])lamps.push({x:x*T,y:y*T,r:60,c:'b'});for(const[x,y]of[[33,36.5],[36,38]])lamps.push({x:x*T,y:y*T,r:64,c:'w'})},
 forest(){land(56,46,'grass');river(46,10,4,35);bridge(46,30,4,2);for(const[x,y]of[[20,18],[28,16],[34,20],[18,25],[27,28],[35,27]])tent(x,y);fire(24.5,23);fire(31.5,24);rack(38.5,18);crate(22,29);barrel(33,29);hem('pine');woods('pine',70,[[15,14,28,19],[4,4,14,9],[22,4,9,14],[38,28,17,5],[43,8,9,35],[22,30,12,14]]);for(const x of[13,16.4,19.4,37,40.2,43])rock(x,33.4,1.5)},
 lake(){land(44,34,'grass');river(22,14,21,14);grave(17,22);for(const[x,y]of[[8,11],[9.5,10.4],[11,10],[12.5,10.4],[14,11],[8,14],[14,14]])rock(x,y,.8);hem('oak');woods('oak',34,[[3,3,8,9],[6,8,11,18],[14,17,8,8]])},
 mesa(){town('sand',['b','c','a'],[6]);floorPatch();for(const[x,y]of[[16.4,15],[30.4,26],[3.4,25],[57,14],[43.6,36],[17,36.4],[30.6,36.6]])tree(x,y,'palm',.95);for(const[x,y]of[[8,7],[36,18],[50,30],[22,30],[49,8]])blaze(x+3,y+2);cart(15,14);cart(29,26);box(33,26,2,1);lampsAt([[4,14],[17,14],[31,14],[44,14],[17,25],[31,25],[44,25],[57,25]],'w');for(const[x,y]of[[3,12],[30,12],[43,24],[16,36]])barrel(x,y)},
 // The bluffs above Mesa: the sea and the beachhead at the top, a cliff with one way down through it, and the grass above
 bluff(){land(46,32,'hill');F('#1c2c48',0,0,46*T,8*T);F('#2a3f60',0,0,46*T,7*T);block(0,0,46,8);waters.push([0,0,46*T,7*T]);floor('sand',1,8,44,8);F('#cfe0ea',T,8*T-2,44*T,2);F('#8a7450',T,8*T,44*T,5);
  for(let x=1;x<45;x++)if(x<20||x>24){for(let i=0;i<7;i++)F(pick(['#5a4a38','#6a5c48','#7f705a','#48392a']),x*T+rnd()*10|0,15.4*T+rnd()*28|0,5+rnd()*7|0,3+rnd()*5|0);F('#3a3028',x*T,17*T,T,4);F('#8fa070',x*T,17*T+4,T,3)}block(1,16,19,1);block(25,16,20,1);
  for(let j=0;j<4;j++)F(pick(['#b5966a','#a98a60']),20*T+rnd()*8,15.6*T+j*9,5*T-8,8);
  // what the current has carried back
  for(let i=0;i<46;i++){const X=T+rnd()*43*T|0,Y=(1.4+rnd()*6)*T|0;F('#141c30',X-1,Y-1,12,5);F(pick(['#6d4a32','#8d6444','#5b3b28','#c9b48c','#b5583a']),X,Y,5+rnd()*9|0,3)}
  for(const[x,y]of[[4,20],[41,20],[8,28],[36,28]])rock(x,y,1.5);for(const[x,y]of[[6,10.6],[39,11.4],[12,14.6]])rock(x,y,.9);
  // the path back to the station
  for(let i=0;i<150;i++)F(pick(['#9a8a68','#a89874','#8a7a5a']),(22+rnd()*21)*T|0,(22.4+rnd()*1.8)*T|0,8,3);for(let i=0;i<60;i++)F(pick(['#9a8a68','#a89874']),(21.4+rnd()*2)*T|0,(16+rnd()*7.6)*T|0,8,3);sign(42.4,22);woods('dead',8,[[8,17,36,11]])},
 // The station on the hill outside Mesa: two platforms, two lines
 station(){land(48,30,'hill');const rail=y=>{F('#2a2420',0,y*T,48*T,2.4*T);for(let i=0;i<48*T;i+=9)F('#5c4636',i,y*T+5,4,28);F('#b8a28c',0,y*T+10,48*T,2);F('#b8a28c',0,y*T+26,48*T,2);block(0,y,48,2)};
  rail(6);rail(22);floor('slab',1,9,46,12);F('#e8bd4a',T,9*T+3,46*T,2);F('#e8bd4a',T,21*T-6,46*T,2);F('#241c28',T,9*T-4,46*T,5);F('#241c28',T,21*T,46*T,6);block(0,8,48,1);block(0,21,48,1);
  train(6,8.6,5);for(const x of[7,15,31,39]){add(x,11.6,44,16,R=>{R('#17111d',0,2,44,14);R('#8d6444',1,2,42,4);R('#6d4a32',1,8,42,3);R('#4a4356',4,11,4,5);R('#4a4356',36,11,4,5)})}
  lampsAt([[4,12],[13,12],[21,12],[28,12],[37,12],[45,12],[8,20],[18,20],[29,20],[41,20]],'w');sign(24,11.4);for(const[x,y]of[[3,18],[4,18],[44,18]])barrel(x,y);crate(10,18);crate(11,18);crate(38,18);for(const[x,y]of[[4,27],[12,28],[22,27.4],[33,28],[43,27]])tree(x,y,'dead');for(const[x,y]of[[2,4],[14,3.6],[27,4],[40,3.6]])tree(x,y,'dead')},
 // Nowhere. A round of pale granite with the dark on every side: MidKnight's vision, Chapter 15
 vision(){size(44,40);F('#070510',0,0,MW*T,MH*T);block(0,0,44,40);for(let i=0;i<240;i++)F(pick(['#2a2050','#e8d8a0','#5a4a90']),rnd()*44*T|0,rnd()*40*T|0,1,1);const cx=22*T,cy=17*T,R0=11*T;
  for(let y=-R0;y<=R0*1.05;y++){const u=Math.sqrt(Math.max(0,1-(y/R0)**2))*R0*1.25;if(y>0)F('#3a3448',cx-u,cy+y+8,u*2,2);}
  for(let y=-R0;y<=R0;y++){const u=Math.sqrt(1-(y/R0)**2)*R0*1.25;F('#cfc6bc',cx-u,cy+y,u*2,1)}for(let i=0;i<2600;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*R0*.98;F(pick(['#bdb3aa','#ded6cc','#c6bcb2','#e8e2d8']),cx+Math.cos(a)*d*1.25|0,cy+Math.sin(a)*d|0,2,1)}
  F('#cfc6bc',20*T,27*T,4*T,9*T);F('#a49a92',20*T,27*T,2,9*T);F('#a49a92',24*T-2,27*T,2,9*T);for(let j=0;j<9;j+=2)F('#b4aaa0',20*T,(27+j)*T,4*T,1);
  for(let y=0;y<40;y++)for(let x=0;x<44;x++){const u=(x*T+8-cx)/(R0*1.25),v=(y*T+8-cy)/R0;if(u*u+v*v<.93||x>19&&x<24&&y>25&&y<36)solid[y*44+x]=0}
  lamps.push({x:cx,y:cy,r:230,c:'w'},{x:cx,y:32*T,r:90,c:'w'})},
 jungle(){land(64,48,'jungle');river(18,1,3,20);river(18,23,3,24);river(41,1,3,30);river(41,33,3,14);bridge(18,21,3,2);bridge(41,31,3,2);litter();for(const[x,y]of[[9,12],[29,14],[34,36],[52,22],[56,10]])rock(x,y,1.4);for(const[x,y]of[[12,30],[26,33],[36,10],[50,36],[8,22],[56,30]])shroom(x,y);hem('palm');woods('palm',190,[[3,38,9,8],[4,18,14,8],[21,19,20,7],[34,26,20,8],[44,25,7,7],[45,18,3,4],[49,11,3,3],[53,12,8,6],[25,5,9,8],[36,9,4,4],[7,33,8,11],[13,23,3,3],[29,29,3,3],[37,31,3,3],[45,31,3,3]]);brush(380)},
 cave(){rooms(44,34,'cave','cave',[[4,5,11,8],[15,8,8,3],[20,11,3,8],[14,17,16,12],[30,22,5,3],[33,14,8,11]]);for(const[x,y]of[[15,19],[17,18.4],[20,18.6],[24,18.4],[28,19],[29,23],[15,25],[17,28],[21,29],[26,28],[29,27],[34,16],[39,17],[34,24]])shroom(x,y);
  // the hole she fell through: daylight, leaves, a heap of moss
  for(let i=0;i<34;i++)F(pick(['#33472f','#3b5236','#54614c','#6d4a32']),(6.4+rnd()*3.4)*T|0,(5.4+rnd()*2.4)*T|0,3+rnd()*6|0,2);B.fillStyle='rgba(220,255,210,.16)';B.beginPath();B.moveTo(7*T,5*T);B.lineTo(9.4*T,5*T);B.lineTo(11*T,10*T);B.lineTo(5.4*T,10*T);B.fill();lamps.push({x:8*T,y:7*T,r:74,c:'p'},{x:8*T,y:8*T,r:40,c:'w'});
  // spores over the last chamber
  for(let i=0;i<90;i++)F(pick(['#a868e0','#e8c8ff','#7a3ab0']),(33.2+rnd()*7.6)*T|0,(14.2+rnd()*10.4)*T|0,1,1);for(const[x,y]of[[33.6,18],[40,20.6],[35.6,15.6],[39.6,24]])shroom(x,y)},
 falls(){land(46,58,'jungle');litter();floor('moss',5,9,36,26);floor('mud',9,33,4,5);
  river(16,8,16,9);F('#c9dcec',20*T,1*T,8*T,8*T);for(let i=0;i<40;i++)F(pick(['#fff','#9fbcd6','#e4f0fa']),(20+rnd()*7.7)*T|0,(1+rnd()*7)*T|0,2,14);F('#4d5350',12*T,1*T,8*T,7*T);F('#4d5350',28*T,1*T,8*T,7*T);for(let i=0;i<90;i++)F(pick(['#3a403f','#626a64']),(rnd()<.5?12:28)*T+rnd()*120|0,(1+rnd()*6.6)*T|0,8,3);block(12,1,24,8);river(22,17,3,40);bridge(22,24,3,2);
  // wet stone round the pool, and a wall of boulders round the whole clearing with one way in
  for(let i=0;i<150;i++){const x=(6+rnd()*34)*T|0,y=(17.3+rnd()*16)*T|0;if(x>21.4*T&&x<25.6*T)continue;F('#262d2c',x,y+1,9,4);F(pick(['#4d5552','#59625e','#454c4a']),x,y,8,4)}
  const ring=[];for(let y=10;y<35;y+=1.5)ring.push([3.6,y],[40.4,y]);for(let x=4.6;x<41;x+=1.7)if(!(x>8.4&&x<13.2)&&!(x>20.6&&x<25.4))ring.push([x,35.4]);for(let x=5;x<12;x+=1.6)ring.push([x,9.6],[x+31,9.6]);
  for(const[x,y]of ring)boulder(x+rnd()*.4,y+rnd()*.3,1.25+rnd()*.7);block(3,9,2,27);block(40,9,2,27);block(4,34,5,2);block(13,34,9,2);block(25,34,16,2);
  for(const[x,y]of[[12.5,16],[34,14],[36,27],[29,31]])boulder(x,y,1.2);hem('palm');woods('palm',150,[[5,8,36,28],[8,33,6,10],[8,38,14,4],[17,39,5,10],[9,45,13,5],[7,47,7,9]]);brush(210,[[6,17,34,16]]);for(const[x,y,r]of[[24,8,150],[30,22,150],[15,21,140],[35,16,110],[8,16,100],[31,30,110],[17,30,110]])lamps.push({x:x*T,y:y*T,r,c:'u'},{x:x*T,y:y*T,r:r*.7,c:'p'})},
 ravine(){rooms(60,46,'rock','jungle',[[4,4,50,6],[5,10,3,6,'moss'],[5,16,12,3,'moss'],[14,19,3,4,'moss'],[8,22,44,19,'moss']]);tent(14,28);tent(24,27);tent(34,28);tent(22,36);tent(33,36);cage(46,30);fire(29.5,31);fire(16,34);table(41,34);for(const[x,y]of[[20,28],[31,27],[40,27],[18,37],[29,37],[44,37],[12,31]])crate(x,y);for(const[x,y]of[[21,31],[38,31],[12,37],[47,33]])barrel(x,y);lampsAt([[10,25],[28,25],[44,25],[26,40],[42,40]]);for(const[x,y]of[[12,9.5],[30,9.5],[45,9.5]])rock(x,y,1);for(const[x,y]of[[10,6],[20,6],[34,6],[50,6]])tree(x,y,'palm')},
 taipan(){town('mud',['c','a','c'],[6,8,9]);floor('slab',2,27,29,10);F('#2a2024',2*T,34*T,29*T,40);for(let i=0;i<58;i++)F('#5c4636',(2*T)+i*8+2,34*T+8,3,16);F('#b8a28c',2*T,34*T+11,29*T,1);F('#b8a28c',2*T,34*T+20,29*T,1);train(4,36.4,4);block(2,34,29,3);
  lampsAt([[4,28],[12,28],[21,28],[29,28],[17,14],[31,14],[44,14],[44,25],[57,25]],'w');for(const[x,y]of[[21,7],[48,18],[36,7]])blaze(x+3,y+2);box(33,28.9,2,1);cart(41,14);for(const[x,y]of[[3,12],[30,13],[57,13],[33,18]])barrel(x,y)},
 // the last car of the last train out of Taipan
 car(){rooms(44,24,'iron','wood',[[5,8,34,7]]);for(let x=7;x<37;x+=5)add(x,7.4,44,18,R=>{R('#14101a',0,0,44,18);R('#0a0c16',2,2,40,14);R('#c9973a',0,0,44,1);R('#5b3b28',21,2,2,14)},{soft:1});
  for(const x of[7,14,27,34])add(x,9.2,60,16,R=>{R('#17111d',0,2,60,14);R('#7a2430',1,2,58,6);R('#5a1a24',1,8,58,3);R('#4a4356',4,11,4,5);R('#4a4356',52,11,4,5)});lampsAt([[12.4,9.6],[22,9.6],[32.4,9.6]],'w')},
 foundry(){town('soot',['d','d','b','d'],[5]);for(const[x,y]of[[8,7],[36,7],[49,19],[8,30]])blaze(x+3,y+2);lampsAt([[4,14],[17,14],[31,14],[44,14],[17,25],[31,25],[44,25],[57,25]]);cart(29,14.4);cart(43,26);platform(20,18.4);for(const[x,y]of[[3,24],[15,36],[57,12]])barrel(x,y);
  add(47,31.9,12,30,R=>{R('#2a1e30',1,0,2,30);R('#2a1e30',9,0,2,30);for(let i=2;i<30;i+=5)R('#b08a62',1,i,10,2)},{soft:1})},
 // Lynn's house: one warm room, and the hole MidKnight came in through
 home(){rooms(30,30,'brick','wood',[[8,8,14,13],[22,14,2,2,'cobble']]);const X=22*T,Y=14*T;
  // the broken wall, and the rain outside it
  F('#1c2438',X+3,Y-3,33,38);F('#2b3850',X+12,Y,24,32);for(let i=0;i<26;i++)F('#7f9dbb',X+10+rnd()*24|0,Y+rnd()*28|0,1,4);
  for(let i=0;i<34;i++){const a=rnd()*6.28,r=17+rnd()*5,x=X+7+Math.cos(a)*r*.55|0,y=Y+15+Math.sin(a)*r|0;F('#1a1420',x-1,y-1,8,6);F(pick(['#8a5a4c','#6f4a40','#cdb596','#574b4a']),x,y,6,4)}
  F('#5a7fae55',X-40,Y+8,44,14);F('#1a142055',X-70,Y+2,70,26);
  for(let i=0;i<46;i++){const x=X-6-rnd()*rnd()*92|0,y=Y+14+(rnd()-.5)*(44+rnd()*20)|0,s=2+rnd()*5|0;F('#1a1420',x-1,y-1,s+3,s+1);F(pick(['#8a5a4c','#6f4a40','#cdb596','#6d4a32']),x,y,s+1,s-1||1)}
  for(const[x,y,a]of[[17.4,13.4,18],[18.8,16.7,14],[16.6,16.9,11]]){F('#1a1420',x*T-1,y*T-1,a+2,5);F('#8d6444',x*T,y*T,a,3)}
  // a rag rug, spilled stew
  F('#5a2a34',11.4*T,15*T,56,30);for(let i=0;i<5;i++)F(['#8c3f4a','#c9a36a','#4f7a86','#c9a36a','#8c3f4a'][i],11.4*T+2,15*T+2+i*5.4|0,52,3);
  F('#6a3a1c',15.1*T,13.2*T,20,7);F('#8a4f26',15.3*T,13.3*T,14,4);F('#d9a24a',15.6*T,13.4*T,2,2);F('#d9a24a',16*T,13.6*T,2,1);add(16.1,13.9,11,8,R=>{R('#17111d',0,0,11,8);R('#77747e',1,1,9,6);R('#2a2430',3,2,6,4)},{soft:1});
  // hearth
  add(14.9,9.2,36,40,R=>{R('#17111d',0,0,36,40);R('#6f6874',1,1,34,38);for(let j=1;j<38;j+=7)for(let i=(j%2)*5;i<34;i+=11)R('#5b5266',1+i,j,1,6);R('#8d6444',0,12,36,4);R('#120c10',7,19,22,20);R('#ff8a2a',11,28,14,10);R('#ffd36a',14,31,8,7);R('#2a2430',12,20,12,7);R('#77747e',13,21,10,2)});lamps.push({x:16*T,y:9*T,r:96,c:'w'});
  // stairs up, a window, shelves, a cupboard
  for(let i=0;i<6;i++){F('#1a1420',18.6*T,8*T-8+i*7,46,8);F(i%2?'#8d6444':'#7a5234',18.6*T+1,8*T-7+i*7,44,6);F('#a8804f',18.6*T+1,8*T-7+i*7,44,1)}F('#3a261f',18.6*T-3,6.6*T,4,64);F('#3a261f',18.6*T+46,6.6*T,4,64);block(18,8,4,2);
  F('#17111d',12*T,6.5*T,26,22);F('#24344e',12*T+2,6.5*T+2,22,18);F('#8d6444',12*T+12,6.5*T+2,2,18);F('#8d6444',12*T+2,6.5*T+10,22,2);
  add(11.3,9,46,20,R=>{R('#17111d',0,4,46,16);R('#8d6444',1,5,44,4);R('#6d4a32',1,9,44,10);R('#17111d',22,10,1,9);R('#cfd6dd',4,0,7,5);R('#4f7a86',15,1,6,4);R('#c8485a',26,0,5,5);R('#e8dcc0',35,2,8,3)});
  // the table, set for three, and one chair still standing
  table(11,13.2,60,'#8d6444');for(const x of[11.6,12.8,14])add(x,12.75,9,6,R=>{R('#17111d',0,0,9,6);R('#e8dcc0',1,1,7,4);R('#8a4f26',2,2,5,2)},{soft:1,high:1});
  add(9.6,14.6,11,18,R=>{R('#17111d',0,0,11,18);R('#8d6444',1,1,9,8);R('#6d4a32',1,10,9,3);R('#6d4a32',1,13,2,4);R('#6d4a32',8,13,2,4)},{soft:1});
  add(18.7,19.4,34,16,R=>{R('#17111d',0,3,34,12);R('#6d4a32',1,4,20,9);R('#8d6444',23,4,10,3);R('#17111d',5,1,3,4);R('#8d6444',24,9,8,2)},{soft:1});
  barrel(8.2,20.6);crate(9.6,20.6);lamps.push({x:22.6*T,y:15*T,r:60,c:'b'})},
 square(){town('cobble',['b','a','c','b'],[5]);statue(23,21);belltower(27.6,21);for(const[x,y]of[[8,12.6],[36,12.6],[50,23.6]])sign(x,y);for(const x of[6,12,34,40,48])banner(x,10.9);lampsAt([[4,14],[17,14],[33,14.4],[44,14],[17,25],[31,25],[44,25],[57,25]]);for(const[x,y,w]of[[12,13,24],[27,23,30],[42,34,26],[20,35,20]]){F('#4a5a80',x*T,y*T+3,w,6);F('#4a5a80',x*T+3,y*T+1,w-7,10)}},
 field(){land(40,30,'mud');for(const[x,y]of[[4,8],[34,9],[7,24],[33,25]])rock(x,y,1.2);hem('dead')},
 cellar(){rooms(44,34,'rock','slab',[[18,3,4,7],[9,10,22,9],[21,19,3,3],[13,22,20,9]]);table(17,14.5,80);add(28.6,12.8,26,30,R=>{R('#1c1218',0,0,26,30);R('#4a4256',1,1,24,28);R('#120c10',5,12,16,17);R('#ff8a2a',8,20,10,9);R('#ffe08a',10,23,5,6)});lamps.push({x:30*T,y:12*T,r:80,c:'w'});for(const x of[10,12,25])add(x,10.9,22,16,R=>{R('#e8d8b0',0,0,22,16);R('#a8845a',3,4,12,1);R('#c42b3c',14,8,3,3)},{soft:1});rack(14,23.9);rack(28,23.9);candle(9.4,12);lampsAt([[17,12],[23.4,12],[13.4,30],[31.6,30]],'w')},
 arena(){rooms(50,40,'stone','sand',[[6,10,38,22],[22,32,6,5,'slab']]);ringMark(25,22.6);
  for(let y=0;y<40;y++)for(let x=0;x<50;x++)if(solid[y*50+x]&&!(y>=8&&y<10&&x>5&&x<44)){for(let i=0;i<2;i++){const X=x*T+rnd()*11|0,Y=y*T+rnd()*10|0;F(pick(['#7a4a3a','#4a5a7a','#8a6a4a','#5a3a5a','#6a7a4a','#a07a5a']),X,Y+3,5,4);F(pick(['#d9a27c','#b97a50','#7a4a30','#eec4a4']),X+1,Y,3,3)}}
  F('#2a1a22',19*T,4*T,12*T,4*T);F('#7a1a28',19*T,4*T,12*T,8);F('#e8bd4a',19*T,4*T+8,12*T,1);for(let i=0;i<7;i++)F('#4a2a34',(19.6+i*1.65)*T|0,5.4*T|0,14,20);
  river(10,14,8,2);river(32,14,8,2);river(10,26,8,2);river(32,26,8,2);for(const[x,y]of[[8,19.4],[8,24.4],[41,19.4],[41,24.4]])pillar(x,y);for(const x of[8,14,34,41])banner(x,10);for(const x of[16.4,30.4])crest(x,7.6)},
 hills(){rooms(66,42,'rock','hill',[[3,17,16,9],[17,20,14,5],[28,14,30,18],[40,8,8,6],[10,8,4,9],[4,28,9,6],[7,26,4,2]]);river(33,28,20,2);for(const[x,y]of[[31,18],[55,18],[38,17],[50,25]])rock(x,y,1.3);for(const[x,y]of[[5,19],[16,19],[11,10],[5,30]])tree(x,y,'dead');for(const x of[30,44,56])lamps.push({x:x*T,y:16*T,r:40,c:'b'})},
 hilltown(){town('town',['c','c','a','b'],[5,6]);add(26,20,28,24,R=>{R('#1c1a20',0,6,28,18);R('#77747e',1,7,26,16);R('#1c2c48',5,9,18,6);R('#4a3424',2,0,3,8);R('#4a3424',23,0,3,8);R('#6b4a34',0,0,28,3)});lampsAt([[4,14],[17,14],[31,14],[44,14],[17,25],[31,25],[44,25],[57,25]],'w');cart(36,19)},
 // Under the arena: the champions wait here. A long gap cut in the north wall looks out at the level of the sand
 prep(){rooms(44,32,'stone','slab',[[5,9,34,14],[14,23,4,5],[30,5,6,4],[8,23,3,3]]);
  F('#17131f',8*T,5.6*T,20*T,2.6*T);F('#c9a878',8*T+4,5.6*T+4,20*T-8,2.6*T-8);for(let i=0;i<120;i++)F(pick(['#b5966a','#d8bc8c','#a98a60']),(8.4+rnd()*18.6)*T|0,(6.5+rnd()*1)*T|0,6,2);F('#8a7450',8*T+4,5.6*T+4,20*T-8,5);for(let i=0;i<60;i++)F(pick(['#7a4a3a','#4a5a7a','#8a6a4a','#5a3a5a','#6a7a4a']),(8.5+rnd()*18.8)*T|0,(5.9+rnd()*.3)*T|0,4,3);
  for(let i=0;i<14;i++){F('#17131f',(8+i*1.48)*T|0,5.6*T,4,2.6*T);F('#6a6874',((8+i*1.48)*T|0)+1,5.6*T,2,2.6*T)}F('#6f6579',8*T,8.1*T,20*T,5);lamps.push({x:12*T,y:8*T,r:80,c:'w'},{x:18*T,y:8*T,r:90,c:'w'},{x:24*T,y:8*T,r:80,c:'w'});
  F('#3a2618',30.6*T,3.4*T,4.8*T,1.8*T);for(let i=0;i<5;i++)F('#8b8b96',(30.8+i)*T,3.4*T,3,1.8*T);
  rack(5.4,11);rack(36.4,11);rack(36.4,14);for(const[x,y]of[[10,15.6],[20,15.6],[28,15.6],[14,20],[24,20]])table(x,y,46,'#6d5a4a');for(const[x,y]of[[5,21],[6,21],[37,21.6]])barrel(x,y);crate(38,18);crate(38,19);for(const x of[6,29,37])banner(x,9);lampsAt([[7,18],[18.6,20.8],[33,20.8],[31.6,12]],'w');for(const[x,y]of[[9,18],[26,19],[33,17]])for(let i=0;i<4;i++)F('#5a1018',x*T+rnd()*20,y*T+rnd()*10,5,3)},
 // The stands: benches in steps, a rail along the front, and the whole arena below it
 stands(){rooms(48,38,'stone','slab',[[3,17,42,3],[3,20,42,3],[3,23,42,3],[3,26,42,3],[22,29,4,6]]);
  // the arena floor, seen from above
  F('#17131f',2*T,3*T,44*T,12.4*T);F('#a98a60',2*T+4,3*T+4,44*T-8,12.4*T-8);for(let i=0;i<700;i++)F(pick(['#b5966a','#b08f64','#bb9c70','#9a7c54']),(2.4+rnd()*43)*T|0,(3.4+rnd()*11.4)*T|0,4+rnd()*8|0,2);for(const[x,y]of[[9,6],[33,6],[9,11.4],[33,11.4]]){F('#1f2e44',x*T-2,y*T-2,6*T+4,T+4);F('#3f5f86',x*T,y*T,6*T,T);F('#7f9dbb',x*T+10,y*T+5,20,1)}
  for(const[x,y]of[[6,9],[41,9]]){F('#17131f',x*T,y*T-20,10,24);F('#857a92',x*T+1,y*T-19,8,22);F('#6a6076',x*T+6,y*T-19,3,22)}
  // the far side, full of people, and the royal box
  for(let i=0;i<240;i++){const X=(2.3+rnd()*43)*T|0,Y=(1+rnd()*1.9)*T|0;F(pick(['#7a4a3a','#4a5a7a','#8a6a4a','#5a3a5a','#6a7a4a','#a07a5a']),X,Y+3,5,4);F(pick(['#d9a27c','#b97a50','#7a4a30','#eec4a4']),X+1,Y,3,3)}F('#2a1a22',19*T,.4*T,10*T,2.6*T);F('#7a1a28',19*T,.4*T,10*T,7);F('#e8bd4a',19*T,.4*T+7,10*T,1);
  // the steps, the benches and the crowd on them
  for(const[i,y]of[17,20,23,26].entries()){F('#1c1722',3*T,y*T,42*T,3);F('#857a92',3*T,y*T+3,42*T,2);F('#00000033',3*T,y*T+5,42*T,4);if(!i)continue;for(const[x,n]of[[4,14],[30,14]])add(x,y+1.5,n*T,26,R=>{R('#17111d',0,16,n*T,10);R('#8d6444',1,17,n*T-2,4);R('#6d4a32',1,21,n*T-2,4);for(let q=0;q<n*2-1;q++){if((q*7+i*3)%5==0)continue;const X=4+q*8,c=['#7a4a3a','#4a5a7a','#8a6a4a','#5a3a5a','#6a7a4a','#a07a5a','#c42b3c'][(q*5+i)%7],s=['#d9a27c','#b97a50','#7a4a30','#eec4a4'][(q*3+i)%4];R('#120c1c',X-1,2,8,16);R(c,X,9,6,8);R(s,X+1,3,4,5);R(['#241a18','#7a4a24','#c79b52','#8a8890'][(q+i)%4],X,2,6,3)}})}
  // the rail
  add(3,17.4,42*T,18,R=>{R('#17111d',0,0,42*T,5);R(BR[1],0,1,42*T,3);R(BR[2],0,1,42*T,1);for(let i=2;i<42*T;i+=9){R('#17111d',i-1,4,4,14);R(BR[1],i,4,2,13)}},{soft:1});block(3,16,42,1);
  for(const x of[5,40])banner(x,17.6);lamps.push({x:24*T,y:10*T,r:200,c:'w'})},
 // The eastern road, where Taipan stops and the fields begin. MidKnight and Darek hold this
 edge(){land(56,40,'mud');floor('hill',36,1,19,38);floor('hill',1,33,54,6);floor('town',1,16,54,8);F('#3f342c',T,16*T-3,54*T,4);F('#3f342c',T,24*T,54*T,4);for(let i=0;i<260;i++)F(pick(['#5a4a40','#7d6959','#4a3c34']),(1+rnd()*53)*T|0,(16+rnd()*8)*T|0,3+rnd()*7|0,2);
  for(const[x,y,c]of[[1,6,'c'],[11,6,'a'],[21,7,'c'],[1,25,'a'],[11,25,'c'],[21,25,'a']])house([x,y,9,6,c]);for(const x of[1,11,21])house([x,0,9,3,'c']);house([1,34,9,4,'a']);house([11,34,9,4,'c']);
  // what is left of the wall and the gate over the road
  for(const[x,y]of[[31,12.6],[31,14],[31,15.4],[31,25.8],[31,27.2],[31,28.6],[31,30]])add(x,y,40,40,R=>{R('#17131c',0,2,40,38);for(let j=0;j<5;j++)for(let i=0;i<4;i++)R(['#5f5866','#6a6372','#554f5c'][(i+j*2)%3],1+i*10-(j%2)*3,3+j*7,9,6);R('#857e8c',0,2,40,2);R('#17131c',6,0,9,3);R('#17131c',27,0,9,3)});
  for(const[x,y]of[[33.4,17],[33.4,24]])box(x|0,y,1,1);for(const[x,y]of[[35,17.6],[35,23.4]]){add(x,y,46,20,R=>{for(let i=0;i<5;i++){R('#17111d',i*9,2,5,18);R('#8d6444',i*9+1,3,3,16);R('#c9a878',i*9+1,1,3,3)}R('#17111d',0,9,46,4);R('#6d4a32',1,10,44,2)},{})}
  for(const[x,y]of[[5,9],[14,10],[24,9],[6,29],[17,28],[24,30]])blaze(x,y);cart(26,25.4);barrel(29,16);barrel(29,25);lampsAt([[6,15.4],[16,15.4],[26,15.4],[6,26],[16,26],[26,26]],'w');for(const[x,y]of[[40,8],[46,12],[51,7],[42,31],[49,34],[53,28],[38,35],[53,14]])tree(x,y,'dead');for(const[x,y]of[[44,6],[39,29],[50,30]])rock(x,y,1.3)},
 // the courtyard once the tables are out
 party(){MAPS.gate();feast()},
 gate(){rooms(52,44,'stone','cobble',[[4,4,44,9,'hill'],[22,13,8,4],[9,17,34,22],[23,39,6,4]]);F('#2a2430',22*T,13*T,8*T,6);for(let i=0;i<60;i++)F(pick(['#2a2430','#6f6579','#1c1820']),(17+rnd()*17)*T|0,(8+rnd()*13)*T|0,3+rnd()*8|0,2+rnd()*4|0);for(const[x,y]of[[18,9],[31,10],[17,21],[32,22],[28,8]])rock(x,y,1.1);lampsAt([[11,20],[39,20],[11,32],[39,32],[24,27],[27,27]]);for(const x of[11,15,34,39])banner(x,17);crest(18.2,16.8);crest(30.4,16.8);cart(12,28);cart(35,29);for(const[x,y]of[[5,6],[44,6],[9,6],[40,6]])tree(x,y,'pine')},
 camp(){land(36,28,'jungle');tent(16,12);fire(17,17);for(const[x,y]of[[9,19],[24,10]])rock(x,y);hem('palm');woods('palm',20,[[8,7,20,15]])}
};

// ---------- damage ----------
// Fighting leaves marks: holes in roofs, burnt walls, broken windows, craters, wrecked stalls. much: 0..1. area: only this part of the map
function ruin(much=1,area){mapHurt=1;const keepSeed=seed;seed=4242;const inA=(x,y)=>!area||x>=area[0]&&y>=area[1]&&x<area[0]+area[2]&&y<area[1]+area[3];
 const blob=(X,Y,r,c,ry=.7)=>{for(let y=-r*ry|0;y<=r*ry;y+=2){const u=Math.sqrt(Math.max(0,1-(y/(r*ry))**2))*r+(rnd()-.5)*r*.35;if(u>1)F(c,X-u|0,Y+y|0,u*2|0,2)}};
 // the ground first
 const n=MW*MH/34*much;for(let i=0;i<n;i++){const x=1+rnd()*(MW-3)|0,y=2+rnd()*(MH-4)|0;if(solid[y*MW+x]||solid[y*MW+x+1]||!inA(x,y))continue;const X=x*T+rnd()*12|0,Y=y*T+rnd()*10|0,q=rnd();
  if(q<.16){blob(X,Y,15+rnd()*7,'#2a222c88');blob(X,Y,11,'#1d1720');blob(X-1,Y+1,7,'#110d13');for(let j=0;j<11;j++){const a=rnd()*6.28,d=12+rnd()*8;F(pick(['#8a7c88','#5e5260','#a3949c']),X+Math.cos(a)*d|0,Y+Math.sin(a)*d*.7|0,3+rnd()*3|0,2+rnd()*2|0)}}
  else if(q<.36){B.fillStyle='#1a131a66';for(let j=0;j<4;j++)B.fillRect(X+rnd()*14-8|0,Y+rnd()*8|0,12+rnd()*14|0,3+rnd()*4|0)}
  else if(q<.62){let a=X,b=Y,k=rnd()*6.28;for(let j=0;j<15;j++){F('#1b151d',a|0,b|0,3,2);k+=(rnd()-.5)*1.3;a+=Math.cos(k)*3;b+=Math.sin(k)*2.4}}
  else for(let j=0;j<6;j++)F(pick(['#7a5234','#5b3b28','#8a7c88','#cdb596','#6a5a66']),X+rnd()*22-8|0,Y+rnd()*12|0,2+rnd()*6|0,2)}
 for(const[x,y,w,h,P]of built){if(!inA(x+w/2,y+h)||rnd()>.55+.4*much)continue;const X=x*T,Y=y*T,Wd=w*T,rh=h*T-30,fy=Y+rh+1;
  // a hole in the roof with the beams showing
  if(rh>20)for(let q=0;q<1+(Wd>110?1:0);q++){const cx=X+16+rnd()*(Wd-32)|0,cy=Y+12+rnd()*Math.max(1,rh-26)|0,r=11+rnd()*9*much;blob(cx,cy,r+3,P[3]);blob(cx,cy,r,'#130d16');for(let i=-r;i<r;i+=7)F(P[3],cx+i|0,cy-r*.6|0,2,r*1.1|0);F('#3a2620',cx-r|0,cy|0,r*2|0,2);if(rnd()<.45*much){chimneys.push({x:cx,y:cy,b:1});lamps.push({x:cx,y:cy,r:60,c:'r'})}else chimneys.push({x:cx,y:cy})}
  // soot, broken windows and a missing bite of wall
  B.fillStyle='#160f1899';for(let i=0;i<5;i++)B.fillRect(X+rnd()*(Wd-18)|0,fy+rnd()*8|0,10+rnd()*16|0,6+rnd()*14|0);
  for(let i=8;i<Wd-14;i+=26)if(rnd()<.55){F('#0f0a12',X+i,fy+6,12,13);F('#8fa6b8',X+i+1,fy+7,2,3);F('#8fa6b8',X+i+8,fy+14,3,3);F(P[3],X+i-1,fy+12,14,2)}
  const s=rnd()<.5,bx=s?X:X+Wd-20;for(let i=0;i<20;i++)F('#130d16',s?bx:bx+i,fy+i+2,s?20-i:20-i>0?1:0,1);
  for(let i=0;i<14;i++)F(pick([P[2],'#6f6874','#544d5c',P[3]]),X+rnd()*Wd|0,Y+h*T+rnd()*9|0,3+rnd()*5|0,2+rnd()*3|0)}
 // stalls smashed flat
 for(const o of objs)if(o.stall&&inA(o.x/T,o.y/T)&&rnd()<.75*much){const c=mkc(40,20),q=c.getContext('2d'),R=(k,a,b,d,e)=>{q.fillStyle=k;q.fillRect(a,b,d,e)};R('#1a1014',2,8,36,11);for(let i=0;i<9;i++)R(pick(['#6d4a32','#8d6444','#3b2720']),2+rnd()*24|0,7+rnd()*9|0,9+rnd()*6|0,2);for(let i=0;i<6;i++)R(i%2?o.stall[0]:o.stall[1],4+i*5,5+(i*7)%5,5,6);for(let i=0;i<7;i++)R(pick(['#d8462e','#e8a23a','#d9b98c','#7aa348']),rnd()*36|0,13+rnd()*5|0,3,3);o.c=c;o.stall=0}
 seed=keepSeed}
// A heap of fallen building across a street: [x, y, w, h] in tiles. Nothing gets through it.
function rubble(x,y,w,h){mapHurt=1;const keepSeed=seed;seed=x*331+y*17+5;const pw=w*T+12,ph=h*T+20,c=mkc(pw,ph),q=c.getContext('2d'),R=(k,a,b,d,e)=>{q.fillStyle=k;q.fillRect(a|0,b|0,d|0,e|0)};
 F('#1a131acc',x*T-4,y*T-2,w*T+8,h*T+6);
 for(let row=0;row<h*2+2;row++)for(let i=0;i<w*2.4;i++){const s=9+rnd()*9,a=rnd()*(pw-s),b=row*8+rnd()*5-(1-Math.abs(a/pw-.45))*4+4,k=pick(['#6f6874','#8a8290','#5b5266','#cdb596','#7d6b7e','#8a5a4c']);if(b+s*.75>ph)continue;R('#17111d',a-1,b-1,s+2,s*.75+2);R(k,a,b,s,s*.75);R(dark(k,1.3),a,b,s,2);R(dark(k,.6),a,b+s*.75-2,s,2)}
 for(let i=0;i<w+1;i++){q.save();q.translate(6+rnd()*(pw-20),8+rnd()*(ph-22));q.rotate(-.9+rnd()*1.8);R('#17111d',-1,-1,30,6);R('#4a2c26',0,0,28,4);R('#7a5234',0,0,28,1);q.restore()}
 objs.push({x:x*T-6,y:(y+h)*T,c,heap:1});block(x,y,w,h);for(let i=0;i<w*4;i++)F(pick(['#8a8290','#6f6874','#cdb596']),x*T+rnd()*w*T|0,(y+(rnd()<.5?-.7:h)+rnd()*.6)*T|0,3+rnd()*4|0,3);seed=keepSeed}
// Daren's work: a wall of raw stone, driven up out of the ground across [x, y, w, h]. t0: when it starts to rise
function crag(x,y,w,h,t0){const keepSeed=seed;seed=x*91+y*7+3;const pw=w*T+8,ph=h*T+34,c=mkc(pw,ph),q=c.getContext('2d'),R=(k,a,b,d,e)=>{q.fillStyle=k;q.fillRect(a|0,b|0,d|0,e|0)};
 for(let i=0;i<w*2.2;i++){const X=rnd()*(pw-18),W=12+rnd()*9,H=26+rnd()*(ph-30);for(let j=0;j<H;j++){const u=Math.min(1,j/12);const a=X+W/2-W/2*u;R('#17151a',a-1,ph-H+j,W*u+2,1);R(j%9==8?'#47454f':'#66636f',a,ph-H+j,W*u,1);R('#918e9b',a,ph-H+j,Math.max(1,W*u*.25),1);R('#47454f',a+W*u*.75,ph-H+j,W*u*.25,1)}}
 F('#1a131a88',x*T-4,y*T-2,w*T+8,h*T+6);objs.push({x:x*T-4,y:(y+h)*T,c,crag:1,t0});block(x,y,w,h);seed=keepSeed}
function uncrag(x,y,w,h){const i=objs.findIndex(o=>o.crag);if(i>=0)objs.splice(i,1);block(x,y,w,h,0);for(let i=0;i<w*7;i++)F(pick(['#66636f','#47454f','#918e9b']),x*T+Math.random()*w*T|0,(y+Math.random()*h)*T|0,3+Math.random()*6|0,3)}
