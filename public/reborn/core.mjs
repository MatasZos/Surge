// SURGE REBORN — deterministic simulation, independent of the renderer.
export const UNITS = {
  "shooter": {
    "name": "Rifleman",
    "cost": 85,
    "hp": 180,
    "damage": 34,
    "rate": 0.9,
    "range": 10,
    "cooldown": 1.2,
    "role": "Reliable lane fire",
    "color": "#65e8ff",
    "art": [
      "defenders/shooter/Idle.png",
      68,
      72,
      7
    ]
  },
  "generator": {
    "name": "Reactor",
    "cost": 65,
    "hp": 145,
    "damage": 0,
    "rate": 6,
    "range": 0,
    "cooldown": 3,
    "role": "Produces 38 energy",
    "color": "#ffe081",
    "art": [
      "defenders/generator/Idle.png",
      568,
      648,
      2
    ]
  },
  "barricade": {
    "name": "Bulwark",
    "cost": 100,
    "hp": 850,
    "damage": 0,
    "rate": 1,
    "range": 0,
    "cooldown": 3,
    "role": "Heavy armour",
    "color": "#b0a3ff",
    "art": [
      "defenders/barricade/Idle.png",
      40,
      40,
      4
    ]
  },
  "dualbarrel": {
    "name": "Twinfire",
    "cost": 160,
    "hp": 210,
    "damage": 28,
    "rate": 0.65,
    "range": 10,
    "cooldown": 2.5,
    "role": "Twin projectiles",
    "color": "#ffab71",
    "art": [
      "defenders/dualbarrel/Idle.png",
      96,
      96,
      6
    ]
  },
  "cryogunner": {
    "name": "Cryo",
    "cost": 125,
    "hp": 170,
    "damage": 19,
    "rate": 1.1,
    "range": 10,
    "cooldown": 2,
    "role": "Slows ground robots",
    "color": "#82bfff",
    "art": [
      "defenders/cryogunner/Idle.png",
      128,
      128,
      5
    ]
  },
  "landmine": {
    "name": "Mine",
    "cost": 70,
    "hp": 90,
    "damage": 330,
    "rate": 2.5,
    "range": 0.55,
    "cooldown": 4,
    "role": "Area burst after arming",
    "color": "#ff765f",
    "art": [
      "defenders/landmine/Idle.png",
      80,
      80,
      13
    ]
  },
  "scrapper": {
    "name": "Scrapper",
    "cost": 140,
    "hp": 310,
    "damage": 260,
    "rate": 3.3,
    "range": 1.2,
    "cooldown": 3,
    "role": "Close range execution",
    "color": "#b8ff84",
    "art": [
      "defenders/scrapper/Slime.png",
      32,
      25,
      4
    ]
  },
  "tesla": {
    "name": "Arc Coil",
    "cost": 185,
    "hp": 200,
    "damage": 56,
    "rate": 1.1,
    "range": 4.2,
    "cooldown": 3,
    "role": "Chains across lanes",
    "color": "#c697ff"
  },
  "medic": {
    "name": "Repair Bot",
    "cost": 115,
    "hp": 190,
    "damage": 40,
    "rate": 2.1,
    "range": 1.6,
    "cooldown": 2,
    "role": "Repairs adjacent units",
    "color": "#68ffb6"
  }
};
Object.assign(UNITS, {
  "railgun": {
    "name": "Railgun",
    "cost": 210,
    "hp": 185,
    "damage": 105,
    "rate": 2.5,
    "range": 10,
    "cooldown": 3,
    "role": "Pierces every robot in a lane",
    "color": "#79eaff",
    "unlock": 4
  },
  "flamer": {
    "name": "Hellfire",
    "cost": 145,
    "hp": 285,
    "damage": 32,
    "rate": 0.45,
    "range": 2.1,
    "cooldown": 2,
    "role": "Burns groups of ground enemies",
    "color": "#ff944c",
    "unlock": 3
  },
  "mortar": {
    "name": "Siege Mortar",
    "cost": 200,
    "hp": 180,
    "damage": 115,
    "rate": 2.6,
    "range": 10,
    "cooldown": 3,
    "role": "Lobs shells across lanes",
    "color": "#ffcf73",
    "unlock": 5
  },
  "aegis": {
    "name": "Aegis",
    "cost": 175,
    "hp": 460,
    "damage": 0,
    "rate": 3,
    "range": 1.55,
    "cooldown": 3,
    "role": "Shields nearby defenders",
    "color": "#69ffe0",
    "unlock": 6
  },
  "sniper": {
    "name": "Ghost",
    "cost": 240,
    "hp": 150,
    "damage": 220,
    "rate": 3.2,
    "range": 10,
    "cooldown": 4,
    "role": "Targets the strongest robot",
    "color": "#c8a9ff",
    "unlock": 7
  },
  "swarm": {
    "name": "Drone Hive",
    "cost": 220,
    "hp": 230,
    "damage": 58,
    "rate": 1.35,
    "range": 8,
    "cooldown": 4,
    "role": "Hunts flying enemies across lanes",
    "color": "#96f5ad",
    "unlock": 8
  }
});
export const ENEMIES = {
  "melee": {
    "name": "Executioner",
    "hp": 130,
    "speed": 0.48,
    "damage": 22,
    "rate": 0.9,
    "color": "#ff8d71",
    "art": [
      "enemies/executioner/Idle.png",
      100,
      100,
      4
    ]
  },
  "ranged": {
    "name": "Wraith",
    "hp": 155,
    "speed": 0.37,
    "damage": 27,
    "rate": 1.9,
    "color": "#b694ff",
    "art": [
      "enemies/wizard/Fly.png",
      80,
      80,
      6
    ]
  },
  "crusher": {
    "name": "Crusher",
    "hp": 560,
    "speed": 0.24,
    "damage": 78,
    "rate": 1.7,
    "color": "#ffa75f",
    "art": [
      "enemies/crusher/Walk.png",
      80,
      64,
      16
    ]
  },
  "drone": {
    "name": "Drone",
    "hp": 105,
    "speed": 0.84,
    "damage": 35,
    "rate": 1,
    "color": "#ffc56c",
    "art": [
      "enemies/flying/drone-flight.png",
      48,
      48,
      4
    ]
  },
  "hijacker": {
    "name": "Hijacker",
    "hp": 180,
    "speed": 0,
    "damage": 0,
    "rate": 1,
    "color": "#ff78a6",
    "art": [
      "enemies/flying/hijacker-hover.png",
      96,
      96,
      4
    ]
  },
  "leech": {
    "name": "Sapper",
    "hp": 220,
    "speed": 0.4,
    "damage": 20,
    "rate": 1.2,
    "color": "#77d6a1"
  },
  "titan": {
    "name": "Overlord",
    "hp": 2600,
    "speed": 0,
    "damage": 65,
    "rate": 2.8,
    "color": "#f45679",
    "art": [
      "enemies/overlord/character.png",
      100,
      100,
      4
    ]
  }
};
Object.assign(ENEMIES, {
  "runner": {
    "name": "Razor Hound",
    "hp": 85,
    "speed": 1.15,
    "damage": 20,
    "rate": 0.65,
    "color": "#ffad72"
  },
  "shieldbot": {
    "name": "Phalanx",
    "hp": 400,
    "speed": 0.31,
    "damage": 37,
    "rate": 1.2,
    "color": "#77adff"
  },
  "splitter": {
    "name": "Brood Walker",
    "hp": 280,
    "speed": 0.38,
    "damage": 27,
    "rate": 1,
    "color": "#d2e879"
  },
  "healer": {
    "name": "Mender",
    "hp": 220,
    "speed": 0.34,
    "damage": 12,
    "rate": 2,
    "color": "#75ffc5"
  },
  "bomber": {
    "name": "Kamikaze",
    "hp": 145,
    "speed": 0.65,
    "damage": 120,
    "rate": 1,
    "color": "#ff674f"
  },
  "wraith": {
    "name": "Phase Stalker",
    "hp": 180,
    "speed": 0.56,
    "damage": 34,
    "rate": 1,
    "color": "#cc90ff"
  }
});
export const RELICS = [
  {
    "id": "damage",
    "name": "Overclock",
    "desc": "+25% weapon damage"
  },
  {
    "id": "speed",
    "name": "Rapid cycling",
    "desc": "20% faster attack and repair cycles"
  },
  {
    "id": "income",
    "name": "Reactor boost",
    "desc": "+35% energy generation"
  },
  {
    "id": "armor",
    "name": "Nanoplating",
    "desc": "+25% health to all units, including future deployments"
  },
  {
    "id": "repair",
    "name": "Emergency repairs",
    "desc": "Restore 180 base HP and gain 90 energy"
  },
  {
    "id": "ability",
    "name": "Capacitor",
    "desc": "Reduce EMP cooldown by 5 seconds (min 12)"
  },
  {
    "id": "salvage",
    "name": "Salvage protocol",
    "desc": "+8 energy for every robot defeated"
  },
  {
    "id": "discount",
    "name": "Supply lines",
    "desc": "10% cheaper deployments (minimum 55% of base price)"
  }
];
RELICS.push(
 {id:"crit",name:"Critical systems",desc:"+15% critical strike chance"},
 {id:"burn",name:"Thermite",desc:"+50% burn damage"},
 {id:"barrier",name:"Fortress",desc:"+140 maximum base integrity and restore 140 HP"},
 {id:"ordnance",name:"Orbital battery",desc:"Reduce orbital strike cooldown by 8 seconds"},
 {id:"recycle",name:"Recycling",desc:"+15 percentage points recall refund, up to 100%"},
 {id:"reserve",name:"Emergency reserve",desc:"+260 energy now"}
);
export const DISTRICTS=["SUBSTATION","NEON RUINS","FROZEN WASTES","FOUNDRY","VOID TERMINAL","MACHINE CITADEL"];
export const CAMPAIGN_WAVES=18;
export const BOSSES=[
 {name:"OVERLORD / SENTINEL",color:"#ff667d",attack:"cannon"},
 {name:"TEMPEST / STORM ENGINE",color:"#71caff",attack:"crossfire"},
 {name:"FROST TYRANT",color:"#b5e7ff",attack:"freeze"},
 {name:"INFERNO / SIEGE CORE",color:"#ff9a4c",attack:"bombard"},
 {name:"NULL / VOID ARCHITECT",color:"#ce8bff",attack:"drain"},
 {name:"OMEGA / MACHINE GOD",color:"#ff517b",attack:"annihilation"}
];
function rngFor(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
export function createRun({seed=Date.now(),difficulty="standard",endless=false}={}){
 const random=rngFor(seed), factor={story:.78,standard:1,veteran:1.3}[difficulty]??1;
 const s={seed,difficulty,endless,wave:1,phase:"prep",prep:12,time:0,energy:390,base:750,baseMax:750,score:0,kills:0,placed:0,units:[],enemies:[],shots:[],events:[],queue:[],cards:[],cooldowns:{},mod:{damage:1,speed:1,income:1,armor:1,ability:32,salvage:0,discount:1,crit:0,burn:1,orbital:45,refund:.45},emp:0,orbital:0,charge:0,clock:0,boss:null,total:0,cleared:0,sector:0,weather:"clear",relics:[],nextSpawn:0,serial:0};
 const emit=(kind,data={})=>s.events.push({kind,...data});
 const unit=(id)=>s.units.find(u=>u.id===id&&u.hp>0);
 const cost=(type)=>Math.ceil(UNITS[type].cost*s.mod.discount);
 const available=type=>({shooter:1,generator:1,barricade:1,dualbarrel:2,cryogunner:2,landmine:3,scrapper:4,tesla:5,medic:3}[type]??UNITS[type]?.unlock??99)<=s.wave;
 const living=()=>s.enemies.filter(e=>e.hp>0&&!e.gone);
 const at=(r,c)=>s.units.find(u=>u.row===r&&u.col===c&&u.hp>0);
 const active=()=>["prep","combat"].includes(s.phase);
 const grant=(n)=>{s.energy=Math.min(9999,s.energy+Math.round(n));};
 function place(type,row,col){
  if(!active()||!UNITS[type]||!available(type)||!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=5||col<0||col>=9||at(row,col)||s.energy<cost(type)||(s.cooldowns[type]??0)>0)return false;
  const d=UNITS[type],hp=Math.round(d.hp*s.mod.armor);s.energy-=cost(type);s.cooldowns[type]=d.cooldown;
  s.units.push({id:++s.serial,type,row,col,x:col+.5,y:row+.5,hp,max:hp,level:1,timer:type==="landmine"?d.rate:.4,armed:false,flash:0,barrier:0});s.placed++;emit("place",{x:col+.5,y:row+.5,type});return true;
 }
 function upgrade(row,col){const u=at(row,col);if(!active()||!u||u.level>=3)return false;const price=Math.ceil(UNITS[u.type].cost*(u.level===1?.7:1.05));if(s.energy<price)return false;s.energy-=price;u.level++;u.hp+=Math.round(u.max*.28);u.max+=Math.round(u.max*.28);u.hp=Math.min(u.hp,u.max);emit("upgrade",{x:u.x,y:u.y});return true}
 function recall(row,col){const u=at(row,col);if(!active()||!u)return false;grant(cost(u.type)*s.mod.refund);u.hp=0;emit("recall",{x:u.x,y:u.y});return true}
 function spawn(type,row,x=9.7,reinforcement=false,elite=false){
  const d=ENEMIES[type],scale=(1+(s.wave-1)*.085)*factor*(elite?1.5:1);
  const hp=Math.round(d.hp*scale),e={id:++s.serial,type,row,x,y:row+.5,hp,max:hp,timer:d.rate,slow:0,stun:0,flash:0,reinforcement,elite,gone:false,phase:"walk",threshold:0,shield:false,laser:0,laserRow:0,burn:0,burnTick:0,armor:type==="shieldbot"?Math.round(hp*.55):0,skill:2.5};
  if(type==="hijacker"){const targets=s.units.filter(u=>u.hp>0);const t=targets[Math.floor(random()*targets.length)];if(!t){e.type="drone";e.max=e.hp=Math.round(ENEMIES.drone.hp*scale); }else{e.target=t.id;e.row=t.row;e.x=t.x;e.y=-.7;e.phase="descend";e.timer=0;}}
  if(type==="titan"){e.x=9.25;e.y=2.5;e.variant=s.sector;e.special=7;e.telegraph=0;e.rows=[];s.boss=e;emit("bossArrival",{x:e.x,y:e.y,variant:e.variant});}
  s.enemies.push(e);s.total++;emit("spawn",{x:e.x,y:e.y,type:e.type});return e;
 }
 function hurt(e,amount){if(e.hp<=0||e.gone||e.shield)return;const before=e.hp;
  if(e.armor>0){const absorbed=Math.min(e.armor,amount);e.armor-=absorbed;amount-=absorbed;emit("armorHit",{x:e.x,y:e.y});if(amount<=0)return;}
  if(e.type==="titan"&&e.threshold<2){const limit=e.max*[.67,.34][e.threshold];e.hp=Math.max(limit,e.hp-amount);if(e.hp<=limit){e.shield=true;e.threshold++;for(let i=0;i<5+e.threshold;i++)spawn(i%3===0?"crusher":"melee",i%5,8.85,true);emit("shield",{x:e.x,y:e.y});}}
  else e.hp=Math.max(0,e.hp-amount);
  if(e.hp===before&&!e.shield)return;e.flash=.12;emit("hit",{x:e.x,y:e.y,amount:Math.round(before-e.hp)});
  if(e.hp<=0){s.kills++;s.cleared++;s.score+=Math.round(e.max/3);grant(12+s.mod.salvage+(e.elite?10:0));s.charge=Math.min(100,s.charge+4);emit("kill",{x:e.x,y:e.y,type:e.type});if(e.type==="splitter"){for(let j=0;j<2;j++)spawn("runner",e.row,Math.max(.15,e.x+j*.2),e.reinforcement);emit("split",{x:e.x,y:e.y});}}
 }
 function hurtUnit(u,n){if(u.hp<=0)return;const absorbed=Math.min(u.barrier??0,n);u.barrier-=absorbed;n-=absorbed;u.hp=Math.max(0,u.hp-n);u.flash=.15;if(!u.hp)emit("lost",{x:u.x,y:u.y});}
 function baseHit(n){s.base=Math.max(0,s.base-n*factor);emit("base",{x:0,y:2.5});if(!s.base){s.phase="defeat";emit("end");}}
 function startWave(){if(s.phase!=="prep")return false;s.phase="combat";s.queue=[];s.total=0;s.cleared=0;s.nextSpawn=.3;s.boss=null;
  const pool=["melee","melee","melee"];if(s.wave>=2)pool.push("ranged");if(s.wave>=3)pool.push("crusher");if(s.wave>=4)pool.push("drone");if(s.wave>=5)pool.push("hijacker");if(s.wave>=6)pool.push("leech");if(s.wave>=2)pool.push("runner");if(s.wave>=4)pool.push("shieldbot");if(s.wave>=5)pool.push("splitter");if(s.wave>=7)pool.push("healer");if(s.wave>=8)pool.push("bomber");if(s.wave>=10)pool.push("wraith");
  const count=5+s.wave*2+(s.endless?Math.floor(s.wave/3):0);for(let i=0;i<count;i++)s.queue.push({type:pool[Math.floor(random()*pool.length)],row:Math.floor(random()*5),elite:s.wave>=4&&random()<Math.min(.25,s.wave*.014)});
  if(s.wave%3===0)s.queue.push({type:"titan",row:2,elite:false});emit("wave",{wave:s.wave});return true;
 }
 function chooseRelic(id){if(s.phase!=="draft"||!s.cards.includes(id))return false;
  if(id==="damage")s.mod.damage*=1.25;
  if(id==="speed")s.mod.speed*=.8;
  if(id==="income")s.mod.income*=1.35;
  if(id==="armor"){s.mod.armor*=1.25;for(const u of s.units){const add=Math.round(u.max*.25);u.max+=add;u.hp+=add;}}
  if(id==="repair"){s.base=Math.min(s.baseMax,s.base+180);grant(90);}
  if(id==="ability")s.mod.ability=Math.max(12,s.mod.ability-5);
  if(id==="salvage")s.mod.salvage+=8;
  if(id==="discount")s.mod.discount=Math.max(.55,s.mod.discount*.9);
  if(id==="crit")s.mod.crit=Math.min(.75,s.mod.crit+.15);
  if(id==="burn")s.mod.burn*=1.5;
  if(id==="barrier"){s.baseMax+=140;s.base+=140;}
  if(id==="ordnance")s.mod.orbital=Math.max(15,s.mod.orbital-8);
  if(id==="recycle")s.mod.refund=Math.min(1,s.mod.refund+.15);
  if(id==="reserve")grant(260);
  s.relics.push(id);s.cards=[];s.wave++;s.sector=Math.floor((s.wave-1)/3)%6;s.weather=["clear","storm","snow","embers","blackout","storm"][s.sector];s.prep=10;s.phase="prep";grant(65+s.wave*5);emit("prepare",{wave:s.wave});return true;
 }
 function emp(){if(!active()||s.emp>0||s.energy<60)return false;s.energy-=60;s.emp=s.mod.ability;for(const e of living()){if(e.type!=="titan"){e.stun=3;hurt(e,85*s.mod.damage);}}emit("emp",{x:4.5,y:2.5});return true;}
 function orbital(row,col){if(!active()||s.orbital>0||s.charge<35||!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=5||col<0||col>=9)return false;s.charge-=35;s.orbital=s.mod.orbital;for(const e of living())if(Math.hypot(e.x-col-.5,e.y-row-.5)<2.25){hurt(e,360*s.mod.damage);e.stun=1.5;}emit("orbital",{x:col+.5,y:row+.5});return true;}
 function overdrive(){if(!active()||s.charge<100)return false;s.charge=0;for(const u of s.units){u.timer=0;u.hp=Math.min(u.max,u.hp+u.max*.25);u.barrier=Math.max(u.barrier,90);}for(const e of living())if(e.type!=="titan")e.stun=3;emit("overdrive",{x:4.5,y:2.5});return true;}
 function shoot(u,target,damage,slow=false,offset=0){s.shots.push({x:u.x+.25,y:u.y,row:u.row,speed:7,damage,slow,delay:offset,enemy:false});emit("shot",{x:u.x,y:u.y,type:u.type});}
 function tickUnit(u,dt){if(u.hp<=0)return;u.flash=Math.max(0,u.flash-dt);u.timer-=dt;if(u.timer>0)return;const d=UNITS[u.type],level=1+(u.level-1)*.32,damage=d.damage*level*s.mod.damage*(d.damage>0&&random()<s.mod.crit?2:1);
  if(u.type==="generator"){grant(38*level*s.mod.income);u.timer=d.rate*s.mod.speed;emit("energy",{x:u.x,y:u.y});return;}
  if(u.type==="barricade"){if(u.level>=2)u.hp=Math.min(u.max,u.hp+8*u.level);u.timer=1;return;}
  if(u.type==="medic"){const targets=s.units.filter(v=>v.hp>0&&v.hp<v.max&&Math.hypot(v.x-u.x,v.y-u.y)<=d.range);if(targets.length){for(const v of targets)v.hp=Math.min(v.max,v.hp+damage);emit("heal",{x:u.x,y:u.y});u.timer=d.rate*s.mod.speed;}return;}
  if(u.type==="aegis"){for(const v of s.units)if(v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<=d.range)v.barrier=Math.max(v.barrier,Math.round(75*level));u.timer=d.rate*s.mod.speed;emit("aegis",{x:u.x,y:u.y});return;}
  if(u.type==="mortar"||u.type==="swarm"){const all=living().filter(e=>!e.shield&&Math.hypot(e.x-u.x,e.y-u.y)<=d.range);if(!all.length)return;const t=all.sort((a,b)=>u.type==="swarm"?Number(["drone","hijacker"].includes(b.type))-Number(["drone","hijacker"].includes(a.type))||a.x-b.x:b.hp-a.hp)[0];u.timer=d.rate*s.mod.speed;if(u.type==="mortar"){for(const e of all)if(Math.hypot(e.x-t.x,e.y-t.y)<1.25)hurt(e,damage);emit("mortar",{x:u.x,y:u.y,tx:t.x,ty:t.y});}else{hurt(t,damage*(["drone","hijacker"].includes(t.type)?1.8:1));emit("missile",{x:u.x,y:u.y,tx:t.x,ty:t.y});}return;}
  const targets=living().filter(e=>!e.shield&&e.x>=u.x-.15&&e.x-u.x<=d.range&&(e.type==="titan"||Math.abs(e.y-u.y)<.48)&&!(u.type==="landmine"&&(e.type==="drone"||e.type==="hijacker"||e.type==="titan"))).sort((a,b)=>a.x-b.x);
  if(u.type==="landmine"){u.armed=true;if(!targets.length)return;for(const e of living())if(e.type!=="drone"&&e.type!=="hijacker"&&Math.hypot(e.x-u.x,e.y-u.y)<=1.4)hurt(e,damage);u.hp=0;emit("blast",{x:u.x,y:u.y});return;}
  if(!targets.length)return;
  const t=targets[0];u.timer=d.rate*s.mod.speed;
  if(u.type==="railgun"){for(const e of targets)hurt(e,damage);emit("rail",{x:u.x,y:u.y,tx:9.7,ty:u.y});}
  else if(u.type==="flamer"){for(const e of targets.filter(e=>!["drone","hijacker"].includes(e.type))){hurt(e,damage);e.burn=3;}emit("flame",{x:u.x,y:u.y,tx:Math.min(9.7,u.x+2.1),ty:u.y});}
  else if(u.type==="sniper"){const strongest=targets.sort((a,b)=>b.hp-a.hp)[0];hurt(strongest,damage);emit("snipe",{x:u.x,y:u.y,tx:strongest.x,ty:strongest.y});}
  else if(u.type==="scrapper"){hurt(t,damage);emit("blast",{x:t.x,y:t.y});}
  else if(u.type==="tesla"){const chain=[t,...living().filter(e=>e!==t&&Math.hypot(e.x-t.x,e.y-t.y)<2&&!e.shield).slice(0,2)];chain.forEach((e,i)=>{hurt(e,damage*(1-i*.2));emit("arc",{x:u.x,y:u.y,tx:e.x,ty:e.y});});}
  else{shoot(u,t,damage,u.type==="cryogunner");if(u.type==="dualbarrel")shoot(u,t,damage,false,.12);}
 }
 function tickEnemy(e,dt){if(e.hp<=0||e.gone)return;const d=ENEMIES[e.type];e.flash=Math.max(0,e.flash-dt);e.slow=Math.max(0,e.slow-dt);if(e.burn>0){e.burn-=dt;e.burnTick+=dt;if(e.burnTick>=.5){e.burnTick=0;hurt(e,12*s.mod.burn);if(e.hp<=0)return;}}if(e.stun>0){e.stun=Math.max(0,e.stun-dt);return;}
  if(e.type==="hijacker"){
   const t=unit(e.target);if(e.phase==="descend"&&t){e.y=Math.min(t.y,e.y+dt*2.7);if(e.y>=t.y){e.phase="grab";e.timer=1.35;emit("warn",{x:t.x,y:t.y});}}
   else if(e.phase==="grab"&&t){e.timer-=dt;if(e.timer<=0){hurtUnit(t,t.hp);e.phase="escape";emit("steal",{x:e.x,y:e.y});}}
   else{e.phase="escape";e.y-=dt*3.1;if(e.y<-.9){e.gone=true;s.cleared++;}}return;
  }
  if(e.type==="titan"){
   if(e.shield&&!living().some(v=>v.reinforcement)){e.shield=false;emit("shieldBreak",{x:e.x,y:e.y});}
   if(e.shield)return;
   if(e.telegraph>0){e.telegraph-=dt;if(e.telegraph<=0){const variant=e.variant??0;for(const u of s.units)if(e.rows.includes(u.row)){hurtUnit(u,(variant===5?170:variant===3?145:90)*factor);if(variant===2)u.timer+=3;}
    if(variant===4)s.energy=Math.max(0,s.energy-80);
    for(const row of e.rows)emit("laser",{row});
    emit("bossSpecial",{variant,x:e.x,y:e.y});e.rows=[];e.special=9;}return;}
   e.special-=dt;if(e.special<=0&&(e.variant??0)>0){const first=Math.floor(random()*5),v=e.variant;e.rows=v===5?[0,2,4]:v===1||v===3?[first,(first+2)%5]:[first];e.telegraph=v===5?2.3:1.9;emit("bossWarning",{variant:v,rows:[...e.rows]});return;}
   if(e.laser>0){e.laser-=dt;if(e.laser<=0){for(const u of s.units)if(u.row===e.laserRow)hurtUnit(u,110*factor);emit("laser",{row:e.laserRow});}return;}
   e.timer-=dt;if(e.timer<=0){e.timer=d.rate/(1+e.threshold*.25);if(e.threshold>0&&random()<.5){e.laser=1.6;e.laserRow=Math.floor(random()*5);emit("laserWarn",{row:e.laserRow});}else{const row=Math.floor(random()*5);s.shots.push({x:e.x-.35,y:row+.5,row,speed:4,damage:d.damage*factor,enemy:true,delay:0});emit("bossShot",{x:e.x,y:row+.5});}}return;
  }
  if(e.type==="healer"){e.skill-=dt;if(e.skill<=0){e.skill=3;for(const other of living())if(other!==e&&!other.shield&&Math.hypot(other.x-e.x,other.y-e.y)<1.6)other.hp=Math.min(other.max,other.hp+55);emit("enemyHeal",{x:e.x,y:e.y});}}
  if(e.type==="wraith"){e.skill-=dt;if(e.skill<=0){e.skill=4;const rows=[e.row-1,e.row+1].filter(r=>r>=0&&r<5);e.row=rows[Math.floor(random()*rows.length)];e.y=e.row+.5;emit("phase",{x:e.x,y:e.y});}}
  const flying=e.type==="drone",range=e.type==="ranged"?2.7:.62;
  const target=!flying?s.units.filter(u=>u.hp>0&&u.row===e.row&&u.x<=e.x+.08&&e.x-u.x<=range&&u.type!=="landmine").sort((a,b)=>b.x-a.x)[0]:null;
  if(target&&e.type==="bomber"){for(const u of s.units)if(Math.hypot(u.x-e.x,u.y-e.y)<1.25)hurtUnit(u,d.damage*factor);hurt(e,e.hp+e.armor);emit("blast",{x:e.x,y:e.y});return;}
  if(target){e.timer-=dt;if(e.timer<=0){e.timer=d.rate;if(e.type==="ranged"){s.shots.push({x:e.x-.2,y:e.y,row:e.row,speed:4.8,damage:d.damage*factor,enemy:true,delay:0});}else{hurtUnit(target,d.damage*factor);if(e.type==="leech")s.energy=Math.max(0,s.energy-7);}}return;}
  e.x-=d.speed*(e.slow>0?.48:1)*dt*(e.elite?1.1:1);
  if(e.x<-.15){baseHit((e.type==="crusher"?95:38)*(e.elite?1.4:1));e.gone=true;s.cleared++;}
 }
 function tickShots(dt){for(const p of s.shots){if(p.dead)continue;if(p.delay>0){p.delay-=dt;continue;}const old=p.x;p.x+=p.speed*dt*(p.enemy?-1:1);
  if(p.enemy){const t=s.units.filter(u=>u.hp>0&&u.row===p.row&&u.type!=="landmine"&&u.x>=p.x-.2&&u.x<=old+.2).sort((a,b)=>b.x-a.x)[0];if(t){hurtUnit(t,p.damage);p.dead=true;}else if(p.x<0){baseHit(p.damage/factor);p.dead=true;}}
  else{const t=living().filter(e=>!e.shield&&(e.type==="titan"||Math.abs(e.y-p.y)<.48)&&e.x>=old-.25&&e.x<=p.x+.25).sort((a,b)=>a.x-b.x)[0];if(t){hurt(t,p.damage);if(p.slow&&t.type!=="titan")t.slow=3;p.dead=true;}else if(p.x>10.2)p.dead=true;}
 }s.shots=s.shots.filter(p=>!p.dead);}
 function step(dt){if(!active())return;dt=Math.max(0,Math.min(.1,dt));s.time+=dt;s.emp=Math.max(0,s.emp-dt);s.orbital=Math.max(0,s.orbital-dt);for(const k of Object.keys(s.cooldowns))s.cooldowns[k]=Math.max(0,s.cooldowns[k]-dt);s.clock+=dt;if(s.clock>=2){s.clock-=2;grant(12*s.mod.income*(s.weather==="blackout"?.8:1));}
  if(s.phase==="prep"){s.prep-=dt;if(s.prep<=0)startWave();}
  if(s.phase==="combat"){s.nextSpawn-=dt;if(s.queue.length&&s.nextSpawn<=0){const next=s.queue.shift();spawn(next.type,next.row,9.7,false,next.elite);s.nextSpawn=Math.max(.65,2.1-s.wave*.105);}}
  for(const u of s.units)tickUnit(u,dt);
  for(const e of [...s.enemies])tickEnemy(e,dt);
  tickShots(dt);s.units=s.units.filter(u=>u.hp>0);s.enemies=s.enemies.filter(e=>e.hp>0&&!e.gone);
  if(s.phase==="combat"&&!s.queue.length&&!s.enemies.length){s.shots=[];s.score+=200*s.wave;emit("clear",{wave:s.wave});if(s.wave>=CAMPAIGN_WAVES&&!s.endless){s.phase="victory";emit("end");}else{const pool=RELICS.map(r=>r.id);s.cards=[];while(s.cards.length<3)s.cards.push(pool.splice(Math.floor(random()*pool.length),1)[0]);s.phase="draft";}}
 }
 function drain(){return s.events.splice(0)}
 return {state:s,place,upgrade,recall,startWave,chooseRelic,emp,step,drain,cost,available,at,spawn,hurt,orbital,overdrive};
}
