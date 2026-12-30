// Everything the game draws: tiles, buildings, people, portraits and the skyline.
const T=16;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const pick=a=>a[Math.floor(rnd()*a.length)];

// ---------- people ----------
// Colours follow the character art. hs: hair style. pad: shoulder armour. sp: spade on the chest. big: extra width.
const LOOK={
 mid:{top:'#75696a',leg:'#2b272c',skin:'#e8b796',hair:'#7a4a24',eye:'#3f9a4f',hs:'short',pad:'#a39494',sp:'#f3f0ee'},
 midh:{hood:'#38344a',top:'#38344a',leg:'#24202e',skin:'#e8b796',hair:'#7a4a24',eye:'#3f9a4f',hs:'hood'},
 ajax:{top:'#4a3434',leg:'#26232a',skin:'#d9a27c',hair:'#241a18',hs:'short',pad:'#a08a68',sp:'#e8d8d4',big:2},
 jol:{top:'#d44a78',leg:'#1d1a20',skin:'#f0c39a',hair:'#eec05c',hs:'pony',pad:'#e8799c',sp:'#e8e4e6'},
 darek:{top:'#b9b2ac',leg:'#5a3a26',skin:'#7a4a30',hair:'#2a211e',hs:'long',pad:'#d8d2cc',sp:'#f6e4d8',big:1},
 scar:{top:'#a81c26',leg:'#2a2226',skin:'#eebd9c',hair:'#b01a28',hs:'pony',pad:'#c42b34',sp:'#e8e4e6'},
 rix:{top:'#35352f',leg:'#23221f',skin:'#b97a50',hair:'#4a2a1a',hs:'short',pad:'#9a9a98',trim:'#d9a03a'},
 dar:{top:'#1c2538',leg:'#141b2a',skin:'#6a3f2c',hair:'#16120f',hs:'crop',pad:'#6d6d74',trim:'#2f6fd0',sp:'#f0f0f0',big:2},
 sab:{top:'#8a8a8c',leg:'#2a2624',skin:'#d09a6a',hair:'#4a2c1a',hs:'longbeard',pad:'#7a5438',cape:'#7a6246',sp:'#f0a02c',big:1},
 hav:{top:'#1c1618',leg:'#3c383a',skin:'#c0a08c',hair:'#26262a',hs:'beard',pad:'#2a1c1e',trim:'#c42018',sp:'#d02818',big:2},
 mal:{top:'#5a2468',leg:'#48185a',skin:'#dca284',hair:'#141218',hs:'pony',pad:'#8a8096',trim:'#e8d8f0'},
 df:{top:'#1c1a1c',leg:'#26262a',skin:'#c9a282',hair:'#4a2418',hs:'hat',hat:'#35303a',hi:'#6a6070',cape:'#141214',trim:'#b02828',big:1},
 rea:{top:'#26262a',leg:'#1c1c20',skin:'#0c0c12',hair:'#1a1a1e',hs:'hood',hood:'#2a2a2e',cape:'#1c1c20',eye:'#ffffff',void:1,big:1,sp:'#07060a',spo:'#ffffff'},
 cha:{top:'#a8281c',leg:'#7a1c18',skin:'#cfa284',hair:'#ece2c8',hs:'beard',pad:'#4a3c30',cape:'#1c1210',sp:'#e8a03a',big:2},
 verus:{top:'#a81c20',leg:'#241c1c',skin:'#4a1214',hair:'#4a1214',hs:'mask',pad:'#a8a4a0',cape:'#7a1216',sp:'#d8d4d0',big:3},
 sto:{top:'#1a1c24',leg:'#12131a',skin:'#dcd6c6',hair:'#c9973a',hs:'long',pad:'#20242c',cape:'#14161c',sp:'#e8e4da',eye:'#000000'},
 dead:{hood:'#1c1a1e',top:'#1c1a1e',leg:'#141216',skin:'#2a2024',hair:'#141216',hs:'hood',eye:'#ff6a3a',void:1,sp:'#ffffff'},
 cry:{top:'#1c1c22',leg:'#b9784a',skin:'#b9784a',hair:'#101014',hs:'pony',eye:'#000000',sp:'#e8e4da'},
 kor:{top:'#24272a',leg:'#17191b',skin:'#b4b6b8',hair:'#0c0c0e',hs:'beard',shaved:1,pad:'#33383c',sp:'#ffffff',big:3},
 jac:{top:'#16181e',leg:'#101218',skin:'#16181e',hair:'#14161c',hs:'jackal',pad:'#20242c',trim:'#f0cc3a',sp:'#ffffff'},
 vera:{top:'#c87020',leg:'#2a2a30',skin:'#eec4a4',hair:'#e0b84a',hs:'long',pad:'#8a8f90',trim:'#e88a2c'},
 tho:{hood:'#4a3a28',top:'#b07820',leg:'#3a2e22',skin:'#d9a27c',hair:'#4a3020',hs:'hood',pad:'#4a3a28'},
 niva:{top:'#9a2430',leg:'#33262c',skin:'#d09464',hair:'#5a2a18',hs:'long',pad:'#b02a34',sp:'#f0e0d8'},
 hard:{hood:'#33363a',top:'#2c3038',leg:'#2a2622',skin:'#c9946c',hair:'#3a2a20',hs:'hood',cape:'#3a3230',pad:'#7a7f86',trim:'#e8c02c',big:2},
 kyna:{top:'#17171a',leg:'#b9743c',skin:'#b9743c',hair:'#2e1a10',hs:'pony',trim:'#e8b020'},
 vane:{top:'#15161c',leg:'#101116',skin:'#6a4028',hair:'#14100e',hs:'crop',pad:'#22242c',trim:'#e8b020',big:1},
 bul:{top:'#1c3350',leg:'#14243a',skin:'#1c3350',hair:'#1c3350',hs:'mask',pad:'#2a4a70',trim:'#ffd83a',big:3},
 ath:{top:'#4a6076',leg:'#1c3444',skin:'#c9803e',hair:'#14181e',hs:'long',trim:'#a8c4d8',cape:'#17303e'},
 cuda:{top:'#1f5a9a',leg:'#17324e',skin:'#e0b08c',hair:'#4a3428',hs:'crop',pad:'#2a70b8',sp:'#0c1420',big:1},
 arc:{top:'#26323c',leg:'#1a2228',skin:'#6a4430',hair:'#14100e',hs:'crop',pad:'#3a4a56',trim:'#e8b820',sp:'#e8e4da',big:2},
 tri:{top:'#121014',leg:'#0e0c10',skin:'#1a1620',hair:'#121014',hs:'mask',trim:'#7a4ab0',sp:'#ffffff',big:1},
 dau:{top:'#a83c22',leg:'#2c2c30',skin:'#d9a27c',hair:'#17141a',hs:'short',pad:'#3a3c42',sp:'#ffffff',big:2},
 pyr:{top:'#23262c',leg:'#17181c',skin:'#9a6242',hair:'#9a6242',hs:'bald',pad:'#33363c',sp:'#ffffff',trim:'#ff8a2a',big:2},
 mik:{hood:'#1c1c22',top:'#1e2026',leg:'#16171b',skin:'#c08a64',hair:'#17141a',hs:'hood',pad:'#2c2e36',trim:'#b06a34',sp:'#e0202e'},
 sha:{hood:'#222228',top:'#202228',leg:'#17181c',skin:'#7a4c34',hair:'#17141a',hs:'hood',pad:'#3a3a40',trim:'#c08a3a',sp:'#e0202e'},
 // champions of the tournament who have no portrait yet
 gar:{top:'#7a6a3a',leg:'#2a2620',skin:'#c98e68',hair:'#5a3a22',hs:'short',pad:'#b0a890',trim:'#e8c02c',sp:'#ffffff',big:1},
 hel:{top:'#4a2a68',leg:'#241a30',skin:'#eec4a4',hair:'#e8d8a0',hs:'pony',pad:'#a09cb0',trim:'#b566ff',sp:'#ffffff',big:2},
 rip:{top:'#1c5a74',leg:'#122c3c',skin:'#8a5a40',hair:'#1a2c44',hs:'pony',pad:'#4a8aa4',trim:'#8fd0ff',sp:'#ffffff'},
 cre:{top:'#7a3418',leg:'#2a1e1a',skin:'#d9a27c',hair:'#b8452a',hs:'beard',pad:'#8a7a6a',trim:'#ff9a2e',sp:'#ffffff',big:1},
 dyn:{top:'#5a2a2a',leg:'#2a1a1c',skin:'#7a4a30',hair:'#17141a',hs:'bun',pad:'#8a8a94',trim:'#ff4a3e',sp:'#ffffff',big:3},
 tha:{top:'#3a4448',leg:'#20282c',skin:'#c9946c',hair:'#8a8078',hs:'crop',pad:'#8f98a4',trim:'#ff8a2a',sp:'#ffffff',big:1},
 mar:{top:'#2a3a5a',leg:'#1a2030',skin:'#a8704c',hair:'#14100e',hs:'beard',pad:'#7d8694',trim:'#4f94ff',sp:'#ffffff',big:3},
 // the Marked Spades who are only ever seen from far off
 cria:{top:'#b8d4e8',leg:'#5a7a94',skin:'#e8e4f0',hair:'#f4f8ff',hs:'long',cape:'#8fb4d0',pad:'#dcecf8',sp:'#4a6a8a'},
 heng:{top:'#4a2a1c',leg:'#2a1a14',skin:'#a8704c',hair:'#a8704c',hs:'bald',pad:'#7a5a3a',trim:'#e8a03a',sp:'#ffffff',big:3},
 vorn:{top:'#2c2438',leg:'#1a1622',skin:'#cfa284',hair:'#d8d4e0',hs:'long',cape:'#3a2a4a',pad:'#5a5068',sp:'#e8d8f0',big:1},
 cloa:{hood:'#5a2440',top:'#5a2440',leg:'#2a1420',skin:'#e4b08c',hair:'#2a1a22',hs:'hood',cape:'#3a1628',sp:'#ffd0ec'},
 dusk:{hood:'#101016',top:'#14141c',leg:'#0c0c12',skin:'#0a0a10',hair:'#101016',hs:'hood',cape:'#08080c',void:1,sp:'#d6d6e2'},
 // the three who led the riot in the Foundry district
 le1:{top:'#8a6a34',leg:'#33291f',skin:'#cf9a74',hair:'#8a8078',hs:'beard',trim:'#ffe640',pad:'#5a4a36',big:1},
 le2:{top:'#2a4a7a',leg:'#1c2434',skin:'#e8b796',hair:'#3a2a24',hs:'pony',trim:'#4f94ff'},
 le3:{top:'#7a4a64',leg:'#2e2230',skin:'#b97a50',hair:'#c9c4cc',hs:'bun',trim:'#ff80c8'},
 // the collars the rebels put on them
 verc:{top:'#c87020',leg:'#2a2a30',skin:'#eec4a4',hair:'#e0b84a',hs:'long',eye:'#4a4038',collar:1},
 mikc:{hood:'#1c1c22',top:'#1e2026',leg:'#16171b',skin:'#c08a64',hair:'#17141a',hs:'hood',eye:'#4a4038',collar:1},
 shac:{hood:'#222228',top:'#202228',leg:'#17181c',skin:'#7a4c34',hair:'#17141a',hs:'hood',eye:'#4a4038',collar:1},
 // evening clothes. {wear jol jolp} puts somebody in them
 jolp:{top:'#ff80b8',leg:'#ff80b8',skin:'#f0c39a',hair:'#eec05c',hs:'long',eye:'#ff3fa8',dress:1,gown:1},
 joln:{top:'#24345e',leg:'#24345e',skin:'#f0c39a',hair:'#eec05c',hs:'long',eye:'#ff3fa8',dress:1,gown:1},
 verb:{top:'#3a6ab0',leg:'#2a3a5a',skin:'#eec4a4',hair:'#e0b84a',hs:'long',eye:'#ff8410'},
 verw:{top:'#7a1c34',leg:'#7a1c34',skin:'#eec4a4',hair:'#e0b84a',hs:'long',eye:'#ff8410',dress:1,gown:1},
 darb:{top:'#7a1c34',leg:'#2a2226',skin:'#7a4a30',hair:'#2a211e',hs:'long',trim:'#c9973a',big:1},
 nivt:{top:'#8a7a66',leg:'#4a3e34',skin:'#d09464',hair:'#5a2a18',hs:'pony'},
 nivr:{top:'#c42030',leg:'#c42030',skin:'#d09464',hair:'#5a2a18',hs:'long',dress:1,gown:1},
 nivb:{top:'#1a1820',leg:'#1a1820',skin:'#d09464',hair:'#5a2a18',hs:'long',dress:1,gown:1},
 nivd:{top:'#7a0f1c',leg:'#7a0f1c',skin:'#d09464',hair:'#5a2a18',hs:'long',dress:1,gown:1},
 jacp:{top:'#3a3a44',leg:'#1c1c24',skin:'#16181e',hair:'#14161c',hs:'jackal',trim:'#f0cc3a'},
 arcp:{top:'#3a4a56',leg:'#1a2228',skin:'#6a4430',hair:'#14100e',hs:'crop',trim:'#e8b820',big:2},
 cap:{top:'#5a5a66',leg:'#26262e',skin:'#cf9a74',hair:'#8a8078',hs:'beard',trim:'#c42b3c'},
 sgt:{top:'#6a6a72',leg:'#2a2a32',skin:'#cf9a74',hair:'#17141d',hs:'helm',trim:'#c42b3c',sp:'#4f94ff'},
 doc:{top:'#e8e4de',leg:'#5a5660',skin:'#c98e68',hair:'#3a2a24',hs:'bun',dress:1,trim:'#c42b3c'},
 kee:{top:'#26304e',leg:'#1a2036',skin:'#d8ab8c',hair:'#8a8890',hs:'hood',hood:'#1c2440',dress:1},
 bell:{top:'#5a4a3a',leg:'#2e2620',skin:'#cf9a74',hair:'#d8d4d0',hs:'beard'},
 gold:{top:'#b8101e',leg:'#0c0a0e',skin:'#f0c8a4',hair:'#d8381c',eye:'#ffe04a',hs:'longflow',dress:1,gown:1},
 ela:{top:'#6b4a30',leg:'#4a3424',skin:'#e4b08c',hair:'#6a3f24',hs:'bun',dress:1,apron:'#eee0c4'},
 mira:{top:'#b7606f',leg:'#5b3a48',skin:'#ecc09c',hair:'#7a4a28',hs:'long',kid:1,dress:1},
 // Pawns: black plate, silver shoulders, crimson trim and a white spade. Rebels: whatever they own, and a yellow scarf.
 pwn:{top:'#24222c',leg:'#17151c',skin:'#d9a27c',hair:'#3a2a20',hs:'short',pad:'#8e8a98',trim:'#c0202e',sp:'#ffffff'},
 pwn2:{top:'#24222c',leg:'#17151c',skin:'#a8704c',hair:'#1c1614',hs:'long',pad:'#8e8a98',trim:'#c0202e',sp:'#ffffff'},
 pwn3:{top:'#1d1c24',leg:'#17151c',skin:'#c98e68',hair:'#121014',hs:'crop',pad:'#a09caa',trim:'#c0202e',cape:'#7a1420',sp:'#ffffff',big:1},
 pwn4:{top:'#24222c',leg:'#17151c',skin:'#f0c8a4',hair:'#b8452a',hs:'pony',pad:'#8e8a98',trim:'#c0202e',cape:'#7a1420',sp:'#ffffff'},
 pwn5:{top:'#1d1c24',leg:'#17151c',skin:'#7a4a30',hair:'#1d1c24',hs:'helm',pad:'#a09caa',trim:'#c0202e',sp:'#ffffff'},
 mara:{top:'#2a2630',leg:'#1c1a20',skin:'#8a5a40',hair:'#2a1c18',hs:'long',pad:'#5a5662',trim:'#ff80c8',sp:'#ffffff'},
 sabt:{top:'#15131a',leg:'#0e0c12',skin:'#4a2c20',hair:'#0c0a0c',hs:'crop',pad:'#2a2630',trim:'#5a1a14',sp:'#ff6a3a',big:3},
 reb:{hood:'#6a5236',top:'#6a5236',leg:'#4a3a2a',skin:'#cf9a74',hair:'#33241a',hs:'hood',scarf:'#f0c030'},
 reb2:{top:'#94583a',leg:'#4a4a5a',skin:'#b97a55',hair:'#26191a',hs:'short',scarf:'#f0c030'},
 reb3:{top:'#5f7a4a',leg:'#5a4430',skin:'#e0b08c',hair:'#c9853a',hs:'beard',scarf:'#f0c030',apron:'#8a6a48'},
 reb4:{hood:'#4a6a5a',top:'#7a8a6a',leg:'#3a4a40',skin:'#8a5a3c',hair:'#1c1614',hs:'hood',scarf:'#f0c030'},
 reb5:{top:'#c9b48c',leg:'#6a4a34',skin:'#7a4a30',hair:'#1c1614',hs:'bald',scarf:'#f0c030'},
 rebw:{top:'#4d78a6',leg:'#4a4458',skin:'#cf9a74',hair:'#7a4424',hs:'long',scarf:'#f0c030'},
 rebb:{top:'#8a7258',leg:'#4a3a2e',skin:'#b98a66',hair:'#5a3a26',hs:'beard',scarf:'#f0c030',apron:'#5a4230',big:3},
 worm:{top:'#5b3a34',leg:'#3a2420',skin:'#6a4a40',hair:'#3a2420',hs:'crop'},
 lynx:{top:'#8a6a48',leg:'#6a4e34',skin:'#d9b48a',hair:'#5a4030',hs:'crop',kid:1,beast:'lynx'},
 ent:{top:'#6a4a30',leg:'#4a3220',skin:'#8a6a44',hair:'#3f7a3a',hs:'crop',beast:'ent'},
 plant:{top:'#3f8a4a',leg:'#2a5a34',skin:'#c42b5a',hair:'#3f8a4a',hs:'crop',beast:'plant'},
 lynn:{top:'#a35a4b',leg:'#5a3b2c',skin:'#eec09a',hair:'#c79b52',eye:'#4a6ea8',hs:'long',kid:1,dress:1,bag:'#d8c49a',dye:1},
 fel:{top:'#6d7f5c',leg:'#46382f',skin:'#e6b48e',hair:'#ecc862',eye:'#4d3b2a',hs:'bun',dress:1,apron:'#eee0c4'},
 hj:{hood:'#5e4428',top:'#5e4428',leg:'#33261c',skin:'#241a18',hair:'#1c1412',hs:'hood',void:1,cape:'#4a3420',sp:'#5e4428'},he:{hood:'#6e5232',top:'#6e5232',leg:'#3a2c20',skin:'#241a18',hair:'#1c1412',hs:'hood',void:1,cape:'#573f26',sp:'#6e5232'},hz:{hood:'#523c28',top:'#523c28',leg:'#2a221c',skin:'#241a18',hair:'#1c1412',hs:'hood',void:1,cape:'#40301f',sp:'#523c28'},
 mida:{top:'#4f8fe0',leg:'#2f62b8',skin:'#a8dcff',hair:'#5fa8f4',eye:'#ffffff',hs:'short',pad:'#7ab4f0',sp:'#d8f0ff'},
 jon:{top:'#5c5348',leg:'#332c2c',skin:'#cf9a74',hair:'#5a3f2c',eye:'#3a2d22',hs:'beard'},
 seo:{top:'#2b2733',leg:'#191620',skin:'#cf9a74',hair:'#17141d',eye:'#222',hs:'helm',trim:'#c42b3c',sp:'#4f94ff'},
 seo2:{top:'#2b2733',leg:'#191620',skin:'#a8704c',hair:'#3a2016',hs:'helm',fem:1,trim:'#c42b3c',sp:'#4f94ff'},
 tom:{top:'#4f7a86',leg:'#40332c',skin:'#efc3a2',hair:'#c8482a',eye:'#3a6b46',hs:'short',kid:1},
 pip:{top:'#e0a83e',leg:'#5b3a48',skin:'#b97a55',hair:'#2e1d1a',eye:'#2e1d1a',hs:'bun',kid:1,dress:1},
 boy:{top:'#7d6a9a',leg:'#3a2f3a',skin:'#d9a27c',hair:'#6b452a',eye:'#2e1d1a',hs:'short',kid:1},
 girl:{top:'#b7606f',leg:'#4b3040',skin:'#e9bb96',hair:'#70422a',eye:'#2e1d1a',hs:'long',kid:1,dress:1},
 pie:{top:'#d9cdb8',leg:'#51402f',skin:'#d9976e',hair:'#8a8078',eye:'#2e1d1a',hs:'beard',apron:'#fff1d8'},
 cut:{top:'#66707c',leg:'#3a3d45',skin:'#c99a7c',hair:'#d5d9de',eye:'#3a3d45',hs:'beard'},
 fru:{top:'#a8743a',leg:'#4b3a2c',skin:'#9c6243',hair:'#26191a',eye:'#26191a',hs:'bun',dress:1,apron:'#d9b98c'},
 king:{top:'#7d1f33',leg:'#2c1b26',skin:'#eab890',hair:'#2a1a1a',eye:'#111',hs:'crown',fat:1,trim:'#e8bd4a'},
 kingb:{top:'#7d1f33',leg:'#2c1b26',skin:'#eab890',hair:'#2a1a1a',eye:'#111',hs:'short',fat:1,trim:'#e8bd4a'},
 her:{top:'#241d30',leg:'#15111d',skin:'#e4b490',hair:'#241d30',eye:'#111',hs:'hood',hood:'#241d30'},
 man:{top:'#706047',leg:'#383029',skin:'#d6a07a',hair:'#3a2a20',eye:'#222',hs:'short'},
 wom:{top:'#54708a',leg:'#38323e',skin:'#c98e68',hair:'#35231e',eye:'#222',hs:'long',dress:1}
};
const dark=(c,k=.68)=>{const n=parseInt(c.slice(1),16);return `rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`};
const sprites={};
// The spade of the Power 13, row by row: a point, two round shoulders, a notch on each side of the stem, and a foot
const SPADE9=['....#....','...###...','..#####..','.#######.','#########','#########','.##.#.##.','....#....','...###...'],SPADE5=['..#..','.###.','#####','#####','..#..','.###.'],SPADE3=['.#..','###.','####','####','.#..','###.'];
function spade_(R,c,rows,x,y,edge){const put=(q,a,b)=>rows.forEach((l,j)=>[...l].forEach((v,i)=>v=='#'&&R(q,x+i+a,y+j+b,1,1)));if(edge)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])put(edge,a,b);put(c,0,0)}
// ---------- a crowd of different people ----------
// Nameless Pawns, officers, rebels and townsfolk are dressed one at a time from these wardrobes. vary('pwn',7) is the seventh Pawn: always the same one.
const BASE=k=>k.split('~')[0];
const SKINS=['#f0c8a4','#e8b796','#d9a27c','#cf9a74','#b97a55','#a8704c','#8a5a3c','#7a4a30','#5e3826'],HAIRS=['#17141a','#2a1c18','#3a2a20','#5a3a24','#7a4a24','#9a6a34','#c9973a','#e0b84a','#b8452a','#8a8890','#d8d4d0'];
const WARD={
 // cut like MidKnight's own team: a fitted jacket in a dark or a deep color, metal shoulders, a white spade
 pwn:['#24222c','#3a2c30','#5a2028','#6a5a56','#2c3442','#4a4450','#1d1c24','#7a2028','#5a4a44','#8a8a90','#3c2438'],pwnw:['#8a2438','#24222c','#a83a58','#4a2438','#5a2028','#3a3444','#a81c26','#6a5a56'],pad:['#8e8a98','#a39494','#c8c4cc','#7a5438','#a08a68','#5a5662','#d8d2cc'],
 // leather that has been mended too often
 reb:['#6a5236','#7a5230','#5a4028','#8a6238','#4f4434','#94683f','#6b4a3a','#54503a','#7d5a44','#5c4a3a'],sc:['#f0c030','#d9a820','#c9932a','#e8cf5a'],
 civ:['#706047','#7d6a9a','#54708a','#8a4a3a','#4f7a86','#a8743a','#66707c','#8c3f4a','#c9a36a','#5a4a6a','#3f5a6a','#b7606f','#9a8a7a','#6a3a34','#c98a4a','#4a5a7a','#d9cdb8','#7a5a3a'],leg:['#383029','#3a2f3a','#4b3a2c','#26262e','#5a4430','#4a4a5a','#2e2620'],cloth:['#eee0c4','#c9b48c','#d9b98c','#c9c0b0','#a8b0b8','#b08a62']};
