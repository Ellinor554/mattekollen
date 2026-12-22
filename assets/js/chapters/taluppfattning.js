/* =====================================================================
   Kapitel: Taluppfattning och tals användning
   ===================================================================== */
(()=>{

function platshallare(){
  return{q:'Uppgifter för detta område är under konstruktion.',type:'num',ans:0,
    steps:['Kommer snart!'],final:'Svar: –'};
}

/* =====================================================================
   Grundläggande taluppfattning
   ===================================================================== */

function posTabell(A,B,C,D,markIdx){
  // markIdx: 0=tiotal,1=ental,2=tiondel,3=hundradel  (-1=ingen markering)
  const hd=['Tiotal','Ental','<b style="font-size:14px">,</b>','Tiondel','Hundradel'];
  const vals=[A,B,'<b style="font-size:14px">,</b>',C,D];
  const cells=val=>hd.map((_,i)=>i===2
    ? `<td style="padding:4px 8px;font-size:14px;font-weight:bold">,</td>`
    : `<td style="padding:4px 8px;border:1px solid #ccc;${val&&i===(markIdx+(markIdx>=2?1:0))?'background:#fffde0;font-weight:bold':''}font-size:${val?'16':'11'}px">${val?vals[i]:hd[i]}</td>`
  ).join('');
  return `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${cells(false)}</tr><tr>${cells(true)}</tr></table>`;
}

/* Nivå 1 – Positionsvärde */
function grundtalPositionsvarde(){
  const A=R(1,9),B=R(0,9),C=R(0,9),D=R(0,9);
  const numStr=`${A}${B},${C}${D}`;
  const pos=pick([
    {namn:'tiotalsplatsen',  siffra:A, idx:0, fkl:`Tiotal är den FÖRSTA siffran i heltalsdelen (längst till vänster om kommat).`},
    {namn:'entalsplatsen',   siffra:B, idx:1, fkl:`Ental är siffran NÄRMAST till vänster om kommat.`},
    {namn:'tiondelsplatsen', siffra:C, idx:2, fkl:`Tiondel är den FÖRSTA siffran efter kommat (= en av tio lika delar).`},
    {namn:'hundradelsplatsen',siffra:D,idx:3, fkl:`Hundradel är den ANDRA siffran efter kommat (= en av hundra lika delar).`},
  ]);
  return{q:`Vilken siffra är på <b>${pos.namn}</b> i talet <b>${numStr}</b>?`,
    type:'num',ans:pos.siffra,
    steps:[posTabell(A,B,C,D,pos.idx), pos.fkl, `Siffran på ${pos.namn} är <b>${pos.siffra}</b>.`],
    final:`Svar: ${pos.siffra}`};
}

/* Nivå 2 – Jämföra tal */
function grundtalJamfora(){
  const tasks=[
    // < eller > mellan två decimaltal
    ()=>{
      const h=R(1,9),t=R(2,8);
      // Jämför h,t (tiondels) med h,0t (hundradels) – alltid h,t > h,0t
      const stor=`${h},${t}`, liten=`${h},0${t}`;
      const vänster=pick([true,false]);
      const [l,r]=vänster?[liten,stor]:[stor,liten];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Jämför tiondel: ${l} har ${vänster?0:t} tiondels, ${r} har ${vänster?t:0} tiondels.`,
               `${vänster?t:0} tiondels > ${vänster?0:t} tiondels`,
               `Alltså: ${liten} &lt; ${stor}`],
        final:`Svar: ${ans}`};},
    // Vilket är störst av tre tal (A/B/C)
    ()=>{
      const h=R(1,9),x=R(2,7),y=R(1,9);
      const opts=shuffle([
        {str:`${h},0${x}`,  val:x},
        {str:`${h},${x}0`,  val:x*10},
        {str:`${h},${x}${y}`,val:x*10+y},
      ]);
      const maxVal=Math.max(...opts.map(o=>o.val));
      const ans=['a','b','c'][opts.findIndex(o=>o.val===maxVal)];
      return{q:`Vilket tal är <b>störst</b>?<br>A)&nbsp;${opts[0].str} &nbsp; B)&nbsp;${opts[1].str} &nbsp; C)&nbsp;${opts[2].str}`,
        type:'text',ans,
        steps:[`Jämför tiondel: ${opts[0].str} = ${opts[0].val} hundradels, ${opts[1].str} = ${opts[1].val} hundradels, ${opts[2].str} = ${opts[2].val} hundradels.`,
               `Störst hundradelstal = störst tal.`,
               `Svar: ${opts[['a','b','c'].indexOf(ans)].str}`],
        final:`Svar: ${ans.toUpperCase()}`};},
    // Vilket är minst (välj A eller B)
    ()=>{
      const h=R(1,9),t=R(1,9),hd=R(1,t-1||1);
      // Säkerställ: h,hd < h,t
      const opts=shuffle([
        {str:`${h},${t}`,  val:t*10},
        {str:`${h},0${hd}`, val:hd},
      ]);
      const minVal=Math.min(...opts.map(o=>o.val));
      const ans=['a','b'][opts.findIndex(o=>o.val===minVal)];
      return{q:`Vilket tal är <b>minst</b>?<br>A)&nbsp;${opts[0].str} &nbsp; B)&nbsp;${opts[1].str}`,
        type:'text',ans,
        steps:[`${opts[0].str}: ${opts[0].val} hundradels.`,
               `${opts[1].str}: ${opts[1].val} hundradels.`,
               `${opts[minVal===opts[0].val?0:1].str} är minst.`],
        final:`Svar: ${ans.toUpperCase()}`};},
    // Fler < / > uppgifter med hundredths
    ()=>{
      const h=R(1,9),c1=R(1,4),c2=R(5,9);
      // h,c1 < h,c2 (tiondels)
      const vänster=pick([true,false]);
      const [l,r]=vänster?[`${h},${c1}`,`${h},${c2}`]:[`${h},${c2}`,`${h},${c1}`];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Tiondel: ${vänster?c1:c2} jämfört med ${vänster?c2:c1}.`,
               `${Math.max(c1,c2)} tiondels > ${Math.min(c1,c2)} tiondels`,
               `Alltså: ${Math.min(c1,c2)===c1?`${h},${c1} < ${h},${c2}`:`${h},${c2} < ${h},${c1}`}`],
        final:`Svar: ${ans}`};},
  ];
  return pick(tasks)();
}

