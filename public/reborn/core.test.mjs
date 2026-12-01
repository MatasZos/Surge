import {createRun, UNITS, RELICS} from "./core.mjs";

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
    ["campaign ends at twelve while endless continues", () => {
        for(const endless of [false,true]){
            const g=createRun({seed:3,endless});
            g.state.wave=12;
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
    ["all nine defenders and all relics defined", () => {
        assert(Object.keys(UNITS).length===9,"roster");
        assert(RELICS.length===8,"relics");
    }]
];

for(const [name,fn] of tests){fn();console.log("PASS "+name);}
console.log(tests.length+" tests passed.");