function vary(k,n){const id=k+'~'+n;if(LOOK[id])return id;let s=(n*7919+k.charCodeAt(0)*131+k.charCodeAt(k.length-1)*17+k.length*977)%2147483647||1;for(let i=0;i<4;i++)s=s*16807%2147483647;
 const R=()=>(s=s*16807%2147483647)/2147483647,p=a=>a[R()*a.length|0],o=q=>R()<q,L={...LOOK[k]},w=WOMEN.test(k),W=WARD;L.skin=p(SKINS);L.hair=p(HAIRS);const DARK=/7a4a30|5e3826|8a5a3c/.test(L.skin);if(DARK)L.hair=p(HAIRS.slice(0,3));
 const men=['short','short','crop','beard','bald','longbeard','long'],women=['long','long','pony','bun','crop'];
 if(/^pwn/.test(k)){Object.assign(L,{top:p(w?W.pwnw:W.pwn),leg:p(['#17151c','#26232a','#2a2226','#1d1a20']),pad:p(W.pad),trim:p(['#c0202e','#c0202e','#d0d0d8','#8a1826','#d9a03a']),hs:w?p(women):p([...men,'helm']),big:w?0:p([0,0,1,1,2]),cape:o(.3)?p(['#7a1420','#2a2630','#4a3434']):0,belt:o(.6)?p(['#8d6a4c','#a39494','#c0202e']):0,boots:p(['#5a5662','#3a2620','#14101a','#8e8a98']),sp:'#ffffff'});if(L.hs=='helm')L.big=1}
 else if(/^reb/.test(k)){const c=p(W.reb),B=k=='rebb';Object.assign(L,{top:c,leg:p(['#4a3a2a','#3a2e22','#5a4430','#40362c']),pad:0,pad1:o(.6)?p(['#4a3626','#8a7258','#6e6a66']):0,rag:1+(R()*4|0),patch:p(W.reb),strap:o(.7)?p(['#33241a','#a88a5a']):0,boots:p(['#33261c','#6a5236','#4a4038']),scarf:p(W.sc),scat:p(['neck','neck','arm','head']),apron:B?p(['#5a4230','#4a3626']):0,cape:o(.2)?dark6(c,.7):0,big:B?3:w?0:p([0,0,0,1]),hood:dark6(c,.85),hs:w?p(women):p([...men,'hood','hood'])});if(L.hs=='hood')L.scat='neck'}
 else if(/^(seo|sgt)/.test(k)){Object.assign(L,{big:w?0:p([0,0,1]),belt:p(['#c42b3c','#8d6a4c','#5a5662']),boots:p(['#14101a','#3a3444']),pad:o(.5)?p(['#4a4656','#8e8a98']):0,cape:o(.2)?'#1c1a26':0,leg:p(['#191620','#26202c','#2c2838'])});if(!w&&o(.4))L.fem=0}
 else{const kid=LOOK[k].kid;Object.assign(L,{top:p(W.civ),leg:p(W.leg),boots:p(['#33261c','#14101a','#5a4030']),vest:!w&&o(.45)?p(W.civ):0,belt:o(.35)?p(['#8d6a4c','#33241a']):0,scarf:o(.18)?p(['#8c3f4a','#4f7a86','#c9b48c','#5a4a6a']):0,cloth:p(W.cloth)});
  if(w){L.dress=kid||o(.8)?1:0;L.apron=o(kid?.25:.45)?p(W.cloth):0;L.hs=kid?p(['long','pony','bun','crop']):p([...women,'kerch','kerch','straw'])}else{L.hs=kid?p(['short','short','crop','cap','cap']):p([...men,'cap','cap','straw']);L.apron=!kid&&!L.vest&&o(.25)?p(W.cloth):0}
  if(!kid){L.big=o(.25)?1:0;if(!w&&o(.12))L.fat=2;if(o(.15))L.cape=p(['#4a3c30','#3a3444','#5a4a3a'])}}
 LOOK[id]=L;AURA[id]=AURA[k];return id}
