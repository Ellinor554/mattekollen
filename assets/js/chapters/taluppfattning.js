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
    tusental: `Tusentalssiffran är den FJÄRDE siffran till vänster om decimalkommat (positionsvärde: ${siffra}&nbsp;000).`,
    hundratal:`Hundratalsiffran är den TREDJE siffran till vänster om decimalkommat (positionsvärde: ${siffra}00).`,
    tiotal:   `Tiotalsiffran är den ANDRA siffran till vänster om decimalkommat (positionsvärde: ${siffra*10}).`,
    ental:    `Entalssiffran är NÄRMAST till vänster om decimalkommat (positionsvärde: ${siffra}).`,
    tiondel:  `Tiondelssiffran är den FÖRSTA siffran efter decimalkommat (positionsvärde: 0,${siffra}).`,
    hundradel:`Hundradelsiffran är den ANDRA siffran efter decimalkommat (positionsvärde: 0,0${siffra}).`,
    tusendel: `Tusendelssiffran är den TREDJE siffran efter decimalkommat (positionsvärde: 0,00${siffra}).`,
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
        steps:[`Tiondelpositionen: ${liten} har 0 tiondelar, ${stor} har ${t} tiondelar.`,
               `${t} tiondelar > 0 tiondelar`,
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
        steps:[`Jämför tiondelarpositionen: ${c1} jämfört med ${c2}.`,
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
    // Störst av tre (A/B/C) – tiondelar- och hundradelarposition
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
        steps:[`${opts[0].str} = ${opts[0].val} hundradelar.&nbsp; ${opts[1].str} = ${opts[1].val} hundradelar.`,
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

/* =====================================================================
   Negativa tal
   ===================================================================== */

function tallinjeNegSVG(min,max,marks=[]){
  const w=260,h=50,pl=22,pr=16;
  const rw=w-pl-pr;
  const xv=v=>pl+rw*(v-min)/(max-min);
  const rangeSize=max-min;
  const step=rangeSize<=10?1:rangeSize<=20?2:rangeSize<=40?5:10;
  let svg=`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;margin:6px auto;overflow:visible">`;
  svg+=`<line x1="${pl}" y1="26" x2="${w-pr}" y2="26" stroke="#555" stroke-width="1.5"/>`;
  svg+=`<polygon points="${w-pr},26 ${w-pr-6},22 ${w-pr-6},30" fill="#555"/>`;
  for(let v=Math.ceil(min/step)*step;v<=max;v+=step){
    const lx=Math.round(xv(v));
    svg+=`<line x1="${lx}" y1="22" x2="${lx}" y2="30" stroke="#777" stroke-width="1"/>`;
    svg+=`<text x="${lx}" y="43" font-size="9" text-anchor="middle" fill="#555">${v}</text>`;
  }
  if(min<=0&&0<=max){
    const zx=Math.round(xv(0));
    svg+=`<line x1="${zx}" y1="17" x2="${zx}" y2="35" stroke="#333" stroke-width="2"/>`;
  }
  for(const v of marks){
    const mx=Math.round(xv(v));
    svg+=`<circle cx="${mx}" cy="26" r="5" fill="#c0392b" stroke="white" stroke-width="1.5"/>`;
    svg+=`<text x="${mx}" y="15" font-size="9" text-anchor="middle" fill="#c0392b" font-weight="bold">${v}</text>`;
  }
  svg+=`</svg>`;
  return svg;
}

/* Nivå 1 – Jämföra negativa tal */
function negativaJamfora(){
  const tasks=[
    ()=>{
      const type=pick(['nn','np','pn']);
      let a,b;
      if(type==='nn'){ a=R(-12,-3); b=R(-12,-1); while(b===a)b=R(-12,-1); }
      else if(type==='np'){ a=R(-10,-1); b=R(1,10); }
      else { a=R(1,10); b=R(-10,-1); }
      const ans=a<b?'<':'>';
      const mn=Math.min(a,b),mx=Math.max(a,b);
      const fkl=(a<0&&b<0)
        ?`Båda är negativa. ${mn} ligger längre till vänster på tallinjen än ${mx}, så ${mn} &lt; ${mx}.`
        :`${a<0?a:b} är negativt (vänster om 0) och ${a>0?a:b} är positivt (höger om 0). Negativt &lt; positivt.`;
      return{q:`Skriv &lt; eller &gt;: &nbsp; <b>${a} ___ ${b}</b>`,
        type:'text',ans,
        steps:[tallinjeNegSVG(mn-3,mx+3,[a,b]),fkl,`Svar: ${a} <b>${ans}</b> ${b}`],
        final:`Svar: ${ans}`};
    },
    ()=>{
      const a=R(-12,-3);
      let b=R(-4,3); while(b===a)b=R(-4,3);
      let c=R(2,12); while(c===a||c===b)c=R(2,12);
      const opts=shuffle([a,b,c]);
      const minst=Math.min(a,b,c);
      const ansL=['a','b','c'][opts.indexOf(minst)];
      return{q:`Vilket är det minsta talet?<br>a) <b>${opts[0]}</b> &nbsp;&nbsp; b) <b>${opts[1]}</b> &nbsp;&nbsp; c) <b>${opts[2]}</b>`,
        type:'text',ans:ansL,
        steps:[tallinjeNegSVG(Math.min(a,b,c)-3,Math.max(a,b,c)+3,[a,b,c]),
               `Ordning på tallinjen: ${[a,b,c].sort((x,y)=>x-y).join(' &lt; ')}`,
               `Minst är <b>${minst}</b> (alternativ ${ansL})`],
        final:`Svar: ${ansL}`};
    },
    ()=>{
      const a=R(-12,-3);
      let b=R(-3,4); while(b===a)b=R(-3,4);
      let c=R(3,12); while(c===a||c===b)c=R(3,12);
      const opts=shuffle([a,b,c]);
      const storst=Math.max(a,b,c);
      const ansL=['a','b','c'][opts.indexOf(storst)];
      return{q:`Vilket är det största talet?<br>a) <b>${opts[0]}</b> &nbsp;&nbsp; b) <b>${opts[1]}</b> &nbsp;&nbsp; c) <b>${opts[2]}</b>`,
        type:'text',ans:ansL,
        steps:[tallinjeNegSVG(Math.min(a,b,c)-3,Math.max(a,b,c)+3,[a,b,c]),
               `Ordning på tallinjen: ${[a,b,c].sort((x,y)=>x-y).join(' &lt; ')}`,
               `Störst är <b>${storst}</b> (alternativ ${ansL})`],
        final:`Svar: ${ansL}`};
    },
  ];
  return pick(tasks)();
}

/* Nivå 2 – Räkna med temperatur och talföljder */
function negativaRakna(){
  const tasks=[
    ()=>{
      const start=R(-18,-2),rise=R(2,14);
      const result=start+rise;
      return{q:`Temperaturen är <b>${start}°C</b> och stiger <b>${rise}°C</b>. Vilken temperatur blir det?`,
        type:'num',ans:result,
        steps:[tallinjeNegSVG(Math.min(start,result)-2,Math.max(start,result)+2,[start,result]),
               `${start} + ${rise} = ${result}`,
               `Svaret är <b>${result}°C</b>`],
        final:`Svar: ${result}°C`};
    },
    ()=>{
      const start=R(-8,8),fall=R(2,14);
      const result=start-fall;
      return{q:`Temperaturen är <b>${start}°C</b> och sjunker <b>${fall}°C</b>. Vilken temperatur blir det?`,
        type:'num',ans:result,
        steps:[tallinjeNegSVG(Math.min(start,result)-2,Math.max(start,result)+2,[start,result]),
               `${start} − ${fall} = ${result}`,
               `Svaret är <b>${result}°C</b>`],
        final:`Svar: ${result}°C`};
    },
    ()=>{
      const start=R(-15,8);
      const step=pick([-4,-3,-2,-1,1,2,3,4]);
      const terms=[start,start+step,start+2*step,start+3*step];
      const next=start+4*step;
      const stepStr=step>0?`+${step}`:` ${step}`;
      return{q:`Vad är nästa tal i talföljden?<br><b>${terms.join(', ')}, ___</b>`,
        type:'num',ans:next,
        steps:[`Steget i talföljden är <b>${stepStr}</b> varje gång.`,
               `${terms[3]} ${stepStr} = ${next}`,
               `Nästa tal är <b>${next}</b>`],
        final:`Svar: ${next}`};
    },
    ()=>{
      const a=R(-15,-2),b=R(a+3,10);
      const diff=b-a;
      return{q:`Temperaturen var <b>${a}°C</b> och steg till <b>${b}°C</b>. Hur många grader steg temperaturen?`,
        type:'num',ans:diff,
        steps:[tallinjeNegSVG(a-2,b+2,[a,b]),
               `${b} − (${a}) = ${b} + ${Math.abs(a)} = ${diff}`,
               `Temperaturen steg <b>${diff} grader</b>`],
        final:`Svar: ${diff}`};
    },
  ];
  return pick(tasks)();
}

/* Nivå 3 – Mellantal och saknade tal */
function negativaProblem(){
  const tasks=[
    ()=>{
      const mid=R(-8,8),diff=R(2,8);
      const a=mid-diff,b=mid+diff;
      return{q:`Vilket tal ligger exakt mitt emellan <b>${a}</b> och <b>${b}</b>?`,
        type:'num',ans:mid,
        steps:[tallinjeNegSVG(a-2,b+2,[a,mid,b]),
               `Mitt emellan = (${a} + ${b}) ÷ 2 = ${a+b} ÷ 2 = ${mid}`,
               `Svaret är <b>${mid}</b>`],
        final:`Svar: ${mid}`};
    },
    ()=>{
      const start=R(-18,5);
      const step=pick([-5,-4,-3,-2,2,3,4,5]);
      const terms=[start,start+step,start+2*step,start+3*step,start+4*step];
      const hiddenIdx=R(1,3);
      const hidden=terms[hiddenIdx];
      const shown=terms.map((t,i)=>i===hiddenIdx?'___':`${t}`);
      const stepStr=step>0?`+${step}`:` ${step}`;
      return{q:`Vilket tal saknas i talföljden?<br><b>${shown.join(', ')}</b>`,
        type:'num',ans:hidden,
        steps:[`Steget i talföljden är <b>${stepStr}</b> varje gång.`,
               `${terms[hiddenIdx-1]} ${stepStr} = ${hidden}`,
               `Det saknade talet är <b>${hidden}</b>`],
        final:`Svar: ${hidden}`};
    },
    ()=>{
      const a=R(-15,-2),b=R(a+3,12);
      const diff=b-a;
      const fall=R(2,Math.abs(b)+3);
      const result=b-fall;
      return{q:`Temperaturen var <b>${a}°C</b>, steg till <b>${b}°C</b> och sjönk sedan <b>${fall}°C</b>. Vilken temperatur är det nu?`,
        type:'num',ans:result,
        steps:[`Steg 1: ${a} + ${diff} = ${b}`,
               `Steg 2: ${b} − ${fall} = ${result}`,
               `Svaret är <b>${result}°C</b>`],
        final:`Svar: ${result}°C`};
    },
  ];
  return pick(tasks)();
}

/* =====================================================================
   Hjälpfunktioner för uppställning (addition & subtraktion)
   ===================================================================== */

function fmtDec(n){
  // n: heltal i hundradelar (faktiskt värde = n/100)
  const int=Math.floor(n/100),dec=n%100;
  if(dec===0) return `${int}`;
  if(dec%10===0) return `${int},${Math.floor(dec/10)}`;
  return `${int},${dec<10?'0':''}${dec}`;
}
function fmtTu(n){
  // n: heltal i tusendelar (faktiskt värde = n/1000)
  const int=Math.floor(n/1000),dec=n%1000;
  if(dec===0) return `${int}`;
  const s=String(dec).padStart(3,'0').replace(/0+$/,'');
  return `${int},${s}`;
}

function fmtTi(t){
  // t: heltal i tiondelar (faktiskt värde = t/10), t.ex. 14→"1,4", 10→"1", 4→"0,4"
  const int=Math.floor(t/10),dec=t%10;
  return dec===0?String(int):`${int},${dec}`;
}

// decA/decB: antal decimaler (1 eller 2). sumN=null → frågeläge, annars lösningsläge.
function oppstTabell(aN,bN,decA,decB,sumN=null,op='+',cells=false){
  const maxDec=Math.max(decA,decB);
  const maxN=Math.max(aN,bN,sumN??0);
  const showH=maxN>=10000;
  const showT=maxN>=1000;
  const cols=[];
  if(showH) cols.push('h');
  if(showT) cols.push('t');
  cols.push('e'); cols.push(','); cols.push('ti');
  if(maxDec>=2) cols.push('hu');
  const dig=(n,c)=>{switch(c){
    case 'h': return Math.floor(n/10000);
    case 't': return Math.floor(n/1000)%10;
    case 'e': return Math.floor(n/100)%10;
    case 'ti':return Math.floor(n/10)%10;
    case 'hu':return n%10;
  }};
  // sol=true → visa nollor; sol=false → blank för saknade decimalpositioner
  const showVal=(n,c,dec,sol)=>{
    if(c===',') return ',';
    if(c==='h'&&n<10000) return ' ';
    if(c==='t'&&n<1000)  return ' ';
    if(!sol&&c==='hu'&&dec<2) return ' '; // blank saknad hundradel i frågeläge
    return `${dig(n,c)}`;
  };
  const lbl={h:'Hundratal',t:'Tiotal',e:'Ental',ti:'Tiondel',hu:'Hundradel'};
  const bs='border:1px solid #ccc';
  const hdrCell=c=>c===','?`<td></td>`
    :`<td style="padding:1px 5px;${bs};background:#e8f0e8;font-size:9px;text-align:center;white-space:nowrap">${lbl[c]}</td>`;
  const dataCell=(val,c,extra='')=>c===','
    ?`<td style="padding:1px 3px;font-size:16px;font-weight:bold">,</td>`
    :`<td style="padding:2px 8px;${bs};font-size:16px;text-align:center${extra}">${val}</td>`;
  const emptyCell=c=>c===','?`<td></td>`
    :`<td style="padding:2px 8px;${bs};font-size:16px">&nbsp;</td>`;
  const intCols=new Set(['h','t','e']);
  const cellInput=c=>c===','
    ?`<td></td>`
    :`<td style="padding:2px 4px;border:1px solid #ccc;background:#fffde7;text-align:center"><input class="cell-ans" data-int="${intCols.has(c)?1:0}" maxlength="1" type="text" inputmode="numeric" style="width:28px;text-align:center;font-size:16px;border:none;background:transparent;outline:none;color:#333"></td>`;
  const sol=sumN!==null;
  const hdr=cols.map(hdrCell).join('');
  const rowA=cols.map(c=>dataCell(showVal(aN,c,decA,sol),c)).join('');
  const rowB=cols.map(c=>dataCell(showVal(bN,c,decB,sol),c,';border-bottom:2px solid #555')).join('');
  const rowS=sol
    ? cols.map(c=>dataCell(showVal(sumN,c,99,true),c,';font-weight:bold')).join('')
    : cells
      ? cols.map(cellInput).join('')
      : cols.map(emptyCell).join('');
  return `<table style="border-collapse:collapse;margin:8px auto">
    <tr><td></td>${hdr}</tr>
    <tr><td style="padding-right:5px">&nbsp;</td>${rowA}</tr>
    <tr><td style="font-size:16px;padding-right:5px;text-align:right;vertical-align:bottom">${op}</td>${rowB}</tr>
    <tr><td></td>${rowS}</tr>
  </table>`;
}

// Formaterar med exakt dec decimaler (behåller avslutande nollor)
function fmtDecFixed(n,dec){
  const int=Math.floor(n/100),ti=Math.floor(n/10)%10,hu=n%10;
  if(dec===0) return `${int}`;
  if(dec===1) return `${int},${ti}`;
  return `${int},${ti}${hu}`;
}

// Returnerar förklaringstext när ett tal saknar hundradel, annars null
function nollaStegText(aN,bN,decA,decB){
  if(decA===decB) return null;
  if(decA<decB) return `<b>${fmtDecFixed(aN,decA)}</b> saknar hundradel – fyll i en 0: <b>${fmtDecFixed(aN,decB)}</b>`;
  return `<b>${fmtDecFixed(bN,decB)}</b> saknar hundradel – fyll i en 0: <b>${fmtDecFixed(bN,decA)}</b>`;
}

function addStepText(aN,bN){
  const sumN=aN+bN;
  const maxN=Math.max(aN,bN,sumN);
  const showHu=!!(aN%10||bN%10);
  const positions=[
    {name:'Hundradel', valA:aN%10,                  valB:bN%10},
    {name:'Tiondel',   valA:Math.floor(aN/10)%10,   valB:Math.floor(bN/10)%10},
    {name:'Ental',     valA:Math.floor(aN/100)%10,  valB:Math.floor(bN/100)%10},
    {name:'Tiotal',    valA:Math.floor(aN/1000)%10, valB:Math.floor(bN/1000)%10},
    {name:'Hundratal', valA:Math.floor(aN/10000),   valB:Math.floor(bN/10000)},
  ];
  let carry=0;
  const steps=[];
  for(let i=0;i<5;i++){
    const p=positions[i];
    if(i===0&&!showHu) continue;
    if(i===3&&maxN<1000&&carry===0) break;
    if(i===4&&maxN<10000&&carry===0) break;
    if(p.valA===0&&p.valB===0&&carry===0) continue;
    const raw=p.valA+p.valB+carry;
    const newCarry=Math.floor(raw/10);
    let s=`<b>${p.name}:</b> ${p.valA} + ${p.valB}`;
    if(carry) s+=` + 1 (minnessiffra)`;
    s+=` = ${raw}`;
    if(newCarry) s+=` &rarr; ${raw} &ge; 10, skriv <b>${raw%10}</b>, för över 1`;
    else s+=` &rarr; skriv <b>${raw}</b>`;
    carry=newCarry;
    steps.push(s);
  }
  if(carry) steps.push(`För över 1 &rarr; skriv <b>1</b>`);
  return steps;
}

/* =====================================================================
   Addition med uppställning
   ===================================================================== */

/* Nivå 1 – En decimal, inga minnesiffror */
function uppstAdd1(){
  const Ti_A=R(1,4),Ti_B=R(1,9-Ti_A);
  const E_A=R(1,4),E_B=R(1,9-E_A);
  const T_A=R(1,5),T_B=R(0,9-T_A);
  const aN=T_A*1000+E_A*100+Ti_A*10;
  const bN=T_B*1000+E_B*100+Ti_B*10;
  const sumN=aN+bN;
  const sumS=fmtDec(sumN);
  return{q:`Beräkna:${oppstTabell(aN,bN,1,1,null,'+',true)}`,
    type:'cells',ans:sumS,show:sumS,
    steps:[...addStepText(aN,bN),oppstTabell(aN,bN,1,1,sumN)],
    final:`Svar: ${sumS}`};
}

/* Nivå 2 – Blandade decimaler, med minnesiffror */
function uppstAdd2(){
  const Ti_A=R(1,9),Hu_A=R(1,9);
  const E_A=R(2,9),T_A=R(1,8);
  const Ti_B=R(1,9);
  const E_B=R(1,9),T_B=R(0,pick([4,6,8]));
  const aN=T_A*1000+E_A*100+Ti_A*10+Hu_A;
  const bN=T_B*1000+E_B*100+Ti_B*10;
  const sumN=aN+bN;
  const sumS=fmtDec(sumN);
  return{q:`Beräkna:${oppstTabell(aN,bN,2,1,null,'+',true)}`,
    type:'cells',ans:sumS,show:sumS,
    steps:[nollaStegText(aN,bN,2,1),...addStepText(aN,bN),oppstTabell(aN,bN,2,1,sumN)].filter(Boolean),
    final:`Svar: ${sumS}`};
}

/* Nivå 3 – Större tal, två decimaler */
function uppstAdd3(){
  const Ti_A=R(1,9),Hu_A=R(1,9);
  const E_A=R(1,9),T_A=R(2,9);
  const H_A=pick([0,0,0,R(1,4)]);
  const Ti_B=R(1,9),Hu_B=R(1,9);
  const E_B=R(1,9),T_B=R(2,9);
  const H_B=pick([0,0,0,R(1,4)]);
  const aN=H_A*10000+T_A*1000+E_A*100+Ti_A*10+Hu_A;
  const bN=H_B*10000+T_B*1000+E_B*100+Ti_B*10+Hu_B;
  const sumN=aN+bN;
  const sumS=fmtDec(sumN);
  return{q:`Beräkna:${oppstTabell(aN,bN,2,2,null,'+',true)}`,
    type:'cells',ans:sumS,show:sumS,
    steps:[...addStepText(aN,bN),oppstTabell(aN,bN,2,2,sumN)],
    final:`Svar: ${sumS}`};
}

/* =====================================================================
   Subtraktion med uppställning
   ===================================================================== */

function subStepText(aN,bN){
  const maxN=Math.max(aN,bN);
  const showHu=!!(aN%10||bN%10);
  const positions=[
    {name:'Hundradel',next:'tiondel',  valA:aN%10,                  valB:bN%10},
    {name:'Tiondel',  next:'ental',    valA:Math.floor(aN/10)%10,   valB:Math.floor(bN/10)%10},
    {name:'Ental',    next:'tiotal',   valA:Math.floor(aN/100)%10,  valB:Math.floor(bN/100)%10},
    {name:'Tiotal',   next:'hundratal',valA:Math.floor(aN/1000)%10, valB:Math.floor(bN/1000)%10},
    {name:'Hundratal',next:'',         valA:Math.floor(aN/10000),   valB:Math.floor(bN/10000)},
  ];
  let borrow=0;
  const steps=[];
  for(let i=0;i<5;i++){
    const p=positions[i];
    if(i===0&&!showHu) continue;
    if(i===3&&maxN<1000&&borrow===0) break;
    if(i===4&&maxN<10000&&borrow===0) break;
    if(p.valA===0&&p.valB===0&&borrow===0) continue;
    const eff=p.valA-borrow;
    const needBorrow=eff<p.valB;
    const result=eff+(needBorrow?10:0)-p.valB;
    const newBorrow=needBorrow?1:0;
    let s;
    if(!borrow&&!needBorrow){
      s=`<b>${p.name}:</b> ${p.valA} &minus; ${p.valB} = ${result} &rarr; skriv <b>${result}</b>`;
    } else if(!borrow&&needBorrow){
      s=`<b>${p.name}:</b> ${p.valA} &minus; ${p.valB} &rarr; ${p.valA} r\xe4cker inte, v\xe4xlar fr\xe5n ${p.next}en. ${p.valA+10} &minus; ${p.valB} = ${result} &rarr; skriv <b>${result}</b>`;
    } else if(borrow&&!needBorrow){
      s=`<b>${p.name}:</b> ${p.valA} &minus; 1 (v\xe4xlat) &minus; ${p.valB} = ${result} &rarr; skriv <b>${result}</b>`;
    } else {
      s=`<b>${p.name}:</b> ${p.valA} &minus; 1 (v\xe4xlat) &minus; ${p.valB} &rarr; r\xe4cker inte, v\xe4xlar fr\xe5n ${p.next}en. 10 + ${p.valA} &minus; 1 (v\xe4xlat) &minus; ${p.valB} = ${result} &rarr; skriv <b>${result}</b>`;
    }
    borrow=newBorrow;
    steps.push(s);
  }
  return steps;
}

/* Niv\xe5 1 \u2013 En decimal, ingen v\xe4xling */
function uppstSub1(){
  let aN,bN,diffN;
  do {
    const Ti_B=R(0,8),Ti_A=R(Ti_B,9);
    const E_B=R(0,8),E_A=R(E_B,9);
    const T_B=R(1,8),T_A=R(T_B,9);
    bN=T_B*1000+E_B*100+Ti_B*10;
    aN=T_A*1000+E_A*100+Ti_A*10;
    diffN=aN-bN;
  } while(diffN===0);
  const diffS=fmtDec(diffN);
  return{q:`Ber\xe4kna:${oppstTabell(aN,bN,1,1,null,'-',true)}`,
    type:'cells',ans:diffS,show:diffS,
    steps:[...subStepText(aN,bN),oppstTabell(aN,bN,1,1,diffN,'-')],
    final:`Svar: ${diffS}`};
}

/* Niv\xe5 2 \u2013 Blandat (en/tv\xe5 decimaler), ingen v\xe4xling */
function uppstSub2(){
  let aN,bN,diffN;
  do {
    const Hu_A=R(1,9);
    const Ti_B=R(0,8),Ti_A=R(Ti_B,9);
    const E_B=R(0,8),E_A=R(E_B,9);
    const T_B=R(1,8),T_A=R(T_B,9);
    bN=T_B*1000+E_B*100+Ti_B*10;
    aN=T_A*1000+E_A*100+Ti_A*10+Hu_A;
    diffN=aN-bN;
  } while(diffN===0);
  const diffS=fmtDec(diffN);
  return{q:`Ber\xe4kna:${oppstTabell(aN,bN,2,1,null,'-',true)}`,
    type:'cells',ans:diffS,show:diffS,
    steps:[nollaStegText(aN,bN,2,1),...subStepText(aN,bN),oppstTabell(aN,bN,2,1,diffN,'-')].filter(Boolean),
    final:`Svar: ${diffS}`};
}

/* Niv\xe5 3 \u2013 Tv\xe5 decimaler, med v\xe4xling */
function uppstSub3(){
  let aN,bN,diffN;
  do {
    const Hu_B=R(5,9),Hu_A=R(0,4); // Hu_A < Hu_B garanterar v\xe4xling
    const Ti_B=R(1,9),Ti_A=R(1,9);
    const E_B=R(1,9),E_A=R(1,9);
    const T_B=R(1,7),T_A=R(T_B,9);
    bN=T_B*1000+E_B*100+Ti_B*10+Hu_B;
    aN=T_A*1000+E_A*100+Ti_A*10+Hu_A;
    diffN=aN-bN;
  } while(diffN<=0);
  const diffS=fmtDec(diffN);
  return{q:`Ber\xe4kna:${oppstTabell(aN,bN,2,2,null,'-',true)}`,
    type:'cells',ans:diffS,show:diffS,
    steps:[...subStepText(aN,bN),oppstTabell(aN,bN,2,2,diffN,'-')],
    final:`Svar: ${diffS}`};
}


/* =====================================================================
   Multiplikation med uppställning
   ===================================================================== */

// aN=multiplikand i hundradelar (t.ex. 2340=23,4), decA=antal decimaler,
// mulN=ensiffrig multiplikator, prodN=produkt i hundradelar (null=fråga)
function mulTabell(aN,decA,mulN,prodN=null,cells=false){
  const expProd=prodN!==null?prodN:aN*mulN;
  const maxN=Math.max(aN,expProd);
  const showH=maxN>=10000;
  const showT=maxN>=1000;
  const cols=[];
  if(showH) cols.push('h');
  if(showT) cols.push('t');
  cols.push('e'); cols.push(','); cols.push('ti');
  if(decA>=2) cols.push('hu');
  const dig=(n,c)=>{switch(c){
    case 'h':return Math.floor(n/10000);
    case 't':return Math.floor(n/1000)%10;
    case 'e':return Math.floor(n/100)%10;
    case 'ti':return Math.floor(n/10)%10;
    case 'hu':return n%10;
  }};
  const showVal=(n,c)=>{
    if(c===',') return ',';
    if(c==='h'&&n<10000) return '\xa0';
    if(c==='t'&&n<1000)  return '\xa0';
    return `${dig(n,c)}`;
  };
  const lbl={h:'Hundratal',t:'Tiotal',e:'Ental',ti:'Tiondel',hu:'Hundradel'};
  const bs='border:1px solid #ccc';
  const hdrCell=c=>c===','?`<td></td>`
    :`<td style="padding:1px 5px;${bs};background:#e8f0e8;font-size:9px;text-align:center;white-space:nowrap">${lbl[c]}</td>`;
  const dataCell=(val,c,extra='')=>c===','
    ?`<td style="padding:1px 3px;font-size:16px;font-weight:bold">,</td>`
    :`<td style="padding:2px 8px;${bs};font-size:16px;text-align:center${extra}">${val}</td>`;
  const emptyCell=c=>c===','?`<td></td>`
    :`<td style="padding:2px 8px;${bs};font-size:16px">&nbsp;</td>`;
  const intCols=new Set(['h','t','e']);
  const cellInput=c=>c===','
    ?`<td></td>`
    :`<td style="padding:2px 4px;border:1px solid #ccc;background:#fffde7;text-align:center"><input class="cell-ans" data-int="${intCols.has(c)?1:0}" maxlength="1" type="text" inputmode="numeric" style="width:28px;text-align:center;font-size:16px;border:none;background:transparent;outline:none;color:#333"></td>`;
  const sol=prodN!==null;
  const hdr=cols.map(hdrCell).join('');
  const rowA=cols.map(c=>dataCell(showVal(aN,c),c)).join('');
  // Multiplikatorraden: bara entalskolumnen får siffran, övriga tomma
  const sep=';border-bottom:2px solid #555';
  const rowMul=cols.map(c=>{
    if(c===',') return `<td style="border-bottom:2px solid #555"></td>`;
    if(c==='e') return dataCell(mulN,c,sep);
    return `<td style="padding:2px 8px;${bs};font-size:16px;border-bottom:2px solid #555">&nbsp;</td>`;
  }).join('');
  const rowP=sol
    ? cols.map(c=>dataCell(showVal(expProd,c),c,';font-weight:bold')).join('')
    : cells
      ? cols.map(cellInput).join('')
      : cols.map(emptyCell).join('');
  return `<table style="border-collapse:collapse;margin:8px auto">
    <tr><td></td>${hdr}</tr>
    <tr><td style="padding-right:5px">&nbsp;</td>${rowA}</tr>
    <tr><td style="font-size:16px;padding-right:5px;text-align:right;vertical-align:bottom">&times;</td>${rowMul}</tr>
    <tr><td></td>${rowP}</tr>
  </table>`;
}

function mulStepText(aN,decA,mulN){
  const startI=decA>=2?0:1;
  const positions=[
    {name:'Hundradel',valA:aN%10},
    {name:'Tiondel',  valA:Math.floor(aN/10)%10},
    {name:'Ental',    valA:Math.floor(aN/100)%10},
    {name:'Tiotal',   valA:Math.floor(aN/1000)%10},
    {name:'Hundratal',valA:Math.floor(aN/10000)},
  ];
  let carry=0;
  const steps=[];
  for(let i=startI;i<5;i++){
    const p=positions[i];
    if(p.valA===0&&carry===0) continue;
    const raw=p.valA*mulN+carry;
    const newCarry=Math.floor(raw/10);
    let s;
    if(carry>0) s=`<b>${p.name}:</b> ${p.valA} &times; ${mulN} + ${carry} (minnessiffra) = ${raw}`;
    else        s=`<b>${p.name}:</b> ${p.valA} &times; ${mulN} = ${raw}`;
    if(newCarry) s+=` &rarr; ${raw} &ge; 10, skriv <b>${raw%10}</b>, f\xf6r \xf6ver ${newCarry}`;
    else         s+=` &rarr; skriv <b>${raw}</b>`;
    carry=newCarry;
    steps.push(s);
  }
  if(carry>0) steps.push(`F\xf6r \xf6ver ${carry} &rarr; skriv <b>${carry}</b>`);
  const prodS=fmtDec(aN*mulN);
  const decWord=decA===1?'1 decimal':'2 decimaler';
  steps.push(`Decimalkommat: ${fmtDecFixed(aN,decA)} har ${decWord} &rarr; svaret f&aring;r ${decWord}: <b>${prodS}</b>`);
  return steps;
}

/* Niv\xe5 1 \u2013 En decimal, inga minnessiffror */
function uppstMul1(){
  let aN,m;
  m=R(2,4);
  const maxD=Math.floor(9/m);
  const Ti=R(1,maxD),E=R(1,maxD),T=R(1,maxD);
  aN=T*1000+E*100+Ti*10;
  const prodN=aN*m;
  const prodS=fmtDec(prodN);
  return{q:`Ber\xe4kna:${mulTabell(aN,1,m,null,true)}`,
    type:'cells',ans:prodS,show:prodS,
    steps:[...mulStepText(aN,1,m),mulTabell(aN,1,m,prodN)],
    final:`Svar: ${prodS}`};
}

/* Niv\xe5 2 \u2013 En decimal, med minnessiffror */
function uppstMul2(){
  let aN,m,hasCarry;
  do {
    m=R(3,7);
    const Ti=R(1,9),E=R(1,9),T=R(1,6);
    aN=T*1000+E*100+Ti*10;
    hasCarry=Ti*m>=10||E*m>=10||T*m>=10;
  } while(!hasCarry);
  const prodN=aN*m;
  const prodS=fmtDec(prodN);
  return{q:`Ber\xe4kna:${mulTabell(aN,1,m,null,true)}`,
    type:'cells',ans:prodS,show:prodS,
    steps:[...mulStepText(aN,1,m),mulTabell(aN,1,m,prodN)],
    final:`Svar: ${prodS}`};
}

/* Niv\xe5 3 \u2013 Tv\xe5 decimaler */
/* Nivå 3 – Två decimaler, inga minnessiffror */
function uppstMul3(){
  let aN,m;
  m=R(2,4);
  const maxD=Math.floor(9/m);
  const Hu=R(1,maxD),Ti=R(1,maxD),E=R(1,maxD),T=R(1,Math.min(maxD,5));
  aN=T*1000+E*100+Ti*10+Hu;
  const prodN=aN*m;
  const prodS=fmtDec(prodN);
  return{q:`Beräkna:${mulTabell(aN,2,m,null,true)}`,
    type:'cells',ans:prodS,show:prodS,
    steps:[...mulStepText(aN,2,m),mulTabell(aN,2,m,prodN)],
    final:`Svar: ${prodS}`};
}

/* Nivå 4 – Två decimaler, med minnessiffror */
function uppstMul4(){
  let aN,m,prodN,hasCarry;
  do {
    m=R(3,7);
    const Hu=R(1,9),Ti=R(1,9),E=R(1,9),T=R(1,5);
    aN=T*1000+E*100+Ti*10+Hu;
    prodN=aN*m;
    hasCarry=Hu*m>=10||Ti*m>=10||E*m>=10||T*m>=10;
  } while(!hasCarry||prodN>99999);
  const prodS=fmtDec(prodN);
  return{q:`Beräkna:${mulTabell(aN,2,m,null,true)}`,
    type:'cells',ans:prodS,show:prodS,
    steps:[...mulStepText(aN,2,m),mulTabell(aN,2,m,prodN)],
    final:`Svar: ${prodS}`};
}


/* =====================================================================
   Division med decimaltal (kort division)
   ===================================================================== */

/* Nivå 1 – En decimal (tiondels) */
function divKort1(){
  const divN=R(2,9);
  const qTi=R(1,9);                   // kvot i tiondelar
  const dividendH=divN*qTi*10;        // i hundradelar, slutar på 0 → 1 dec
  const quotientH=qTi*10;
  const dividendS=fmtDec(dividendH);
  const quotientS=fmtDec(quotientH);
  const dTi=dividendH/10;             // antal tiondelar i täljaren
  return{q:`Beräkna: &nbsp; ${frac(dividendS,String(divN))}`,
    type:'num',ans:quotientH/100,
    steps:[
      `Hur många tiondelar är ${dividendS}? &nbsp;→ ${dTi} tiondelar`,
      `${dTi} ÷ ${divN} = ${qTi} &nbsp;(vanlig division med heltal)`,
      `${dTi} tiondelar ÷ ${divN} = ${qTi} tiondelar = <b>${quotientS}</b>`
    ],
    final:`Svar: ${quotientS}`};
}

/* Nivå 2 – Två decimaler (hundradels) */
function divKort2(){
  let divN,qHu,dividendH;
  do{
    divN=R(2,9);
    qHu=R(1,30);
    dividendH=divN*qHu;
  }while(dividendH>99||dividendH%10===0);
  // dividendH%10===0 → avslutande nolla → bara 1 dec (undviks)
  const dividendS=fmtDec(dividendH);
  const quotientS=fmtDec(qHu);
  return{q:`Beräkna: &nbsp; ${frac(dividendS,String(divN))}`,
    type:'num',ans:qHu/100,
    steps:[
      `Hur många hundradelar är ${dividendS}? &nbsp;→ ${dividendH} hundradelar`,
      `${dividendH} ÷ ${divN} = ${qHu} &nbsp;(vanlig division med heltal)`,
      `${dividendH} hundradelar ÷ ${divN} = ${qHu} hundradelar = <b>${quotientS}</b>`
    ],
    final:`Svar: ${quotientS}`};
}

/* Kortdivisionsalgoritm – returnerar steg-array; fmt=fmtDec (standard) eller fmtTu */
function kortDivSteg(divN,dividendN,fmt){
  if(!fmt)fmt=fmtDec;
  const qN=dividendN/divN;
  const divStr=fmt(dividendN),qStr=fmt(qN);
  const ci=divStr.indexOf(',');
  const numIntDig=ci>=0?ci:divStr.length;
  const digits=divStr.replace(',','').split('').map(Number);
  const qDecLen=qStr.indexOf(',')>=0?qStr.length-qStr.indexOf(',')-1:0;
  const divDecLen=ci>=0?divStr.length-ci-1:0;
  for(let i=0;i<Math.max(0,qDecLen-divDecLen);i++) digits.push(0);
  const steps=[];
  let carry=0;
  for(let i=0;i<digits.length;i++){
    const isFirstDec=(i===numIntDig);
    const cur=carry*10+digits[i];
    const qd=Math.floor(cur/divN);
    const rest=cur%divN;
    let s=isFirstDec?'Decimal. ':'';
    if(carry>0) s+=`Minnessiffran ${carry} framför ${digits[i]}: <b>${cur}</b>. `;
    s+=`Hur många gånger får ${divN} plats i ${cur}? → <b>${qd}</b>`;
    if(rest>0) s+=`, minnessiffra ${rest}`;
    steps.push(s);
    carry=rest;
  }
  return steps;
}

/* Nivå 4 – Flersiffrig täljare, 1 decimal */
function divKort4(){
  const tasks=[
    // X,Y ÷ N = P,Q  (båda sidor 1 decimal)
    ()=>{
      let divN,qTi;
      do{divN=R(2,9);qTi=R(12,80);}while(qTi%10===0);
      const qH=qTi*10,dividendH=qH*divN;
      return{q:`Beräkna: &nbsp; ${frac(fmtDec(dividendH),String(divN))}`,
        type:'num',ans:qH/100,
        steps:kortDivSteg(divN,dividendH),
        final:`Svar: ${fmtDec(qH)}`};
    },
    // Heltal ÷ N = P,Q  (dividenden är hel, kvoten får en decimal)
    ()=>{
      let divN,qTi;
      do{divN=R(2,9);qTi=R(11,60);}
      while(qTi%10===0||(qTi*divN)%10!==0);
      const qH=qTi*10,dividendH=qH*divN,dInt=dividendH/100;
      return{q:`Beräkna: &nbsp; ${frac(String(dInt),String(divN))}`,
        type:'num',ans:qH/100,
        steps:kortDivSteg(divN,dividendH),
        final:`Svar: ${fmtDec(qH)}`};
    },
  ];
  return pick(tasks)();
}

/* Nivå 5 – Fler decimaler i svaret / tvåsiffrig täljare */
function divKort5(){
  const tasks=[
    // 1-decimal dividend → 2-decimal quotient  (t.ex. 7,4 ÷ 4 = 1,85)
    ()=>{
      let divN,qH,dividendH;
      do{divN=R(2,9);qH=R(11,99);}
      while(qH%10===0||(qH*divN)%10!==0||(qH*divN)%100===0);
      dividendH=qH*divN;
      return{q:`Beräkna: &nbsp; ${frac(fmtDec(dividendH),String(divN))}`,
        type:'num',ans:qH/100,
        steps:kortDivSteg(divN,dividendH),
        final:`Svar: ${fmtDec(qH)}`};
    },
    // Heltal ÷ N = 2-decimal quotient  (t.ex. 18 ÷ 8 = 2,25)
    ()=>{
      let divN,qH,dividendH;
      do{divN=R(2,9);qH=R(11,99);}
      while(qH%10===0||(qH*divN)%100!==0||qH*divN>2400);
      dividendH=qH*divN;
      const dInt=dividendH/100;
      return{q:`Beräkna: &nbsp; ${frac(String(dInt),String(divN))}`,
        type:'num',ans:qH/100,
        steps:kortDivSteg(divN,dividendH),
        final:`Svar: ${fmtDec(qH)}`};
    },
    // 2-decimal dividend, 2-decimal quotient, flersiffrig  (t.ex. 18,09 ÷ 3 = 6,03)
    ()=>{
      let divN,qH,dividendH;
      do{divN=R(2,9);qH=R(101,500);}
      while(qH%10===0||(qH*divN)%10===0||qH*divN>9999);
      dividendH=qH*divN;
      return{q:`Beräkna: &nbsp; ${frac(fmtDec(dividendH),String(divN))}`,
        type:'num',ans:qH/100,
        steps:kortDivSteg(divN,dividendH),
        final:`Svar: ${fmtDec(qH)}`};
    },
  ];
  return pick(tasks)();
}

/* Nivå 6 – Tre decimaler i svaret (tusendelar) */
function divKort6(){
  const tasks=[
    // 2-decimal dividend → 3-decimal quotient  (t.ex. 2,43 ÷ 5 = 0,486)
    ()=>{
      let divN,qTu,dividendTu;
      do{divN=R(2,9);qTu=R(101,599);}
      while(qTu%10===0||(qTu*divN)%10!==0||(qTu*divN)%100===0||qTu*divN>9999);
      dividendTu=qTu*divN;
      return{q:`Beräkna: &nbsp; ${frac(fmtTu(dividendTu),String(divN))}`,
        type:'num',ans:qTu/1000,
        steps:kortDivSteg(divN,dividendTu,fmtTu),
        final:`Svar: ${fmtTu(qTu)}`};
    },
    // 3-decimal dividend → 3-decimal quotient  (t.ex. 1,125 ÷ 9 = 0,125)
    ()=>{
      let divN,qTu,dividendTu;
      do{divN=R(2,9);qTu=R(101,599);}
      while(qTu%10===0||(qTu*divN)%10===0||qTu*divN>9999);
      dividendTu=qTu*divN;
      return{q:`Beräkna: &nbsp; ${frac(fmtTu(dividendTu),String(divN))}`,
        type:'num',ans:qTu/1000,
        steps:kortDivSteg(divN,dividendTu,fmtTu),
        final:`Svar: ${fmtTu(qTu)}`};
    },
  ];
  return pick(tasks)();
}

/* Nivå 3 – Tillämpningsproblem */
function divKort3(){
  const tasks=[
    ()=>{
      const divN=R(2,8),qTi=R(1,9),dividendH=divN*qTi*10;
      const dividendS=fmtDec(dividendH),quotientS=fmtDec(qTi*10),ans=qTi*10/100;
      const item=pick(['äpplen','jordgubbar','nötter','päron','aprikoser']);
      return{q:`${divN} barn delar lika på <b>${dividendS} kg</b> ${item}. Hur många kg ${item} får varje barn?`,
        type:'num',ans,show:`${quotientS} kg`,
        steps:[`${dividendS} kg ÷ ${divN} = ?`,
               `${dividendS} = ${dividendH/10} tiondelar`,
               `${dividendH/10} tiondelar ÷ ${divN} = ${qTi} tiondelar = <b>${quotientS} kg</b>`],
        final:`Svar: ${quotientS} kg`};
    },
    ()=>{
      const divN=R(2,8),qTi=R(1,9),dividendH=divN*qTi*10;
      const dividendS=fmtDec(dividendH),quotientS=fmtDec(qTi*10),ans=qTi*10/100;
      const drink=pick(['saft','juice','mjölk','smoothie']);
      return{q:`<b>${dividendS} dl</b> ${drink} hälls lika i <b>${divN} glas</b>. Hur mycket ${drink} får varje glas?`,
        type:'num',ans,show:`${quotientS} dl`,
        steps:[`${dividendS} dl ÷ ${divN} = ?`,
               `${dividendS} dl = ${dividendH/10} tiondelar dl`,
               `${dividendH/10} tiondelar ÷ ${divN} = ${qTi} tiondelar = <b>${quotientS} dl</b>`],
        final:`Svar: ${quotientS} dl`};
    },
    ()=>{
      let divN,qHu,dividendH;
      do{divN=R(2,8);qHu=R(1,9);dividendH=divN*qHu;}while(dividendH%10===0);
      const dividendS=fmtDec(dividendH),quotientS=fmtDec(qHu),ans=qHu/100;
      const item=pick(['smör','honung','salt','socker','mjöl']);
      return{q:`<b>${dividendS} kg</b> ${item} delas lika på <b>${divN} skålar</b>. Hur många kg ${item} är det i varje skål?`,
        type:'num',ans,show:`${quotientS} kg`,
        steps:[`${dividendS} kg ÷ ${divN} = ?`,
               `${dividendS} kg = ${dividendH} hundradelar kg`,
               `${dividendH} hundradelar ÷ ${divN} = ${qHu} hundradelar = <b>${quotientS} kg</b>`],
        final:`Svar: ${quotientS} kg`};
    },
    ()=>{
      const divN=R(2,8),qTi=R(1,9),dividendH=divN*qTi*10;
      const dividendS=fmtDec(dividendH),quotientS=fmtDec(qTi*10),ans=qTi*10/100;
      return{q:`Ett snöre är <b>${dividendS} m</b> långt och klipps i <b>${divN} lika delar</b>. Hur lång är varje del?`,
        type:'num',ans,
        steps:[`${dividendS} m ÷ ${divN} = ?`,
               `${dividendS} m = ${dividendH/10} tiondelar m`,
               `${dividendH/10} tiondelar ÷ ${divN} = ${qTi} tiondelar = <b>${quotientS} m</b>`],
        final:`Svar: ${quotientS} m`};
    },
  ];
  return pick(tasks)();
}

function huvud1(){
  const sub=pick([0,1,2,3]);
  if(sub===0){
    // Heltal + 0,X  t.ex. 1 + 0,4
    const a=R(1,9),x=R(1,9);
    return{q:`Beräkna: &nbsp; <b>${a} + 0,${x}</b>`,type:'num',ans:a+x/10,
      steps:[`Ental: ${a}. Tiondelar: ${x}. → ${a} ental och ${x} tiondelar.`],
      final:`Svar: ${fmtTi(a*10+x)}`};
  }
  if(sub===1){
    // X,Y + Z,W  t.ex. 1,2 + 0,5
    const aTi=R(1,4)*10+R(1,9),bTi=R(1,4)*10+R(1,9);
    const sTi=aTi+bTi,td=aTi%10+bTi%10,carry=td>=10;
    return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} + ${fmtTi(bTi)}</b>`,type:'num',ans:sTi/10,
      steps:[`Tiondelar: ${aTi%10} + ${bTi%10} = ${td}${carry?' → bär 1 till entalen':''}.`+
             ` Ental: ${Math.floor(aTi/10)} + ${Math.floor(bTi/10)}${carry?` + 1`:''} = ${Math.floor(sTi/10)}.`],
      final:`Svar: ${fmtTi(sTi)}`};
  }
  if(sub===2){
    // Heltal − 0,X  t.ex. 2 − 0,3
    const a=R(1,9),x=R(1,9);
    const dTi=a*10-x;
    return{q:`Beräkna: &nbsp; <b>${a} &minus; 0,${x}</b>`,type:'num',ans:dTi/10,
      steps:[`${a} = ${a*10} tiondelar. &nbsp; ${a*10} &minus; ${x} = ${dTi} tiondelar.`],
      final:`Svar: ${fmtTi(dTi)}`};
  }
  // X,Y − Z,W  t.ex. 1,7 − 0,5
  let aTi,bTi;
  do{const aI=R(1,9),aD=R(1,9),bI=R(0,aI),bD=R(1,9);aTi=aI*10+aD;bTi=bI*10+bD;}
  while(aTi<=bTi);
  const dTi=aTi-bTi;
  return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} &minus; ${fmtTi(bTi)}</b>`,type:'num',ans:dTi/10,
    steps:[`${fmtTi(aTi)} = ${aTi} tiondelar. &nbsp; ${aTi} &minus; ${bTi} = ${dTi} tiondelar.`],
    final:`Svar: ${fmtTi(dTi)}`};
}

function huvud2(){
  const sub=pick([0,1]);
  if(sub===0){
    // 0,X × N  t.ex. 0,4 × 2
    let x,n;
    do{x=R(1,9);n=R(2,9);}while(x*n>99);
    return{q:`Beräkna: &nbsp; <b>0,${x} × ${n}</b>`,type:'num',ans:x*n/10,
      steps:[`0,${x} = ${x} tiondelar. &nbsp; ${x} × ${n} = ${x*n} tiondelar.`],
      final:`Svar: ${fmtTi(x*n)}`};
  }
  // X,Y × N  t.ex. 1,2 × 4
  let aTi,n;
  do{aTi=R(1,4)*10+R(1,9);n=R(2,5);}while(aTi*n>99);
  const resTi=aTi*n;
  return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} × ${n}</b>`,type:'num',ans:resTi/10,
    steps:[`${fmtTi(aTi)} = ${aTi} tiondelar. &nbsp; ${aTi} × ${n} = ${resTi} tiondelar.`],
    final:`Svar: ${fmtTi(resTi)}`};
}

function huvud3(){
  const sub=pick([0,1,2,3]);
  if(sub===0){
    // Addition
    const aTi=R(1,4)*10+R(1,9),bTi=R(1,4)*10+R(1,9);
    const sTi=aTi+bTi;
    return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} + ${fmtTi(bTi)}</b>`,type:'num',ans:sTi/10,
      steps:[`${aTi} tiondelar + ${bTi} tiondelar = ${sTi} tiondelar.`],
      final:`Svar: ${fmtTi(sTi)}`};
  }
  if(sub===1){
    // Subtraktion
    let aTi,bTi;
    do{const aI=R(2,9),aD=R(1,9),bI=R(1,aI),bD=R(1,9);aTi=aI*10+aD;bTi=bI*10+bD;}
    while(aTi<=bTi);
    const dTi=aTi-bTi;
    return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} &minus; ${fmtTi(bTi)}</b>`,type:'num',ans:dTi/10,
      steps:[`${aTi} tiondelar &minus; ${bTi} tiondelar = ${dTi} tiondelar.`],
      final:`Svar: ${fmtTi(dTi)}`};
  }
  if(sub===2){
    // Multiplikation
    let aTi,n;
    do{aTi=R(1,4)*10+R(1,9);n=R(2,9);}while(aTi*n>99);
    return{q:`Beräkna: &nbsp; <b>${fmtTi(aTi)} × ${n}</b>`,type:'num',ans:aTi*n/10,
      steps:[`${aTi} tiondelar × ${n} = ${aTi*n} tiondelar.`],
      final:`Svar: ${fmtTi(aTi*n)}`};
  }
  // Division  t.ex. 0,8 ÷ 2
  const qTi=R(1,9),n=R(2,9);
  const divTi=qTi*n;
  return{q:`Beräkna: &nbsp; <b>${fmtTi(divTi)} ÷ ${n}</b>`,type:'num',ans:qTi/10,
    steps:[`${fmtTi(divTi)} = ${divTi} tiondelar. &nbsp; ${divTi} ÷ ${n} = ${qTi} tiondelar.`],
    final:`Svar: ${fmtTi(qTi)}`};
}

function posTabell2(aH,bH){
  const aS=fmtDec(aH),bS=fmtDec(bH);
  const pd=s=>{
    const ci=s.indexOf(',');
    const int=ci>=0?s.slice(0,ci):s,dec=ci>=0?s.slice(ci+1):'';
    const d={};
    for(let i=0;i<int.length;i++) d[int.length-1-i]=int[i];
    for(let i=0;i<dec.length;i++) d[-(i+1)]=dec[i];
    return d;
  };
  const aD=pd(aS),bD=pd(bS);
  const allP=new Set([...Object.keys(aD),...Object.keys(bD)].map(Number));
  const minP=Math.min(...allP,-1),maxP=Math.max(...allP,0);
  const nm={4:'tiotusentals',3:'tusentals',2:'hundratal',1:'tiotal',0:'ental','-1':'tiondelar','-2':'hundradelar'};
  const th='style="text-align:center;padding:2px 6px;border:1px solid #aaa;background:#f5f5f5;font-size:0.8em;"';
  const td='style="text-align:center;padding:2px 6px;border:1px solid #aaa;"';
  const cm='style="padding:2px 2px;color:#aaa;border:none;"';
  const pos=[];for(let p=maxP;p>=minP;p--) pos.push(p);
  const hc=minP<0;
  const mkRow=(d,bl)=>{
    let r='<tr>';
    for(const p of pos){
      const v=d[p]||'';
      r+=`<td ${td}>${bl&&v?`<b>${v}</b>`:v}</td>`;
      if(p===0&&hc) r+=`<td ${cm}>,</td>`;
    }
    return r+'</tr>';
  };
  let h=`<table style="border-collapse:collapse;margin:6px 0;"><tr>`;
  for(const p of pos){h+=`<th ${th}>${nm[p]||''}</th>`;if(p===0&&hc)h+=`<th ${cm}></th>`;}
  h+='</tr>'+mkRow(aD,false)+mkRow(bD,true)+'</table>';
  return h;
}

function mul10_1(){
  const sub=pick([0,1]);let numH;
  if(sub===0){const int=R(0,9),d1=R(1,9);numH=int*100+d1*10;}
  else{const int=R(0,9),d1=R(0,9),d2=R(1,9);numH=int*100+d1*10+d2;}
  const resH=numH*10,numS=fmtDec(numH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${numS}</b> × 10`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${numS} hoppar ett steg åt vänster (× 10):`,posTabell2(numH,resH)],
    final:`Svar: ${resS}`};
}
function mul10_2(){
  const sub=pick([0,1]);let numH;
  if(sub===0){const int=R(0,9),d1=R(1,9);numH=int*100+d1*10;}
  else{const int=R(0,9),d1=R(0,9),d2=R(1,9);numH=int*100+d1*10+d2;}
  const resH=numH*100,numS=fmtDec(numH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${numS}</b> × 100`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${numS} hoppar två steg åt vänster (× 100 = × 10 × 10):`,posTabell2(numH,resH)],
    final:`Svar: ${resS}`};
}
function mul10_3(){
  const sub=pick([0,1]);let numH;
  if(sub===0){const int=R(0,9),d1=R(1,9);numH=int*100+d1*10;}
  else{const int=R(0,9),d1=R(0,9),d2=R(1,9);numH=int*100+d1*10+d2;}
  const resH=numH*1000,numS=fmtDec(numH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${numS}</b> × 1 000`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${numS} hoppar tre steg åt vänster (× 1 000 = × 10 × 10 × 10):`,posTabell2(numH,resH)],
    final:`Svar: ${resS}`};
}

function div10_1(){
  const sub=pick([0,1]);let resH;
  if(sub===0){const int=R(1,9),d1=R(1,9);resH=int*100+d1*10;}
  else{const int=R(0,9),d1=R(0,9),d2=R(1,9);resH=int*100+d1*10+d2;}
  const bigH=resH*10,bigS=fmtDec(bigH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${bigS}</b> ÷ 10`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${bigS} hoppar ett steg åt höger (÷ 10):`,posTabell2(bigH,resH)],
    final:`Svar: ${resS}`};
}
function div10_2(){
  const sub=pick([0,1]);let resH;
  if(sub===0){const int=R(1,9),d1=R(0,9),d2=R(1,9);resH=int*100+d1*10+d2;}
  else{const int=R(1,9),d1=R(1,9);resH=int*100+d1*10;}
  const bigH=resH*100,bigS=fmtDec(bigH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${bigS}</b> ÷ 100`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${bigS} hoppar två steg åt höger (÷ 100 = ÷ 10 ÷ 10):`,posTabell2(bigH,resH)],
    final:`Svar: ${resS}`};
}
function div10_3(){
  const sub=pick([0,1]);let resH;
  if(sub===0){const int=R(1,9),d1=R(0,9),d2=R(1,9);resH=int*100+d1*10+d2;}
  else{const int=R(1,9),d1=R(1,9);resH=int*100+d1*10;}
  const bigH=resH*1000,bigS=fmtDec(bigH),resS=fmtDec(resH);
  return{q:`Beräkna: &nbsp; <b>${bigS}</b> ÷ 1 000`,type:'num',ans:resH/100,
    steps:[`Varje siffra i ${bigS} hoppar tre steg åt höger (÷ 1 000 = ÷ 10 ÷ 10 ÷ 10):`,posTabell2(bigH,resH)],
    final:`Svar: ${resS}`};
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
<p>Avrunda till närmaste heltal: titta på tiondelarpositionen.</p>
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
  lv:[[negativaJamfora],[negativaRakna],[negativaProblem]],
  levels:{n:5,names:['Jämföra','Räkna med','Problem']},
  theory:`<h3>Negativa tal</h3>
