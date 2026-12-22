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

function posTabell(A,B,C,D,E,F,G,markId){
  const cols=[
    {id:'tusental', lbl:'Tusental', val:A},
    {id:'hundratal',lbl:'Hundratal',val:B},
    {id:'tiotal',   lbl:'Tiotal',   val:C},
    {id:'ental',    lbl:'Ental',    val:D},
    null,
    {id:'tiondel',  lbl:'Tiondel',  val:E},
    {id:'hundradel',lbl:'Hundradel',val:F},
    {id:'tusendel', lbl:'Tusendel', val:G},
  ];
  const hdr=cols.map(c=>c===null
    ? `<td></td>`
    : `<td style="padding:3px 5px;border:1px solid #ccc;background:#f5f0e8;font-size:9px;white-space:nowrap">${c.lbl}</td>`
  ).join('');
  const row=cols.map(c=>{
    if(c===null) return `<td style="padding:2px 3px;font-size:16px;font-weight:bold">,</td>`;
    const missing=c.val==='–';
    const hl=c.id===markId?';background:#fffde0;font-weight:bold':'';
    return `<td style="padding:3px 6px;border:1px solid #ccc;font-size:${missing?'13':'16'}px;color:${missing?'#bbb':'inherit'}${hl}">${c.val}</td>`;
  }).join('');
  return `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${hdr}</tr><tr>${row}</tr></table>`;
}

/* Nivå 1 – Positionsvärde */
function grundtalPositionsvarde(){
  // Pick which position to ask about first, then generate a matching number
  const posId=pick(['tusental','hundratal','tiotal','ental','tiondel','hundradel','tusendel']);

  // Min/max integer digits required for this position
  const minInt={tusental:4,hundratal:3,tiotal:2,ental:1,tiondel:1,hundradel:1,tusendel:1}[posId];
  const intLen=R(minInt, Math.min(minInt+2, 4));

  // Min/max decimal digits required
  const minDec={tusental:0,hundratal:0,tiotal:0,ental:0,tiondel:1,hundradel:2,tusendel:3}[posId];
  const decLen=R(minDec, Math.min(minDec+2, 3));

  // Generate digits (first integer digit always 1–9)
  const ints=[R(1,9)];
  for(let i=1;i<intLen;i++) ints.push(R(0,9));
  const decs=[];
  for(let i=0;i<decLen;i++) decs.push(R(0,9));
  if(decLen>0) decs[decLen-1]=R(1,9); // avoid trailing zero

  // Map digits into 7-slot table (pad with '–' for missing positions)
  const pi=['–','–','–','–'];
  ints.forEach((d,i)=>{ pi[4-intLen+i]=d; });
  const pd=['–','–','–'];
  decs.forEach((d,i)=>{ pd[i]=d; });
  const [A,B,C,D]=pi;
  const [E,F,G]=pd;

  // The digit at the queried position
  const siffra={tusental:A,hundratal:B,tiotal:C,ental:D,tiondel:E,hundradel:F,tusendel:G}[posId];

  // Build number string
  const intStr=ints.join('');
  const numStr=intStr+(decLen>0?','+decs.join(''):'');

  // Position name and explanation
  const namn={
    tusental:'tusentalspositionen', hundratal:'hundratalsposition',
    tiotal:'tiotalsposition',       ental:'entalsposition',
    tiondel:'tiondelspositionen',   hundradel:'hundradelsposition',
    tusendel:'tusendelsposition',
  }[posId];
  const fkl={
    tusental: `Tusentalssiffran är den FJÄRDE siffran till vänster om kommat (positionsvärde: ${siffra}&nbsp;000).`,
    hundratal:`Hundratalsiffran är den TREDJE siffran till vänster om kommat (positionsvärde: ${siffra}00).`,
    tiotal:   `Tiotalsiffran är den ANDRA siffran till vänster om kommat (positionsvärde: ${siffra*10}).`,
    ental:    `Entalssiffran är NÄRMAST till vänster om kommat (positionsvärde: ${siffra}).`,
    tiondel:  `Tiondelssiffran är den FÖRSTA siffran efter kommat (positionsvärde: 0,${siffra}).`,
    hundradel:`Hundradelsiffran är den ANDRA siffran efter kommat (positionsvärde: 0,0${siffra}).`,
    tusendel: `Tusendelssiffran är den TREDJE siffran efter kommat (positionsvärde: 0,00${siffra}).`,
  }[posId];

  return{q:`Vilken siffra är på <b>${namn}</b> i talet <b>${numStr}</b>?`,
    type:'num',ans:siffra,
    steps:[posTabell(A,B,C,D,E,F,G,posId), fkl,
           `Siffran på ${namn} i ${numStr} är <b>${siffra}</b>.`],
    final:`Svar: ${siffra}`};
}

