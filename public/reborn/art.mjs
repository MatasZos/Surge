// Original vector sprite atlas and procedural scenery.
const names=["Arc Coil","Repair Bot","Railgun","Hellfire","Siege Mortar","Aegis","Ghost","Drone Hive","Sapper","Razor Hound","Phalanx","Brood Walker","Mender","Kamikaze","Phase Stalker"];
const atlas=new Image();
atlas.src=new URL("./art/arsenal.svg",import.meta.url).href;
export function drawOriginalSprite(ctx,def,x,y,w,h,time,enemy=false){
    const row=names.indexOf(def.name);
    if(row<0||!atlas.complete||!atlas.naturalWidth)return false;
    const frame=Math.floor(time*(enemy?9:6))%6;
    ctx.save();
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(atlas,frame*128,row*128,128,128,x-w/2,y-h/2,w,h);
    ctx.restore();
    return true;
}
const themes=[
    {sky:"#1c3547",horizon:"#46647d",ground:"#14252f",light:"#69eee5",kind:"industrial"},
    {sky:"#251733",horizon:"#8a4164",ground:"#241b38",light:"#f18dcb",kind:"neon"},
    {sky:"#34485e",horizon:"#8caec8",ground:"#293d50",light:"#c6efff",kind:"ice"},
    {sky:"#3c1b19",horizon:"#b45f3f",ground:"#37201b",light:"#ff9a54",kind:"forge"},
    {sky:"#111020",horizon:"#4b3678",ground:"#171a31",light:"#9c8cff",kind:"void"},
    {sky:"#321a30",horizon:"#a14560",ground:"#2b202d",light:"#ff617c",kind:"citadel"}
];
const cache=new Map();
function seeded(seed){let n=seed;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
function shape(ctx,points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
function createScene(index,w,h){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d"),t=themes[index],rnd=seeded(916+index*123);
    const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,t.sky);sky.addColorStop(.55,t.horizon);sky.addColorStop(1,t.ground);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=t.light+"35";ctx.beginPath();ctx.arc(w*.78,92,72,0,Math.PI*2);ctx.fill();
    for(let i=0;i<110;i++){ctx.fillStyle=t.light+(i%3===0?"8a":"30");ctx.fillRect(rnd()*w,rnd()*200,1+rnd()*2,1+rnd()*2);}
    if(t.kind==="ice"){for(let layer=0;layer<3;layer++){const points=[[0,h]];for(let x=0;x<=w+100;x+=75)points.push([x,145+layer*52+rnd()*120]);points.push([w,h]);shape(ctx,points,["#648397","#425d72","#263c50"][layer]);}}
    else for(let layer=0;layer<3;layer++){
        const depth=layer/3,base=210+layer*65;
        for(let x=-25;x<w;x+=30+rnd()*50){const bw=28+rnd()*68,bh=45+rnd()*130;
            ctx.fillStyle=["#223447","#192a3b","#11202e"][layer];ctx.fillRect(x,base-bh,bw,bh+h-base);
            if(t.kind==="forge"||t.kind==="industrial"){ctx.fillRect(x+bw*.35,base-bh-28,bw*.22,30);ctx.strokeStyle=t.light+"45";ctx.strokeRect(x+4,base-bh+4,bw-8,bh-8);}
            if(t.kind==="citadel"||t.kind==="void")shape(ctx,[[x,base-bh],[x+bw*.5,base-bh-35],[x+bw,base-bh]],t.ground);
            for(let yy=base-bh+10;yy<base;yy+=14)for(let xx=x+8;xx<x+bw-6;xx+=13)if(rnd()>.62){ctx.fillStyle=t.light+(layer===2?"88":"33");ctx.fillRect(xx,yy,4,3);}
        }
    }
    const fog=ctx.createLinearGradient(0,180,0,h);fog.addColorStop(0,"#00000000");fog.addColorStop(.72,t.ground+"d9");fog.addColorStop(1,"#070b13");ctx.fillStyle=fog;ctx.fillRect(0,180,w,h-180);
    return canvas;
}
export function drawDistrict(ctx,index,w,h,time,reduced=false){
    index=((index??0)%themes.length+themes.length)%themes.length;
    const key=index+":"+w+":"+h;if(!cache.has(key))cache.set(key,createScene(index,w,h));
    ctx.drawImage(cache.get(key),0,0);
    const t=themes[index],clock=reduced?0:time;
    // Moving searchlights, ash, snow and drifting sparks.
    ctx.save();
    for(let i=0;i<3;i++){const x=w*(.15+i*.34);const end=x+Math.sin(clock*.25+i)*220;shape(ctx,[[x,h*.68],[end-48,0],[end+48,0]],t.light+"0d");}
    for(let i=0;i<55;i++){let x=(i*89+clock*(index===3?28:12))%w,y=(i*53+clock*(index===2?26:index===3?-32:8)+h*100)%h;ctx.fillStyle=t.light+(i%4===0?"99":"30");ctx.fillRect(x,y,index===2?3:2,index===2?3:2);}
    ctx.restore();
}
export function districtColor(index){return themes[index%themes.length].light;}