<p>Negativa tal är tal som är <b>mindre än noll</b>. De skrivs med ett minustecken: −1, −5, −12.</p>
<p>På <b>tallinjen</b> ligger negativa tal till vänster om noll och positiva till höger.</p>
${tallinjeNegSVG(-10,10,[0])}
<h3>Jämföra negativa tal</h3>
<p>Ju längre till <b>vänster</b> på tallinjen, desto <b>mindre</b> är talet.</p>
<ul>
  <li>−8 &lt; −2 (trots att 8 &gt; 2)</li>
  <li>Alla negativa tal är mindre än noll</li>
  <li>Alla negativa tal är mindre än positiva tal</li>
</ul>
<h3>Räkna med negativa tal</h3>
<p>Temperatur är ett bra sätt att tänka:</p>
<ul>
  <li>−5°C + 8°C = 3°C &nbsp;(stiger 8 grader)</li>
  <li>2°C − 7°C = −5°C &nbsp;(sjunker 7 grader)</li>
</ul>
<h3>Talföljder</h3>
<p>En talföljd kan ha negativt steg: 6, 3, 0, −3, −6, ... (steget är −3)</p>`},

 {id:'uppst-add',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="23" y1="7"  x2="27" y2="7"  stroke="currentColor" stroke-width="2"/>
    <line x1="25" y1="5"  x2="25" y2="9"  stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Addition',icon:'+',c:'#45765c',cl:'#dfe8d6',
  lv:[[uppstAdd1],[uppstAdd2],[uppstAdd3]],
  levels:{n:5,names:['En decimal','Blandat','Större tal']},
  theory:`<h3>Addition med uppställning</h3>