/* Nivå 1 – Positionsvärde (vilket värde har siffran) */
function grundtalPositionsVardet(){
  const posId=pick(['tusental','hundratal','tiotal','ental','tiondel','hundradel','tusendel']);

  const minInt={tusental:4,hundratal:3,tiotal:2,ental:1,tiondel:1,hundradel:1,tusendel:1}[posId];
  const intLen=R(minInt, Math.min(minInt+2, 4));
  const minDec={tusental:0,hundratal:0,tiotal:0,ental:0,tiondel:1,hundradel:2,tusendel:3}[posId];
  const decLen=R(minDec, Math.min(minDec+2, 3));

  const ints=[R(1,9)];
  for(let i=1;i<intLen;i++) ints.push(R(0,9));
  const decs=[];
  for(let i=0;i<decLen;i++) decs.push(R(0,9));
  if(decLen>0) decs[decLen-1]=R(1,9);

  // Ensure queried digit is non-zero
  if(posId==='hundratal' && ints[intLen-3]===0) ints[intLen-3]=R(1,9);
  if(posId==='tiotal'    && ints[intLen-2]===0) ints[intLen-2]=R(1,9);
  if(posId==='ental'     && ints[intLen-1]===0) ints[intLen-1]=R(1,9);
  if(posId==='tiondel'   && decs[0]===0)        decs[0]=R(1,9);
  if(posId==='hundradel' && decs[1]===0)        decs[1]=R(1,9);

  const pi=['–','–','–','–'];
  ints.forEach((d,i)=>{ pi[4-intLen+i]=d; });
  const pd=['–','–','–'];
  decs.forEach((d,i)=>{ pd[i]=d; });
  const [A,B,C,D]=pi;
  const [E,F,G]=pd;

  const siffra={tusental:A,hundratal:B,tiotal:C,ental:D,tiondel:E,hundradel:F,tusendel:G}[posId];
  const intStr=ints.join('');
  const numStr=intStr+(decLen>0?','+decs.join(''):'');

  const namn={
    tusental:'tusentalspositionen', hundratal:'hundratalsposition',
    tiotal:'tiotalsposition',       ental:'entalsposition',
    tiondel:'tiondelspositionen',   hundradel:'hundradelsposition',
    tusendel:'tusendelsposition',
  }[posId];

  const vm={
    tusental:  {mul:'1 000', ansStr:`${siffra*1000}`,  type:'num', ans:siffra*1000},
    hundratal: {mul:'100',        ansStr:`${siffra*100}`,    type:'num', ans:siffra*100},
    tiotal:    {mul:'10',         ansStr:`${siffra*10}`,     type:'num', ans:siffra*10},
    ental:     {mul:'1',          ansStr:`${siffra}`,        type:'num', ans:siffra},
    tiondel:   {mul:'0,1',        ansStr:`0,${siffra}`,      type:'text',ans:`0,${siffra}`},
    hundradel: {mul:'0,01',       ansStr:`0,0${siffra}`,     type:'text',ans:`0,0${siffra}`},
    tusendel:  {mul:'0,001',      ansStr:`0,00${siffra}`,    type:'text',ans:`0,00${siffra}`},
  }[posId];

  const fkl=`Siffran på ${namn} är ${siffra}. Platsvärdet är ${vm.mul}, så värdet är ${siffra} × ${vm.mul} = ${vm.ansStr}.`;

  return{q:`Vilket värde har siffran på <b>${namn}</b> i talet <b>${numStr}</b>?`,
    type:vm.type, ans:vm.ans,
    steps:[posTabell(A,B,C,D,E,F,G,posId), fkl,
           `Värdet är <b>${vm.ansStr}</b>.`],
    final:`Svar: ${vm.ansStr}`};
}

