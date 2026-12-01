import {createRun, UNITS, RELICS, ENEMIES, CAMPAIGN_WAVES, BOSSES} from "./core.mjs";

function assert(condition, message) {
    if (!condition) throw new Error(message);
}
function tick(game, seconds) {
    for (let i=0; i<Math.round(seconds*60); i++) game.step(1/60);
}

const tests = [
    ["placement, cooldowns and upgrade costs", () => {
        const g=createRun({seed:1});
        assert(g.place("shooter",0,0),"first placement");
        assert(!g.place("shooter",0,1),"cooldown");
        assert(!g.place("generator",0,0),"occupied cell");
        assert(!g.place("generator",-1,0),"invalid cell");
        assert(!g.place("tesla",1,1),"locked defender");
        assert(g.upgrade(0,0),"upgrade");
        assert(g.at(0,0).level===2,"level 2");
        assert(g.recall(0,0),"recall");
        assert(!g.at(0,0),"cell cleared");
    }],
    ["deterministic wave generation", () => {
        const a=createRun({seed:11}),b=createRun({seed:11});
        for (const g of [a,b]) {
            g.place("generator",0,0);
            g.place("shooter",1,1);
            g.startWave();
            tick(g,20);
        }
        assert(JSON.stringify(a.state)===JSON.stringify(b.state),"same seed and actions must match");
    }],
    ["hijacker steals and releases cell", () => {
        const g=createRun({seed:2});
        g.place("generator",2,3);
        g.spawn("hijacker",2);
        tick(g,6);
        assert(!g.at(2,3),"target should be removed");
        assert(!g.state.enemies.some(e=>e.type==="hijacker"),"hijacker should leave");
    }],
    ["hijacker can be interrupted", () => {
        const g=createRun({seed:2});
        g.place("generator",2,3);
        const h=g.spawn("hijacker",2);
        g.hurt(h,9999);
        tick(g,6);
        assert(g.at(2,3),"target survives");
    }],
    ["both boss shield cycles and relic transition", () => {
        const g=createRun({seed:7});
        g.state.wave=4;
        g.state.phase="combat";
        const boss=g.spawn("titan",2);
        for(let i=0;i<2;i++){
            g.hurt(boss,999999);
            assert(boss.shield,"shield starts");
            const reinforcements=g.state.enemies.filter(e=>e.reinforcement);
            assert(reinforcements.length>0&&reinforcements.every(e=>e.x<boss.x),"robots must spawn in front");
            const hp=boss.hp;
            g.hurt(boss,100);
            assert(boss.hp===hp,"shield prevents damage");
            for(const e of reinforcements) g.hurt(e,999999);
            g.step(.02);
            assert(!boss.shield,"shield drops");
        }
        g.hurt(boss,999999);
        g.step(.02);
        assert(g.state.phase==="draft","choose relic");
        assert(g.state.cards.length===3&&new Set(g.state.cards).size===3,"unique rewards");
        assert(g.chooseRelic(g.state.cards[0])&&g.state.wave===5,"advance wave");
        assert(!g.chooseRelic("damage"),"only one reward");
    }],
    ["EMP costs energy, stuns and respects cooldown", () => {
        const g=createRun({seed:3});
        const e=g.spawn("crusher",1);
        const before=g.state.energy;
        assert(g.emp(),"EMP ready");
        assert(g.state.energy===before-60&&e.stun===3,"cost and stun");
        assert(!g.emp(),"cannot spam");
    }],
    ["campaign ends at eighteen while endless continues", () => {
        for(const endless of [false,true]){
            const g=createRun({seed:3,endless});
            g.state.wave=CAMPAIGN_WAVES;
            g.state.phase="combat";
            const enemy=g.spawn("melee",0);
            g.hurt(enemy,9999);
            g.step(.02);
            assert(g.state.phase===(endless?"draft":"victory"),"mode-specific end condition");
        }
    }],
    ["enemy breach damages base", () => {
        const g=createRun({seed:3});
        g.spawn("drone",0,-1);
        g.step(.02);
        assert(g.state.base<g.state.baseMax,"base hit");
    }],
    ["expanded roster and relics defined", () => {
        assert(Object.keys(UNITS).length===15,"roster");
        assert(RELICS.length===14,"relics");
    }]
];