<p>Skriv talen under varandra med <b>decimalkommat i linje</b>. Räkna sedan kolumn för kolumn, börja från höger.</p>
${oppstTabell(1537,760,2,1,2297)}
<h3>Minnesiffra</h3>
<p>Om summan i en kolumn blir ≥ 10: skriv entalssiffran och minns 1 till nästa kolumn.</p>
<ul>
  <li>Hundradel: 7+0 = 7</li>
  <li>Tiondel: 3+6 = 9</li>
  <li>Ental: 5+7 = 12 → skriv <b>2</b>, minns 1</li>
  <li>Tiotal: 1+0+1 = 2</li>
</ul>
<p>Svar: <b>22,97</b></p>`},

 {id:'uppst-sub',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="23" y1="7" x2="27" y2="7" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Subtraktion',icon:'−',c:'#7a4a5c',cl:'#ead7e0',
  lv:[[uppstSub1],[uppstSub2],[uppstSub3]],
  levels:{n:5,names:['En decimal','Blandat','Med växling']},
  theory:`<h3>Subtraktion med uppställning</h3>
<p>Skriv talen under varandra med <b>decimalkommat i linje</b>. Räkna kolumn för kolumn, börja från höger.</p>
${oppstTabell(4253,1876,2,2,2377,'-')}
<h3>Växling</h3>
<p>Om siffran uppe är för liten: <b>växla</b> – låna 10 från nästa kolumn till vänster. Minska den kolumnens siffra med 1.</p>
<ul>
  <li>Hundradel: 3 &minus; 6 &rarr; 3 räcker inte, växlar från tiondel. 13 &minus; 6 = 7</li>
  <li>Tiondel: 5 &minus; 1 (växlat) &minus; 7 &rarr; räcker inte, växlar från ental. 10 + 5 &minus; 1 (växlat) &minus; 7 = 7</li>
  <li>Ental: 2 &minus; 1 (växlat) &minus; 8 &rarr; räcker inte, växlar från tiotal. 10 + 2 &minus; 1 (växlat) &minus; 8 = 3</li>
  <li>Tiotal: 4 &minus; 1 (växlat) &minus; 1 = 2</li>