const dark6=(c,k)=>{const n=parseInt(c.slice(1),16),h=v=>Math.min(255,v*k|0).toString(16).padStart(2,'0');return'#'+h(n>>16)+h(n>>8&255)+h(n&255)};

// dir: 0 down, 1 up, 2 left, 3 right. fr: 0..3
// The canvas leaves room around the 20 x 26 figure for hats, ears and the aura. na: leave the arms off (they are drawn swinging).
const SW=28,SH=38,SX=4,SY=10;
// Everyone in Vordane has an aura. The unnamed ones are shared out here
const AURA={mira:'u',fel:'m',man:'o',wom:'u',boy:'y',girl:'y',tom:'o',mara:'m',sabt:'r',ent:'o',plant:'u',pip:'y',pie:'o',cut:'u',fru:'o',king:'r',kingb:'r',hj:'r',he:'o',hz:'u',mida:'u',her:'y',pwn:'r',pwn2:'o',reb:'u',reb2:'o',rebw:'u',rebb:'u',seo:'u',seo2:'m',sgt:'u',cap:'y',doc:'u',kee:'u',bell:'w',gar:'y',hel:'v',rip:'u',cre:'o',dyn:'r',tha:'o',mar:'u',cria:'w',heng:'o',vorn:'v',cloa:'m',dusk:'d',le1:'y',le2:'u',le3:'m',gold:'y',ela:'u',mid:'g',midh:'g',ajax:'r',jol:'m',darek:'o',scar:'r',rix:'y',dar:'u',sab:'y',hav:'r',mal:'v',df:'r',rea:'d',cha:'r',verus:'r',sto:'d',dead:'d',cry:'d',kor:'r',jac:'y',vera:'o',tho:'y',niva:'r',hard:'y',kyna:'y',vane:'o',bul:'y',ath:'u',cuda:'u',arc:'y',tri:'v',dau:'o',pyr:'o',mik:'r',sha:'r',jon:'u',lynn:'u',lynx:'o',worm:'r'};
// Pawns, officers and rebels each get their own: red, orange, yellow or blue. About one woman in four has a pink one.
const GENERIC=/^(pwn[2-5]?|reb[2-5wb]?|seo2?|sgt|man|wom|boy|girl)(~\d+)?$/,WOMEN=/^(pwn[24]|seo2|rebw|wom|girl)(~\d+)?$/;
// A red aura is common among Pawns and officers, and rare among rebels and ordinary people: about one in fourteen
const roll=(k,r=Math.random())=>{if(WOMEN.test(k)){if(r<.25)return'm';r=(r-.25)/.75}return/^(pwn|seo|sgt)/.test(k)?'ruyo'[r*4|0]:r<.07?'r':r<.4?'u':r<.7?'y':'o'};
// a person's aura. Unnamed people keep the one they get from where they first stand
Object.assign(AURA,{jolp:'m',joln:'m',verb:'o',verw:'o',darb:'o',nivt:'r',nivr:'r',nivb:'r',nivd:'r',jacp:'y',arcp:'y',verc:'o',mikc:'r',shac:'r'});
const kin=c=>c.boss?c.au??=(!GENERIC.test(c.k)&&AURA[c.k]||{b:'u',w:'y',p:'y',k:'g'}[c.c]||c.c||'r'):c.au||(GENERIC.test(c.k)&&c.x!=null?c.au={fire:'o',water:'u',volt:'y'}[c.t]||roll(c.k,Math.abs(Math.sin(c.x*12.9898+c.y*78.233)*43758.5453)%1):AURA[c.k]||0);
const auraOf=c=>c.civ?0:kin(c);
// Eyes take the colour of the aura. A black aura leaves the whole eye black, with one pale glint. Reaper's white eyes and Deadeye's red visor are their own.
const EYE={r:'#f0281c',o:'#ff8410',y:'#ffd400',u:'#2f7cff',m:'#ff3fa8',v:'#a834ff',g:'#0fa855',d:'#0a0a0e',w:'#e8f0ff'};
const EYES={rea:'#ffffff',dead:'#ff3a2a'};
const auraK=who=>AURA[who]||'ruyo'[(who.charCodeAt(0)+who.length)%4];
const eyeOf=(who,ec)=>EYES[who]||EYE[ec]||EYE[auraK(who)];
function sprite(who,dir,fr,na,ec){
 ec=ec||auraK(who);const k=who+dir+fr+(na?'n':'')+ec;if(sprites[k])return sprites[k];
 if(LOOK[who].beast)return sprites[k]=beast(who,dir,fr,ec);
 const L=LOOK[who],c=mkc(SW,SH),g=c.getContext('2d'),R=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x+SX,y+SY,w,h)};
 const y0=L.kid?5:1,bh=L.kid?6:8,bob=fr%2,by=y0+9+bob,leg=by+bh,fx=L.fat?3:L.big|0,side=dir>1;
 const a=fr==1?2:0,b=fr==3?2:0;
 R(L.leg,side?7+(fr==1?-1:0):7,leg-1,3,24-leg-a);R(dark(L.leg),side?9+(fr==3?1:0):11,leg-1,3,24-leg-b);
 if(L.boots){R(L.boots,7,20-a,3,4);R(L.boots,11,20-b,3,4)}R('#14101a',7,23-a,3,2);R('#14101a',11,23-b,3,2);
 const bw=side?7:9,bx=(side?7:6)-fx;
 if(L.cape){R(dark(L.cape,.8),bx-2,by,bw+fx*2+4,bh+5);R(L.cape,bx-2,by,2,bh+5)}
 R(L.top,bx,by,bw+fx*2,bh);R(dark(L.top),bx+bw+fx*2-2,by,2,bh);
 if(L.dress){R(L.top,bx-1,by+bh-2,bw+2,3);R(dark(L.top),bx+bw-1,by+bh-2,2,3)}
 if(L.gown){R(L.top,bx-2,by+bh,bw+4,5);R(dark(L.top),bx+bw,by+bh,2,5);R(dark(L.top,.8),bx+3,by+bh,1,5)}
 if(L.apron&&dir!=1)R(L.apron,bx+2,by+2,bw-4,bh-1);
 if(L.vest&&dir!=1){R(L.vest,bx,by,2+fx,bh);if(!side)R(L.vest,bx+bw+fx-2,by,2+fx,bh);R('#14101a55',side?bx+2:bx+bw/2+fx|0,by+1,1,bh-1)}else if(L.vest)R(L.vest,bx,by,bw+fx*2,bh);
 if(L.rag){const q=L.rag,B=bw+fx*2;R(L.patch,bx+(q%3)*2+1,by+2+q%2,3,3);R(dark(L.patch,.6),bx+(q%3)*2+1,by+4+q%2,3,1);if(q>2)R(L.patch,bx+B-3,by+bh-4,2,2);if(L.strap)for(let i=0;i<bh-1;i++)R(L.strap,dir==1?bx+B-2-i:bx+1+i,by+i,2,1);
  for(let i=0;i<B;i+=2)R(i/2%2==q%2?L.top:dark(L.top,.75),bx+i,by+bh-1,2,2+(i*7+q*3)%4)}
 if(L.pad1){R(L.pad1,bx-2,by-1,4,4);R(dark(L.pad1),bx-2,by+2,4,1)}
 if(L.belt){R(L.belt,bx,by+bh-2,bw+fx*2,1);if(dir!=1)R('#e8d8b0',side?bx+bw-3:10,by+bh-2,2,1)}
 if(L.trim)R(L.trim,bx+1,by+(L.fat?bh-3:1),bw+fx*2-2,1);
 if(na);else if(!side){R(dark(L.top,.82),bx-2,by+1+(fr==1?1:0),2,bh-3);R(dark(L.top,.6),bx+bw+fx*2,by+1+(fr==3?1:0),2,bh-3);R(L.skin,bx-2,by+bh-2,2,2);R(L.skin,bx+bw+fx*2,by+bh-2,2,2)}
 else{R(dark(L.top,.6),9,by+2,3,bh-3);R(L.skin,9+(fr==1?1:0),by+bh-2,2,2)}
 if(L.pad){R(L.pad,bx-2,by-1,4,3);R(dark(L.pad),bx+bw+fx*2-2,by-1,4,3)}
 if(L.sp&&L.sp!=L.top&&dir!=1)spade_(R,L.sp,side?SPADE3:SPADE5,side?10:8,by+1,L.spo);
 if(L.cape&&dir==1){R(L.cape,bx-1,by,bw+fx*2+2,bh+5);R(dark(L.cape,.7),10,by+2,1,bh+2)}
 if(L.collar){R('#15131a',bx-1,by-1,bw+fx*2+2,3);R('#8a8a94',bx,by-1,bw+fx*2,1);if(dir!=1){const X=side?bx+bw+fx-4:bx+(bw>>1)-1;R('#ff2a3a',X,by-1,3,3);R('#ffb0b0',X,by-1,1,1)}}
 if(L.scarf&&L.scat=='arm')R(L.scarf,side?9:bx+bw+fx*2-1,by+2,3,2);else if(L.scarf&&L.scat!='head'){const S=L.scarf;R(S,bx,by-1,bw+fx*2,2);R(dark(S,.75),bx,by+1,bw+fx*2,1);if(dir==1)R(S,bx+bw+fx-4,by,3,7);else R(S,side?bx+1:bx+2,by+1,2,5)}
 if(L.bag){R('#7a5a3a',bx+1,by,1,bh-1);R(L.bag,side?6:4,by+bh-3,4,4)}
 const hy=y0+bob;
 R(L.skin,6,hy,9,9);R(dark(L.skin,.85),13,hy+2,2,7);
 const X=ec=='x',cross=(x,y,col='#000000')=>{for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])R(col,x+a,y+b,1,1)},ic=X?'#000000':eyeOf(who,ec),Z=[[0,0],[1,0],[2,1],[0,2],[1,2]],eye=x=>{if(ec=='z'){for(const[a,b]of Z)R('#000000',(x>9&&!side?x+1-a:(x>9?x-1:x)+a),hy+4+b,1,1);return}if(ec=='x'){const v=x>9?x-1:x;for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])R('#000000',v+a,hy+4+b,1,1);return}R(dark(L.skin,.5),x,hy+4,2,1);R(ic,x,hy+5,2,2);if(ec=='d')R('#d6d6e2',x+(x>9?0:1),hy+5,1,1)};
 if(dir==0){if(L.void){R(L.skin,7,hy+3,8,6);if(ec=='z')for(const[a,b]of Z){R('#e8e4ea',7+a,hy+4+b,1,1);R('#e8e4ea',14-a,hy+4+b,1,1)}else if(X){cross(7,hy+4,'#e8e4ea');cross(11,hy+4,'#e8e4ea')}else{R(ic,8,hy+5,2,1);R(ic,12,hy+5,2,1)}}else{eye(7);eye(12)}if(L.dye)R('#4aa3e0',7,hy+7,2,1)}
 if(side)eye(12);
 const h=L.hair;
 if(L.hs=='hood'){R(L.hood,8,hy-3,5,1);R(L.hood,6,hy-2,9,1);R(L.hood,5,hy-1,11,3);const hl=dir==1?5:8;R(L.hood,4,hy+1,2,hl);R(L.hood,side?6:15,hy+1,side?3:2,hl);R(dark(L.hood),15,hy+1,1,hl);if(dir==1){R(L.hood,5,hy,11,7);R(dark(L.hood,.7),6,hy+7,9,2);R(dark(L.hood,1.35),7,hy-2,6,1);R(dark(L.hood,1.35),5,hy,1,8);R(dark(L.hood,.45),5,hy+9,11,1);R(dark(L.hood,.75),10,hy+1,1,8)}if(dir==0)R(h,7,hy+1,7,2)}
 else if(L.hs=='helm'){if(L.fem){R(h,4,hy+3,2,9);if(!side)R(h,15,hy+3,2,9);if(dir==1)R(h,5,hy+5,11,7)}R('#17141d',5,hy-2,11,6);R('#c42b3c',5,hy+2,11,1);if(dir==1)R('#17141d',5,hy,11,7)}
 else if(L.hs=='jackal'){R(h,5,hy-2,11,7);R(h,5,hy-5,2,4);R(h,14,hy-5,2,4);R('#f0cc3a',5,hy-4,1,2);R('#f0cc3a',15,hy-4,1,2);if(dir==1)R(h,5,hy,11,9);else{R(h,side?12:8,hy+4,side?5:5,4);if(X){cross(side?11:7,hy+2,'#e8e4ea');if(!side)cross(11,hy+2,'#e8e4ea')}else{R(ic,side?12:7,hy+3,2,1);if(!side)R(ic,12,hy+3,2,1)}}}
 else if(L.hs=='mask'){R(h,5,hy-2,11,6);R(h,5,hy,2,8);R(h,14,hy,2,8);if(dir==1)R(h,5,hy,11,8);else if(X){cross(side?11:7,hy+3,'#e8e4ea');if(!side)cross(11,hy+3,'#e8e4ea')}else R(ic,side?11:7,hy+4,side?4:7,2)}
 else if(L.hs=='hat'){const H=L.hat,hi=L.hi,lo=dark(H,.6);if(dir==1)R(h,5,hy,11,7);
  // cowboy hat: tall creased crown, red band, wide brim curled up at both ends
  if(side){R(H,6,hy-7,9,6);R(H,6,hy-8,4,1);R(H,12,hy-8,3,1);R(lo,10,hy-7,2,2);R(hi,12,hy-7,2,4)}
  else{R(H,6,hy-7,9,6);R(H,6,hy-8,3,1);R(H,12,hy-8,3,1);R(lo,10,hy-7,1,3);R(hi,7,hy-7,2,4)}
  R('#d0322c',6,hy-2,9,1);R(H,2,hy-1,17,2);R(H,0,hy-3,2,3);R(H,1,hy-2,2,3);R(H,19,hy-3,2,3);R(H,18,hy-2,2,3);R(hi,3,hy-1,15,1);R(hi,0,hy-3,2,1);R(hi,19,hy-3,2,1);R(lo,4,hy+1,13,1);
  if(dir==0){R(h,8,hy+7,5,2)}
  // the bionic right eye: a brass ring round a red lens. Hidden when he faces the other way
  if(!X&&(dir==0||dir==3)){const x=side?11:6;R('#8a6a34',x,hy+3,4,4);R('#17121a',x+1,hy+4,2,2);R('#ff2a20',x+1,hy+4,2,1);R('#ffb0a0',x+1,hy+4,1,1)}}
 else if(L.hs=='bald'){R(dark(L.skin,1.1),6,hy-1,9,1)}
 else{const tuck=/cap|straw|kerch/.test(L.hs);R(h,5,hy-2,11,L.hs=='crop'?3:4);if(dir==1)R(h,5,hy,11,7);else if(side)R(h,5,hy,4,6);else{R(h,5,hy,2,5);R(h,14,hy,2,5)}
  if(/long/.test(L.hs)){R(h,4,hy+1,2,10);if(!side)R(h,15,hy+1,2,10);if(dir==1)R(h,5,hy,11,11);if(L.hs=='longflow'){const q=fr%2,l=dark(h,1.25);if(side){R(h,2-q,hy+1,4,17);R(h,1-q,hy+8,3,12);R(l,3-q,hy+4,1,13)}else{R(h,3,hy+3,3,15);R(h,2-q,hy+10,3,9);R(h,15,hy+3,3,15);R(h,16+q,hy+10,3,9);R(l,4,hy+5,1,11);R(l,16,hy+5,1,11);if(dir==1){R(h,4,hy+4,13,17);R(l,7,hy+6,1,13);R(l,12,hy+5,1,14)}}}}
  if(L.hs=='bun')R(h,8,hy-5,5,4);
  if(L.hs=='pony'){if(dir==1){R(h,8,hy-4,5,4);R(h,8,hy,5,13)}else if(side){R(h,3,hy-3,4,4);R(h,2,hy,3,10)}else{R(h,9,hy-4,5,3);R(h,15,hy-2,3,9)}}
  if(L.shaved){const q=L.skin;R(q,5,hy-2,11,4);if(dir==1)R(q,5,hy,11,7);else if(side)R(q,5,hy,4,6);else{R(q,5,hy,2,5);R(q,14,hy,2,5)}R(dark6(q,1.15),6,hy-2,6,1)}
  if(/beard/.test(L.hs)&&dir!=1)R(h,side?10:6,hy+7,side?5:9,3);
  if(tuck){const K=L.cloth,D=dark(K,.75);if(L.hs=='cap'){const C=L.vest||dark6(L.top,.8);R(C,5,hy-4,11,3);R(C,6,hy-5,9,1);R(dark(C),5,hy-1,11,1);if(dir!=1)R(dark(C),side?12:7,hy,side?5:7,1)}
   else if(L.hs=='straw'){R('#d9b872',6,hy-5,9,4);R('#a8843f',6,hy-2,9,1);R('#d9b872',2,hy-1,17,2);R('#a8843f',3,hy+1,15,1)}
   else{R(K,5,hy-3,11,4);R(K,4,hy-1,2,7);R(K,side?5:15,hy-1,2,7);R(D,5,hy+1,11,1);if(dir==1){R(K,5,hy,11,9);R(D,8,hy+7,5,2)}}}
  if(L.scat=='head'){R(L.scarf,5,hy+1,11,2);R(L.scarf,side?4:16,hy+2,2,5)}
  if(L.hs=='crown'){R('#e8bd4a',5,hy-4,11,3);R('#e8bd4a',5,hy-6,2,2);R('#e8bd4a',10,hy-6,2,2);R('#e8bd4a',14,hy-6,2,2)}}
 // outline
 const o=mkc(SW,SH),q=o.getContext('2d');for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])q.drawImage(c,x,y);
 q.globalCompositeOperation='source-in';q.fillStyle='#120c1c';q.fillRect(0,0,SW,SH);q.globalCompositeOperation='source-over';q.drawImage(c,0,0);
 if(dir==2){const m=mkc(SW,SH),z=m.getContext('2d');z.scale(-1,1);z.drawImage(o,-SW,0);return sprites[k]=m}
 return sprites[k]=o;
}
// ---------- creatures of the Jungle ----------
// The similynx: the body of a long, lean cat, the hands of a monkey, big turning ears and a tail that never stops moving.
// The ent: a stump that got up. The plant: a mouth on a stalk.
function beast(who,dir,fr,ec){const c=mkc(SW,SH),g=c.getContext('2d'),R=(k,x,y,w,h)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},side=dir>1,s=fr%2,X=ec=='x',ic=eyeOf(who,X?0:ec),E=(x,y)=>{if(ec=='z'){for(const[a,b]of[[0,0],[1,0],[2,1],[0,2],[1,2]])R('#000000',(x>14?x+1-a:x-1+a),y+b-1,1,1)}else if(X){for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])R('#000000',x+a-1,y+b-1,1,1)}else R(ic,x,y,2,2)};
 if(LOOK[who].beast=='lynx'){const f='#a07a4e',d='#6a4a2e',l='#e8cfa4',st='#4a3222',t=[0,1,0,-1][fr];
  if(side){ // on all fours, facing right
   R(d,4+(s?1:-1),26,3,9);R(d,17+(s?-2:1),26,3,9);R(f,3,19,16,7);R(l,6,25,11,2);R(f,5+(s?-1:2),26,3,10);R(f,15+(s?2:-1),26,3,10);R(l,5+(s?-1:2),34,4,2);R(l,15+(s?2:-1),34,5,2);for(const x of[6,10,14])R(st,x,19,1,4);
   R(f,1,13,2,8);R(f,0,9+t,2,5);R(f,1,7+t,4,2);R(f,5,8+t,2,4);R(st,4,11+t,2,2); // coiled tail
   R(f,16,12,9,9);R(l,20,16,6,5);R(st,25,17,1,1);R(f,15,8,3,5);R(f,21,7,3,5);R('#d98a7a',16,9,1,3);R('#d98a7a',22,8,1,3);R(st,18,12,1,3);E(21,14)}
  else{ // sitting up, long arms hanging
   R(d,8,28,4,8);R(d,16,28,4,8);R(f,9,19,10,12);if(!dir)R(l,11,20,6,10);R(f,5,20+s,3,13);R(f,20,21-s,3,13);R(l,5,32+s,3,3);R(l,20,33-s,3,3);R(l,7,34,5,2);R(l,16,34,5,2);
   R(f,21,14,2,8);R(f,22,9+t,2,6);R(f,20,7+t,3,2);R(st,19,8+t,2,2);
   R(f,8,9,12,10);R(f,5,4,5,7);R(f,18,4,5,7);if(dir){R(st,10,11,8,1);R(st,12,14,4,1);R(st,13,20,2,9)}else{R('#d98a7a',6,6,3,4);R('#d98a7a',19,6,3,4);R(l,10,13,8,6);R(st,13,16,2,1);R(st,12,17,4,1);R(st,11,9,1,3);R(st,14,9,1,3);R(st,17,9,1,3);E(10,12);E(16,12)}}}
 else if(who=='ent'){const b='#6a4a30',d='#432c1c',l='#94704a',m='#3f7a3a',M='#63a84c';
  R(d,6-(s?1:0),29,6,7);R(d,16+(s?1:0),29,6,7);R(l,5,34,8,2);R(l,16,34,8,2);R(b,6,12,16,19);R(d,18,12,4,19);R(l,7,13,2,16);R(d,11,22,1,8);R(d,15,24,1,6);
  R(b,1,16+s,6,3);R(b,0,18+s,3,9);R(d,0,26+s,1,3);R(d,2,26+s,1,3);R(b,21,17-s,6,3);R(b,25,19-s,3,9);R(d,25,27-s,1,3);R(d,27,27-s,1,3);
  R(m,4,4,20,8);R(M,6,2,9,5);R(m,14,1,8,6);R(M,17,5,6,3);R(m,2,7,5,4);R(M,8,9,3,2);R('#e8c04a',12,3,2,2);R('#e8c04a',20,8,2,2);R(b,9,0,2,4);
  if(dir!=1){R(d,side?13:9,14,side?9:10,5);E(side?17:10,15);if(!side)E(16,15);R('#1c120a',side?14:10,21,side?7:8,3);R(l,side?16:12,21,1,1);R(l,side?19:15,21,1,1)}}
 else{const v='#2f7a3c',V='#56a84c',r='#c42b5a',p='#ff8ab0',t=s?1:-1;
  R('#5a3a24',5,33,18,3);R(V,2,29,9,3);R(v,1,31,8,3);R(V,17,29,9,3);R(v,19,31,8,3);R(v,12,20,4,14);R(V,12,20,1,14);R(v,10,26,3,2);
  R(v,3,18+t,3,12);R(V,2,16+t,3,4);R(v,22,18-t,3,12);R(V,23,16-t,3,4);
  if(dir==1){R(V,5,3,18,18);R(v,8,5,12,14);for(const[x,y]of[[8,6],[15,8],[11,13]])R(r,x,y,3,3)}
  else{R(V,4,2,20,7);R(r,5,8,18,10);R('#5a0f28',7,9,14,8);R(V,4,17,20,5);for(let i=0;i<6;i++){R('#fff3d8',6+i*3,8,2,4);R('#fff3d8',7+i*3,14,2,4)}R(p,11,12,6,3);R(r,8,3,3,3);R(r,16,4,3,3);R('#f0e07a',2,10,2,4);R('#f0e07a',24,10,2,4);E(9,4);E(17,4)}}
 const o=mkc(SW,SH),q=o.getContext('2d');for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])q.drawImage(c,x,y);q.globalCompositeOperation='source-in';q.fillStyle='#120c1c';q.fillRect(0,0,SW,SH);q.globalCompositeOperation='source-over';q.drawImage(c,0,0);
 if(dir==2){const m=mkc(SW,SH),z=m.getContext('2d');z.scale(-1,1);z.drawImage(o,-SW,0);return m}return o}
