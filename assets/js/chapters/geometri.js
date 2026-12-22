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
   Teori
   ===================================================================== */
const TOPICS=[
 {id:'figurer',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <rect x="2" y="6" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <polygon points="17,16 25,16 21,5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  name:'Geometriska figurer',icon:'▭',c:'#9a7c58',cl:'#f0ead9',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Känna igen','Egenskaper','Klassificera']},
  theory:`<h3>Geometriska figurer</h3><p>Teori tillkommer.</p>`},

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
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Läsa skala','Beräkna avstånd','Blandade']},
  theory:`<h3>Skala</h3><p>Teori tillkommer.</p>`},

 {id:'omkrets',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <rect x="3" y="4" width="22" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="2.5"/>
  </svg>`,
  name:'Omkrets',icon:'o=',c:'#8a5c4a',cl:'#ebddd7',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Omkrets</h3><p>Teori tillkommer.</p>`},

 {id:'area',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <rect x="3" y="3" width="22" height="14" rx="1" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.5"/>
    <line x1="10.3" y1="3" x2="10.3" y2="17" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="17.7" y1="3" x2="17.7" y2="17" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="3" y1="7.7" x2="25" y2="7.7" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
    <line x1="3" y1="12.3" x2="25" y2="12.3" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>
  </svg>`,
  name:'Area',icon:'A=',c:'#4a6b7a',cl:'#d7e3ea',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Area</h3><p>Teori tillkommer.</p>`},

 {id:'volym',
  art:`<svg viewBox="0 0 28 24" aria-hidden="true">
    <polygon points="3,10 15,10 15,20 3,20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="3,10 9,5 21,5 15,10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="15,10 21,5 21,15 15,20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  name:'Volym',icon:'V=',c:'#664a7a',cl:'#e3d7ea',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Räkna ut','Blandade figurer','Problem']},
  theory:`<h3>Volym</h3><p>Teori tillkommer.</p>`},

 {id:'vinklar',
  art:`<svg viewBox="0 0 26 22" aria-hidden="true">
    <line x1="2" y1="19" x2="24" y2="19" stroke="currentColor" stroke-width="1.5"/>
    <line x1="2" y1="19" x2="15" y2="4" stroke="currentColor" stroke-width="1.5"/>
    <path d="M11,19 Q11,15 8,12.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Vinklar',icon:'∠',c:'#7a4a5c',cl:'#ead7e0',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Känna igen','Mäta och beräkna','Blandade']},
  theory:`<h3>Vinklar</h3><p>Teori tillkommer.</p>`},
];

registerChapter({id:'geometri',topics:TOPICS});
})();