</ul>
<p>Svar: <b>23,77</b></p>`},

 {id:'uppst-mul',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true">
    <line x1="2" y1="7"  x2="20" y2="7"  stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="13" x2="20" y2="13" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    <line x1="2" y1="19" x2="22" y2="19" stroke="currentColor" stroke-width="1.8"/>
    <line x1="22" y1="5" x2="27" y2="10" stroke="currentColor" stroke-width="2"/>
    <line x1="27" y1="5" x2="22" y2="10" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Uppställning: Multiplikation',icon:'×',c:'#664a7a',cl:'#e3d7ea',
  lv:[[uppstMul1],[uppstMul2],[uppstMul3],[uppstMul4]],
  levels:{n:5,names:['En decimal','En dec., minnessiffra','Två decimaler','Två dec., minnessiffra']},
  theory:`<h3>Multiplikation med uppställning</h3>
<p>Multiplicera varje siffra för sig, börja från höger. Räkna antalet decimaler – svaret får lika många.</p>
${mulTabell(2340,1,3,7020)}
<h3>Minnessiffra</h3>
<p>Om produkten i en kolumn &ge; 10: skriv entalssiffran och för över till nästa kolumn.</p>
<ul>
  <li>Tiondel: 4 &times; 3 = 12 &rarr; skriv 2, för över 1</li>
  <li>Ental: 3 &times; 3 + 1 (minnessiffra) = 10 &rarr; skriv 0, för över 1</li>
  <li>Tiotal: 2 &times; 3 + 1 (minnessiffra) = 7 &rarr; skriv 7</li>
  <li>1 decimal i uppgiften &rarr; 1 decimal i svaret: 70,2</li>
