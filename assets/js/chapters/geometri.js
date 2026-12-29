(()=>{

const C1='#9a7c58',C2='#6b5340';

/* Talformatering: decimalkomma + tusentalsseparator */
function sv(n){
  if(!Number.isInteger(n))return(''+n).replace('.',',');
  const s=''+n;if(s.length<=3)return s;
  const g=[];for(let i=s.length;i>0;i-=3)g.unshift(s.slice(Math.max(0,i-3),i));
  return g.join(' ');
}

/* Platshållare för kategorier utan uppgifter än */
function platshallare(){
  const a=R(2,9),b=R(2,9);
  return{q:`Uppgifter tillkommer. Under tiden: Beräkna ${a} + ${b}.`,
    type:'num',ans:a+b,steps:[`${a} + ${b} = ${a+b}.`],final:`Svar: ${a+b}`};}

/* =====================================================================
   Längdenheter och omvandling
   ===================================================================== */

/* Nivå 1 – angränsande enheter, heltal */
function langdEnkel(){
  const tasks=[
    ()=>{const v=pick([10,20,30,40,50,60,70,80,90,100,150,200]);const a=v/10;
      return{q:`Hur många cm är ${v} mm?`,a,
        s:[`Det går 10 mm på 1 cm.`,`${v} ÷ 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
    ()=>{const v=R(2,15);const a=v*10;
      return{q:`Hur många mm är ${v} cm?`,a,
        s:[`1 cm = 10 mm.`,`${v} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} mm`};},
    ()=>{const v=pick([10,20,30,40,50,60,70,80,90,100]);const a=v/10;
      return{q:`Hur många dm är ${v} cm?`,a,
        s:[`Det går 10 cm på 1 dm.`,`${v} ÷ 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} dm`};},
    ()=>{const v=R(2,12);const a=v*10;
      return{q:`Hur många cm är ${v} dm?`,a,
        s:[`1 dm = 10 cm.`,`${v} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
    ()=>{const v=pick([10,20,30,40,50,60,70,80,90,100]);const a=v/10;
      return{q:`Hur många m är ${v} dm?`,a,
        s:[`Det går 10 dm på 1 m.`,`${v} ÷ 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} m`};},
    ()=>{const v=R(2,12);const a=v*10;
      return{q:`Hur många dm är ${v} m?`,a,
        s:[`1 m = 10 dm.`,`${v} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} dm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 2 – hoppa en enhet, km och mil, enkla decimaler */
function langdOmvandla(){
  const tasks=[
    ()=>{const v=pick([100,200,300,400,500,600,700,800,900,1000]);const a=v/100;
      return{q:`Hur många dm är ${sv(v)} mm?`,a,
        s:[`1 dm = 100 mm.`,`${sv(v)} ÷ 100 = ${sv(a)}.`],f:`Svar: ${sv(a)} dm`};},
    ()=>{const v=R(2,9);const a=v*100;
      return{q:`Hur många mm är ${v} dm?`,a,
        s:[`1 dm = 100 mm.`,`${v} × 100 = ${sv(a)}.`],f:`Svar: ${sv(a)} mm`};},
    ()=>{const v=pick([100,200,300,400,500,600,700,800,900,1000]);const a=v/100;
      return{q:`Hur många m är ${sv(v)} cm?`,a,
        s:[`1 m = 100 cm.`,`${sv(v)} ÷ 100 = ${sv(a)}.`],f:`Svar: ${sv(a)} m`};},
    ()=>{const v=R(2,9);const a=v*100;
      return{q:`Hur många cm är ${v} m?`,a,
        s:[`1 m = 100 cm.`,`${v} × 100 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
    ()=>{const v=pick([1000,2000,3000,4000,5000,6000,7000,8000,9000,10000]);const a=v/1000;
      return{q:`Hur många km är ${sv(v)} m?`,a,
        s:[`1 km = 1 000 m.`,`${sv(v)} ÷ 1 000 = ${sv(a)}.`],f:`Svar: ${sv(a)} km`};},
    ()=>{const v=R(2,15);const a=v*1000;
      return{q:`Hur många m är ${v} km?`,a,
        s:[`1 km = 1 000 m.`,`${v} × 1 000 = ${sv(a)}.`],f:`Svar: ${sv(a)} m`};},
    ()=>{const v=pick([10,20,30,40,50,100]);const a=v/10;
      return{q:`Hur många mil är ${sv(v)} km?`,a,
        s:[`Det går 10 km på 1 mil.`,`${sv(v)} ÷ 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} mil`};},
    ()=>{const v=R(1,10);const a=v*10;
      return{q:`Hur många km är ${v} mil?`,a,
        s:[`1 mil = 10 km.`,`${v} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} km`};},
    ()=>{const w=R(1,9);const v=w+0.5;const a=v*10;
      return{q:`Hur många dm är ${sv(v)} m?`,a,
        s:[`1 m = 10 dm.`,`${sv(v)} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} dm`};},
    ()=>{const w=R(1,9);const v=w+0.5;const a=v*10;
      return{q:`Hur många cm är ${sv(v)} dm?`,a,
        s:[`1 dm = 10 cm.`,`${sv(v)} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 3 – svårare decimaler och vardagssammanhang */
function langdBlandad(){
  const tasks=[
    ()=>{const w=R(1,9);const d=pick([1,2,3,4,6,7,8,9]);const v=w+d/10;const a=Math.round(v*10);
      return{q:`Hur många cm är ${sv(v)} dm?`,a,
        s:[`1 dm = 10 cm.`,`${sv(v)} × 10 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
    ()=>{const d=pick([1,2,3,4,5,6,7,8,9]);const v=d/10;const a=d*10;
      return{q:`Hur många cm är ${sv(v)} m?`,a,
        s:[`1 m = 100 cm.`,`${sv(v)} × 100 = ${sv(a)}.`],f:`Svar: ${sv(a)} cm`};},
    ()=>{const w=R(1,9);const v=w*1000+500;const a=w+0.5;
      return{q:`Hur många km är ${sv(v)} m?`,a,
        s:[`1 km = 1 000 m.`,`${sv(v)} ÷ 1 000 = ${sv(a)}.`],f:`Svar: ${sv(a)} km`};},
    ()=>{const w=R(1,9);const v=w+0.5;const a=Math.round(v*1000);
      return{q:`Hur många m är ${sv(v)} km?`,a,
        s:[`1 km = 1 000 m.`,`${sv(v)} × 1 000 = ${sv(a)}.`],f:`Svar: ${sv(a)} m`};},
    ()=>{const sc=pick([
        {ctx:'En joggingslinga är',v:3500,fu:'m',tu:'km',a:3.5,r1:'1 km = 1 000 m.',r2:'3 500 ÷ 1 000 = 3,5.'},
        {ctx:'En skolkorridor är',v:48,fu:'m',tu:'dm',a:480,r1:'1 m = 10 dm.',r2:'48 × 10 = 480.'},
        {ctx:'En swimmingpool är',v:250,fu:'cm',tu:'m',a:2.5,r1:'1 m = 100 cm.',r2:'250 ÷ 100 = 2,5.'},
        {ctx:'En mobiltelefon är',v:155,fu:'mm',tu:'cm',a:15.5,r1:'Det går 10 mm på 1 cm.',r2:'155 ÷ 10 = 15,5.'},
        {ctx:'En fjällvandring är',v:4,fu:'mil',tu:'km',a:40,r1:'1 mil = 10 km.',r2:'4 × 10 = 40.'},
        {ctx:'En buss är',v:12,fu:'m',tu:'dm',a:120,r1:'1 m = 10 dm.',r2:'12 × 10 = 120.'},
        {ctx:'En cykelväg är',v:6,fu:'km',tu:'m',a:6000,r1:'1 km = 1 000 m.',r2:'6 × 1 000 = 6 000.'},
        {ctx:'En dörr är',v:210,fu:'cm',tu:'m',a:2.1,r1:'1 m = 100 cm.',r2:'210 ÷ 100 = 2,1.'},
      ]);
      return{q:`${sc.ctx} ${sv(sc.v)} ${sc.fu} lång. Hur många ${sc.tu} är det?`,a:sc.a,
        s:[sc.r1,sc.r2],f:`Svar: ${sv(sc.a)} ${sc.tu}`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* =====================================================================
   Skala
   ===================================================================== */

/* Nivå 1 – skalorna 1:10 och 1:100, en riktning i taget */
function skalaEnkel(){
  const tasks=[
    ()=>{const v=R(2,15);const a=v*10;
      return{q:`På en modell i skala 1:10 mäter ett föremål ${v} cm. Hur stort är det i verkligheten? Svara i cm.`,a,
        s:[`Skala 1:10 innebär att 1 cm på modellen = 10 cm i verkligheten.`,`${v} × 10 = ${a}.`],f:`Svar: ${a} cm`};},
    ()=>{const v=R(2,9);const ctx=pick(['ett rum','ett sovrum','ett kök','en hall','ett vardagsrum']);
      return{q:`På en planritning i skala 1:100 är ${ctx} ${v} cm långt. Hur långt är det i verkligheten? Svara i m.`,a:v,
        s:[`Skala 1:100 innebär att 1 cm på ritningen = 100 cm = 1 m i verkligheten.`,`${v} cm → ${v} m.`],f:`Svar: ${v} m`};},
    ()=>{const v=R(2,9);const ctx=pick(['en vägg','ett fönster','en dörröppning','en korridor']);
      return{q:`${ctx.charAt(0).toUpperCase()+ctx.slice(1)} är ${v} m lång i verkligheten. Hur lång är den på en ritning i skala 1:100? Svara i cm.`,a:v,
        s:[`Skala 1:100 innebär att 1 m i verkligheten = 1 cm på ritningen.`,`${v} m → ${v} cm.`],f:`Svar: ${v} cm`};},
    ()=>{const v=pick([10,20,30,40,50,60,70,80,90,100,150,200]);const a=v/10;
      return{q:`Ett föremål är ${v} cm stort i verkligheten. Hur stort är det på en modell i skala 1:10? Svara i cm.`,a,
        s:[`Skala 1:10 innebär att 10 cm i verkligheten = 1 cm på modellen.`,`${v} ÷ 10 = ${a}.`],f:`Svar: ${a} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 2 – skalorna 1:50, 1:200, 1:1 000, båda riktningar */
function skalaBerakna(){
  const tasks=[
    ()=>{const v=R(1,8)*2;const a=v*50;
      return{q:`På en ritning i skala 1:50 mäter en vägg ${v} cm. Hur lång är väggen i verkligheten? Svara i cm.`,a,
        s:[`Skala 1:50 innebär att 1 cm på ritningen = 50 cm i verkligheten.`,`${v} × 50 = ${a}.`],f:`Svar: ${a} cm`};},
    ()=>{const v=pick([50,100,150,200,250,300,400,500]);const a=v/50;
      return{q:`En sträcka är ${v} cm i verkligheten. Hur lång är den på en ritning i skala 1:50? Svara i cm.`,a,
        s:[`Skala 1:50 innebär att 50 cm i verkligheten = 1 cm på ritningen.`,`${v} ÷ 50 = ${a}.`],f:`Svar: ${a} cm`};},
    ()=>{const v=R(1,8);const a=v*2;
      return{q:`På en karta i skala 1:200 är ett avstånd ${v} cm. Hur långt är det i verkligheten? Svara i m.`,a,
        s:[`Skala 1:200 innebär att 1 cm på kartan = 200 cm = 2 m i verkligheten.`,`${v} × 2 = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const v=R(2,9);const a=v*10;
      return{q:`På en karta i skala 1:1 000 är ett avstånd ${v} cm. Hur långt är det i verkligheten? Svara i m.`,a,
        s:[`Skala 1:1 000 innebär att 1 cm på kartan = 1 000 cm = 10 m i verkligheten.`,`${v} × 10 = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const v=pick([10,20,30,40,50,60,70,80,90,100]);const a=v/10;
      return{q:`Ett avstånd är ${v} m i verkligheten. Hur långt är det på en karta i skala 1:1 000? Svara i cm.`,a,
        s:[`Skala 1:1 000 innebär att 10 m i verkligheten = 1 cm på kartan.`,`${v} ÷ 10 = ${a} cm.`],f:`Svar: ${a} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 3 – större skalor och vardagskontext */
function skalaBlandad(){
  const tasks=[
    ()=>{const v=R(2,9);const a=v*100;
      return{q:`På en stadskarta i skala 1:10 000 är ett kvarter ${v} cm långt. Hur långt är det i verkligheten? Svara i m.`,a,
        s:[`Skala 1:10 000 innebär att 1 cm på kartan = 10 000 cm = 100 m i verkligheten.`,`${v} × 100 = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const v=R(2,8)*2;const a=v/2;
      return{q:`På en turistkarta i skala 1:50 000 mäter ett avstånd ${v} cm. Hur långt är det i verkligheten? Svara i km.`,a,
        s:[`Skala 1:50 000 innebär att 1 cm på kartan = 50 000 cm = 500 m = 0,5 km i verkligheten.`,`${v} × 0,5 = ${sv(a)} km.`],f:`Svar: ${sv(a)} km`};},
    ()=>{const model=R(2,8);const real=model*20;
      return{q:`En arkitekturmodell är i skala 1:20. En byggnad är ${real} cm hög i verkligheten. Hur hög är byggnaden på modellen? Svara i cm.`,a:model,
        s:[`Skala 1:20 innebär att 20 cm i verkligheten = 1 cm på modellen.`,`${real} ÷ 20 = ${model} cm.`],f:`Svar: ${model} cm`};},
    ()=>{const v=R(2,9);const a=v*50;
      return{q:`På en karta i skala 1:5 000 är ett avstånd ${v} cm. Hur långt är det i verkligheten? Svara i m.`,a,
        s:[`Skala 1:5 000 innebär att 1 cm på kartan = 5 000 cm = 50 m i verkligheten.`,`${v} × 50 = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const v=R(2,9);const a=v*5;
      return{q:`På en karta i skala 1:500 är ett avstånd ${v} cm. Hur långt är det i verkligheten? Svara i m.`,a,
        s:[`Skala 1:500 innebär att 1 cm på kartan = 500 cm = 5 m i verkligheten.`,`${v} × 5 = ${a} m.`],f:`Svar: ${a} m`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* =====================================================================
   Vinklar
   ===================================================================== */

function vinkelSVG(deg){
  const vx=35,vy=58,r1=62;
  const r2=deg>110?32:deg>80?40:48;
  const θ=deg*Math.PI/180;
  const r2x=(vx+r2*Math.cos(θ)).toFixed(1);
  const r2y=(vy-r2*Math.sin(θ)).toFixed(1);
  const ar=20;
  const ax=(vx+ar*Math.cos(θ)).toFixed(1);
  const ay=(vy-ar*Math.sin(θ)).toFixed(1);
  const tx=(vx+(ar+9)*Math.cos(θ/2)).toFixed(1);
  const ty=(vy-(ar+9)*Math.sin(θ/2)).toFixed(1);
  const col='#7a4a5c';
  if(deg===90){
    return `<div class="vis"><svg viewBox="0 0 110 70" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
      <line x1="${vx}" y1="${vy}" x2="${vx+r1}" y2="${vy}" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="${vx}" y1="${vy}" x2="${vx}" y2="${vy-48}" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <polyline points="${vx+11},${vy} ${vx+11},${vy-11} ${vx},${vy-11}" fill="none" stroke="${col}" stroke-width="1.4"/>
      <text x="${vx+22}" y="${vy-18}" font-size="10" fill="${col}" dominant-baseline="middle">90°</text>
    </svg></div>`;
  }
  return `<div class="vis"><svg viewBox="0 0 110 70" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <line x1="${vx}" y1="${vy}" x2="${vx+r1}" y2="${vy}" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${vx}" y1="${vy}" x2="${r2x}" y2="${r2y}" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M${vx+ar},${vy} A${ar},${ar} 0 0,0 ${ax},${ay}" fill="none" stroke="${col}" stroke-width="1.5"/>
    <text x="${tx}" y="${ty}" font-size="10" fill="${col}" text-anchor="middle" dominant-baseline="middle">${deg}°</text>
  </svg></div>`;
}

function triangelSVG(v1,v2,v3,visaMissing){
  const col='#7a4a5c';
  const a1=v1*Math.PI/180, a2=v2*Math.PI/180;
  const sinSum=Math.sin(a1+a2);
  const nTx=Math.sin(a2)*Math.cos(a1)/sinSum;
  const nTy=Math.sin(a2)*Math.sin(a1)/sinSum;
  const W=110,H=80,padX=20,padYbot=18,padYtop=14;
  const scale=Math.min(W-2*padX,(H-padYbot-padYtop)/nTy);
  const baseY=H-padYbot, baseX=(W-scale)/2;
  const p1x=baseX, p1y=baseY;
  const p2x=baseX+scale, p2y=baseY;
  const p3x=baseX+nTx*scale, p3y=baseY-nTy*scale;
  // Rätvinkelmärke vid hörn som är 90°
  let rm=''; const sq=7;
  if(v1===90){
    rm=`<polyline points="${(p1x+sq).toFixed(1)},${p1y} ${(p1x+sq).toFixed(1)},${(p1y-sq).toFixed(1)} ${p1x.toFixed(1)},${(p1y-sq).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.2"/>`;
  }else if(v2===90){
    rm=`<polyline points="${(p2x-sq).toFixed(1)},${p2y} ${(p2x-sq).toFixed(1)},${(p2y-sq).toFixed(1)} ${p2x.toFixed(1)},${(p2y-sq).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.2"/>`;
  }else if(v3===90){
    const d1x=p1x-p3x,d1y=p1y-p3y,len1=Math.hypot(d1x,d1y);
    const d2x=p2x-p3x,d2y=p2y-p3y,len2=Math.hypot(d2x,d2y);
    const u1x=d1x/len1*sq,u1y=d1y/len1*sq;
    const u2x=d2x/len2*sq,u2y=d2y/len2*sq;
    rm=`<polyline points="${(p3x+u1x).toFixed(1)},${(p3y+u1y).toFixed(1)} ${(p3x+u1x+u2x).toFixed(1)},${(p3y+u1y+u2y).toFixed(1)} ${(p3x+u2x).toFixed(1)},${(p3y+u2y).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.2"/>`;
  }
  const t3=visaMissing?'?°':`${v3}°`;
  // Klämda etikettpositioner – håll x innanför viewBox
  const lx1=Math.max(9,p1x-2).toFixed(1), ly1=(p1y+10).toFixed(1);
  const lx2=Math.min(W-9,p2x+2).toFixed(1), ly2=(p2y+10).toFixed(1);
  return `<div class="vis"><svg viewBox="0 0 ${W} ${H}" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="${p1x.toFixed(1)},${p1y} ${p2x.toFixed(1)},${p2y} ${p3x.toFixed(1)},${p3y.toFixed(1)}" fill="rgba(122,74,92,0.09)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/>
    ${rm}
    <text x="${lx1}" y="${ly1}" font-size="9" fill="${col}" text-anchor="end">${v1}°</text>
    <text x="${lx2}" y="${ly2}" font-size="9" fill="${col}" text-anchor="start">${v2}°</text>
    <text x="${p3x.toFixed(1)}" y="${Math.max(9,p3y-4).toFixed(1)}" font-size="9" fill="${col}" text-anchor="middle">${t3}</text>
  </svg></div>`;
}

function fyrhorningSVG(v1,v2,v3,v4,visaMissing){
  const col='#7a4a5c';
  const pts=[[35,72],[93,76],[85,22],[37,18]];
  const pts_s=pts.map(p=>p.join(',')).join(' ');
  const labels=[`${v1}°`,`${v2}°`,`${v3}°`,visaMissing?'?°':`${v4}°`];
  const lpos=[[30,83],[100,86],[100,13],[30,10]];
  const anchors=['end','start','start','end'];
  const texts=lpos.map((lp,i)=>`<text x="${lp[0]}" y="${lp[1]}" font-size="9" fill="${col}" text-anchor="${anchors[i]}">${labels[i]}</text>`).join('');
  // Rätvinkelmärken för kända 90°-vinklar
  const known=[v1,v2,v3,visaMissing?null:v4];
  const n=pts.length; const sq=7; let rm='';
  known.forEach((ang,i)=>{
    if(ang!==90)return;
    const p=pts[i],pn=pts[(i+1)%n],pp=pts[(i+n-1)%n];
    const e1=[pn[0]-p[0],pn[1]-p[1]],e2=[pp[0]-p[0],pp[1]-p[1]];
    const l1=Math.hypot(e1[0],e1[1]),l2=Math.hypot(e2[0],e2[1]);
    const u1=[e1[0]/l1*sq,e1[1]/l1*sq],u2=[e2[0]/l2*sq,e2[1]/l2*sq];
    rm+=`<polyline points="${(p[0]+u1[0]).toFixed(1)},${(p[1]+u1[1]).toFixed(1)} ${(p[0]+u1[0]+u2[0]).toFixed(1)},${(p[1]+u1[1]+u2[1]).toFixed(1)} ${(p[0]+u2[0]).toFixed(1)},${(p[1]+u2[1]).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.2"/>`;
  });
  return `<div class="vis"><svg viewBox="0 0 130 95" style="max-width:220px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="${pts_s}" fill="rgba(122,74,92,0.09)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/>
    ${rm}${texts}
  </svg></div>`;
}

function rektangelSVG(){
  const col='#7a4a5c';
  const sq=`<polyline points="INNER" fill="none" stroke="${col}" stroke-width="1.3"/>`;
  const marks=[
    sq.replace('INNER','25,14 25,24 15,24'),
    sq.replace('INNER','85,14 85,24 95,24'),
    sq.replace('INNER','85,58 85,48 95,48'),
    sq.replace('INNER','25,58 25,48 15,48'),
  ].join('');
  return `<div class="vis"><svg viewBox="0 0 110 72" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <rect x="15" y="14" width="80" height="44" fill="rgba(122,74,92,0.09)" stroke="#888" stroke-width="1.5"/>
    ${marks}
    <text x="55" y="40" font-size="9" fill="${col}" text-anchor="middle" dominant-baseline="middle">rektangel</text>
  </svg></div>`;
}

function ratLinjeSVG(v){
  const col='#7a4a5c';
  const vx=50,vy=52;
  const rayθ=(180-v)*Math.PI/180;
  const rx=(vx+44*Math.cos(rayθ)).toFixed(1);
  const ry=(vy-44*Math.sin(rayθ)).toFixed(1);
  const lmθ=(180-v/2)*Math.PI/180;
  const rmθ=((180-v)/2)*Math.PI/180;
  const d=28;
  const lmx=(vx+d*Math.cos(lmθ)).toFixed(1);
  const lmy=(vy-d*Math.sin(lmθ)).toFixed(1);
  const rmx=(vx+d*Math.cos(rmθ)).toFixed(1);
  const rmy=(vy-d*Math.sin(rmθ)).toFixed(1);
  return `<div class="vis"><svg viewBox="0 0 110 65" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <line x1="5" y1="${vy}" x2="105" y2="${vy}" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${vx}" y1="${vy}" x2="${rx}" y2="${ry}" stroke="#888" stroke-width="1.5" stroke-linecap="round"/>
    <text x="${lmx}" y="${lmy}" font-size="9" fill="${col}" text-anchor="middle" dominant-baseline="middle">${v}°</text>
    <text x="${rmx}" y="${rmy}" font-size="9" fill="${col}" text-anchor="middle" dominant-baseline="middle">?°</text>
  </svg></div>`;
}

/* Nivå 1 – Känna igen vinklar */
function vinklarEnkel(){
  const spetsiga=[20,25,30,35,40,45,50,55,60,65,70,75,80];
  const trubbiga=[100,105,110,115,120,125,130,135,140,145,150,155,160];
  const tasks=[
    ()=>{const d=pick(spetsiga);
      return{q:`Vinkeln nedan är ${d}°. Vad kallas den typen av vinkel?${vinkelSVG(d)}`,
        type:'text',ans:'spetsig',
        steps:['Spetsig vinkel: mindre än 90°.','Rät vinkel: exakt 90°.','Trubbig vinkel: större än 90° (men mindre än 180°).',`${d}° < 90° → spetsig vinkel.`],final:'Svar: spetsig'};},
    ()=>{
      return{q:`Vinkeln nedan är 90°. Vad kallas den typen av vinkel?${vinkelSVG(90)}`,
        type:'text',ans:'rät',
        steps:['En rät vinkel är exakt 90°.','Det är den vinkel du ser i ett hörn, t.ex. ett A4-papper eller ett väggfönster.'],final:'Svar: rät'};},
    ()=>{const d=pick(trubbiga);
      return{q:`Vinkeln nedan är ${d}°. Vad kallas den typen av vinkel?${vinkelSVG(d)}`,
        type:'text',ans:'trubbig',
        steps:['Spetsig vinkel: mindre än 90°.','Rät vinkel: exakt 90°.','Trubbig vinkel: större än 90° (men mindre än 180°).',`${d}° > 90° → trubbig vinkel.`],final:'Svar: trubbig'};},
    ()=>{const d=pick(spetsiga);
      return{q:`En vinkel mäter ${d}°. Är den spetsig, rät eller trubbig?${vinkelSVG(d)}`,
        type:'text',ans:'spetsig',
        steps:[`${d}° är mindre än 90°.`,'En vinkel under 90° kallas spetsig.'],final:'Svar: spetsig'};},
    ()=>{const d=pick(trubbiga);
      return{q:`En vinkel mäter ${d}°. Är den spetsig, rät eller trubbig?${vinkelSVG(d)}`,
        type:'text',ans:'trubbig',
        steps:[`${d}° är större än 90°.`,'En vinkel över 90° kallas trubbig.'],final:'Svar: trubbig'};},
  ];
  return pick(tasks)();
}

/* Nivå 2 – Vinkelsumman i triangeln */
function vinklarTriangel(){
  const bas=[30,35,40,45,50,55,60,65,70];
  const tasks=[
    ()=>{const v1=pick(bas);const v2=pick(bas.filter(x=>x+v1<155));const v3=180-v1-v2;
      return{q:`En triangel har vinklarna ${v1}° och ${v2}°. Hur stor är den tredje vinkeln?${triangelSVG(v1,v2,v3,true)}`,
        type:'num',ans:v3,
        steps:['Vinkelsumman i en triangel är alltid 180°.',`${v1}° + ${v2}° = ${v1+v2}°.`,`180° − ${v1+v2}° = ${v3}°.`],final:`Svar: ${v3}°`};},
    ()=>{const v2=pick([30,35,40,45,50,55,60]);const v3=180-90-v2;
      return{q:`En rätvinklig triangel har en rät vinkel (90°) och en vinkel på ${v2}°. Hur stor är den tredje vinkeln?${triangelSVG(90,v2,v3,true)}`,
        type:'num',ans:v3,
        steps:['Vinkelsumman i en triangel är alltid 180°.',`90° + ${v2}° = ${90+v2}°.`,`180° − ${90+v2}° = ${v3}°.`],final:`Svar: ${v3}°`};},
    ()=>{const v1=pick(bas);const v2=pick(bas.filter(x=>x+v1<155));const v3=180-v1-v2;
      return{q:`En triangel har vinklarna ${v1}° och ${v3}°. Hur stor är den tredje vinkeln?${triangelSVG(v1,v3,v2,true)}`,
        type:'num',ans:v2,
        steps:['Vinkelsumman i en triangel är alltid 180°.',`${v1}° + ${v3}° = ${v1+v3}°.`,`180° − ${v1+v3}° = ${v2}°.`],final:`Svar: ${v2}°`};},
    ()=>{
      return{q:`En liksidig triangel har tre lika stora vinklar. Vinkelsumman är 180°. Hur stor är varje vinkel?${triangelSVG(60,60,60,false)}`,
        type:'num',ans:60,
        steps:['Vinkelsumman i en triangel är alltid 180°.','Tre lika stora vinklar: 180° ÷ 3 = 60°.'],final:`Svar: 60°`};},
  ];
  return pick(tasks)();
}

/* Nivå 3 – Blandade vinkeluppgifter */
function vinklarBlandad(){
  const tasks=[
    ()=>{const v1=pick([40,50,60,80]);const v2=v1/2;const v3=180-v1-v2;
      return{q:`En triangel har en vinkel på ${v1}° och en annan vinkel som är hälften så stor. Hur stor är den tredje vinkeln?${triangelSVG(v1,v2,v3,true)}`,
        type:'num',ans:v3,
        steps:[`Hälften av ${v1}° är ${v2}°.`,`${v1}° + ${v2}° = ${v1+v2}°.`,`180° − ${v1+v2}° = ${v3}°.`],final:`Svar: ${v3}°`};},
    ()=>{const v1=pick([80,90,100]);const v2=pick([80,90,100]);const v3=pick([80,90,100]);const v4=360-v1-v2-v3;
      return{q:`En fyrhörning har tre vinklar: ${v1}°, ${v2}° och ${v3}°. Hur stor är den fjärde vinkeln?${fyrhorningSVG(v1,v2,v3,v4,true)}`,
        type:'num',ans:v4,
        steps:['Vinkelsumman i en fyrhörning är alltid 360°.',`${v1}° + ${v2}° + ${v3}° = ${v1+v2+v3}°.`,`360° − ${v1+v2+v3}° = ${v4}°.`],final:`Svar: ${v4}°`};},
    ()=>{
      return{q:`En rektangel har fyra hörn. Hur stora är hörn-vinklarna?${rektangelSVG()}`,
        type:'num',ans:90,
        steps:['En rektangel har fyra räta hörn.','Varje vinkel är 90°.','Kontroll: 90° + 90° + 90° + 90° = 360° ✓'],final:`Svar: 90°`};},
    ()=>{const v=pick([40,50,60,70,80,110,120,130]);const a=180-v;
      return{q:`Två vinklar bildar tillsammans en rät linje (180°). Den ena är ${v}°. Hur stor är den andra?${ratLinjeSVG(v)}`,
        type:'num',ans:a,
        steps:['En rät linje är 180°.',`180° − ${v}° = ${a}°.`],final:`Svar: ${a}°`};},
    ()=>{const v1=pick([35,40,45,50,55]);const v2=pick([35,40,45,50,55]);const v3=180-v1-v2;
      return{q:`En triangel har vinklarna ${v1}°, ${v2}° och ${v3}°. Stämmer det att det är en triangel?${triangelSVG(v1,v2,v3,false)}`,
        type:'text',ans:'ja',
        steps:['Kontrollera med vinkelsumman: en triangel ska ha 180° totalt.',`${v1}° + ${v2}° + ${v3}° = ${v1+v2+v3}°.`,'180° ✓ → Ja, det stämmer!'],final:`Svar: ja`};},
  ];
  return pick(tasks)();
}

/* =====================================================================
   Omkrets
   ===================================================================== */

function rektSVG(l,b){
  const col='#8a5c4a';
  return `<div class="vis"><svg viewBox="0 0 120 76" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <rect x="20" y="18" width="80" height="40" fill="rgba(138,92,74,0.08)" stroke="#888" stroke-width="1.5"/>
    <text x="60" y="13" font-size="10" fill="${col}" text-anchor="middle">${l}</text>
    <text x="60" y="72" font-size="10" fill="${col}" text-anchor="middle">${l}</text>
    <text x="12" y="38" font-size="10" fill="${col}" text-anchor="middle" dominant-baseline="middle">${b}</text>
    <text x="108" y="38" font-size="10" fill="${col}" text-anchor="middle" dominant-baseline="middle">${b}</text>
  </svg></div>`;
}

function triSVG(a,b,c){
  const col='#8a5c4a';
  return `<div class="vis"><svg viewBox="0 0 120 86" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="15,62 95,62 55,12" fill="rgba(138,92,74,0.08)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="55" y="78" font-size="10" fill="${col}" text-anchor="middle">${a}</text>
    <text x="88" y="40" font-size="10" fill="${col}" text-anchor="start">${b}</text>
    <text x="22" y="40" font-size="10" fill="${col}" text-anchor="end">${c}</text>
  </svg></div>`;
}

function kvadSVG(s){
  const col='#8a5c4a';
  return `<div class="vis"><svg viewBox="0 0 90 86" style="max-width:160px;display:block;margin:8px auto" aria-hidden="true">
    <rect x="13" y="20" width="52" height="52" fill="rgba(138,92,74,0.08)" stroke="#888" stroke-width="1.5"/>
    <text x="39" y="14" font-size="10" fill="${col}" text-anchor="middle">${s}</text>
    <text x="75" y="46" font-size="10" fill="${col}" dominant-baseline="middle">${s}</text>
  </svg></div>`;
}

/* Nivå 1 – Rektangel, kvadrat, triangel med givna sidor */
function omkretEnkel(){
  const tasks=[
    ()=>{const l=R(4,12),b=R(2,7);const a=2*(l+b);
      return{q:`En rektangel har längden ${l} cm och bredden ${b} cm. Räkna ut omkretsen.${rektSVG(l,b)}`,
        a,s:[`Omkretsen är summan av alla sidor.`,`O = l + b + l + b = 2 × (l + b)`,`O = 2 × (${l} + ${b}) = 2 × ${l+b} = ${a} cm.`],f:`Svar: ${a} cm`};},
    ()=>{const sz=R(3,12);const a=4*sz;
      return{q:`En kvadrat har sidan ${sz} cm. Räkna ut omkretsen.${kvadSVG(sz)}`,
        a,s:[`En kvadrat har fyra lika långa sidor.`,`O = 4 × s = 4 × ${sz} = ${a} cm.`],f:`Svar: ${a} cm`};},
    ()=>{const s1=R(3,8),s2=R(3,8),s3=R(3,8);const a=s1+s2+s3;
      return{q:`En triangel har sidorna ${s1} cm, ${s2} cm och ${s3} cm. Räkna ut omkretsen.${triSVG(s1,s2,s3)}`,
        a,s:[`Omkretsen är summan av alla sidor.`,`O = ${s1} + ${s2} + ${s3} = ${a} cm.`],f:`Svar: ${a} cm`};},
    ()=>{const l=R(5,14),b=R(3,8);const a=2*(l+b);
      return{q:`En rektangel är ${l} m lång och ${b} m bred. Hur lång är omkretsen?${rektSVG(l,b)}`,
        a,s:[`O = 2 × (l + b)`,`O = 2 × (${l} + ${b}) = 2 × ${l+b} = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const side=R(3,9),base=R(4,10);const a=2*side+base;
      return{q:`En likbent triangel har två lika sidor på ${side} cm och basen ${base} cm. Räkna ut omkretsen.${triSVG(base,side,side)}`,
        a,s:[`Omkretsen = alla sidor adderade.`,`O = ${side} + ${side} + ${base} = ${a} cm.`],f:`Svar: ${a} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 2 – Blandade figurer, hitta saknad sida */
function omkretFigurer(){
  const tasks=[
    ()=>{const l=R(8,20),b=R(4,10);const a=2*(l+b);
      return{q:`En rektangel är ${l} m lång och ${b} m bred. Räkna ut omkretsen.${rektSVG(l,b)}`,
        a,s:[`O = 2 × (l + b)`,`O = 2 × (${l} + ${b}) = 2 × ${l+b} = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const l=R(5,15),b=R(3,8);const O=2*(l+b);
      return{q:`En rektangel har längden ${l} m och omkretsen ${O} m. Hur bred är den?${rektSVG(l,'?')}`,
        a:b,s:[`O = 2 × (l + b)`,`${O} = 2 × (${l} + b)`,`${O/2} = ${l} + b`,`b = ${O/2} − ${l} = ${b} m.`],f:`Svar: ${b} m`};},
    ()=>{const sz=pick([4,5,6,7,8,9,10]);const O=4*sz;
      return{q:`Omkretsen av en kvadrat är ${O} cm. Hur lång är varje sida?${kvadSVG('?')}`,
        a:sz,s:[`En kvadrat har fyra lika långa sidor.`,`O = 4 × s`,`${O} = 4 × s`,`s = ${O} ÷ 4 = ${sz} cm.`],f:`Svar: ${sz} cm`};},
    ()=>{const s1=R(5,12),s2=R(5,12),s3=R(5,12);const O=s1+s2+s3;
      return{q:`En triangel har omkretsen ${O} cm. Två sidor är ${s1} cm och ${s2} cm. Hur lång är den tredje sidan?${triSVG('?',s1,s2)}`,
        a:s3,s:[`O = a + b + c`,`${O} = ${s1} + ${s2} + c`,`c = ${O} − ${s1} − ${s2} = ${s3} cm.`],f:`Svar: ${s3} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 3 – Problemlösning */
function omkretBlandad(){
  const tasks=[
    ()=>{const l=R(10,25),b=R(5,15);const a=2*(l+b);
      return{q:`En trädgård är ${l} m lång och ${b} m bred. Du ska sätta upp ett staket runt hela trädgården. Hur lång staket behövs?${rektSVG(l,b)}`,
        a,s:[`Staketet går längs hela omkretsen.`,`O = 2 × (l + b)`,`O = 2 × (${l} + ${b}) = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const side=pick([6,7,8,9,10,11,12]);const a=6*side;
      return{q:`En regelbunden sexhörning har sex lika långa sidor på ${side} cm. Räkna ut omkretsen.`,
        a,s:[`En regelbunden sexhörning har sex lika långa sidor.`,`O = 6 × s = 6 × ${side} = ${a} cm.`],f:`Svar: ${a} cm`};},
    ()=>{const l=R(8,20),b=R(4,12);const laps=pick([2,3,4]);const a=laps*2*(l+b);
      return{q:`En fotbollsplan är ${l} m lång och ${b} m bred. En spelare springer ${laps} varv runt planen. Hur långt springer spelaren?`,
        a,s:[`Ett varv = omkretsen av planen.`,`O = 2 × (${l} + ${b}) = ${2*(l+b)} m.`,`${laps} varv = ${laps} × ${2*(l+b)} = ${a} m.`],f:`Svar: ${a} m`};},
    ()=>{const s1=R(5,12),s2=R(5,12),s3=R(5,12),s4=R(5,12);const a=s1+s2+s3+s4;
      return{q:`En fyrhörning har sidorna ${s1} cm, ${s2} cm, ${s3} cm och ${s4} cm. Räkna ut omkretsen.`,
        a,s:[`Omkretsen är summan av alla sidor.`,`O = ${s1} + ${s2} + ${s3} + ${s4} = ${a} cm.`],f:`Svar: ${a} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* =====================================================================
   Area
   ===================================================================== */

function rektAreaSVG(l,b){
  const col='#4a6b7a';
  return `<div class="vis"><svg viewBox="0 0 120 76" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <rect x="20" y="18" width="80" height="40" fill="rgba(74,107,122,0.10)" stroke="#888" stroke-width="1.5"/>
    <text x="60" y="13" font-size="10" fill="${col}" text-anchor="middle">${l}</text>
    <text x="60" y="72" font-size="10" fill="${col}" text-anchor="middle">${l}</text>
    <text x="12" y="38" font-size="10" fill="${col}" text-anchor="middle" dominant-baseline="middle">${b}</text>
    <text x="108" y="38" font-size="10" fill="${col}" text-anchor="middle" dominant-baseline="middle">${b}</text>
  </svg></div>`;
}

function kvadAreaSVG(s){
  const col='#4a6b7a';
  return `<div class="vis"><svg viewBox="0 0 90 86" style="max-width:160px;display:block;margin:8px auto" aria-hidden="true">
    <rect x="13" y="20" width="52" height="52" fill="rgba(74,107,122,0.10)" stroke="#888" stroke-width="1.5"/>
    <text x="39" y="14" font-size="10" fill="${col}" text-anchor="middle">${s}</text>
    <text x="75" y="46" font-size="10" fill="${col}" dominant-baseline="middle">${s}</text>
  </svg></div>`;
}

function triAreaSVG(b,h){
  const col='#4a6b7a';
  return `<div class="vis"><svg viewBox="0 0 120 82" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="20,60 90,60 65,15" fill="rgba(74,107,122,0.10)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/>
    <line x1="65" y1="15" x2="65" y2="60" stroke="${col}" stroke-width="1" stroke-dasharray="3,2"/>
    <polyline points="61,60 61,56 65,56" fill="none" stroke="${col}" stroke-width="1"/>
    <text x="52" y="76" font-size="10" fill="${col}" text-anchor="middle">${b}</text>
    <text x="82" y="39" font-size="10" fill="${col}" dominant-baseline="middle">${h}</text>
  </svg></div>`;
}

/* Nivå 1 – Rektangel och kvadrat */
function areaEnkel(){
  const tasks=[
    ()=>{const l=R(3,10),b=R(2,7);const a=l*b;
      return{q:`En rektangel är ${l} cm lång och ${b} cm bred. Räkna ut arean (i cm²).${rektAreaSVG(l,b)}`,
        a,s:[`A = l × b`,`A = ${l} × ${b} = ${a} cm².`],f:`Svar: ${a} cm²`};},
    ()=>{const sz=R(2,10);const a=sz*sz;
      return{q:`En kvadrat har sidan ${sz} cm. Räkna ut arean (i cm²).${kvadAreaSVG(sz)}`,
        a,s:[`En kvadrat: A = s × s`,`A = ${sz} × ${sz} = ${a} cm².`],f:`Svar: ${a} cm²`};},
    ()=>{const l=R(4,12),b=R(2,8);const a=l*b;
      return{q:`Ett rum är ${l} m långt och ${b} m brett. Hur stor är golvytan (i m²)?${rektAreaSVG(l,b)}`,
        a,s:[`A = l × b`,`A = ${l} × ${b} = ${a} m².`],f:`Svar: ${a} m²`};},
    ()=>{const sz=R(2,9);const a=sz*sz;
      return{q:`En kvadratisk bricka har sidan ${sz} dm. Räkna ut arean (i dm²).${kvadAreaSVG(sz)}`,
        a,s:[`A = s × s`,`A = ${sz} × ${sz} = ${a} dm².`],f:`Svar: ${a} dm²`};},
    ()=>{const l=R(5,15),b=R(3,9);const a=l*b;
      return{q:`En rektangel är ${l} m lång och ${b} m bred. Hur stor är arean (i m²)?${rektAreaSVG(l,b)}`,
        a,s:[`A = l × b`,`A = ${l} × ${b} = ${a} m².`],f:`Svar: ${a} m²`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 2 – Triangel, saknad sida, blandade */
function areaFigurer(){
  const tasks=[
    ()=>{const b=pick([4,6,8,10,12,14]),h=R(2,8);const a=b*h/2;
      return{q:`En triangel har basen ${b} cm och höjden ${h} cm. Räkna ut arean (i cm²).${triAreaSVG(b,h)}`,
        a,s:[`A = (b × h) ÷ 2`,`A = (${b} × ${h}) ÷ 2 = ${b*h} ÷ 2 = ${a} cm².`],f:`Svar: ${a} cm²`};},
    ()=>{const b=pick([6,8,10,12,14,16]),h=R(3,9);const a=b*h/2;
      return{q:`En triangel har basen ${b} m och höjden ${h} m. Hur stor är arean (i m²)?${triAreaSVG(b,h)}`,
        a,s:[`A = (b × h) ÷ 2`,`A = (${b} × ${h}) ÷ 2 = ${b*h} ÷ 2 = ${a} m².`],f:`Svar: ${a} m²`};},
    ()=>{const l=R(3,12),b=R(2,8);const A=l*b;
      return{q:`En rektangel har arean ${A} cm² och längden ${l} cm. Hur bred är den?`,
        a:b,s:[`A = l × b`,`${A} = ${l} × b`,`b = ${A} ÷ ${l} = ${b} cm.`],f:`Svar: ${b} cm`};},
    ()=>{const sz=pick([3,4,5,6,7,8,9,10]);const A=sz*sz;
      return{q:`En kvadrat har arean ${A} cm². Hur lång är varje sida?${kvadAreaSVG('?')}`,
        a:sz,s:[`A = s × s`,`${A} = s × s`,`s = ${sz} cm (eftersom ${sz} × ${sz} = ${A}).`],f:`Svar: ${sz} cm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 3 – Problemlösning */
function areaBlandad(){
  const tasks=[
    ()=>{const l=R(5,15),b=R(3,10);const A=l*b;const pris=pick([200,250,300,350,400]);
      return{q:`En parkettläggare ska lägga golv i ett rum som är ${l} m × ${b} m. Parketten kostar ${pris} kr per m². Vad kostar golvet?`,
        a:A*pris,s:[`Arean av rummet: A = ${l} × ${b} = ${A} m².`,`Kostnad = ${A} × ${pris} = ${A*pris} kr.`],f:`Svar: ${A*pris} kr`};},
    ()=>{const b=pick([6,8,10,12,14]),h=R(3,8);const A=b*h/2;
      return{q:`En triangelformad skylt har basen ${b} dm och höjden ${h} dm. Hur stor är arean (i dm²)?${triAreaSVG(b,h)}`,
        a:A,s:[`A = (b × h) ÷ 2`,`A = (${b} × ${h}) ÷ 2 = ${A} dm².`],f:`Svar: ${A} dm²`};},
    ()=>{const l1=R(4,10),b1=R(3,7),l2=R(2,6),b2=R(2,5);const A1=l1*b1,A2=l2*b2;const diff=A1-A2;
      const larger=diff>0?'första':'andra';const absDiff=Math.abs(diff);
      return{q:`Rektangel A är ${l1} m × ${b1} m. Rektangel B är ${l2} m × ${b2} m. Hur många m² större är den större rektangeln?`,
        a:absDiff,s:[`A: ${l1} × ${b1} = ${A1} m².`,`B: ${l2} × ${b2} = ${A2} m².`,`Skillnad: ${Math.max(A1,A2)} − ${Math.min(A1,A2)} = ${absDiff} m².`],f:`Svar: ${absDiff} m²`};},
    ()=>{const l=R(4,12),b=R(3,8);const A=l*b;const laps=pick([2,3,4]);const cost=pick([150,200,250,300]);
      return{q:`En rektangulär tomt är ${l} m lång och ${b} m bred. Tomten ska sås med gräs. Det går åt ${laps} kg gräsfrö per m² och fröet kostar ${cost} kr/kg. Vad kostar gräsfröet?`,
        a:A*laps*cost,s:[`Arean: ${l} × ${b} = ${A} m².`,`Gräsfrö: ${A} × ${laps} = ${A*laps} kg.`,`Kostnad: ${A*laps} × ${cost} = ${A*laps*cost} kr.`],f:`Svar: ${A*laps*cost} kr`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* =====================================================================
   Volym
   ===================================================================== */

function ratblockSVG(l,b,h){
  const col='#664a7a';
  /* Front: (16,28)-(74,28)-(74,64)-(16,64)  Depth: dx=18,dy=14
     Top:   (16,28)-(34,14)-(92,14)-(74,28)
     Right: (74,28)-(92,14)-(92,50)-(74,64)  */
  return `<div class="vis"><svg viewBox="0 0 112 84" style="max-width:200px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="16,28 74,28 74,64 16,64" fill="rgba(102,74,122,0.08)" stroke="#888" stroke-width="1.5"/>
    <polygon points="16,28 34,14 92,14 74,28" fill="rgba(102,74,122,0.14)" stroke="#888" stroke-width="1.5"/>
    <polygon points="74,28 92,14 92,50 74,64" fill="rgba(102,74,122,0.11)" stroke="#888" stroke-width="1.5"/>
    <text x="45" y="78" font-size="10" fill="${col}" text-anchor="middle">${l}</text>
    <text x="97" y="21" font-size="10" fill="${col}" text-anchor="start" dominant-baseline="middle">${b}</text>
    <text x="12" y="46" font-size="10" fill="${col}" dominant-baseline="middle" text-anchor="middle">${h}</text>
  </svg></div>`;
}

function kubSVG(s){
  const col='#664a7a';
  /* Front: (20,22)-(64,22)-(64,66)-(20,66)  44×44 square face  Depth: dx=16,dy=14
     Top:   (20,22)-(36,8)-(80,8)-(64,22)
     Right: (64,22)-(80,8)-(80,52)-(64,66)  */
  return `<div class="vis"><svg viewBox="0 0 100 84" style="max-width:180px;display:block;margin:8px auto" aria-hidden="true">
    <polygon points="20,22 64,22 64,66 20,66" fill="rgba(102,74,122,0.08)" stroke="#888" stroke-width="1.5"/>
    <polygon points="20,22 36,8 80,8 64,22"   fill="rgba(102,74,122,0.14)" stroke="#888" stroke-width="1.5"/>
    <polygon points="64,22 80,8 80,52 64,66"  fill="rgba(102,74,122,0.11)" stroke="#888" stroke-width="1.5"/>
    <text x="42" y="80" font-size="10" fill="${col}" text-anchor="middle">${s}</text>
  </svg></div>`;
}

/* Nivå 1 – Rätblock och kub med givna mått */
function volymEnkel(){
  const tasks=[
    ()=>{const l=R(2,8),b=R(2,6),h=R(2,5);const v=l*b*h;
      return{q:`En rätblock är ${l} cm lång, ${b} cm bred och ${h} cm hög. Räkna ut volymen (i cm³).${ratblockSVG(l,b,h)}`,
        a:v,s:[`V = l × b × h`,`V = ${l} × ${b} × ${h} = ${v} cm³.`],f:`Svar: ${v} cm³`};},
    ()=>{const sz=R(2,5);const v=sz*sz*sz;
      return{q:`En kub har sidan ${sz} cm. Räkna ut volymen (i cm³).${kubSVG(sz)}`,
        a:v,s:[`En kub: V = s × s × s`,`V = ${sz} × ${sz} × ${sz} = ${v} cm³.`],f:`Svar: ${v} cm³`};},
    ()=>{const l=R(2,6),b=R(2,5),h=R(2,4);const v=l*b*h;
      return{q:`En ask är ${l} dm lång, ${b} dm bred och ${h} dm hög. Hur stor är volymen (i dm³)?${ratblockSVG(l,b,h)}`,
        a:v,s:[`V = l × b × h`,`V = ${l} × ${b} × ${h} = ${v} dm³.`],f:`Svar: ${v} dm³`};},
    ()=>{const l=R(3,8),b=R(2,5),h=R(2,4);const v=l*b*h;
      return{q:`En rätblock är ${l} m lång, ${b} m bred och ${h} m hög. Räkna ut volymen (i m³).${ratblockSVG(l,b,h)}`,
        a:v,s:[`V = l × b × h`,`V = ${l} × ${b} × ${h} = ${v} m³.`],f:`Svar: ${v} m³`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 2 – Blandade figurer, hitta saknad sida */
function volymFigurer(){
  const tasks=[
    ()=>{const l=R(3,10),b=R(2,8),h=R(2,6);const v=l*b*h;
      return{q:`En rätblock har volymen ${v} cm³. Längden är ${l} cm och bredden ${b} cm. Hur hög är rätblocket?`,
        a:h,s:[`V = l × b × h`,`${v} = ${l} × ${b} × h`,`${l*b} × h = ${v}`,`h = ${v} ÷ ${l*b} = ${h} cm.`],f:`Svar: ${h} cm`};},
    ()=>{const sz=pick([2,3,4,5]);const v=sz*sz*sz;
      return{q:`En kub har volymen ${v} cm³. Hur lång är varje sida?${kubSVG('?')}`,
        a:sz,s:[`V = s × s × s`,`${v} = s³`,`s = ${sz} cm (eftersom ${sz} × ${sz} × ${sz} = ${v}).`],f:`Svar: ${sz} cm`};},
    ()=>{const l=R(4,12),b=R(3,8),h=R(2,6);const v=l*b*h;
      return{q:`En rätblock är ${l} cm lång, ${b} cm bred och ${h} cm hög. Räkna ut volymen (i cm³).${ratblockSVG(l,b,h)}`,
        a:v,s:[`V = l × b × h`,`V = ${l} × ${b} × ${h} = ${l*b} × ${h} = ${v} cm³.`],f:`Svar: ${v} cm³`};},
    ()=>{const l=R(3,8),b=R(2,6),h=R(2,5);const v=l*b*h;
      return{q:`En rätblock har volymen ${v} dm³. Längden är ${l} dm och höjden ${h} dm. Hur bred är rätblocket?`,
        a:b,s:[`V = l × b × h`,`${v} = ${l} × b × ${h}`,`${l*h} × b = ${v}`,`b = ${v} ÷ ${l*h} = ${b} dm.`],f:`Svar: ${b} dm`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* Nivå 3 – Problemlösning */
function volymBlandad(){
  const tasks=[
    ()=>{const l=R(2,6),b=R(2,5),h=R(2,4);const v=l*b*h;
      return{q:`En akvarium är ${l} dm lång, ${b} dm bred och ${h} dm hög. Akvariet fylls helt med vatten. Hur många liter ryms det? (1 dm³ = 1 liter)`,
        a:v,s:[`V = l × b × h`,`V = ${l} × ${b} × ${h} = ${v} dm³.`,`${v} dm³ = ${v} liter.`],f:`Svar: ${v} liter`};},
    ()=>{const sz=pick([2,3]);const f1=R(2,5),f2=R(2,4),f3=R(2,4);const bl=sz*f1,bb=sz*f2,bh=sz*f3;const n=f1*f2*f3;
      return{q:`En stor låda är ${bl} cm lång, ${bb} cm bred och ${bh} cm hög. Hur många kuber med sidan ${sz} cm får plats i lådan?`,
        a:n,s:[`Längs längden: ${bl} ÷ ${sz} = ${f1}`,`Längs bredden: ${bb} ÷ ${sz} = ${f2}`,`Längs höjden: ${bh} ÷ ${sz} = ${f3}`,`Totalt: ${f1} × ${f2} × ${f3} = ${n} kuber.`],f:`Svar: ${n} kuber`};},
    ()=>{const l=R(2,8),b=R(2,6),h=R(2,5);const v=l*b*h;const pris=pick([50,80,100,120,150]);
      return{q:`En swimmingpool är ${l} m lång, ${b} m bred och ${h} m djup. Poolens vatten behandlas med klor som kostar ${pris} kr per m³ vatten. Vad kostar klorbehandlingen?`,
        a:v*pris,s:[`V = l × b × h = ${l} × ${b} × ${h} = ${v} m³.`,`Kostnad = ${v} × ${pris} = ${v*pris} kr.`],f:`Svar: ${v*pris} kr`};},
    ()=>{const l1=R(3,8),b1=R(2,6),h1=R(2,5);const l2=R(2,6),b2=R(2,5),h2=R(2,4);const v1=l1*b1*h1,v2=l2*b2*h2;const diff=Math.abs(v1-v2);
      return{q:`Låda A är ${l1}×${b1}×${h1} cm. Låda B är ${l2}×${b2}×${h2} cm. Hur många cm³ större är den större lådan?`,
        a:diff,s:[`Låda A: ${l1}×${b1}×${h1} = ${v1} cm³.`,`Låda B: ${l2}×${b2}×${h2} = ${v2} cm³.`,`Skillnad: ${Math.max(v1,v2)} − ${Math.min(v1,v2)} = ${diff} cm³.`],f:`Svar: ${diff} cm³`};},
  ];
  const {q,a,s,f}=pick(tasks)();
  return{q,type:'num',ans:a,steps:s,final:f};
}

/* =====================================================================
   Geometriska figurer
   ===================================================================== */

const GS=[
  {id:'parallelogram',n:'parallelogram',dim:2,sides:4,horns:4,ratav:0,key:'4 sidor, motstående parallella',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 56" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="12,8 70,8 62,48 4,48" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`},
  {id:'romb',n:'romb',dim:2,sides:4,horns:4,ratav:0,key:'4 lika långa sidor, diamantform',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 56" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="40,4 74,28 40,52 6,28" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`},
  {id:'rektangel',n:'rektangel',dim:2,sides:4,horns:4,ratav:4,key:'4 räta vinklar',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 56" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><rect x="6" y="10" width="68" height="36" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'kvadrat',n:'kvadrat',dim:2,sides:4,horns:4,ratav:4,key:'4 lika sidor + 4 räta vinklar',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 56" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><rect x="20" y="8" width="40" height="40" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'triangel',n:'triangel',dim:2,sides:3,horns:3,key:'3 sidor, 3 hörn',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 56" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="40,4 74,52 6,52" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`},
  {id:'ratblock',n:'rätblock',dim:3,ytor:6,kanter:12,horns:8,key:'6 rektangelformade ytor',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 108 78" style="max-width:200px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="16,28 74,28 74,64 16,64" fill="rgba(154,124,88,0.08)" stroke="#888" stroke-width="1.5"/><polygon points="16,28 34,14 92,14 74,28" fill="rgba(154,124,88,0.14)" stroke="#888" stroke-width="1.5"/><polygon points="74,28 92,14 92,50 74,64" fill="rgba(154,124,88,0.11)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'kub',n:'kub',dim:3,ytor:6,kanter:12,horns:8,key:'6 kvadratiska ytor (alla lika)',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 100 78" style="max-width:180px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="20,22 64,22 64,66 20,66" fill="rgba(154,124,88,0.08)" stroke="#888" stroke-width="1.5"/><polygon points="20,22 36,8 80,8 64,22" fill="rgba(154,124,88,0.14)" stroke="#888" stroke-width="1.5"/><polygon points="64,22 80,8 80,52 64,66" fill="rgba(154,124,88,0.11)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'pyramid',n:'pyramid',dim:3,ytor:5,kanter:8,horns:5,key:'4 triangulära sidor + kvadratisk bas',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 100 72" style="max-width:200px;display:inline-block;margin:8px auto" aria-hidden="true"><polygon points="20,60 70,60 82,46 32,46" fill="rgba(154,124,88,0.14)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/><polygon points="20,60 51,10 32,46" fill="rgba(154,124,88,0.08)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/><polygon points="70,60 51,10 82,46" fill="rgba(154,124,88,0.11)" stroke="#888" stroke-width="1.5" stroke-linejoin="round"/><line x1="20" y1="60" x2="70" y2="60" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'cylinder',n:'cylinder',dim:3,ytor:3,kanter:0,horns:0,key:'2 runda ytor + 1 böjd mantelyta',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 90 72" style="max-width:180px;display:inline-block;margin:8px auto" aria-hidden="true"><path d="M 21 56 A 24 8 0 0 0 69 56" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="3,2"/><rect x="21" y="16" width="48" height="40" fill="rgba(154,124,88,0.08)" stroke="none"/><line x1="21" y1="16" x2="21" y2="56" stroke="#888" stroke-width="1.5"/><line x1="69" y1="16" x2="69" y2="56" stroke="#888" stroke-width="1.5"/><path d="M 21 56 A 24 8 0 0 1 69 56" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5"/><ellipse cx="45" cy="16" rx="24" ry="8" fill="rgba(154,124,88,0.14)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'kon',n:'kon',dim:3,ytor:2,kanter:0,horns:1,key:'1 rund bas + 1 böjd yta med spets',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 90 72" style="max-width:180px;display:inline-block;margin:8px auto" aria-hidden="true"><path d="M 21 58 A 24 8 0 0 0 69 58" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="3,2"/><polygon points="45,8 21,58 69,58" fill="rgba(154,124,88,0.08)" stroke="none"/><line x1="45" y1="8" x2="21" y2="58" stroke="#888" stroke-width="1.5"/><line x1="45" y1="8" x2="69" y2="58" stroke="#888" stroke-width="1.5"/><path d="M 21 58 A 24 8 0 0 1 69 58" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5"/></svg></div>`},
  {id:'klot',n:'klot',dim:3,ytor:1,kanter:0,horns:0,key:'helt rund, 1 böjd yta',
   svg:`<div class="vis" style="text-align:center"><svg viewBox="0 0 80 72" style="max-width:160px;display:inline-block;margin:8px auto" aria-hidden="true"><circle cx="40" cy="36" r="28" fill="rgba(154,124,88,0.12)" stroke="#888" stroke-width="1.5"/><ellipse cx="40" cy="36" rx="28" ry="8" fill="none" stroke="#888" stroke-width="1" stroke-dasharray="3,2"/></svg></div>`},
];

/* Nivå 1 – Känna igen */
function figurerKanna(){
  const shape=pick(GS);
  return{q:`Vad heter denna geometriska figur?${shape.svg}`,
    type:'text',ans:shape.n,
    steps:[`Figuren heter ${shape.n}.`],
    final:`Svar: ${shape.n}`};
}

/* Nivå 2 – Egenskaper */
function figurerEgenskaper(){
  const g=id=>GS.find(s=>s.id===id);
  const tasks=[
    ()=>({q:`Hur många sidor har en parallelogram?${g('parallelogram').svg}`,type:'num',ans:4,steps:[`En parallelogram har 4 sidor.`],final:`Svar: 4`}),
    ()=>({q:`Hur många hörn har en triangel?${g('triangel').svg}`,type:'num',ans:3,steps:[`En triangel har 3 hörn.`],final:`Svar: 3`}),
    ()=>({q:`Hur många sidor har en triangel?${g('triangel').svg}`,type:'num',ans:3,steps:[`En triangel har 3 sidor.`],final:`Svar: 3`}),
    ()=>({q:`Hur många räta vinklar (90°) har en kvadrat?${g('kvadrat').svg}`,type:'num',ans:4,steps:[`En kvadrat har 4 räta vinklar.`],final:`Svar: 4`}),
    ()=>({q:`Hur många räta vinklar har en parallelogram?${g('parallelogram').svg}`,type:'num',ans:0,steps:[`En parallelogram har inga räta vinklar – 0 stycken.`],final:`Svar: 0`}),
    ()=>({q:`Hur många räta vinklar har en romb?${g('romb').svg}`,type:'num',ans:0,steps:[`En romb har inga räta vinklar – 0 stycken.`],final:`Svar: 0`}),
    ()=>({q:`Hur många sidor har en romb?${g('romb').svg}`,type:'num',ans:4,steps:[`En romb har 4 sidor.`],final:`Svar: 4`}),
    ()=>({q:`Hur många räta vinklar har en rektangel?${g('rektangel').svg}`,type:'num',ans:4,steps:[`En rektangel har 4 räta vinklar.`],final:`Svar: 4`}),
    ()=>({q:`Hur många ytor har ett rätblock?${g('ratblock').svg}`,type:'num',ans:6,steps:[`Ett rätblock har 6 ytor (3 par av motstående rektanglar).`],final:`Svar: 6`}),
    ()=>({q:`Hur många kanter har en kub?${g('kub').svg}`,type:'num',ans:12,steps:[`En kub har 12 kanter.`],final:`Svar: 12`}),
    ()=>({q:`Hur många hörn har en kub?${g('kub').svg}`,type:'num',ans:8,steps:[`En kub har 8 hörn.`],final:`Svar: 8`}),
    ()=>({q:`Hur många ytor har en pyramid?${g('pyramid').svg}`,type:'num',ans:5,steps:[`En pyramid har 5 ytor: 1 kvadratisk bas + 4 triangulära sidor.`],final:`Svar: 5`}),
    ()=>({q:`Hur många hörn har en pyramid?${g('pyramid').svg}`,type:'num',ans:5,steps:[`En pyramid har 5 hörn: 4 i basen och 1 i spetsen.`],final:`Svar: 5`}),
    ()=>({q:`Hur många kanter har en pyramid?${g('pyramid').svg}`,type:'num',ans:8,steps:[`En pyramid har 8 kanter: 4 i basen och 4 längs sidorna upp till spetsen.`],final:`Svar: 8`}),
    ()=>({q:`Hur många runda, plana ytor (cirklar) har en cylinder?${g('cylinder').svg}`,type:'num',ans:2,steps:[`En cylinder har 2 runda, plana ytor – en på toppen och en i botten.`],final:`Svar: 2`}),
    ()=>({q:`Hur många runda, plana ytor (cirklar) har en kon?${g('kon').svg}`,type:'num',ans:1,steps:[`En kon har 1 rund, plan yta – bottenplanet.`],final:`Svar: 1`}),
    ()=>({q:`Hur många ytor har ett klot?${g('klot').svg}`,type:'num',ans:1,steps:[`Ett klot har 1 yta – den böjda, runda ytan.`],final:`Svar: 1`}),
  ];
  return pick(tasks)();
}

/* Nivå 3 – Klassificera */
function figurerKlassificera(){
  const tasks=[
    ()=>({q:`Vilken figur har tre sidor och tre hörn?`,type:'text',ans:'triangel',steps:[`En triangel har tre sidor och tre hörn.`],final:`Svar: triangel`}),
    ()=>({q:`Vilken figur har fyra lika långa sidor och fyra räta vinklar?`,type:'text',ans:'kvadrat',steps:[`En kvadrat har fyra lika långa sidor och fyra räta vinklar.`],final:`Svar: kvadrat`}),
    ()=>({q:`Vilken figur har fyra räta vinklar men sidorna behöver INTE vara lika långa?`,type:'text',ans:'rektangel',steps:[`En rektangel har fyra räta vinklar, men sidorna är inte nödvändigtvis lika långa.`],final:`Svar: rektangel`}),
    ()=>({q:`Vilken figur har fyra lika långa sidor men INGA räta vinklar?`,type:'text',ans:'romb',steps:[`En romb har fyra lika långa sidor men inga räta vinklar.`],final:`Svar: romb`}),
    ()=>({q:`Vilken figur har fyra sidor med motstående sidor parallella men inga räta vinklar och sidorna är inte lika långa?`,type:'text',ans:'parallelogram',steps:[`En parallelogram har motstående sidor parallella och lika långa, men inga räta vinklar.`],final:`Svar: parallelogram`}),
    ()=>({q:`Vilken 3D-figur har ett runt bottenplan och en spets?`,type:'text',ans:'kon',steps:[`Figuren med ett runt bottenplan och en spets kallas kon.`],final:`Svar: kon`}),
    ()=>({q:`Vilken 3D-figur ser likadan ut från alla håll och har en böjd yta?`,type:'text',ans:'klot',steps:[`Ett klot (boll) är helt runt och ser likadan ut från alla håll.`],final:`Svar: klot`}),
    ()=>({q:`Vilken 3D-figur har sex kvadratiska ytor och alla sidor lika långa?`,type:'text',ans:'kub',steps:[`En kub har sex kvadratiska ytor, alla lika stora.`],final:`Svar: kub`}),
    ()=>({q:`Vilken 3D-figur har sex rektangulära ytor, tolv kanter och åtta hörn, men sidorna är inte lika långa?`,type:'text',ans:'rätblock',steps:[`Ett rätblock har sex rektangulära ytor (men inte kvadratiska).`],final:`Svar: rätblock`}),
    ()=>({q:`Vilken 3D-figur har ett kvadratiskt bottenplan och fyra triangulära sidor som möts i en spets?`,type:'text',ans:'pyramid',steps:[`En pyramid har ett kvadratiskt bottenplan och fyra triangulära sidor.`],final:`Svar: pyramid`}),
    ()=>({q:`Vilken 3D-figur har två runda, parallella ytor och en böjd mantelyta?`,type:'text',ans:'cylinder',steps:[`En cylinder har två runda, plana ytor (topp och botten) och en böjd mantelyta.`],final:`Svar: cylinder`}),
  ];
  return pick(tasks)();
}

/* =====================================================================
   Teori
   ===================================================================== */
const TOPICS=[
 {id:'figurer',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <rect x="2" y="6" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <polygon points="17,16 25,16 21,5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  name:'Geometriska figurer',icon:'▭',c:'#9a7c58',cl:'#f0ead9',
  lv:[[figurerKanna],[figurerEgenskaper],[figurerKlassificera]],
  levels:{n:5,names:['Känna igen','Egenskaper','Klassificera']},
  theory:`<h3>2D-figurer (plana figurer)</h3>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 60 42" style="width:60px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="8,6 52,6 46,36 2,36" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">parallelogram</div>
    <div style="font-size:9px;color:#666;margin-top:2px">4 sidor, motstående parallella</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 56 46" style="width:56px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="28,3 52,22 28,41 4,22" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">romb</div>
    <div style="font-size:9px;color:#666;margin-top:2px">4 lika långa sidor</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 60 36" style="width:60px;display:block;margin:0 auto 4px" aria-hidden="true"><rect x="4" y="4" width="52" height="28" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="1.5"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">rektangel</div>
    <div style="font-size:9px;color:#666;margin-top:2px">4 räta vinklar</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 48 48" style="width:48px;display:block;margin:0 auto 4px" aria-hidden="true"><rect x="4" y="4" width="40" height="40" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="1.5"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">kvadrat</div>
    <div style="font-size:9px;color:#666;margin-top:2px">4 lika sidor + 4 räta</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 60 48" style="width:60px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="30,3 56,44 4,44" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">triangel</div>
    <div style="font-size:9px;color:#666;margin-top:2px">3 sidor, 3 hörn</div>
  </div>
</div>

<h3>3D-figurer (rymdformer)</h3>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 108 78" style="width:72px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="16,28 74,28 74,64 16,64" fill="rgba(154,124,88,0.08)" stroke="#9a7c58" stroke-width="2"/><polygon points="16,28 34,14 92,14 74,28" fill="rgba(154,124,88,0.14)" stroke="#9a7c58" stroke-width="2"/><polygon points="74,28 92,14 92,50 74,64" fill="rgba(154,124,88,0.11)" stroke="#9a7c58" stroke-width="2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">rätblock</div>
    <div style="font-size:9px;color:#666;margin-top:2px">6 ytor, 12 kanter, 8 hörn</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 100 78" style="width:66px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="20,22 64,22 64,66 20,66" fill="rgba(154,124,88,0.08)" stroke="#9a7c58" stroke-width="2"/><polygon points="20,22 36,8 80,8 64,22" fill="rgba(154,124,88,0.14)" stroke="#9a7c58" stroke-width="2"/><polygon points="64,22 80,8 80,52 64,66" fill="rgba(154,124,88,0.11)" stroke="#9a7c58" stroke-width="2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">kub</div>
    <div style="font-size:9px;color:#666;margin-top:2px">6 kvadr. ytor, 12 kanter, 8 hörn</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 100 72" style="width:66px;display:block;margin:0 auto 4px" aria-hidden="true"><polygon points="20,60 70,60 82,46 32,46" fill="rgba(154,124,88,0.14)" stroke="#9a7c58" stroke-width="2" stroke-linejoin="round"/><polygon points="20,60 51,10 32,46" fill="rgba(154,124,88,0.08)" stroke="#9a7c58" stroke-width="2" stroke-linejoin="round"/><polygon points="70,60 51,10 82,46" fill="rgba(154,124,88,0.11)" stroke="#9a7c58" stroke-width="2" stroke-linejoin="round"/><line x1="20" y1="60" x2="70" y2="60" stroke="#9a7c58" stroke-width="2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">pyramid</div>
    <div style="font-size:9px;color:#666;margin-top:2px">5 ytor, 8 kanter, 5 hörn</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 90 72" style="width:66px;display:block;margin:0 auto 4px" aria-hidden="true"><path d="M 21 56 A 24 8 0 0 0 69 56" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="3,2"/><rect x="21" y="16" width="48" height="40" fill="rgba(154,124,88,0.08)" stroke="none"/><line x1="21" y1="16" x2="21" y2="56" stroke="#9a7c58" stroke-width="2"/><line x1="69" y1="16" x2="69" y2="56" stroke="#9a7c58" stroke-width="2"/><path d="M 21 56 A 24 8 0 0 1 69 56" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="2"/><ellipse cx="45" cy="16" rx="24" ry="8" fill="rgba(154,124,88,0.14)" stroke="#9a7c58" stroke-width="2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">cylinder</div>
    <div style="font-size:9px;color:#666;margin-top:2px">2 runda + 1 böjd yta</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 90 72" style="width:66px;display:block;margin:0 auto 4px" aria-hidden="true"><path d="M 21 58 A 24 8 0 0 0 69 58" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="3,2"/><polygon points="45,8 21,58 69,58" fill="rgba(154,124,88,0.08)" stroke="none"/><line x1="45" y1="8" x2="21" y2="58" stroke="#9a7c58" stroke-width="2"/><line x1="45" y1="8" x2="69" y2="58" stroke="#9a7c58" stroke-width="2"/><path d="M 21 58 A 24 8 0 0 1 69 58" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">kon</div>
    <div style="font-size:9px;color:#666;margin-top:2px">1 rund bas + spets</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9b898;border-radius:8px;padding:8px;text-align:center;min-width:88px;flex:1">
    <svg viewBox="0 0 80 72" style="width:60px;display:block;margin:0 auto 4px" aria-hidden="true"><circle cx="40" cy="36" r="28" fill="rgba(154,124,88,0.12)" stroke="#9a7c58" stroke-width="2"/><ellipse cx="40" cy="36" rx="28" ry="8" fill="none" stroke="#9a7c58" stroke-width="1" stroke-dasharray="3,2"/></svg>
    <div style="font-weight:600;font-size:11px;color:#9a7c58">klot</div>
    <div style="font-size:9px;color:#666;margin-top:2px">1 böjd yta, helt rund</div>
  </div>
</div>

<h3>Nyckelbegrepp</h3>
<p><b>Sida</b> – en rak linje som begränsar en 2D-figur. <b>Hörn</b> – där sidor möts. <b>Rät vinkel</b> – exakt 90°.</p>
<p><b>Yta</b> – en plan eller böjd del av en 3D-figur. <b>Kant</b> – där två ytor möts. <b>Hörn</b> – där kanter möts.</p>`},

 {id:'langd',
  art:`<svg viewBox="0 0 28 14" aria-hidden="true">
    <rect x="1" y="4" width="26" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="8" y1="4" x2="8" y2="10" stroke="currentColor" stroke-width="1.2"/>
    <line x1="15" y1="4" x2="15" y2="10" stroke="currentColor" stroke-width="1.2"/>
    <line x1="22" y1="4" x2="22" y2="10" stroke="currentColor" stroke-width="1.2"/>
  </svg>`,
  name:'Längdenheter och omvandling',icon:'km',c:'#7c6a48',cl:'#ede6d7',
  lv:[[langdEnkel],[langdOmvandla],[langdBlandad]],
  levels:{n:5,names:['Angränsande enheter','Längre hopp','Blandade']},
  theory:`<h3>Längdenheter</h3>
<p>Vi mäter längd i olika enheter beroende på hur lång sträckan är.</p>
<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:0.95rem">
  <tr style="background:rgba(0,0,0,0.07)"><th style="padding:5px 10px;text-align:left">Enhet</th><th style="padding:5px 10px;text-align:left">Är lika med</th></tr>
  <tr><td style="padding:4px 10px"><b>1 mil</b></td><td style="padding:4px 10px">10 km = 10 000 m = 100 000 dm</td></tr>
  <tr style="background:rgba(0,0,0,0.04)"><td style="padding:4px 10px"><b>1 km</b></td><td style="padding:4px 10px">1 000 m = 10 000 dm = 100 000 cm</td></tr>
  <tr><td style="padding:4px 10px"><b>1 m</b></td><td style="padding:4px 10px">10 dm = 100 cm = 1 000 mm</td></tr>
  <tr style="background:rgba(0,0,0,0.04)"><td style="padding:4px 10px"><b>1 dm</b></td><td style="padding:4px 10px">10 cm = 100 mm</td></tr>
  <tr><td style="padding:4px 10px"><b>1 cm</b></td><td style="padding:4px 10px">10 mm</td></tr>
</table>
<h3>Kom ihåg</h3>
<ul class="rules"><li>Mot <b>större enhet</b> → dividera</li><li>Mot <b>mindre enhet</b> → multiplicera</li></ul>
<div class="ex">30 cm → dm: 30 ÷ 10 = 3 dm<br>4 m → dm: 4 × 10 = 40 dm</div>`},

 {id:'skala',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <rect x="1" y="8" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="9" y1="11" x2="13" y2="11" stroke="currentColor" stroke-width="1.5"/>
    <polyline points="11,9 14,11 11,13" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <rect x="15" y="4" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Skala',icon:'1:n',c:'#5c6b4a',cl:'#e3e8d7',
  lv:[[skalaEnkel],[skalaBerakna],[skalaBlandad]],
  levels:{n:5,names:['1:10 och 1:100','Fler skalor','Kartor och kontext']},
  theory:`<h3>Vad är skala?</h3>
<p>Skala visar förhållandet mellan ett mått på en ritning eller karta och det verkliga måttet. Talet till vänster om kolon gäller ritningen, talet till höger gäller verkligheten.</p>
<h3>Förminskning – 1:X (första talet är mindre)</h3>
<p>När första talet är <b>mindre</b> är ritningen <b>mindre</b> än verkligheten. Det används för kartor och ritningar.</p>
<div class="ex"><b>Skala 1:2</b> → 1 cm på ritningen = 2 cm i verkligheten. Ritningen är 2 gånger mindre.<br><b>Skala 1:100</b> → 1 cm på ritningen = 100 cm i verkligheten. Ritningen är 100 gånger mindre.</div>
<h3>Förstoring – X:1 (första talet är större)</h3>
<p>När första talet är <b>större</b> är ritningen <b>större</b> än verkligheten. Det används när man ritar detaljer, t.ex. ett mynt eller ett insekt.</p>
<div class="ex"><b>Skala 2:1</b> → 2 cm på ritningen = 1 cm i verkligheten. Ritningen är 2 gånger större.</div>
<h3>Från ritning till verklighet → multiplicera</h3>
<div class="ex">Mått på ritningen × skalfaktorn = Verkligt mått<br>4 cm × 100 = 400 cm = 4 m</div>
<h3>Från verklighet till ritning → dividera</h3>
<div class="ex">Verkligt mått ÷ skalfaktorn = Mått på ritningen<br>6 m = 600 cm. &nbsp;600 ÷ 100 = 6 cm</div>
<h3>Vanliga skalor</h3>
<table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:0.95rem">
  <tr style="background:rgba(0,0,0,0.07)"><th style="padding:5px 10px;text-align:left">Skala</th><th style="padding:5px 10px;text-align:left">Typ</th><th style="padding:5px 10px;text-align:left">Används till</th></tr>
  <tr><td style="padding:4px 10px"><b>2:1</b></td><td style="padding:4px 10px">Förstoring</td><td style="padding:4px 10px">Detaljteckningar</td></tr>
  <tr style="background:rgba(0,0,0,0.04)"><td style="padding:4px 10px"><b>1:10</b></td><td style="padding:4px 10px">Förminskning</td><td style="padding:4px 10px">Modeller och föremål</td></tr>
  <tr><td style="padding:4px 10px"><b>1:100</b></td><td style="padding:4px 10px">Förminskning</td><td style="padding:4px 10px">Planritningar och husritningar</td></tr>
  <tr style="background:rgba(0,0,0,0.04)"><td style="padding:4px 10px"><b>1:1 000</b></td><td style="padding:4px 10px">Förminskning</td><td style="padding:4px 10px">Stadskartor</td></tr>
  <tr><td style="padding:4px 10px"><b>1:50 000</b></td><td style="padding:4px 10px">Förminskning</td><td style="padding:4px 10px">Turistkartor och vandringskarter</td></tr>
</table>`},

 {id:'omkrets',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <rect x="3" y="4" width="22" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="2.5"/>
  </svg>`,
  name:'Omkrets',icon:'o=',c:'#8a5c4a',cl:'#ebddd7',
  lv:[[omkretEnkel],[omkretFigurer],[omkretBlandad]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Vad är omkrets?</h3>
<p>Omkretsen är den totala längden av alla sidor runt en figur – alltså hur långt det är att gå runt figuren.</p>

<h3>Formler</h3>
<div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0">
  <div style="background:#fff;border:1.5px solid #c9a898;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#8a5c4a;font-weight:600;margin-bottom:4px">Rektangel</div>
    <svg viewBox="0 0 110 70" style="width:110px;display:block;margin:4px auto 6px" aria-hidden="true">
      <rect x="12" y="14" width="86" height="38" fill="rgba(138,92,74,0.08)" stroke="#8a5c4a" stroke-width="1.5"/>
      <text x="55" y="10" font-size="9" fill="#8a5c4a" text-anchor="middle">l</text>
      <text x="5" y="34" font-size="9" fill="#8a5c4a" dominant-baseline="middle">b</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#8a5c4a">O = 2 × (l + b)</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9a898;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#8a5c4a;font-weight:600;margin-bottom:4px">Kvadrat</div>
    <svg viewBox="0 0 70 70" style="width:70px;display:block;margin:4px auto 6px" aria-hidden="true">
      <rect x="10" y="14" width="46" height="46" fill="rgba(138,92,74,0.08)" stroke="#8a5c4a" stroke-width="1.5"/>
      <text x="33" y="10" font-size="9" fill="#8a5c4a" text-anchor="middle">s</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#8a5c4a">O = 4 × s</div>
  </div>
  <div style="background:#fff;border:1.5px solid #c9a898;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#8a5c4a;font-weight:600;margin-bottom:4px">Triangel</div>
    <svg viewBox="0 0 110 72" style="width:110px;display:block;margin:4px auto 6px" aria-hidden="true">
      <polygon points="15,54 95,54 55,8" fill="rgba(138,92,74,0.08)" stroke="#8a5c4a" stroke-width="1.5" stroke-linejoin="round"/>
      <text x="55" y="68" font-size="9" fill="#8a5c4a" text-anchor="middle">a</text>
      <text x="81" y="35" font-size="9" fill="#8a5c4a" text-anchor="start">b</text>
      <text x="29" y="35" font-size="9" fill="#8a5c4a" text-anchor="end">c</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#8a5c4a">O = a + b + c</div>
  </div>
</div>

<h3>Exempel</h3>
<p>En rektangel är 8 m lång och 3 m bred.<br>
O = 2 × (8 + 3) = 2 × 11 = <strong>22 m</strong></p>
<p>En kvadrat har sidan 5 cm.<br>
O = 4 × 5 = <strong>20 cm</strong></p>`},

 {id:'area',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <rect x="3" y="3" width="22" height="14" rx="1" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.5"/>
    <line x1="10.3" y1="3" x2="10.3" y2="17" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="17.7" y1="3" x2="17.7" y2="17" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="3" y1="7.7" x2="25" y2="7.7" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="3" y1="12.3" x2="25" y2="12.3" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
  </svg>`,
  name:'Area',icon:'A=',c:'#4a6b7a',cl:'#d7e3ea',
  lv:[[areaEnkel],[areaFigurer],[areaBlandad]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Vad är area?</h3>
<p>Area mäter hur stor ytan inuti en figur är. Area anges i kvadratenheter, till exempel cm², m² eller dm².</p>

<h3>Formler</h3>
<div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0">
  <div style="background:#fff;border:1.5px solid #90b4c2;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#4a6b7a;font-weight:600;margin-bottom:4px">Rektangel</div>
    <svg viewBox="0 0 110 70" style="width:110px;display:block;margin:4px auto 6px" aria-hidden="true">
      <rect x="12" y="14" width="86" height="38" fill="rgba(74,107,122,0.12)" stroke="#4a6b7a" stroke-width="1.5"/>
      <text x="55" y="10" font-size="9" fill="#4a6b7a" text-anchor="middle">l</text>
      <text x="5" y="34" font-size="9" fill="#4a6b7a" dominant-baseline="middle">b</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#4a6b7a">A = l × b</div>
  </div>
  <div style="background:#fff;border:1.5px solid #90b4c2;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#4a6b7a;font-weight:600;margin-bottom:4px">Kvadrat</div>
    <svg viewBox="0 0 70 70" style="width:70px;display:block;margin:4px auto 6px" aria-hidden="true">
      <rect x="10" y="14" width="46" height="46" fill="rgba(74,107,122,0.12)" stroke="#4a6b7a" stroke-width="1.5"/>
      <text x="33" y="10" font-size="9" fill="#4a6b7a" text-anchor="middle">s</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#4a6b7a">A = s × s</div>
  </div>
  <div style="background:#fff;border:1.5px solid #90b4c2;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#4a6b7a;font-weight:600;margin-bottom:4px">Triangel</div>
    <svg viewBox="0 0 110 76" style="width:110px;display:block;margin:4px auto 6px" aria-hidden="true">
      <polygon points="15,56 95,56 65,10" fill="rgba(74,107,122,0.12)" stroke="#4a6b7a" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="65" y1="10" x2="65" y2="56" stroke="#4a6b7a" stroke-width="1" stroke-dasharray="3,2"/>
      <polyline points="61,56 61,52 65,52" fill="none" stroke="#4a6b7a" stroke-width="1"/>
      <text x="48" y="72" font-size="9" fill="#4a6b7a" text-anchor="middle">b</text>
      <text x="72" y="35" font-size="9" fill="#4a6b7a" dominant-baseline="middle">h</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#4a6b7a">A = (b × h) ÷ 2</div>
  </div>
</div>

<h3>Höjden i en triangel</h3>
<p>Höjden (h) är det lodräta avståndet från toppen ner till basen. Den streckas ofta ut som en streckad linje och är alltid vinkelrät mot basen.</p>

<h3>Exempel</h3>
<p>Rektangel: l = 6 m, b = 4 m → A = 6 × 4 = <strong>24 m²</strong></p>
<p>Triangel: b = 8 cm, h = 5 cm → A = (8 × 5) ÷ 2 = 40 ÷ 2 = <strong>20 cm²</strong></p>`},

 {id:'volym',
  art:`<svg viewBox="0 0 28 24" aria-hidden="true">
    <polygon points="3,10 15,10 15,20 3,20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="3,10 9,5 21,5 15,10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="15,10 21,5 21,15 15,20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  name:'Volym',icon:'V=',c:'#664a7a',cl:'#e3d7ea',
  lv:[[volymEnkel],[volymFigurer],[volymBlandad]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Vad är volym?</h3>
<p>Volymen anger hur mycket utrymme ett föremål tar upp – hur mycket som ryms inuti det. Volym mäts i kubikenheter: mm³, cm³, dm³ och m³.</p>

<h3>Formler</h3>
<div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0">
  <div style="background:#fff;border:1.5px solid #b09ac4;border-radius:8px;padding:10px 14px;min-width:160px">
    <div style="font-size:11px;color:#664a7a;font-weight:600;margin-bottom:4px">Rätblock</div>
    <svg viewBox="0 0 118 80" style="width:118px;display:block;margin:4px auto 6px" aria-hidden="true">
      <polygon points="16,28 74,28 74,64 16,64" fill="rgba(102,74,122,0.08)" stroke="#664a7a" stroke-width="1.5"/>
      <polygon points="16,28 34,14 92,14 74,28" fill="rgba(102,74,122,0.14)" stroke="#664a7a" stroke-width="1.5"/>
      <polygon points="74,28 92,14 92,50 74,64" fill="rgba(102,74,122,0.11)" stroke="#664a7a" stroke-width="1.5"/>
      <text x="45" y="76" font-size="9" fill="#664a7a" text-anchor="middle">l</text>
      <text x="97" y="21" font-size="9" fill="#664a7a" text-anchor="start" dominant-baseline="middle">b</text>
      <text x="9"  y="46" font-size="9" fill="#664a7a" dominant-baseline="middle" text-anchor="middle">h</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#664a7a">V = l × b × h</div>
  </div>
  <div style="background:#fff;border:1.5px solid #b09ac4;border-radius:8px;padding:10px 14px;min-width:140px">
    <div style="font-size:11px;color:#664a7a;font-weight:600;margin-bottom:4px">Kub</div>
    <svg viewBox="0 0 100 84" style="width:100px;display:block;margin:4px auto 6px" aria-hidden="true">
      <polygon points="20,22 64,22 64,66 20,66" fill="rgba(102,74,122,0.08)" stroke="#664a7a" stroke-width="1.5"/>
      <polygon points="20,22 36,8 80,8 64,22"   fill="rgba(102,74,122,0.14)" stroke="#664a7a" stroke-width="1.5"/>
      <polygon points="64,22 80,8 80,52 64,66"  fill="rgba(102,74,122,0.11)" stroke="#664a7a" stroke-width="1.5"/>
      <text x="42" y="80" font-size="9" fill="#664a7a" text-anchor="middle">s</text>
    </svg>
    <div style="font-size:13px;font-weight:600;color:#664a7a">V = s × s × s</div>
  </div>
</div>

<h3>Volym och liter</h3>
<p>1 dm³ = 1 liter. Det betyder att en låda som är 1 dm × 1 dm × 1 dm rymmer exakt 1 liter.</p>

<h3>Exempel</h3>
<p>Rätblock: l = 5 cm, b = 3 cm, h = 2 cm → V = 5 × 3 × 2 = <strong>30 cm³</strong></p>
<p>Kub: s = 4 dm → V = 4 × 4 × 4 = <strong>64 dm³</strong></p>`},

 {id:'vinklar',
  art:`<svg viewBox="0 0 26 22" aria-hidden="true">
    <line x1="2" y1="19" x2="24" y2="19" stroke="currentColor" stroke-width="1.5"/>
    <line x1="2" y1="19" x2="15" y2="4" stroke="currentColor" stroke-width="1.5"/>
    <path d="M11,19 Q11,15 8,12.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Vinklar',icon:'∠',c:'#7a4a5c',cl:'#ead7e0',
  lv:[[vinklarEnkel],[vinklarTriangel],[vinklarBlandad]],
  levels:{n:5,names:['Känna igen','Triangelns vinklar','Blandade']},
  theory:`<h3>Typer av vinklar</h3>
<div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;justify-content:center">
  <div style="flex:1;min-width:110px;text-align:center;background:rgba(122,74,92,0.06);border-radius:8px;padding:6px 4px">
    <svg viewBox="0 0 110 70" style="width:100%;max-width:130px" aria-hidden="true">
      <line x1="35" y1="58" x2="97" y2="58" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="35" y1="58" x2="69" y2="24" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M55,58 A20,20 0 0,0 49.1,43.9" fill="none" stroke="#7a4a5c" stroke-width="1.5"/>
      <text x="62" y="47" font-size="10" fill="#7a4a5c" text-anchor="middle" dominant-baseline="middle">45°</text>
    </svg>
    <div style="font-size:0.88rem;margin-top:2px"><b>Spetsig</b><br><span style="font-size:0.8rem">under 90°</span></div>
  </div>
  <div style="flex:1;min-width:110px;text-align:center;background:rgba(122,74,92,0.06);border-radius:8px;padding:6px 4px">
    <svg viewBox="0 0 110 70" style="width:100%;max-width:130px" aria-hidden="true">
      <line x1="35" y1="58" x2="97" y2="58" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="35" y1="58" x2="35" y2="12" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <polyline points="46,58 46,47 35,47" fill="none" stroke="#7a4a5c" stroke-width="1.4"/>
      <text x="58" y="38" font-size="10" fill="#7a4a5c" dominant-baseline="middle">90°</text>
    </svg>
    <div style="font-size:0.88rem;margin-top:2px"><b>Rät</b><br><span style="font-size:0.8rem">exakt 90°</span></div>
  </div>
  <div style="flex:1;min-width:110px;text-align:center;background:rgba(122,74,92,0.06);border-radius:8px;padding:6px 4px">
    <svg viewBox="0 0 110 70" style="width:100%;max-width:130px" aria-hidden="true">
      <line x1="35" y1="58" x2="97" y2="58" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="35" y1="58" x2="19" y2="30" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M55,58 A20,20 0 0,0 25,40.7" fill="none" stroke="#7a4a5c" stroke-width="1.5"/>
      <text x="49" y="33" font-size="10" fill="#7a4a5c" text-anchor="middle" dominant-baseline="middle">120°</text>
    </svg>
    <div style="font-size:0.88rem;margin-top:2px"><b>Trubbig</b><br><span style="font-size:0.8rem">över 90°</span></div>
  </div>
  <div style="flex:1;min-width:110px;text-align:center;background:rgba(122,74,92,0.06);border-radius:8px;padding:6px 4px">
    <svg viewBox="0 0 110 70" style="width:100%;max-width:130px" aria-hidden="true">
      <line x1="8" y1="45" x2="102" y2="45" stroke="#666" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="55" cy="45" r="3.5" fill="#7a4a5c"/>
      <text x="55" y="30" font-size="10" fill="#7a4a5c" text-anchor="middle" dominant-baseline="middle">180°</text>
    </svg>
    <div style="font-size:0.88rem;margin-top:2px"><b>Rak</b><br><span style="font-size:0.8rem">exakt 180°</span></div>
  </div>
</div>
<h3>Vinkelsumman i en triangel</h3>
<p>Vinklarna i en triangel är alltid <b>180°</b> tillsammans.</p>
<div class="ex">Två vinklar är 60° och 70°.<br>60° + 70° = 130°.<br>Tredje vinkeln: 180° − 130° = <b>50°</b></div>
<h3>Vinkelsumman i en fyrhörning</h3>
<p>Vinklarna i en fyrhörning (t.ex. en rektangel) är alltid <b>360°</b> tillsammans.</p>
<div class="ex">En rektangel har fyra räta vinklar: 90° + 90° + 90° + 90° = 360° ✓</div>`},
];

registerChapter({id:'geometri',topics:TOPICS});
})();