// What makes a face theirs: the hat, the mask, the beard. Drawn over the plain portrait on its 40 by 40 grid
const beard_=(c,n=3)=>(R,L)=>{R(c,11,22,2,6);R(c,27,22,2,6);R(c,13,24,14,4);R(c,15,23,10,1);R(c,12,27,16,n);R('#8a4a40',17,25,6,1)};
const locks_=(R,L)=>{const h=L.hair,l='#4a3a33';for(const x of[7,10,28,31]){R(h,x,8,3,x%2?25:28);for(let y=11;y<32;y+=4)R(l,x+1,y,1,2)}R(l,14,5,1,5);R(l,19,4,1,6);R(l,24,5,1,5)};
const lash_=(R,L)=>{for(const x of[11,26])R('#1a1016',x,16,2,1);R('#1a1016',12,16,5,1);R('#1a1016',22,16,5,1)};
const lips_=c=>(R,L)=>{lash_(R,L);R(c,17,25,6,1);R(c,18,26,4,1)};
const FACE={
 df(R,L,ic){R(L.cape,3,24,8,16);R(L.cape,29,24,8,16);R(L.trim,10,26,1,14);R(L.trim,29,26,1,14);R(L.hair,16,27,8,3);R(L.hair,16,23,8,1);R('#0c0a0e',10,11,20,3);R(L.hat,10,0,20,9);R(L.hi,11,0,4,6);R(L.trim,10,7,20,3);R(L.hat,2,10,36,3);R(L.hi,3,10,14,1);R(L.hat,0,8,4,3);R(L.hat,36,8,4,3);
  // the bionic right eye, bolted on at the temple
  R('#5a4322',8,17,4,5);R('#8a6a34',11,15,8,8);R('#c9a056',12,14,6,1);R('#c9a056',11,15,1,3);R('#5a4322',12,23,6,1);R('#17121a',12,16,6,6);R('#8a1016',13,17,4,4);R('#ff2a20',14,18,2,2);R('#ffd0c8',13,17,1,1);R('#5a4322',9,18,1,1)},
 sto(R,L){const k='#0c0b10',b='#dcd6c6',d='#a39d8c';R('#17161c',9,3,22,9);R('#17161c',9,3,3,22);R('#17161c',28,3,3,22);R(b,12,9,16,14);R(b,14,23,12,5);R(d,25,10,3,12);R(k,12,14,6,7);R(k,22,14,6,7);R(k,11,13,6,1);R(k,23,13,6,1);R('#e8f0ff',15,17,2,2);R('#e8f0ff',23,17,2,2);R(k,19,20,2,3);R(k,14,25,12,1);for(let x=15;x<26;x+=2)R(k,x,24,1,3);R(L.hair,4,6,4,18);R('#e8bf62',5,8,1,12);R(L.hair,32,4,4,20);R('#e8bf62',33,6,1,12);R(L.hair,2,14,3,12);R(L.hair,35,14,3,10)},
 jac(R,L,ic){const y=L.trim;R('#0d0e13',8,9,24,22);R('#0d0e13',10,7,20,2);for(const x of[8,27]){R('#0d0e13',x,3,5,7);R('#0d0e13',x+(x<20?0:2),0,3,3);R('#3a4050',x+2,4,1,6)}R(y,12,15,2,2);R(y,14,16,3,3);R(y,26,15,2,2);R(y,23,16,3,3);R('#fff6b0',15,17,2,1);R('#fff6b0',23,17,2,1);R(y,19,9,2,5);R(y,17,21,2,2);R(y,21,21,2,2);R(y,14,22,2,4);R(y,24,22,2,4);R(y,16,26,2,3);R(y,22,26,2,3);R('#2c303c',19,20,2,9)},
 tri(R,L){R('#121014',9,3,22,27);R('#2a2533',11,4,8,3);R(L.trim,11,15,8,1);R(L.trim,21,15,8,1);R('#fff',12,16,6,2);R('#fff',14,18,4,1);R('#fff',22,16,6,2);R('#fff',22,18,4,1);R(L.trim,19,8,2,6);R(L.trim,14,24,1,5);R(L.trim,25,24,1,5);},
 bul(R,L,ic){R('#2a4a70',11,4,8,4);R('#0f1e30',19,4,2,11);R('#0f1e30',10,15,20,1);R('#fff6b0',14,17,5,1);for(const x of[15,19,23])R('#0f1e30',x,23,2,6);R('#6f8296',6,14,4,8);R('#6f8296',30,14,4,8)},
 verus(R,L,ic){R('#2c0a0e',9,3,22,27);R('#5a161a',11,4,9,4);R('#7a1216',6,27,28,5);R('#ff5a48',12,16,5,2);R('#ff5a48',23,16,5,2);R('#ffd8c8',14,16,2,1);R('#ffd8c8',24,16,2,1);R('#120406',14,21,12,9);R('#5a161a',19,21,2,9);R('#5a161a',16,24,1,4);R('#5a161a',23,24,1,4)},
 dead(R,L){R('#12161d',10,10,20,20);R('#ff6a3a',11,16,18,3);R('#ffc09a',14,17,8,1);R('#1f2630',10,21,20,9);R('#12161d',19,21,1,9)},
 rea(R){R('#e8f0ff',12,17,5,3);R('#e8f0ff',23,17,5,3);R('#ffffff',13,18,3,1);R('#ffffff',24,18,3,1);R('#5a6480',11,20,2,3);R('#5a6480',27,20,2,3);R('#2c3040',17,23,6,2);R('#2c3040',19,25,2,3)},
 cry(R,L,ic){const k='#0a090d';R(k,11,15,7,1);R(k,21,15,8,1);R(k,11,21,6,1);R(k,22,21,6,1);R(k,11,16,1,5);R(k,17,16,1,4);R(k,21,16,1,4);R(k,27,16,1,5);R('#1a1016',17,25,6,2)},
 darek:locks_,
 cha(R,L){const h=L.hair,d='#c8bb98';R(h,11,24,18,8);R(h,13,32,14,4);R(h,16,36,8,2);R(h,13,22,14,3);R(d,15,29,1,6);R(d,20,30,1,7);R(d,25,29,1,6);R('#7a3a35',17,26,6,1);R(h,12,13,6,2);R(h,22,13,6,2);R(h,8,1,8,4);R(h,20,1,11,4);R(d,14,4,1,5);R(d,23,4,1,5)},
 kor(R,L){const h=L.hair;R('#c8cacc',10,4,20,8);R('#b4b6b8',9,7,22,7);R('#8e9092',28,7,3,11);R('#dcdee0',13,5,7,2);R('#0c0c0e',11,14,7,1);R('#0c0c0e',22,14,7,1);R('#b4b6b8',10,14,1,4);R(h,13,30,14,6);R(h,16,36,8,3)},
 sab(R,L){R('#6e4630',14,5,1,5);R('#6e4630',24,5,1,5);R('#6e4630',17,28,1,3);R('#6e4630',22,28,1,3);R('#b09468',3,30,9,5);R('#b09468',28,30,9,5)},
 hav(R,L){R('#4a4a50',9,9,3,6);R('#4a4a50',28,9,3,6);R(L.trim,4,30,8,1);R(L.trim,28,30,8,1)},
 arc:beard_('#14100e'),vane:beard_('#14100e',2),pyr:beard_('#1c1412',4),hard(R){R('#8a6248',12,26,16,2);R('#8a6248',14,23,12,1);R('#7a3a35',17,25,6,1);R('#e8c02c',7,4,1,28);R('#e8c02c',32,4,1,28)},
 dar(R){R('#6a3f2c',12,10,16,2)},
 cuda(R){R('#e0b08c',12,10,16,3);R('#4a3428',12,9,16,1)},
 mal(R,L){lips_('#a03a5c')(R,L);R('#2c2838',13,5,6,1);R('#2c2838',31,8,1,12);R('#b0a4bc',4,28,9,5);R('#8a8096',27,28,9,5);R('#d0c6da',5,28,3,2);R('#d0c6da',30,28,3,2)},
 scar(R,L){lips_('#8a2430')(R,L);R(L.hair,12,10,5,4);R(L.hair,18,10,3,5);R(L.hair,24,10,4,3);R(L.hair,10,14,2,12);R('#e0485a',14,5,6,1);R('#e0485a',31,8,1,12)},
 jol(R,L){lips_('#b8485c')(R,L);R(L.hair,12,10,5,4);R(L.hair,18,10,4,3);R(L.hair,24,10,4,4);R(L.hair,10,14,2,13);R(L.hair,28,14,2,11);R('#fff0a8',13,5,6,1);R('#fff0a8',31,8,1,12)},
 kyna(R,L){lips_('#7a3028')(R,L);R(L.hair,10,14,2,8);R('#5a3a26',13,5,7,1)},
 vera(R,L){lips_('#b8485c')(R,L);R('#fff0a8',12,5,5,1);R('#fff0a8',8,12,1,16);R('#fff0a8',30,12,1,16);R(L.skin,19,8,3,4)},
 ath(R,L){lips_('#7a3028')(R,L);R('#33404e',12,5,5,1);R('#33404e',8,12,1,16);R('#33404e',30,12,1,16);R(L.skin,18,8,3,4)},
 niva(R,L){lips_('#a8303c')(R,L);R('#8a4a2c',20,5,7,1);R('#8a4a2c',8,12,1,16);R('#8a4a2c',30,12,1,16);R(L.skin,15,8,3,4)},
 sha(R,L){lips_('#6a2c2c')(R,L)},
 mid(R,L){R('#9a6236',13,5,6,1);R('#9a6236',21,6,5,1);R(L.hair,17,2,4,2);R(L.hair,24,3,5,2)},
 ajax(R,L){R('#3e2c28',13,5,6,1);R(L.hair,11,2,4,3);R(L.hair,18,1,5,3);R(L.hair,26,2,4,3);R('#b0906c',3,29,10,4);R('#7a6248',27,29,10,4)},
 tho(R){R('#6a5438',9,4,12,1);R('#e8c02c',7,30,26,1)}
};
const MASKED=/^(bul|verus|dead|rea|jac|tri|sto)$/;
for(const[a,b]of[['jolp','jol'],['joln','jol'],['verb','vera'],['verw','vera'],['verc','vera'],['darb','darek'],['nivt','niva'],['nivr','niva'],['nivb','niva'],['shac','sha']])FACE[a]=FACE[b];
// halo: the colour of an aura that has just changed, drawn round the head and shoulders
function portrait(cv,who,smile,ec,halo){
 const g=cv.getContext('2d'),L=LOOK[who],R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 if(!L){R('#f0c98a',0,0,40,40);R('#fff1d8',9,6,22,28);for(let i=0;i<5;i++)R('#a8703f',13,11+i*4,i==4?8:14,1);return}
 const gr=g.createLinearGradient(0,0,0,40);gr.addColorStop(0,'#5d4274');gr.addColorStop(1,'#c4694f');g.fillStyle=gr;g.fillRect(0,0,40,40);if(halo){g.fillStyle='#140a1ccc';g.fillRect(0,0,40,40);for(const[n,al]of[[6,.25],[4,.45],[2,1]]){g.globalAlpha=al;g.fillStyle=halo;g.fillRect(9-n,2-n,22+n*2,30+n);g.fillRect(4-n,28-n,32+n*2,14+n*2)}g.globalAlpha=1}
 const h=L.hair,s=L.skin,sh=dark(s,.8);
 if(/long/.test(L.hs)){R(dark(h),8,8,24,26)}
 if(L.hood)R(dark(L.hood,.6),8,24,24,9);
 R(L.top,5,31,30,9);R(dark(L.top),26,31,9,9);R(sh,16,27,8,6);
 if(L.sp&&L.sp!=L.top){R(L.top,13,31,14,3);if(L.trim){R(L.trim,12,31,2,2);R(L.trim,26,31,2,2)}}else if(L.trim)R(L.trim,18,33,4,5);
 R(s,11,9,18,19);R(s,13,28,14,2);R(sh,25,12,4,16);
 const ic=eyeOf(who,ec);const E=x=>{R('#fff',x,17,5,4);R(ic,x+1,17,3,4);R(AURA[who]=='d'?'#d6d6e2':dark(ic,.4),x+2,AURA[who]=='d'?17:18,1,AURA[who]=='d'?1:2);R(dark(h,.7),x-1,14,6,1)};E(12);E(22);
 R(sh,19,21,2,2);
 if(smile){R('#6e2430',16,25,8,1);R('#6e2430',15,24,1,1);R('#6e2430',24,24,1,1);R('#fff',17,25,6,1)}else R('#7a3a35',17,25,6,1);
 if(L.hs=='hood'){R(L.hood,7,3,26,6);R(L.hood,5,6,6,26);R(L.hood,29,6,6,26);R(dark(L.hood),30,8,5,24);R(h,11,9,18,3);R(h,13,12,3,2);R(h,20,12,4,3)}
 else if(L.hs=='jackal'){R(h,8,16,24,13);R(ic,12,17,6,3);R(ic,22,17,6,3);R(dark(h,.6),15,23,10,8)}
 else if(L.hs=='mask'){R(h,9,3,22,11);R(h,9,13,4,16);R(h,27,13,4,16);if(who=='bul'||who=='verus'){R(h,9,3,22,27);R(ic,12,17,16,3)}}
 else if(L.hs=='bald'){R(dark(s,1.08),13,7,14,3)}
 else if(L.hs=='helm'){if(L.fem){R(h,7,10,4,22);R(h,29,10,4,22)}R('#17141d',9,3,22,11);R('#c42b3c',9,12,22,2)}
 else{R(h,10,4,20,7);R(h,9,7,3,11);R(h,28,7,3,11);R(h,13,11,5,2);R(h,21,11,4,1);if(L.hs=='bun')R(h,15,0,10,5);if(L.hs=='pony'){R(h,17,0,12,5);R(h,30,4,5,20)}
  if(/long/.test(L.hs)){R(h,7,10,4,22);R(h,29,10,4,22)}
  if(/beard/.test(L.hs)){R(h,10,23,3,6);R(h,27,23,3,6);R(h,12,27,16,5);R(h,14,23,12,1)}
  if(L.hs=='cap'){const C=L.vest||dark6(L.top,.8);R(C,8,2,24,8);R(dark(C),8,9,24,2);R(dark(C,.5),11,11,18,2)}if(L.hs=='straw'){R('#d9b872',10,0,20,9);R('#a8843f',10,7,20,2);R('#d9b872',2,9,36,4)}if(L.hs=='kerch'){R(L.cloth,8,2,24,9);R(L.cloth,7,8,4,20);R(L.cloth,29,8,4,20);R(dark(L.cloth,.75),9,11,22,1)}if(L.scat=='head')R(L.scarf,9,10,22,3);
  if(L.hs=='crown'){R('#e8bd4a',9,2,22,4);R('#e8bd4a',9,0,4,3);R('#e8bd4a',18,0,4,3);R('#e8bd4a',27,0,4,3)}}
 if(L.void){R(L.skin,10,10,20,20);R(ic,12,18,6,2);R(ic,22,18,6,2)}
 if(L.pad){R(L.pad,4,30,8,6);R(dark(L.pad),28,30,8,6)}
 if(FACE[BASE(who)]){FACE[BASE(who)](R,L,ic);if(smile&&!MASKED.test(who)){R('#6e2430',16,25,8,1);R('#6e2430',15,24,1,1);R('#6e2430',24,24,1,1);R('#fff',17,25,6,1);R('#6e2430',17,26,6,1)}}
 if(L.sp&&L.sp!=L.top)spade_(R,L.sp,SPADE9,/^(cha|kor)$/.test(who)?26:16,31,L.spo||dark(L.top,.45));
 if(L.collar){R('#15131a',11,28,18,3);R('#8a8a94',11,28,18,1);R('#ff2a3a',18,28,4,3);R('#ffb0b0',18,28,1,1)}
 if(L.scar)R('#f0c3a0',14,14,1,10);
 if(L.dye){R('#4aa3e0',12,23,3,2);R('#d99a7a',25,22,3,1)}
}