/* Nivå 2 – Jämföra tal */
function grundtalJamfora(){
  const tasks=[
    // Tiondel vs hundradel: h,t mot h,0t
    ()=>{
      const h=R(1,9),t=R(2,8);
      const stor=`${h},${t}`,liten=`${h},0${t}`;
      const vänster=pick([true,false]);
      const [l,r]=vänster?[liten,stor]:[stor,liten];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Tiondelpositionen: ${liten} har 0 tiondels, ${stor} har ${t} tiondels.`,
               `${t} tiondels > 0 tiondels`,
               `Alltså: ${liten} &lt; ${stor}`],
        final:`Svar: ${ans}`};},
    // Två tiondrar jämförs: h,c1 mot h,c2
    ()=>{
      const h=R(1,9),c1=R(1,4),c2=R(5,9);
      const vänster=pick([true,false]);
      const [l,r]=vänster?[`${h},${c1}`,`${h},${c2}`]:[`${h},${c2}`,`${h},${c1}`];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Jämför tiondelspositionen: ${c1} jämfört med ${c2}.`,
               `${c2} > ${c1}`,
               `Alltså: ${h},${c1} &lt; ${h},${c2}`],
        final:`Svar: ${ans}`};},
    // Tusendel avgör: h,XYa mot h,XYb (a<b)
    ()=>{
      const h=R(1,9),x=R(1,9),y=R(0,9),a=R(1,4),b=R(5,9);
      const liten=`${h},${x}${y}${a}`,stor=`${h},${x}${y}${b}`;
      const vänster=pick([true,false]);
      const [l,r]=vänster?[liten,stor]:[stor,liten];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Tiondel och hundradel är lika – jämför tusendelsposition: ${a} jämfört med ${b}.`,
               `${b} > ${a}`,
               `Alltså: ${liten} &lt; ${stor}`],
        final:`Svar: ${ans}`};},
    // Hundratal avgör: h1 mot h2 (h2>h1)
    ()=>{
      const h1=R(1,4),h2=R(h1+1,8),dec=R(0,9);
      const liten=`${h1}00,${dec}`,stor=`${h2}00,${dec}`;
      const vänster=pick([true,false]);
      const [l,r]=vänster?[liten,stor]:[stor,liten];
      const ans=vänster?'<':'>';
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${l} __ ${r}</b>`,
        type:'text',ans,
        steps:[`Jämför hundratalsposition: ${h1} jämfört med ${h2}.`,
               `${h2} > ${h1}`,
               `Alltså: ${liten} &lt; ${stor}`],
        final:`Svar: ${ans}`};},
    // Störst av tre (A/B/C) – tiondels- och hundradelsposition
    ()=>{
      const h=R(1,9),x=R(2,7),y=R(1,9);
      const opts=shuffle([
        {str:`${h},0${x}`,   val:x},
        {str:`${h},${x}0`,   val:x*10},
        {str:`${h},${x}${y}`,val:x*10+y},
      ]);
      const maxVal=Math.max(...opts.map(o=>o.val));
      const ans=['a','b','c'][opts.findIndex(o=>o.val===maxVal)];
      const winner=opts[['a','b','c'].indexOf(ans)];
      return{q:`Vilket tal är <b>störst</b>?<br>A)&nbsp;${opts[0].str} &nbsp; B)&nbsp;${opts[1].str} &nbsp; C)&nbsp;${opts[2].str}`,
        type:'text',ans,
        steps:[`Räkna om till tusendels: ${opts[0].str} = ${opts[0].val*10} tusendels, ${opts[1].str} = ${opts[1].val*10} tusendels, ${opts[2].str} = ${opts[2].val*10} tusendels.`,
               `Störst: ${winner.str}.`],
        final:`Svar: ${ans.toUpperCase()}`};},
    // Minst av två (A/B)
    ()=>{
      const h=R(1,9),t=R(2,9),hd=R(1,t-1);
      const opts=shuffle([
        {str:`${h},${t}`,   val:t*10},
        {str:`${h},0${hd}`, val:hd},
      ]);
      const minVal=Math.min(...opts.map(o=>o.val));
      const ans=['a','b'][opts.findIndex(o=>o.val===minVal)];
      const loser=opts[['a','b'].indexOf(ans)];
      return{q:`Vilket tal är <b>minst</b>?<br>A)&nbsp;${opts[0].str} &nbsp; B)&nbsp;${opts[1].str}`,
        type:'text',ans,
        steps:[`${opts[0].str} = ${opts[0].val} hundradels.&nbsp; ${opts[1].str} = ${opts[1].val} hundradels.`,
               `Minst: ${loser.str}.`],
        final:`Svar: ${ans.toUpperCase()}`};},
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
  lv:[[grundtalPositionsvarde,grundtalPositionsVardet],[grundtalJamfora],[grundtalTallinje]],
  levels:{n:5,names:['Positionsvärde','Jämföra tal','Tallinjen']},
  theory:`<h3>Positionssystemet</h3>
<p>Varje siffra i ett tal har ett <b>positionsvärde</b> – ett värde som beror på var i talet siffran befinner sig.</p>
<div style="overflow-x:auto;margin:10px 0">
<table style="border-collapse:collapse;margin:0 auto;text-align:center;font-size:10px;white-space:nowrap">
  <tr>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tusental</td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Hundratal</td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tiotal</td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Ental</td>
    <td style="padding:4px 4px"></td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tiondel</td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Hundradel</td>
    <td style="padding:4px 7px;border:1px solid #ccc;background:#f5f0e8;font-weight:600">Tusendel</td>
  </tr>
  <tr>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">2</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">3</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">4</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">7</td>
    <td style="padding:4px 2px;font-size:18px;font-weight:bold">,</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">5</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">6</td>
    <td style="padding:4px 7px;border:1px solid #ccc;font-size:18px">8</td>
  </tr>
  <tr>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 2 000</td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 300</td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 40</td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 7</td>
    <td></td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 0,5</td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 0,06</td>
    <td style="padding:3px 7px;border:1px solid #ccc;font-size:10px;color:#666">= 0,008</td>
  </tr>
</table>
</div>
<p style="text-align:center;font-size:12px;margin:6px 0">2 347,568 = 2 000 + 300 + 40 + 7 + 0,5 + 0,06 + 0,008</p>

<h3>Jämföra decimaltal</h3>
<p>Jämför siffra för siffra från <b>vänster</b>. Den första positionen där talen skiljer sig avgör vilket som är störst.</p>
<p><b>Exempel:</b> Jämför 4,5 och 4,05</p>
<ul>
  <li>Entalsposition: 4 = 4 (lika)</li>
  <li>Tiondelspositionen: 5 &gt; 0 → <b>4,5 &gt; 4,05</b></li>
</ul>

<h3>Avrundning</h3>
<p>Avrunda till närmaste heltal: titta på tiondelspositionen.</p>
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