tests.push(
 ["railgun pierces a lane",()=>{
  const g=createRun({seed:5});g.state.wave=8;g.state.energy=5000;
  assert(g.place("railgun",1,1),"deploy railgun");
  const a=g.spawn("crusher",1,5),b=g.spawn("crusher",1,7),c=g.spawn("crusher",2,6);
  tick(g,.6);assert(a.hp<a.max&&b.hp<b.max&&c.hp===c.max,"pierces same lane only");
 }],
 ["mortar attacks across lanes",()=>{
  const g=createRun({seed:5});g.state.wave=8;g.state.energy=5000;
  assert(g.place("mortar",0,1),"deploy mortar");
  const a=g.spawn("crusher",2,5);tick(g,.6);assert(a.hp<a.max,"cross-lane target");
 }],
 ["hellfire applies burn",()=>{
  const g=createRun({seed:5});g.state.wave=8;g.state.energy=5000;
  assert(g.place("flamer",1,1),"deploy flamer");
  const a=g.spawn("crusher",1,3);tick(g,.6);assert(a.burn>0&&a.hp<a.max,"burn");
 }],
 ["aegis absorbs incoming damage",()=>{
  const g=createRun({seed:5});g.state.wave=8;g.state.energy=5000;
  assert(g.place("aegis",1,1)&&g.place("shooter",1,2),"deploy");
  tick(g,.6);const u=g.at(1,2),before=u.hp;
  assert(u.barrier>0,"shield granted");
  const b=g.spawn("bomber",1,2.9);tick(g,.2);
  assert(u.hp<before&&u.hp>before-120,"shield absorbs part of blast");
 }],
 ["phalanx armor and brood splitting",()=>{
  const g=createRun({seed:5});const p=g.spawn("shieldbot",1,5),before=p.hp;
  g.hurt(p,25);assert(p.hp===before&&p.armor>0,"armor absorption");
  g.hurt(p,99999);assert(p.hp===0,"armor can break");
  const b=g.spawn("splitter",3,6);g.hurt(b,99999);
  assert(g.state.enemies.filter(e=>e.type==="runner").length===2,"two offspring");
 }],
 ["mender restores nearby enemy health",()=>{
  const g=createRun({seed:5});const e=g.spawn("crusher",1,5);g.hurt(e,150);
  const m=g.spawn("healer",1,5.1);m.skill=.02;const hp=e.hp;g.step(.05);assert(e.hp>hp,"enemy healed");
 }],
 ["phase stalker changes lane",()=>{
  const g=createRun({seed:5});const e=g.spawn("wraith",2,5);e.skill=.02;g.step(.05);assert(e.row!==2&&e.y===e.row+.5,"lane change");
 }],
 ["orbital and overdrive consume charge",()=>{
  const g=createRun({seed:5});g.state.charge=100;const e=g.spawn("crusher",1,5.5);const hp=e.hp;
  assert(g.orbital(1,5)&&e.hp<hp&&g.state.charge<100,"orbital");
  assert(!g.orbital(1,5),"cooldown");g.state.charge=100;assert(g.overdrive()&&!g.overdrive(),"overdrive consumption");
 }],
 ["six boss variants and super attacks",()=>{
  assert(BOSSES.length===6&&Object.keys(ENEMIES).length===13,"expanded enemy roster");
  for(let i=1;i<6;i++){const g=createRun({seed:5});g.state.sector=i;g.state.wave=(i+1)*3;g.state.phase="combat";const b=g.spawn("titan",2);b.special=.02;g.step(.05);assert(b.telegraph>0&&b.rows.length>0,"warning "+i);tick(g,2.5);assert(b.telegraph<=0&&b.rows.length===0,"attack "+i);}
 }]
);

for(const [name,fn] of tests){fn();console.log("PASS "+name);}
console.log(tests.length+" tests passed.");