// ---------- skyline (title, rooftop, ending) ----------
const stars=Array.from({length:60},()=>[rnd(),rnd()*.5,rnd()]);
const roofs=[0,1,2].map(()=>Array.from({length:40},()=>[rnd(),rnd(),rnd()]));
const W0=w=>w>260?70:20;
// cx, base: the middle of the foot of the castle. ht: how high the great keep stands. beam: draws only the outline black, for a castle seen far off
function castleOf(g,cx,base,ht,w,t,night=1,o={}){const st='#0b0910',st2='#16131c',ed='#2e2838',lit='#4a4058',R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))},pl=.8+.2*Math.sin(t*1.7),n=ht/210;cx=Math.round(cx);
 const glow_=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(255,40,54,${a})`);q.addColorStop(1,'rgba(255,30,50,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 glow_(cx,base-ht*.55,ht*.75,.34*pl);
 // stained glass: a pointed window, leaded, burning red from inside
 const glass=(x,y,a,b)=>{x=Math.round(x);y=Math.round(y);a=Math.max(3,Math.round(a));b=Math.max(5,Math.round(b));glow_(x+a/2,y+b/2,b*1.1,.35*pl);for(let i=0;i<a/2;i++)R('#e0202e',x+i,y-i,a-i*2,1);R('#e0202e',x,y,a,b);R('#ff6a5a',x+1,y+1,Math.max(1,a*.3),b*.45);R('#8a0f1c',x+a*.55,y+b*.5,Math.max(1,a*.35),b*.45);R('#ffb04a',x+a*.4,y+b*.3,1,2);R(st,x+(a>>1),y-a/2,1,b+a/2);for(let j=4;j<b;j+=5)R(st,x,y+j,a,1)};
 // a tower with battlements or a spire
 const tow=(x,a,b,sp,win=1)=>{const y=base-b;R(st,x-a/2,y,a,b);R(st2,x-a/2,y,a*.55,b);R(ed,x-a/2,y,1,b);for(let j=6;j<b;j+=7)for(let i=(j%2)*4;i<a-3;i+=9)if((i*7+j*3)%5==0)R(ed,x-a/2+i,y+j,4,1);R(st,x-a/2-3,y,a+6,5);R(ed,x-a/2-3,y,a+6,1);for(let i=0;i<=a/7;i++)R(st,x-a/2-3+i*(a+2)/(a/7|0||1),y-4,4,5);
  if(sp){const H=a*sp;for(let j=0;j<H;j++){const u=(1-j/H)*(a+4)/2;R(j%6?st:st2,x-u,y-4-j,u*2,1)}R(ed,x,y-4-H-5,1,6)}if(win)for(let j=0;j<b/52-.4;j++)glass(x-a*.14,y+14+j*36,a*.28,a*.55)};
 const f=ht/210;for(const[dx,a,b,s]of[[-118,26,70,1.3],[118,26,70,1.3],[-92,30,104,1.4],[92,30,104,1.4],[-60,34,142,1.5],[60,34,142,1.5]])tow(cx+dx*f,a*f,b*f,s);
 R(st,cx-130*f,base-46*f,260*f,46*f+40);R(ed,cx-130*f,base-46*f,260*f,1);for(let i=0;i<260*f;i+=9)R(st,cx-130*f+i,base-46*f-4,5,5);
 // the great keep, with two needles at its corners and the tallest tower rising out of it
 tow(cx,26*f,208*f,2.1,0);glass(cx-3*f,base-196*f,7*f,14*f);tow(cx-34*f,17*f,186*f,2,0);tow(cx+34*f,17*f,186*f,2,0);tow(cx,78*f,164*f,0,0);
 // rose window, lancets and the gate
 const ry=base-140*f,rr=11*f;glow_(cx,ry,rr*2.4,.5*pl);for(let y=-rr;y<=rr;y++){const u=Math.sqrt(rr*rr-y*y);R('#d81c2a',cx-u,ry+y,u*2,1)}for(let i=0;i<8;i++){const a=i*.785;for(let k=2;k<rr;k++)R(i%2?st:'#ff8a5a',cx+Math.cos(a)*k,ry+Math.sin(a)*k,1,1)}R('#ffcf7a',cx-1,ry-1,3,3);
 for(const x of[-31,24])for(const y of[128,86])glass(cx+x*f,base-y*f,7*f,20*f);for(const x of[-108,-78,-52,46,72,102])glass(cx+x*f,base-34*f,6*f,14*f);
 // the banner
 const s=Math.max(29,Math.round(46*f)),bw=s+8,bh=Math.round(s*1.75),bx=cx-(bw>>1),by=Math.round(base-122*f),sw=i=>Math.round(Math.sin(t*1.4+i*.09)*Math.min(1.6,i*.02));R('#c9973a',bx-3,by-3,bw+6,3);for(let i=0;i<bh;i++){const u=i>bh-bw/2?(i-(bh-bw/2)):0;R(i%2?'#8a1826':'#931c2a',bx+sw(i),by+i,bw,1);R('#c9973a',bx+sw(i),by+i,1,1);R('#c9973a',bx+bw-1+sw(i),by+i,1,1);if(u>0)R(st2,cx-u*.6+sw(i),by+i,u*1.2,1)}
 const im=s>40?EMBI:EMBS;if(im.complete&&im.naturalWidth)g.drawImage(im,cx-(s>>1)+sw(20),by+Math.round(bh*.14),s,s)}
function skyline(g,w,h,t,night,duo,low=.8){
 const s=g.createLinearGradient(0,0,0,h*.8),C=night?['#140e2a','#33214f','#7a3357']:['#4a2c66','#b34a5e','#ffb25e'];
 C.forEach((c,i)=>s.addColorStop(i/2,c));g.fillStyle=s;g.fillRect(0,0,w,h);
 const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
 if(night)stars.forEach(([x,y,b])=>{if(Math.sin(t*2+b*9)>-.6)R('#e8d8ff',x*w,y*h,1,1)});
 else for(let i=0;i<6;i++)R(i%2?'#e2736a':'#c65a68',((i*71+t*2)%(w+90))-90,h*(.2+i*.07),80-i*6,3);
 const hz=h*.66,cx=w>260&&low==.7?w*.66:w*.5,far=night?'#3a2450':'#8f4562',mid=night?'#2a1a3f':'#6a3154',near=night?'#1c1230':'#46223f';
 // Spire
 const sx=cx+w*.27;R(far,sx-6,hz-h*.24,12,h*.3);for(let i=0;i<14;i++)R(far,sx-6+i*.45,hz-h*.24-i*2,12-i*.9,2);for(let i=0;i<5;i++)R('#ffcf7a',sx-1,hz-h*.2+i*9,2,4);
 roofs[0].forEach(([a,b],i)=>R(far,i*13-6,hz-14-a*22,14,80));
 // The Tower of Dominion: a castle the size of a mountain. Black stone, red stained glass, the banner of the Power 13
 castleOf(g,cx,hz+30,Math.min(h*.5,w*.95),w,t,night);
 roofs[1].forEach(([a,b,c],i)=>{const x=i*21-8,y=hz+8-a*20;R(mid,x,y,22,150);for(let j=0;j<5;j++)R(mid,x+j*2,y-j,22-j*4,1);if(b>.35)R('#ffcf7a',x+6+c*6,y+9,3,4);if(c>.6)R('#7fd8ff',x+4,y+20,2,3)});
 roofs[2].forEach(([a,b,c],i)=>{const x=i*31-12,y=hz+34-a*16;R(near,x,y,32,300);for(let j=0;j<7;j++)R(near,x+j*2,y-j,32-j*4,1);if(b>.3)R('#ffcf7a',x+8,y+11,5,6);if(c>.4)R('#ffb25e',x+19,y+11,5,6);if(a>.6)R(near,x+22,y-12,5,12)});
 // foreground roof
 const fy=h*low,fc=night?'#120b20':'#2a1530';R(fc,0,fy,w,h);R(night?'#33214f':'#8a4250',0,fy,w,1);
 for(let j=0;j<h-fy;j+=6)for(let i=(j/6%2)*5;i<w;i+=10){R(night?'#1d1331':'#3a1e3c',i,fy+j+1,9,4)}
 if(duo){const seat=(k,x)=>{const c=sprite(k,1,0);g.drawImage(c,0,0,SW,29,x-SX,fy-15-SY,SW,29)};seat('midh',cx-26);seat('lynn',cx-6)}
 else{const c=sprite('mid',1,0);g.drawImage(c,cx-W0(w)-8,fy-67,56,76)}
}