</ul>
<h3>Två decimaler (hundradelar)</h3>
<p>Samma metod – börja från hundradelskolumnen längst till höger.</p>
${mulTabell(234,2,3,702)}
<ul>
  <li>Hundradel: 4 &times; 3 = 12 &rarr; skriv 2, för över 1</li>
  <li>Tiondel: 3 &times; 3 + 1 (minnessiffra) = 10 &rarr; skriv 0, för över 1</li>
  <li>Ental: 2 &times; 3 + 1 (minnessiffra) = 7 &rarr; skriv 7</li>
  <li>2 decimaler i uppgiften &rarr; 2 decimaler i svaret: 7,02</li>
</ul>`},

 {id:'uppst-div',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <path d="M 8 17 L 3 17 L 3 4 L 25 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <line x1="8" y1="10" x2="22" y2="10" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Division: decimaltal',icon:'÷',c:'#4a6b58',cl:'#d7e3dd',
  lv:[[divKort1],[divKort2],[divKort3],[divKort4],[divKort5],[divKort6]],
  levels:{n:5,names:['En decimal','Två decimaler','Tillämpning','Flersiffrig','Svårare','Tre decimaler']},
  theory:`<h3>Division med decimaltal</h3>
<h4>Enkla fall – tänk i tiondelar</h4>
<p><b>2,1 ÷ 3:</b> 2,1 = 21 tiondelar &rarr; 21 ÷ 3 = 7 &rarr; 7 tiondelar = <b>0,7</b></p>
<h4>Enkla fall – tänk i hundradelar</h4>
<p><b>0,15 ÷ 5:</b> 0,15 = 15 hundradelar &rarr; 15 ÷ 5 = 3 &rarr; 3 hundradelar = <b>0,03</b></p>
<h4>Flersiffrig täljare – kort division</h4>
<p>Dividera siffra för siffra och för resten vidare:</p>
<p><b>41,4 ÷ 3</b></p>
<ul>
  <li>Hur många gånger får 3 plats i 4? → 1, minnessiffra 1</li>
  <li>Minnessiffran 1 framför 1: 11. Hur många gånger får 3 plats i 11? → 3, minnessiffra 2</li>
  <li>Decimal. Minnessiffran 2 framför 4: 24. Hur många gånger får 3 plats i 24? → 8</li>