/* Nivå 3 – Tallinjen */
function grundtalTallinje(){
  const tasks=[
    // Avrunda till närmaste heltal
    ()=>{
      const h=R(1,8),d=pick([1,2,3,4,6,7,8,9]);
      const ans=d>=5?h+1:h;
      const numStr=`${h},${d}`;
      return{q:`Avrunda <b>${numStr}</b> till närmaste heltal.`,
        type:'num',ans,
        steps:[`Tiondelen är ${d}.`,
               d>=5?`${d} ≥ 5 → vi rundar <b>uppåt</b>.`:`${d} &lt; 5 → vi rundar <b>nedåt</b>.`,
               `${numStr} ≈ ${ans}`],
        final:`Svar: ${ans}`};},
    // Vilket heltal är närmast
    ()=>{
      const h=R(1,8),d=pick([1,2,3,4,6,7,8,9]);
      const ans=d>=5?h+1:h;
      return{q:`Vilket heltal är <b>${h},${d}</b> närmast på tallinjen?`,
        type:'num',ans,
        steps:[`${h},${d} ligger mellan ${h} och ${h+1}.`,
               `Avståndet till ${h} = 0,${d}. Avståndet till ${h+1} = 0,${10-d}.`,
               d>=5?`0,${10-d} &lt; 0,${d} → närmast ${h+1}.`:`0,${d} &lt; 0,${10-d} → närmast ${h}.`],
        final:`Svar: ${ans}`};},
    // Sortera tre tal – vilket kommer SIST (störst)?
    ()=>{
      const h=R(1,9),x=R(2,7),y=R(1,9);
      const opts=shuffle([
        {str:`${h},0${x}`,  val:x},
        {str:`${h},${x}0`,  val:x*10},
        {str:`${h},${x}${y}`,val:x*10+y},
      ]);
      const maxVal=Math.max(...opts.map(o=>o.val));
      const ans=['a','b','c'][opts.findIndex(o=>o.val===maxVal)];
      const sorted=[...opts].sort((a,b)=>a.val-b.val).map(o=>o.str);
      return{q:`Sortera från <b>minst till störst</b>. Vilket tal kommer <b>sist</b> (är störst)?<br>A)&nbsp;${opts[0].str} &nbsp; B)&nbsp;${opts[1].str} &nbsp; C)&nbsp;${opts[2].str}`,
        type:'text',ans,
        steps:[`Sorterat: ${sorted[0]} &lt; ${sorted[1]} &lt; ${sorted[2]}`,
               `Sist (störst) är ${sorted[2]}.`],
        final:`Svar: ${ans.toUpperCase()}`};},
    // Vilket heltal är TAL närmast – med fler decimaler
    ()=>{
      const h=R(1,8),d1=pick([1,2,3,4,6,7,8,9]),d2=R(0,9);
      const val=h+d1/10+d2/100;
      const ans=Math.round(val);
      const numStr=`${h},${d1}${d2}`;
      return{q:`Vilket heltal är <b>${numStr}</b> närmast på tallinjen?`,
        type:'num',ans,
        steps:[`${numStr} ≈ ${h},${d1} (tiondelen avgör).`,
               d1>=5?`Tiondel = ${d1} ≥ 5 → rundar uppåt till ${h+1}.`:`Tiondel = ${d1} &lt; 5 → rundar nedåt till ${h}.`],
        final:`Svar: ${ans}`};},
  ];
  return pick(tasks)();
}

