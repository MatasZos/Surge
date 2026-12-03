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
    // Each district gets its own landmark and foreground structure.
    if(t.kind==="industrial"){
        for(const x of [70,350,1050]){ctx.strokeStyle="#4a6878";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-25,215);ctx.lineTo(x,38);ctx.lineTo(x+25,215);ctx.moveTo(x-38,77);ctx.lineTo(x+38,77);ctx.moveTo(x-30,108);ctx.lineTo(x+30,108);ctx.stroke();}
    }else if(t.kind==="neon"){
        for(let i=0;i<5;i++){const x=90+i*240,y=50+(i%2)*45;ctx.fillStyle="#101324";ctx.fillRect(x,y,102,24);ctx.strokeStyle=i%2?"#7deaff":"#ff8bdf";ctx.strokeRect(x,y,102,24);ctx.font="bold 12px monospace";ctx.fillStyle=ctx.strokeStyle;ctx.fillText(["NO SIGNAL","SECTOR 02","EVACUATE","SURGE","SYSTEM OFF"][i],x+6,y+16);}
    }else if(t.kind==="ice"){
        for(let i=0;i<8;i++){const x=i*185;shape(ctx,[[x,280],[x+38,98+i%3*26],[x+65,187],[x+101,123],[x+150,280]],"#c0e3fa55");shape(ctx,[[x+38,98+i%3*26],[x+65,187],[x+150,280],[x+82,280]],"#638ca7aa");}
    }else if(t.kind==="forge"){
        for(let i=0;i<4;i++){const x=100+i*300;ctx.fillStyle="#141b25";ctx.fillRect(x,16,28,186);ctx.fillRect(x-35,40,98,15);ctx.fillStyle="#ff8e5555";ctx.fillRect(x+8,20,7,176);}
        ctx.strokeStyle="#ff7b32";ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,h-34);ctx.bezierCurveTo(w*.3,h-90,w*.62,h-8,w,h-48);ctx.stroke();ctx.lineWidth=1;
    }else if(t.kind==="void"){
        ctx.save();ctx.translate(w*.76,105);ctx.rotate(-.25);for(let i=0;i<4;i++){ctx.strokeStyle=i%2?"#6a50bc":"#b998ff88";ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,0,105+i*19,28+i*8,0,0,Math.PI*2);ctx.stroke();}ctx.restore();
    }else{
        const x=w*.75;shape(ctx,[[x-135,260],[x-85,80],[x-30,110],[x,10],[x+30,110],[x+85,80],[x+135,260]],"#151e30");shape(ctx,[[x-18,34],[x,10],[x+18,34],[x+18,195],[x-18,195]],"#a74464");for(let i=0;i<5;i++){ctx.fillStyle="#ff708c88";ctx.fillRect(x-60+i*26,145,8,66);}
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

// Six bespoke animated boss silhouettes, rendered as articulated vector sprites.
export function drawBoss(ctx,index,x,y,time,shield,charging){
    const colors=["#ff667d","#71caff","#b5e7ff","#ff9a4c","#ce8bff","#ff517b"],col=colors[index%6],pulse=.5+.5*Math.sin(time*5);
    ctx.save();ctx.translate(x,y+Math.sin(time*2)*3);ctx.scale(1.05,1.05);
    const poly=(points,fill,stroke="#8493a3",width=2)=>{ctx.beginPath();points.forEach(([xx,yy],i)=>i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();};
    const box=(xx,yy,w,h,fill,stroke="#8293a5")=>{ctx.fillStyle=fill;ctx.fillRect(xx,yy,w,h);ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.strokeRect(xx,yy,w,h);};
    const orb=(xx,yy,r)=>{ctx.save();ctx.shadowBlur=10+pulse*10;ctx.shadowColor=col;ctx.fillStyle=col;ctx.beginPath();ctx.arc(xx,yy,r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(xx-2,yy-2,r*.33,0,Math.PI*2);ctx.fill();ctx.restore();};
    ctx.fillStyle="#0007";ctx.beginPath();ctx.ellipse(0,89,79,13,0,0,Math.PI*2);ctx.fill();
    for(const side of [-1,1]){ctx.save();ctx.scale(side,1);poly([[14,35],[39,34],[49,70],[44,88],[15,88],[9,73]],"#26354a");box(10,83,42,13,"#111c28");const swing=Math.sin(time*3+side)*4;ctx.translate(0,swing);
      if(index===1||index===4){poly([[30,-48],[65,-76],[81,-50],[64,-14],[38,4]],"#34445a",col,3);orb(64,-43,9);}
      else if(index===3){box(34,-43,35,69,"#4c3434",col);box(39,-59,25,24,"#17212b");orb(51,-19,8);}
      else if(index===2){poly([[28,-42],[51,-83],[74,-40],[65,9],[39,25]],"#4c7188",col,2);orb(49,-30,8);}
      else {poly([[30,-42],[63,-48],[76,-19],[62,29],[34,23]],"#38465b",col,2);box(45,-1,25,35,"#182433");orb(56,-15,7);}
      ctx.restore();}
    poly([[-36,-52],[0,-72],[36,-52],[43,18],[26,56],[-26,56],[-43,18]],"#23354b",col,3);
    poly([[-29,-34],[0,-47],[29,-34],[25,24],[0,42],[-25,24]],"#111c2c","#627c91",2);
    orb(0,0,charging?18+pulse*7:13+pulse*2);
    poly([[-26,-59],[-19,-86],[19,-86],[26,-59],[12,-42],[-12,-42]],"#3d5167",col,2);box(-16,-70,32,8,col,col);
    if(index===5){for(let i=0;i<5;i++){const a=time*.6+i*Math.PI*2/5;orb(Math.cos(a)*76,Math.sin(a)*74,5);}}
    if(shield){ctx.strokeStyle=col+"b0";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,83,99,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
}