</ul>
<p>Svar: <b>13,8</b></p>
<p><b>7,4 ÷ 4</b> (extra decimal i svaret – lägg till en nolla)</p>
<ul>
  <li>Hur många gånger får 4 plats i 7? → 1, minnessiffra 3</li>
  <li>Decimal. Minnessiffran 3 framför 4: 34. Hur många gånger får 4 plats i 34? → 8, minnessiffra 2</li>
  <li>Minnessiffran 2 framför 0: 20. Hur många gånger får 4 plats i 20? → 5</li>
</ul>
<p>Svar: <b>1,85</b></p>
<h4>Tre decimaler i svaret</h4>
<p><b>2,43 ÷ 5</b> (lägg till ytterligare en nolla och fortsätt dividera)</p>
<ul>
  <li>Hur många gånger får 5 plats i 2? → 0, minnessiffra 2</li>
  <li>Decimal. Minnessiffran 2 framför 4: 24. Hur många gånger får 5 plats i 24? → 4, minnessiffra 4</li>
  <li>Minnessiffran 4 framför 3: 43. Hur många gånger får 5 plats i 43? → 8, minnessiffra 3</li>
  <li>Minnessiffran 3 framför 0: 30. Hur många gånger får 5 plats i 30? → 6</li>
</ul>
<p>Svar: <b>0,486</b></p>`},

 {id:'mul10',
  art:`<svg viewBox="0 0 28 16" aria-hidden="true">
    <circle cx="6"  cy="8" r="3"   fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="20" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="10" y1="8" x2="14" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="13" y1="6" x2="15" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="13" y1="10" x2="15" y2="8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Multiplikation med 10, 100 och 1 000',icon:'×10',c:'#8a5c4a',cl:'#ebddd7',
  lv:[[mul10_1],[mul10_2],[mul10_3]],
  levels:{n:5,names:['× 10','× 100','× 1 000']},
  theory:`<h3>Multiplicera med 10, 100 och 1 000</h3>
<p>När du multiplicerar med 10 blir varje siffra <b>10 gånger större</b>. I positionssystemet hoppar varje siffra ett steg åt vänster.</p>
<table style="border-collapse:collapse;margin:10px 0;font-size:0.9em;"><thead><tr>
  <th style="text-align:left;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;min-width:7em"></th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tusentals</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">hundratal</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tiotal</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">ental</th>
  <th style="text-align:center;padding:3px 2px;background:#f5f5f5;border:0;color:#ccc;"></th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tiondelar</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">hundradelar</th>
</tr></thead><tbody>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">2,34</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">2</td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">3</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">4</td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">× 10 = 23,4</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">× 100 = 234</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">× 1 000 = 2 340</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>0</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
</tbody></table>
<p>× 10 → <b>ett</b> steg åt vänster &nbsp;|&nbsp; × 100 → <b>två</b> steg &nbsp;|&nbsp; × 1 000 → <b>tre</b> steg</p>`},

 {id:'div10',
  art:`<svg viewBox="0 0 28 16" aria-hidden="true">
    <circle cx="8"  cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="22" cy="8" r="3"   fill="none" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="8" x2="18" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="6" x2="13" y2="8" stroke="currentColor" stroke-width="1.5"/>
    <line x1="14" y1="10" x2="13" y2="8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  name:'Division med 10, 100 och 1 000',icon:'÷10',c:'#5c6b4a',cl:'#dde3d7',
  lv:[[div10_1],[div10_2],[div10_3]],
  levels:{n:5,names:['÷ 10','÷ 100','÷ 1 000']},
  theory:`<h3>Dividera med 10, 100 och 1 000</h3>
<p>När du dividerar med 10 blir varje siffra <b>10 gånger mindre</b>. I positionssystemet hoppar varje siffra ett steg åt höger.</p>
<table style="border-collapse:collapse;margin:10px 0;font-size:0.9em;"><thead><tr>
  <th style="text-align:left;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;min-width:8em"></th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tusentals</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">hundratal</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tiotal</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">ental</th>
  <th style="text-align:center;padding:3px 2px;background:#f5f5f5;border:0;color:#ccc;"></th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">tiondelar</th>
  <th style="text-align:center;padding:3px 8px;border:1px solid #bbb;background:#f5f5f5;">hundradelar</th>
</tr></thead><tbody>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">2 340</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">2</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">3</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">4</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;">0</td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">÷ 10 = 234</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">÷ 100 = 23,4</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
</tr>
<tr>
  <td style="text-align:left;padding:3px 8px;border:1px solid #bbb;color:#666;font-size:0.85em;">÷ 1 000 = 2,34</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>2</b></td>
  <td style="text-align:center;padding:3px 2px;border:0;color:#999;">,</td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>3</b></td>
  <td style="text-align:center;padding:3px 8px;border:1px solid #bbb;"><b>4</b></td>
</tr>
</tbody></table>
<p>÷ 10 → <b>ett</b> steg åt höger &nbsp;|&nbsp; ÷ 100 → <b>två</b> steg &nbsp;|&nbsp; ÷ 1 000 → <b>tre</b> steg</p>`},

 {id:'huvud',
  art:`<svg viewBox="0 0 28 20" aria-hidden="true">
    <line x1="2"  y1="10" x2="12" y2="10" stroke="currentColor" stroke-width="2"/>
    <line x1="7"  y1="5"  x2="7"  y2="15" stroke="currentColor" stroke-width="2"/>
    <line x1="17" y1="5"  x2="22" y2="15" stroke="currentColor" stroke-width="2"/>
    <line x1="22" y1="5"  x2="17" y2="15" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  name:'Huvudräkning med decimaltal',icon:'0,2×',c:'#664a7a',cl:'#e3d7ea',
  lv:[[huvud1],[huvud2],[huvud3]],
  levels:{n:5,names:['Addition och subtraktion','Multiplikation','Alla räknesätt']},
  theory:`<h3>Huvudräkning med decimaltal</h3>
<p>Tricket är att <b>tänka i tiondelar</b> – då räknar du med hela tal!</p>
<div class="ex"><b>Addition och subtraktion</b><br>
1,2 + 0,5 → tiondelar: 2 + 5 = 7, ental: 1 + 0 = 1 → <b>1,7</b><br>
2 − 0,3 → 20 tiondelar − 3 tiondelar = 17 tiondelar = <b>1,7</b>
</div>
<div class="ex"><b>Multiplikation</b><br>
0,4 × 2 → 4 tiondelar × 2 = 8 tiondelar = <b>0,8</b><br>
1,2 × 3 → 12 tiondelar × 3 = 36 tiondelar = <b>3,6</b>
</div>
<div class="ex"><b>Division</b><br>
0,8 ÷ 2 → 8 tiondelar ÷ 2 = 4 tiondelar = <b>0,4</b><br>
1,2 ÷ 4 → 12 tiondelar ÷ 4 = 3 tiondelar = <b>0,3</b>
</div>`},

];

registerChapter({id:'taluppfattning',topics:TOPICS});
})();