const TOPICS=[

 {id:'grundtal',
  art:`<svg viewBox="0 0 28 14" aria-hidden="true">
    <line x1="1" y1="9" x2="27" y2="9" stroke="currentColor" stroke-width="1.5"/>
    <line x1="5"  y1="6" x2="5"  y2="12" stroke="currentColor" stroke-width="1.2"/>
    <line x1="10" y1="7" x2="10" y2="11" stroke="currentColor" stroke-width="1"/>
    <line x1="15" y1="6" x2="15" y2="12" stroke="currentColor" stroke-width="1.2"/>
    <line x1="20" y1="7" x2="20" y2="11" stroke="currentColor" stroke-width="1"/>
    <line x1="25" y1="6" x2="25" y2="12" stroke="currentColor" stroke-width="1.2"/>
  </svg>`,
  name:'Grundläggande taluppfattning',icon:'4,05',c:'#6b4f41',cl:'#e9dfcc',
  lv:[[grundtalPositionsvarde],[grundtalJamfora],[grundtalTallinje]],
  levels:{n:5,names:['Positionsvärde','Jämföra tal','Tallinjen']},
  theory:`<h3>Positionssystemet</h3>
<p>Varje siffra i ett tal har ett <b>positionsvärde</b> – ett värde som beror på VAR i talet siffran befinner sig.</p>
<table style="border-collapse:collapse;margin:10px auto;text-align:center;font-size:12px">
  <tr>
    <td style="padding:5px 10px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tiotal</td>
    <td style="padding:5px 10px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Ental</td>
    <td style="padding:5px 10px;font-size:16px;font-weight:bold">,</td>
    <td style="padding:5px 10px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tiondel</td>
    <td style="padding:5px 10px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Hundradel</td>
  </tr>
  <tr>
    <td style="padding:5px 10px;border:1px solid #ccc;font-size:20px">3</td>
    <td style="padding:5px 10px;border:1px solid #ccc;font-size:20px">4</td>
    <td style="padding:5px 10px;font-size:20px;font-weight:bold">,</td>
    <td style="padding:5px 10px;border:1px solid #ccc;font-size:20px">2</td>
    <td style="padding:5px 10px;border:1px solid #ccc;font-size:20px">7</td>
  </tr>
  <tr>
    <td style="padding:3px 10px;border:1px solid #ccc;font-size:11px;color:#666">= 30</td>
    <td style="padding:3px 10px;border:1px solid #ccc;font-size:11px;color:#666">= 4</td>
    <td></td>
    <td style="padding:3px 10px;border:1px solid #ccc;font-size:11px;color:#666">= 0,2</td>
    <td style="padding:3px 10px;border:1px solid #ccc;font-size:11px;color:#666">= 0,07</td>
  </tr>
</table>
<p style="text-align:center;font-size:13px">34,27 = 30 + 4 + 0,2 + 0,07</p>

<h3>Jämföra decimaltal</h3>
<p>Jämför siffra för siffra från <b>vänster</b>. Tiondelsplatsen avgör om heltalen är lika.</p>
<p><b>Exempel:</b> Jämför 4,5 och 4,05</p>
<ul>
  <li>Ental: 4 = 4 (lika)</li>
  <li>Tiondel: 5 &gt; 0 → <b>4,5 &gt; 4,05</b></li>
</ul>

<h3>Avrundning</h3>
<p>Avrunda till närmaste heltal: titta på tiondelen.</p>
<ul>
  <li>Tiondel &lt; 5 → runda <b>nedåt</b>: 3,4 ≈ 3</li>
  <li>Tiondel ≥ 5 → runda <b>uppåt</b>: 3,7 ≈ 4</li>
</ul>`},

 {id:'negativa',
  art:`<svg viewBox="0 0 28 14" aria-hidden="true">
    <line x1="1" y1="7" x2="27" y2="7" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="3" x2="14" y2="11" stroke="currentColor" stroke-width="1.5"/>
    <line x1="4"  y1="7" x2="11" y2="7" stroke="currentColor" stroke-width="2.5" opacity="0.4"/>
    <circle cx="4"  cy="7" r="1.8" fill="currentColor"/>
    <circle cx="24" cy="7" r="1.8" fill="currentColor" opacity="0.5"/>
  </svg>`,
  name:'Negativa tal',icon:'−n',c:'#4a6b7a',cl:'#d7e3ea',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Tallinjen','Räkna med','Problem']},
  theory:`<h3>Negativa tal</h3><p>Teori tillkommer.</p>`},

 {id:'uppst-add',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="23" y1="7"  x2="27" y2="7"  stroke="currentColor" stroke-width="2"/>
    <line x1="25" y1="5"  x2="25" y2="9"  stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Addition',icon:'+',c:'#45765c',cl:'#dfe8d6',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['En decimal','Två decimaler','Blandade']},
  theory:`<h3>Uppställning: Addition</h3><p>Teori tillkommer.</p>`},

 {id:'uppst-sub',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="23" y1="7" x2="27" y2="7" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Subtraktion',icon:'−',c:'#7a4a5c',cl:'#ead7e0',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['En decimal','Två decimaler','Blandade']},
  theory:`<h3>Uppställning: Subtraktion</h3><p>Teori tillkommer.</p>`},

 {id:'uppst-mul',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="22" y1="5" x2="27" y2="10" stroke="currentColor" stroke-width="2"/>
    <line x1="27" y1="5" x2="22" y2="10" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Multiplikation',icon:'×',c:'#664a7a',cl:'#e3d7ea',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Decimal × heltal','Fler decimaler','Problem']},
  theory:`<h3>Uppställning: Multiplikation</h3><p>Teori tillkommer.</p>`},

 {id:'uppst-div',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <path d="M 8 17 L 3 17 L 3 4 L 25 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <line x1="8" y1="10" x2="22" y2="10" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Uppställning: Division',icon:'÷',c:'#4a6b58',cl:'#d7e3dd',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Decimal ÷ heltal','Fler decimaler','Problem']},
  theory:`<h3>Uppställning: Division</h3><p>Teori tillkommer.</p>`},

 {id:'mul10',
  art:`<svg viewBox="0 0 28 16" aria-hidden="true">
    <circle cx="6"  cy="8" r="3"   fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="20" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="10" y1="8" x2="14" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="13" y1="6" x2="15" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="13" y1="10" x2="15" y2="8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Multiplikation med 10, 100 och 1 000',icon:'×10',c:'#8a5c4a',cl:'#ebddd7',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['× 10','× 100','× 1 000']},
  theory:`<h3>Multiplikation med 10, 100 och 1 000</h3><p>Teori tillkommer.</p>`},

 {id:'div10',
  art:`<svg viewBox="0 0 28 16" aria-hidden="true">
    <circle cx="8"  cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="22" cy="8" r="3"   fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="8" x2="18" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="6" x2="13" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="10" x2="13" y2="8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Division med 10, 100 och 1 000',icon:'÷10',c:'#5c6b4a',cl:'#dde3d7',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['÷ 10','÷ 100','÷ 1 000']},
  theory:`<h3>Division med 10, 100 och 1 000</h3><p>Teori tillkommer.</p>`},

 {id:'mul0',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <line x1="8" y1="4" x2="14" y2="16" stroke="currentColor" stroke-width="2"/>
    <line x1="14" y1="4" x2="8" y2="16" stroke="currentColor" stroke-width="2"/>
    <ellipse cx="22" cy="10" rx="4.5" ry="6" fill="none" stroke="currentColor" stroke-width="1.8"/>
  </svg>`,
  name:'Multiplikation med tal som slutar på noll',icon:'×20',c:'#6b4f41',cl:'#e9dfcc',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['× tiotal','× hundratal','Blandade']},
  theory:`<h3>Multiplikation med tal som slutar på noll</h3><p>Teori tillkommer.</p>`},

 {id:'div0',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" stroke-width="2"/>
    <circle cx="10" cy="4"  r="1.5" fill="currentColor"/>
    <circle cx="10" cy="16" r="1.5" fill="currentColor"/>
    <ellipse cx="22" cy="10" rx="4.5" ry="6" fill="none" stroke="currentColor" stroke-width="1.8"/>
  </svg>`,
  name:'Division med tal som slutar på noll',icon:'÷20',c:'#4a5c6b',cl:'#d7dde3',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['÷ tiotal','÷ hundratal','Blandade']},
  theory:`<h3>Division med tal som slutar på noll</h3><p>Teori tillkommer.</p>`},

 {id:'huvud',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <line x1="2"  y1="10" x2="12" y2="10" stroke="currentColor" stroke-width="2"/>
    <line x1="7"  y1="5"  x2="7"  y2="15" stroke="currentColor" stroke-width="2"/>
    <line x1="17" y1="5"  x2="22" y2="15" stroke="currentColor" stroke-width="2"/>
    <line x1="22" y1="5"  x2="17" y2="15" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Huvudräkning med decimaltal',icon:'0,2×',c:'#664a7a',cl:'#e3d7ea',
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Addition och subtraktion','Multiplikation','Alla räknesätt']},
  theory:`<h3>Huvudräkning med decimaltal</h3><p>Teori tillkommer.</p>`},

];

registerChapter({id:'taluppfattning',topics:TOPICS});
})();
