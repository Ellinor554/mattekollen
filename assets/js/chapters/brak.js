/* =====================================================================
   Kapitel: Bråk, decimaltal och procent
   ===================================================================== */
(()=>{

/* ---------- Hjälpfunktioner ---------- */
function gcd(a,b){return b===0?a:gcd(b,a%b);}
function lcm(a,b){return a*b/gcd(a,b);}

function fracCircleSVG(denom,numer,color){
  color=color||'#45765c';const r=44,cx=48,cy=48,W=96;
  let g=`<svg class="fc" viewBox="0 0 ${W} ${W}" width="80" height="80" role="img" aria-label="${numer}/${denom}">`;
  if(denom===1){g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${numer>=1?color:'#f5f0e8'}" stroke="#aaa" stroke-width="1.5"/>`;
  }else{for(let i=0;i<denom;i++){const a1=(i/denom)*2*Math.PI-Math.PI/2,a2=((i+1)/denom)*2*Math.PI-Math.PI/2;
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1),x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
    const large=(1/denom)>0.5?1:0;
    g+=`<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${i<numer?color:'#f5f0e8'}" stroke="#fff" stroke-width="1.5"/>`;
  }g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#aaa" stroke-width="1.5"/>`;}
  return g+'</svg>';}

function fracCircleRow(denom,numer,color){
  const w=Math.floor(numer/denom),rem=numer%denom,svgs=[];
  for(let i=0;i<w;i++)svgs.push(fracCircleSVG(denom,denom,color));
  if(rem>0||w===0)svgs.push(fracCircleSVG(denom,rem,color));
  return `<div class="vis" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0">${svgs.join('')}</div>`;}

function hundredSquareSVG(pct){
  const s=13,cols=10,rows=10,pad=2,W=cols*s+pad*2;
  let g=`<svg class="hsq" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="${pct} procent">`;
  for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){
    const n=r*cols+c;
    g+=`<rect x="${pad+c*s}" y="${pad+r*s}" width="${s-1}" height="${s-1}" fill="${n<pct?'#45765c':'#f5f0e8'}" stroke="#aaa" stroke-width="0.5"/>`;
  }}return g+'</svg>';}

function barSegSVG(nSeg,mFilled,color){
  const W=120,H=30,pad=2,gap=2;
  const segW=(W-2*pad-(nSeg-1)*gap)/nSeg;
  let g=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${mFilled} av ${nSeg} delar färgade">`;
  for(let i=0;i<nSeg;i++){const x=pad+i*(segW+gap);const rx=Math.min(3,segW/3);
    g+=`<rect x="${x.toFixed(1)}" y="${pad}" width="${segW.toFixed(1)}" height="${H-2*pad}" rx="${rx.toFixed(1)}" fill="${i<mFilled?color:'none'}" stroke="${color}" stroke-width="1.2"/>`;}
  return g+'</svg>';}

function marbleRowSVG(red,blue){
  const r=9,gap=5,pad=4,tot=red+blue;
  const W=tot*(2*r+gap)-gap+2*pad,H=2*r+2*pad;
  let g=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${red} röda och ${blue} blå kulor">`;
  for(let i=0;i<tot;i++){const cx=pad+r+i*(2*r+gap),cy=pad+r;
    g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i<red?'#9a4f3d':'#5b7fa6'}"/>`;}
  return g+'</svg>';}

/* =====================================================================
   Uppgiftsgeneratorer
   ===================================================================== */

/* ---------- 1. Grunderna i bråk ---------- */
function grundLasCircle(){
  const dens=[2,3,4,5,6,8],d=pick(dens),n=R(1,d-1);
  const circLabels=`<div class="vis" style="display:flex;gap:16px;align-items:center;margin:8px 0">${fracCircleSVG(d,n)}<div><div>Nämnare = <b>${d}</b> (totalt antal delar)</div><div style="margin-top:6px">Täljare = <b>${n}</b> (färgade delar)</div></div></div>`;
  return{q:`Vad är bråket som är färgat? Skriv t.ex. 2/5.<div class="vis" style="margin:12px 0">${fracCircleSVG(d,n)}</div>`,
    type:'expr',ans:`${n}/${d}`,show:M(frac(n,d)),
    steps:[`Cirkeln är delad i ${d} lika delar. Det är <b>nämnaren</b>: ${d}. ${n} delar är färgade – det är <b>täljaren</b>: ${n}.${circLabels}`,
      `Bråket: ${M(frac(n,d))}.`],
    final:`Svar: ${M(frac(n,d))}`};}

function grundTaljarenNamnaren(){
  const dens=[2,3,4,5,6],d=pick(dens),n=R(1,d);
  const ask=pick(['taljare','namnare']);
  const circ=`<div class="vis" style="margin:8px 0">${fracCircleSVG(d,n)}</div><div class="vis-cap">Cirkeln är delad i ${d} delar – ${n} är färgade.</div>`;
  if(ask==='taljare'){
    return{q:`Cirkeln är delad i ${d} delar. Hur många delar är färgade?<div class="vis" style="margin:10px 0">${fracCircleSVG(d,n)}</div>`,
      type:'num',ans:n,
      steps:[`Räkna de färgade delarna: ${n} stycken. Det är täljaren.${circ}`],
      final:`Svar: ${n}`};}
  return{q:`${M(frac(n,d))} av en cirkel är färgad. Cirkeln är delad i lika delar. Hur många delar är det totalt?`,
    type:'num',ans:d,
    steps:[`Nämnaren i ${M(frac(n,d))} är ${d}. Det anger antalet delar totalt.${circ}`],
    final:`Svar: ${d}`};}

function grundDelAvAntalEnkel(){
  const fracs=[[1,2],[1,3],[1,4],[2,3],[3,4],[1,5]];
  const [n,d]=pick(fracs);const mult=pick([2,3,4,5,6,8,10]);const total=d*mult;const ans=n*mult;
  const names=['Sara','Omar','Lea','Elias','Nora','Liam','Maja'];const nm=pick(names);
  const items=pick(['äpplen','karameller','stjärnor','kulor','böcker']);
  const circ=`<div class="vis" style="display:flex;gap:16px;align-items:center;margin:8px 0">${fracCircleSVG(d,n)}<div><div>${M(frac(n,d))}: ta ${n} av ${d} lika delar.</div></div></div>`;
  return{q:`${nm} har ${total} ${items}. ${nm} ger bort ${M(frac(n,d))} av dem. Hur många ${items} är det?`,
    type:'num',ans,
    steps:[`${M(frac(n,d))} av ${total}: dela i ${d} lika delar, sedan ta ${n} av dem.${circ}`,
      `${total} ÷ ${d} = ${mult} (en del).`,
      `${n} delar: ${n} × ${mult} = ${ans}.`],
    final:`Svar: ${ans} ${items}`};}

/* ---------- 2. Storleksjämföra bråk ---------- */
function compareSamNamnare(){
  const dens=[3,4,5,6,8,10],d=pick(dens);
  let a,b;do{a=R(1,d);b=R(1,d);}while(a===b);
  const sym=a>b?'>':'<';
  const circVis=`<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(d,a,'#45765c')}<span style="font-size:1.5em;font-weight:bold">${sym}</span>${fracCircleSVG(d,b,'#9a4f3d')}</div><div class="vis-cap">${a} färgade delar ${sym} ${b} färgade delar – nämnaren (${d}) är samma.</div>`;
  return{q:`Vilket tecken passar? Skriv <b>&gt;</b>, <b>&lt;</b> eller <b>=</b>.<div style="font-size:1.3em;margin:12px 0">${M(frac(a,d)+' ? '+frac(b,d))}</div><div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(d,a,'#45765c')}<span style="font-size:1.2em">?</span>${fracCircleSVG(d,b,'#9a4f3d')}</div>`,
    type:'text',ans:[sym],show:sym,
    steps:[`Nämnarna är lika (${d}), jämför bara täljarna: ${a} ${sym} ${b}.${circVis}`,
      `Alltså ${M(frac(a,d)+' '+sym+' '+frac(b,d))}.`],
    final:`Svar: ${sym}`};}

function compareOlikaNamnare(){
  const pairs=[[1,2,1,3],[1,3,1,4],[1,2,3,4],[2,3,3,4],[1,4,1,5],[2,5,1,3],[3,5,1,2],[1,3,2,5]];
  const [a,b,c,d]=pick(pairs);
  const sym=(a/b)>(c/d)?'>':(a/b)<(c/d)?'<':'=';
  const mg=lcm(b,d),f1=mg/b,f2=mg/d,a2=a*f1,c2=c*f2;
  const extCirc=mg<=12?`<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(mg,a2,'#45765c')}<span>${M(frac(a2,mg))}</span><span style="font-size:1.5em;font-weight:bold">${sym}</span>${fracCircleSVG(mg,c2,'#9a4f3d')}<span>${M(frac(c2,mg))}</span></div><div class="vis-cap">Nu är nämnarna lika – jämför bara de färgade delarna.</div>`:'';
  return{q:`Vilket tecken passar? Skriv <b>&gt;</b>, <b>&lt;</b> eller <b>=</b>.<div style="font-size:1.3em;margin:12px 0">${M(frac(a,b)+' ? '+frac(c,d))}</div><div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(b,a,'#45765c')}<span style="font-size:1.2em">?</span>${fracCircleSVG(d,c,'#9a4f3d')}</div>`,
    type:'text',ans:[sym],show:sym,
    steps:[`Olika nämnare (${b} och ${d}) – vi behöver gemensam nämnare. MGN = ${mg}.`,
      `Förläng: ${M(frac(a,b)+' = '+frac(a2,mg))} och ${M(frac(c,d)+' = '+frac(c2,mg))}.${extCirc}`,
      `Jämför täljarna: ${a2} ${sym} ${c2}. Alltså ${M(frac(a,b)+' '+sym+' '+frac(c,d))}.`],
    final:`Svar: ${sym}`};}

/* ---------- 3. Förlänga bråk ---------- */
function forlanga(lvl){
  const dens=[2,3,4,5];const d=pick(dens),n=R(1,d-1);
  const factor=lvl<=1?R(2,3):lvl===2?R(3,6):R(2,8);
  const nd=d*factor,nn=n*factor;
  const circVis=nd<=12?`<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(d,n,'#45765c')}<span style="font-size:1.3em">=</span>${fracCircleSVG(nd,nn,'#45765c')}</div><div class="vis-cap">${M(frac(n,d))} och ${M(frac(nn,nd))} – samma andel är färgad, bråken är lika värda.</div>`:'';
  return{q:`Förläng bråket med ${factor}: &nbsp;${M(frac(n,d)+' = '+frac('?',nd))} &nbsp;Vad ska stå istället för ?`,
    type:'num',ans:nn,
    steps:[`Att förlänga: multiplicera täljare <b>och</b> nämnare med samma tal (${factor}).`,
      `Nämnaren: ${d} × ${factor} = ${nd}. ✓`,
      `Täljaren: ${n} × ${factor} = ${nn}.${circVis}`],
    final:`Svar: ${nn}`};}

/* ---------- 4. Förkorta bråk ---------- */
function forkorta(lvl){
  const dens=[2,3,4,5,6];const d=pick(dens);
  const factor=lvl<=1?pick([2,3]):lvl===2?pick([3,4,5]):pick([2,3,4,5]);
  const bigD=d*factor,bigN=R(1,d-1)*factor,n=bigN/factor;
  const circVis=bigD<=12?`<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(bigD,bigN,'#45765c')}<span style="font-size:1.3em">=</span>${fracCircleSVG(d,n,'#45765c')}</div><div class="vis-cap">${M(frac(bigN,bigD))} och ${M(frac(n,d))} – samma andel är färgad, bråken är lika värda.</div>`:'';
  return{q:`Förkorta bråket: &nbsp;${M(frac(bigN,bigD))} &nbsp;Skriv svaret t.ex. 1/3.`,
    type:'expr',ans:`${n}/${d}`,show:M(frac(n,d)),
    steps:[`Att förkorta: dela täljare <b>och</b> nämnare med samma tal.`,
      `${bigN} och ${bigD} är båda delbara med ${factor}.`,
      `${bigN} ÷ ${factor} = ${n}, &nbsp;${bigD} ÷ ${factor} = ${d}.`,
      `Förkortningen ger ${M(frac(n,d))}.${circVis}`],
    final:`Svar: ${M(frac(n,d))}`};}

/* ---------- 5. Addition och subtraktion med bråk ---------- */
function addSubSam(){
  const dens=[3,4,5,6,8,10],d=pick(dens);
  const a=R(1,d-1),b=R(1,d-1),isAdd=Math.random()<0.5;
  if(isAdd){
    const s=a+b,g2=gcd(s,d),rn=s/g2,rd=d/g2;
    const step3=rn!==s?`Förkorta om möjligt: ${M(frac(s,d)+' = '+frac(rn,rd))}.`:`Svaret är redan i enklaste form.`;
    const circVis=d<=6&&s<=d?`<div class="vis" style="display:flex;gap:10px;align-items:center;margin:8px 0">${fracCircleSVG(d,a,'#45765c')}<span style="font-size:1.2em">+</span>${fracCircleSVG(d,b,'#9a4f3d')}<span style="font-size:1.2em">=</span>${fracCircleSVG(d,s,'#6b4f41')}</div><div class="vis-cap">${a} + ${b} = ${s} delar av ${d}.</div>`:'';
    return{q:`Beräkna: ${M(frac(a,d)+' + '+frac(b,d)+' =')} Skriv t.ex. 1/3.`,
      type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
      steps:[`Samma nämnare – addera täljarna: ${a} + ${b} = ${s}.${circVis}`,step3],
      final:`Svar: ${M(frac(rn,rd))}`};}
  const big=Math.max(a,b),small=Math.min(a,b),diff=big-small;
  if(diff===0){return addSubSam();}
  const g2=gcd(diff,d),rn=diff/g2,rd=d/g2;
  const step3=rn!==diff?`Förkorta: ${M(frac(diff,d)+' = '+frac(rn,rd))}.`:`Svaret är redan i enklaste form.`;
  const circVis=d<=6?`<div class="vis" style="display:flex;gap:10px;align-items:center;margin:8px 0">${fracCircleSVG(d,big,'#45765c')}<span style="font-size:1.2em">−</span>${fracCircleSVG(d,small,'#9a4f3d')}<span style="font-size:1.2em">=</span>${fracCircleSVG(d,diff,'#6b4f41')}</div><div class="vis-cap">${big} − ${small} = ${diff} delar av ${d}.</div>`:'';
  return{q:`Beräkna: ${M(frac(big,d)+' − '+frac(small,d)+' =')} Skriv t.ex. 1/4.`,
    type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
    steps:[`Samma nämnare – subtrahera täljarna: ${big} − ${small} = ${diff}.${circVis}`,step3],
    final:`Svar: ${M(frac(rn,rd))}`};}

function addSubOlika(){
  const pairs=[[2,3],[2,4],[3,4],[2,5],[3,6],[4,6]];
  const [d1,d2]=pick(pairs);const n1=R(1,d1-1),n2=R(1,d2-1);
  const isAdd=Math.random()<0.5;const mg=lcm(d1,d2),f1=mg/d1,f2=mg/d2;
  const sumNum=isAdd?n1*f1+n2*f2:Math.max(n1*f1,n2*f2)-Math.min(n1*f1,n2*f2);
  if(sumNum===0){return addSubOlika();}
  const g2=gcd(sumNum,mg),rn=sumNum/g2,rd=mg/g2;
  const [bigN,bigD,smN,smD]=n1*f1>=n2*f2?[n1,d1,n2,d2]:[n2,d2,n1,d1];
  const op=isAdd?'+':'−';const fq=isAdd?`${frac(n1,d1)} + ${frac(n2,d2)}`:`${frac(bigN,bigD)} − ${frac(smN,smD)}`;
  const e1=isAdd?n1*f1:n1*f1>=n2*f2?n1*f1:n2*f2,e2=isAdd?n2*f2:Math.min(n1*f1,n2*f2);
  const extCirc=mg<=10?`<div class="vis" style="display:flex;gap:10px;align-items:center;margin:8px 0">${fracCircleSVG(mg,n1*f1,'#45765c')}<span style="font-size:1.2em">${op}</span>${fracCircleSVG(mg,n2*f2,'#9a4f3d')}</div><div class="vis-cap">Nu har båda ${mg} delar – täljarna kan ${isAdd?'adderas':'subtraheras'}.</div>`:'';
  const resCirc=mg<=10&&sumNum<=mg?`<div class="vis" style="display:flex;gap:10px;align-items:center;margin:8px 0">${fracCircleSVG(mg,e1,'#45765c')}<span style="font-size:1.2em">${op}</span>${fracCircleSVG(mg,e2,'#9a4f3d')}<span style="font-size:1.2em">=</span>${fracCircleSVG(mg,sumNum,'#6b4f41')}</div>`:'';
  return{q:`Beräkna: ${M(fq+' =')} Skriv t.ex. 1/3.`,
    type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
    steps:[`Olika nämnare (${d1} och ${d2}). MGN = ${mg}.`,
      `Förläng: ${M(frac(n1,d1)+'='+frac(n1*f1,mg))} och ${M(frac(n2,d2)+'='+frac(n2*f2,mg))}.${extCirc}`,
      `${isAdd?'Addera':'Subtrahera'}: ${M(frac(e1,mg)+' '+op+' '+frac(e2,mg)+' = '+frac(sumNum,mg))}.${resCirc}`,
      rn!==sumNum?`Förkorta: ${M(frac(sumNum,mg)+' = '+frac(rn,rd))}.`:``
    ].filter(s=>s),final:`Svar: ${M(frac(rn,rd))}`};}

/* ---------- 6. Bråkform och blandad form ---------- */
function oaktaTillBlandat(){
  const dens=[3,4,5,6,8];const d=pick(dens),n=d+R(1,d*3);
  const whole=Math.floor(n/d),rem=n%d;
  const disp=rem===0?M(`${whole}`):M(`${whole}${frac(rem,d)}`);
  const ansExpr=rem===0?String(whole):`${whole}+${rem}/${d}`;
  const circRow=fracCircleRow(d,n,'#45765c');
  const splitCap=rem===0?`<div class="vis-cap">${whole} hela cirklar = ${whole}.</div>`:`<div class="vis-cap">${whole} hela cirklar + ${rem} delar av ${d} = ${M(`${whole}${frac(rem,d)}`)}.</div>`;
  return{q:`Skriv ${M(frac(n,d))} som blandad form. Skriv t.ex. 2+1/3.${circRow}`,
    type:'expr',ans:ansExpr,show:disp,
    steps:[`Dela täljaren med nämnaren: ${n} ÷ ${d} = ${whole} rest ${rem}.`,
      rem===0?`Jämnt delbart – svaret är ${whole}.`:`Heltalet är ${whole} (hela cirklar). Resten ${rem} är ny täljare med nämnaren ${d}.${circRow}${splitCap}`,
      rem===0?'':`Blandad form: ${M(`${whole}${frac(rem,d)}`)}.`].filter(s=>s),
    final:`Svar: ${disp}`};}

function blandat(){
  const dens=[3,4,5,6,8];const d=pick(dens),whole=R(1,4),rem=R(1,d-1);
  const n=whole*d+rem;
  const circRow=fracCircleRow(d,n,'#45765c');
  return{q:`Skriv ${M(`${whole}${frac(rem,d)}`)} som bråkform. Skriv t.ex. 7/4.${circRow}`,
    type:'expr',ans:`${n}/${d}`,show:M(frac(n,d)),
    steps:[`Multiplicera heltalet med nämnaren: ${whole} × ${d} = ${whole*d}.<div class="vis-cap">${whole} hela cirklar × ${d} delar per cirkel = ${whole*d} delar.</div>`,
      `Lägg till de kvarvarande delarna: ${whole*d} + ${rem} = ${n}.`,
      `Nämnaren är kvar: ${M(frac(n,d))}.${circRow}<div class="vis-cap">Totalt ${n} delar av storlek ${M(frac(1,d))} = ${M(frac(n,d))}.</div>`],
    final:`Svar: ${M(frac(n,d))}`};}

/* ---------- 7. Bråkform och decimalform ---------- */
const DEC_TABLE=[[1,2,0.5],[1,4,0.25],[3,4,0.75],[1,5,0.2],[2,5,0.4],[3,5,0.6],[4,5,0.8],
  [1,10,0.1],[3,10,0.3],[7,10,0.7],[9,10,0.9],[1,20,0.05],[1,25,0.04],[2,25,0.08]];

function brakTillDec(){
  const [n,d,dec]=pick(DEC_TABLE);
  return{q:`Skriv ${M(frac(n,d))} som decimaltal.`,
    type:'num',ans:dec,
    steps:[`${M(frac(n,d))} betyder ${n} delat med ${d}.`,`${n} ÷ ${d} = ${fmt(dec)}.`],
    final:`Svar: ${fmt(dec)}`};}

function decTillBrak(){
  const [n,d,dec]=pick(DEC_TABLE);
  return{q:`Skriv decimaltalet ${M(fmt(dec))} som bråk. Skriv t.ex. 3/5.`,
    type:'expr',ans:`${n}/${d}`,show:M(frac(n,d)),
    steps:[`Decimaltalet ${fmt(dec)}: läs av platsvärdet.`,`${fmt(dec)} = ${M(frac(n,d))}.`],
    final:`Svar: ${M(frac(n,d))}`};}

/* ---------- 8. Procent ---------- */
function procentFranRutnat(){
  const pct=pick([10,20,25,30,40,50,60,70,75,80,90,5,15]);
  return{q:`Hur många procent är färgade? (100 rutor totalt)<div class="vis" style="margin:12px 0">${hundredSquareSVG(pct)}</div>`,
    type:'num',ans:pct,
    steps:[`Rutnätet har 100 rutor. Procent = "per hundra".`,`Räkna de färgade rutorna: ${pct} stycken.`,`Det är ${pct}%.`],
    final:`Svar: ${pct}%`};}

function procentFranCirkel(){
  const combos=[[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[3,5,60],[4,5,80],[1,10,10],[3,10,30],[7,10,70]];
  const [n,d,pct]=pick(combos);
  return{q:`Hur många procent är färgat?<div class="vis" style="margin:12px 0">${fracCircleSVG(d,n,C1)}</div>`,
    type:'num',ans:pct,
    steps:[`Cirkeln är delad i ${d} lika delar och ${n} av dem är färgade – det är ${M(frac(n,d))}.`,
      `${M(frac(n,d))} × 100 = ${pct}%.`],
    final:`Svar: ${pct}%`};}

function procentFranStapel(){
  const combos=[[2,1,50],[4,1,25],[4,3,75],[5,1,20],[5,2,40],[5,3,60],[5,4,80],[10,1,10],[10,3,30],[10,7,70]];
  const [d,n,pct]=pick(combos);
  const bar=barSegSVG(d,n,C1);
  return{q:`Hur många procent är färgat?<div class="vis" style="margin:12px 0">${bar}</div>`,
    type:'num',ans:pct,
    steps:[`Stapeln är delad i ${d} lika delar och ${n} av dem är färgade – det är ${M(frac(n,d))}.`,
      `${M(frac(n,d))} × 100 = ${pct}%.`],
    final:`Svar: ${pct}%`};}

function procentOmvandla(){
  const combos=[[10,1,10],[20,1,5],[25,1,4],[50,1,2],[75,3,4],[30,3,10],[40,2,5],[60,3,5],[80,4,5],[5,1,20]];
  const [pct,rn,rd]=pick(combos);const ask=pick(['frac','dec']);
  if(ask==='frac'){return{q:`Skriv ${pct}% som bråk. Skriv t.ex. 1/4.`,
    type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
    steps:[`Procent = "per hundra": ${pct}% = ${M(frac(pct,100))}.`,
      `Förkorta med ${gcd(pct,100)}: ${M(frac(pct,100)+' = '+frac(rn,rd))}.`],
    final:`Svar: ${M(frac(rn,rd))}`};}
  const dec=pct/100;
  return{q:`Skriv ${pct}% som decimaltal.`,
    type:'num',ans:dec,
    steps:[`Procent = "per hundra": ${pct}% = ${M(frac(pct,100))}.`,`${M(frac(pct,100))} = ${fmt(dec)}.`],
    final:`Svar: ${fmt(dec)}`};}

/* ---------- 9. Samband bråk, decimal, procent ---------- */
const SAMBAND=[
  {frac:[1,2],dec:0.5,pct:50},{frac:[1,4],dec:0.25,pct:25},{frac:[3,4],dec:0.75,pct:75},
  {frac:[1,5],dec:0.2,pct:20},{frac:[2,5],dec:0.4,pct:40},{frac:[3,5],dec:0.6,pct:60},
  {frac:[4,5],dec:0.8,pct:80},{frac:[1,10],dec:0.1,pct:10},{frac:[3,10],dec:0.3,pct:30},
  {frac:[7,10],dec:0.7,pct:70},{frac:[1,100],dec:0.01,pct:1},{frac:[1,20],dec:0.05,pct:5}];

function sambandTask(){
  const d=pick(SAMBAND);
  const kind=pick(['pct2dec','pct2frac','dec2pct','dec2frac','frac2pct','frac2dec']);
  if(kind==='pct2dec')return{q:`${d.pct}% = ? Skriv som decimaltal.`,type:'num',ans:d.dec,
    steps:[`${d.pct}% = ${M(frac(d.pct,100))} = ${fmt(d.dec)}.`],final:`Svar: ${fmt(d.dec)}`};
  if(kind==='pct2frac')return{q:`${d.pct}% = ? Skriv som bråk, t.ex. 1/4.`,type:'expr',ans:`${d.frac[0]}/${d.frac[1]}`,show:M(frac(...d.frac)),
    steps:[`${d.pct}% = ${M(frac(d.pct,100))}. Förkorta: ${M(frac(...d.frac))}.`],final:`Svar: ${M(frac(...d.frac))}`};
  if(kind==='dec2pct')return{q:`${fmt(d.dec)} = ? Skriv som procent.`,type:'num',ans:d.pct,
    steps:[`Multiplicera med 100: ${fmt(d.dec)} × 100 = ${d.pct}.`],final:`Svar: ${d.pct}%`};
  if(kind==='dec2frac')return{q:`${fmt(d.dec)} = ? Skriv som bråk, t.ex. 3/5.`,type:'expr',ans:`${d.frac[0]}/${d.frac[1]}`,show:M(frac(...d.frac)),
    steps:[`${fmt(d.dec)} = ${M(frac(d.pct,100))}. Förkorta: ${M(frac(...d.frac))}.`],final:`Svar: ${M(frac(...d.frac))}`};
  if(kind==='frac2pct')return{q:`${M(frac(...d.frac))} = ? Skriv som procent.`,type:'num',ans:d.pct,
    steps:[`${M(frac(...d.frac))} = ${fmt(d.dec)}. Multiplicera med 100: ${d.pct}%.`],final:`Svar: ${d.pct}%`};
  return{q:`${M(frac(...d.frac))} = ? Skriv som decimaltal.`,type:'num',ans:d.dec,
    steps:[`${M(frac(...d.frac))}: ${d.frac[0]} ÷ ${d.frac[1]} = ${fmt(d.dec)}.`],final:`Svar: ${fmt(d.dec)}`};}

/* ---------- 10. Beräkna del av antal ---------- */
function delAvAntal(){
  const fracs=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,3],[2,3],[1,10],[3,10]];
  const [n,d]=pick(fracs);const mult=pick([4,5,6,8,10,12,20,25]);const total=d*mult;const ans=n*mult;
  const ctxs=[
    (a)=>`Hur mycket är ${M(frac(n,d))} av ${total} kr?`,
    (a)=>`${pick(['Sara','Leo','Mia'])} har ${total} kr och spenderar ${M(frac(n,d))} av dem. Hur många kr är det?`,
    (a)=>`${M(frac(n,d))} av ${total} äpplen är röda. Hur många röda äpplen är det?`];
  return{q:pick(ctxs)(ans),type:'num',ans,
    steps:[`${M(frac(n,d))} av ${total}: dela i ${d} lika delar, sedan ta ${n} av dem.`,
      `${total} ÷ ${d} = ${mult} (en del).`,`${n} delar: ${n} × ${mult} = ${ans}.`],
    final:`Svar: ${ans}`};}

function procentAvAntal(){
  const combos=[[10,100],[10,200],[10,500],[20,100],[20,500],[25,200],[25,100],[50,100],
    [50,200],[30,100],[40,100],[75,100],[10,60],[10,40],[20,60],[25,80],[50,80],[5,100],[5,200]];
  const [pct,total]=pick(combos);const ans=total*pct/100;
  return{q:`Beräkna ${pct}% av ${total}.`,type:'num',ans,
    steps:[`${pct}% av ${total} = ${M(frac(pct,100)+' · '+total)}.`,
      `${total} ÷ 100 = ${total/100} (en procent).`,`${pct} × ${total/100} = ${ans}.`],
    final:`Svar: ${ans}`};}

/* ---------- 11. Sannolikhet ---------- */
function sannolEnkel(){
  const scenarios=[
    ()=>{const target=R(1,6);return{q:`Du kastar en vanlig tärning (siffror 1–6). Vad är sannolikheten att få ${target}? Skriv t.ex. 1/6.<div class="vis" style="margin:12px 0">${barSegSVG(6,1,C1)}<p class="vis-cap">1 av 6 möjliga sidor</p></div>`,fav:1,tot:6};},
    ()=>{const red=R(1,4),blue=R(1,4),tot=red+blue;const color=Math.random()<0.5?'röd':'blå';return{q:`I en påse finns ${red} röda och ${blue} blå kulor. Vad är sannolikheten att plocka upp en ${color} kula? Skriv t.ex. 2/5.<div class="vis" style="margin:12px 0">${marbleRowSVG(red,blue)}<p class="vis-cap">${red} röda + ${blue} blå = ${tot} kulor totalt</p></div>`,fav:color==='röd'?red:blue,tot};},
    ()=>{const d=pick([4,5,6,8,10]),win=R(1,d-1);return{q:`En snurra är delad i ${d} lika delar. ${win} av delarna är gröna. Vad är sannolikheten att snurran stannar på grönt? Skriv t.ex. 1/4.<div class="vis" style="margin:12px 0">${fracCircleSVG(d,win,C1)}<p class="vis-cap">${win} av ${d} delar är gröna</p></div>`,fav:win,tot:d};}];
  const {q,fav,tot}=pick(scenarios)();const g2=gcd(fav,tot),rn=fav/g2,rd=tot/g2;
  return{q,type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
    steps:[`Räkna hur många sätt det kan hända: <b>${fav}</b>.`,
      `Räkna hur många möjliga utfall det finns totalt: <b>${tot}</b>.`,
      `Sannolikhet = ${fav} av ${tot} = ${M(frac(fav,tot)+(rn!==fav?' = '+frac(rn,rd):''))}.`],
    final:`Svar: ${M(frac(rn,rd))}`};}

function sannolKomplement(){
  const d=pick([4,5,6,8,10]),win=R(1,d-1),lose=d-win;
  const g2=gcd(lose,d),rn=lose/g2,rd=d/g2;
  const gw=gcd(win,d),wn=win/gw,wd=d/gw;
  return{q:`En snurra har ${d} lika delar. ${win} delar är röda. Vad är sannolikheten att <b>inte</b> landa på rött? Skriv t.ex. 2/3.<div class="vis" style="margin:12px 0">${fracCircleSVG(d,win,C2)}<p class="vis-cap">${win} röda av ${d} delar</p></div>`,
    type:'expr',ans:`${rn}/${rd}`,show:M(frac(rn,rd)),
    steps:[`Räkna de röda delarna: <b>${win}</b> av <b>${d}</b> delar är röda.`,
      `De delar som <b>inte</b> är röda: ${d} − ${win} = <b>${lose}</b> delar.`,
      `Sannolikhet att inte landa på rött = ${lose} av ${d} = ${M(frac(lose,d)+(rn!==lose?' = '+frac(rn,rd):''))}.`],
    final:`Svar: ${M(frac(rn,rd))}`};}

/* =====================================================================
   Teori – visas på landningssidan innan övningarna startar
   ===================================================================== */
const C1='#45765c',C2='#9a4f3d';

const TOPICS=[
 {id:'grund',
  art:`<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10" fill="#dfe8d6" stroke="currentColor" stroke-width="1.5"/><path d="M13 3A10 10 0 0 1 23 13H13Z" fill="#45765c" stroke="none"/></svg>`,
  name:'Grunderna i bråk',icon:'1/4',c:'#45765c',cl:'#dfe8d6',
  lv:[[grundLasCircle,grundTaljarenNamnaren],[grundLasCircle,grundTaljarenNamnaren],[grundDelAvAntalEnkel]],
  levels:{n:5,names:['Läsa bråkcirklar','Täljare och nämnare','Bråk av en mängd']},
  theory:`<h3>Vad är ett bråk?</h3>
<p>Ett bråk visar en del av en helhet. Cirkeln är delad i 4 lika delar – 3 är färgade.</p>
<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(4,3,C1)}<span>${M(frac(3,4))}: 3 av 4 delar</span></div>
<h3>Täljare och nämnare</h3>
<div class="ex">${M(frac(2,5))}: täljare = 2 (färgade delar), nämnare = 5 (totalt antal delar)
<div style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(5,2,C1)}</div></div>
<h3>Bråk av en mängd</h3>
<p>Dela helheten i lika delar, ta sedan det antal täljaren säger.</p>
<div class="ex">${M(frac(3,4))} av 20: &nbsp;20 ÷ 4 = 5. &nbsp;3 × 5 = 15.</div>`},

 {id:'forlanga',
  art:`<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1"/><rect x="1" y="1" width="8" height="7" rx="1" fill="currentColor"/><line x1="9" y1="2" x2="9" y2="7" stroke="currentColor" stroke-width="0.8"/><line x1="17" y1="2" x2="17" y2="7" stroke="currentColor" stroke-width="0.8"/><rect x="1" y="10" width="24" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1"/><rect x="1" y="10" width="8" height="7" rx="1" fill="currentColor"/><line x1="5" y1="11" x2="5" y2="16" stroke="white" stroke-width="0.8" opacity="0.6"/><line x1="9" y1="11" x2="9" y2="16" stroke="currentColor" stroke-width="0.8"/><line x1="13" y1="11" x2="13" y2="16" stroke="currentColor" stroke-width="0.8"/><line x1="17" y1="11" x2="17" y2="16" stroke="currentColor" stroke-width="0.8"/><line x1="21" y1="11" x2="21" y2="16" stroke="currentColor" stroke-width="0.8"/></svg>`,
  name:'Förlänga bråk',icon:'×n',c:'#6b4f41',cl:'#f0e8e2',
  lv:[[(lvl)=>forlanga(1)],[(lvl)=>forlanga(2)],[(lvl)=>forlanga(3)]],
  levels:{n:5,names:['Faktor 2–3','Faktor 3–6','Blandat']},
  theory:`<h3>Förlänga – varför och hur</h3>
<p>Multiplicera täljare <b>och</b> nämnare med samma tal. Värdet ändras inte.</p>
<div class="vis" style="display:flex;gap:16px;align-items:center;margin:8px 0">${fracCircleSVG(3,1,C1)}<span>=</span>${fracCircleSVG(6,2,C1)}</div>
<div class="ex">${M(frac(1,3)+' = '+frac('1·2','3·2')+' = '+frac(2,6))} (förlängd med 2)<br>
${M(frac(1,3)+' = '+frac('1·4','3·4')+' = '+frac(4,12))} (förlängd med 4)</div>
<p>Man förlänger för att få gemensam nämnare inför addition, subtraktion eller jämförelse.</p>`},

 {id:'forkorta',
  art:`<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="1" width="24" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1"/><rect x="1" y="1" width="16" height="7" rx="1" fill="currentColor"/><line x1="5" y1="2" x2="5" y2="7" stroke="white" stroke-width="0.8" opacity="0.6"/><line x1="9" y1="2" x2="9" y2="7" stroke="white" stroke-width="0.8" opacity="0.6"/><line x1="13" y1="2" x2="13" y2="7" stroke="white" stroke-width="0.8" opacity="0.6"/><line x1="17" y1="2" x2="17" y2="7" stroke="currentColor" stroke-width="0.8"/><line x1="21" y1="2" x2="21" y2="7" stroke="currentColor" stroke-width="0.8"/><rect x="1" y="10" width="24" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1"/><rect x="1" y="10" width="16" height="7" rx="1" fill="currentColor"/><line x1="9" y1="11" x2="9" y2="16" stroke="white" stroke-width="0.8" opacity="0.6"/><line x1="17" y1="11" x2="17" y2="16" stroke="currentColor" stroke-width="0.8"/></svg>`,
  name:'Förkorta bråk',icon:'÷n',c:'#9a7c58',cl:'#f3ece1',
  lv:[[(lvl)=>forkorta(1)],[(lvl)=>forkorta(2)],[(lvl)=>forkorta(3)]],
  levels:{n:5,names:['Dividera med 2–3','Dividera med 3–5','Enklaste form']},
  theory:`<h3>Förkorta – varför och hur</h3>
<p>Dela täljare <b>och</b> nämnare med samma tal. Värdet ändras inte.</p>
<div class="ex">${M(frac(6,8)+' = '+frac('6÷2','8÷2')+' = '+frac(3,4))} (förkortat med 2)</div>
<div class="vis" style="display:flex;gap:16px;align-items:center;margin:8px 0">${fracCircleSVG(8,6,C1)}<span>=</span>${fracCircleSVG(4,3,C1)}</div>
<p>Ett bråk är i <b>enklaste form</b> när täljaren och nämnaren bara har 1 som gemensam faktor.</p>
<div class="ex">${M(frac(12,16))} → dela med 4 → ${M(frac(3,4))} (enklaste form, GGD = 4)</div>`},

 {id:'jamfora',
  art:`<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="8" cy="13" r="6" fill="#dfe8d6" stroke="currentColor" stroke-width="1.5"/><path d="M8 7A6 6 0 0 1 14 13H8Z" fill="#45765c"/><circle cx="19" cy="13" r="6" fill="#ede6dd" stroke="currentColor" stroke-width="1.5"/><path d="M19 7A6 6 0 0 1 25 13H19Z" fill="#9a4f3d"/><path d="M19 7A6 6 0 0 0 13 13H19Z" fill="#9a4f3d"/></svg>`,
  name:'Storleksjämföra bråk',icon:'<>',c:'#5e7f78',cl:'#e4ecea',
  lv:[[compareSamNamnare],[compareSamNamnare,compareOlikaNamnare],[compareOlikaNamnare]],
  levels:{n:5,names:['Samma nämnare','Olika nämnare','Blandat']},
  theory:`<h3>Samma nämnare</h3>
<p>Jämför bara täljarna.</p>
<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(5,2,C1)}<span style="font-size:1.2em">&lt;</span>${fracCircleSVG(5,4,C2)}</div>
<div class="ex">${M(frac(2,5)+' < '+frac(4,5))} eftersom 2 < 4.</div>
<h3>Olika nämnare – hitta MGN</h3>
<p>Förläng till gemensam nämnare (MGN = minsta gemensamma nämnare).</p>
<div class="ex">Jämför ${M(frac(1,3))} och ${M(frac(1,2))}. &nbsp;MGN = 6.<br>
${M(frac(1,3)+' = '+frac(2,6)+'  och  '+frac(1,2)+' = '+frac(3,6))}<br>
${M(frac(2,6)+' < '+frac(3,6)+'  →  '+frac(1,3)+' < '+frac(1,2))}
<div style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(3,1,C1)}<span>&lt;</span>${fracCircleSVG(2,1,C2)}</div></div>`},

 {id:'addsub',
  art:`<svg viewBox="0 0 30 22" aria-hidden="true"><text x="1" y="10" font-size="8" fill="currentColor">1</text><path d="M1 12h8" stroke="currentColor" stroke-width="1.4"/><text x="1" y="21" font-size="8" fill="currentColor">5</text><text x="10" y="14" font-size="9" fill="currentColor">+</text><text x="16" y="10" font-size="8" fill="currentColor">2</text><path d="M15 12h9" stroke="currentColor" stroke-width="1.4"/><text x="16" y="21" font-size="8" fill="currentColor">5</text></svg>`,
  name:'Addition och subtraktion med bråk',icon:'+−',c:'#5f8a6e',cl:'#e7f0e6',
  lv:[[addSubSam],[addSubSam],[addSubOlika]],
  levels:{n:5,names:['Samma nämnare','Enklare form','Olika nämnare']},
  theory:`<h3>Samma nämnare</h3>
<p>Addera (eller subtrahera) bara täljarna. Nämnaren är kvar.</p>
<div class="ex">${M(frac(2,7)+' + '+frac(3,7)+' = '+frac(5,7))}<br>${M(frac(5,8)+' − '+frac(3,8)+' = '+frac(2,8)+' = '+frac(1,4))}</div>
<div class="vis" style="display:flex;gap:12px;align-items:center;margin:8px 0">${fracCircleSVG(7,2,C1)}<span>+</span>${fracCircleSVG(7,3,C2)}<span>=</span>${fracCircleSVG(7,5,'#6b4f41')}</div>
<h3>Olika nämnare</h3>
<p>Förläng till gemensam nämnare (MGN) först, sedan räkna.</p>
<div class="ex">${M(frac(1,2)+' + '+frac(1,3))}: MGN = 6 → ${M(frac(3,6)+' + '+frac(2,6)+' = '+frac(5,6))}</div>`},

 {id:'blandat',
  art:`<svg viewBox="0 0 22 20" aria-hidden="true"><circle cx="6" cy="10" r="5" fill="currentColor"/><circle cx="16" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M16,10 L16,5 A5,5,0,1,1,11.67,12.5 Z" fill="currentColor"/></svg>`,
  name:'Bråkform och blandad form',icon:'2⅓',c:'#6e7a66',cl:'#eaede4',
  lv:[[blandat,oaktaTillBlandat],[blandat,oaktaTillBlandat],[blandat,oaktaTillBlandat]],
  levels:{n:5,names:['Bråkform','Blandad form','Blandat']},
  theory:`<h3>Bråkform och blandad form</h3>
<p><b>Bråkform</b> – täljaren är större än nämnaren: ${M(frac(7,3))}.<br>
<b>Blandad form</b> – ett heltal och ett bråk: ${M('2'+frac(1,3))}.</p>
<div class="vis" style="display:flex;gap:8px;align-items:center;margin:8px 0">${fracCircleSVG(3,3,C1)}${fracCircleSVG(3,3,C1)}${fracCircleSVG(3,1,C1)}<span>= ${M(frac(7,3))} = ${M('2'+frac(1,3))}</span></div>
<h3>Bråkform → blandad form</h3>
<div class="ex">${M(frac(11,4))}: 11 ÷ 4 = 2 rest 3 → ${M('2'+frac(3,4))}</div>
<h3>Blandad form → bråkform</h3>
<div class="ex">${M('3'+frac(2,5))}: 3 × 5 + 2 = 17 → ${M(frac(17,5))}</div>`},

 {id:'dec',
  art:`<svg viewBox="0 0 26 20" aria-hidden="true"><circle cx="6" cy="10" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M6,10 L6,4.5 A5.5,5.5,0,1,1,0.5,10 Z" fill="currentColor"/><path d="M13,10 L15,10 M14,8.5 L15.5,10 L14,11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="17" y="6" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="17" y="6" width="6" height="8" rx="1" fill="currentColor"/></svg>`,
  name:'Bråkform och decimalform',icon:'0,5',c:'#3e5a4b',cl:'#e3ebe5',
  lv:[[brakTillDec,decTillBrak],[brakTillDec,decTillBrak],[brakTillDec,decTillBrak]],
  levels:{n:5,names:['Enkla bråk','Tiondelar','Blandat']},
  theory:`<h3>Bråk → decimal</h3>
<p>Dela täljaren med nämnaren:</p>
<div class="ex">${M(frac(3,4))}: 3 ÷ 4 = 0,75 &nbsp; &nbsp; ${M(frac(1,5))}: 1 ÷ 5 = 0,2</div>
<h3>Vanliga samband</h3>
<table class="vt"><tr><th>Bråk</th><td>${M(frac(1,2))}</td><td>${M(frac(1,4))}</td><td>${M(frac(3,4))}</td><td>${M(frac(1,5))}</td><td>${M(frac(1,10))}</td></tr>
<tr><th>Decimal</th><td>0,5</td><td>0,25</td><td>0,75</td><td>0,2</td><td>0,1</td></tr></table>
<h3>Decimal → bråk</h3>
<p>0,3 = tre tiondelar = ${M(frac(3,10))}. &nbsp; 0,25 = ${M(frac(25,100))} = ${M(frac(1,4))}.</p>`},

 {id:'procent',
  art:`<svg viewBox="0 0 26 26" aria-hidden="true"><text x="13" y="17" text-anchor="middle" font-size="13" fill="currentColor" font-weight="bold">%</text></svg>`,
  name:'Procent',icon:'%',c:'#45765c',cl:'#dfe8d6',
  lv:[[procentFranRutnat,procentFranCirkel,procentFranStapel],[procentFranCirkel,procentFranStapel,procentOmvandla],[procentOmvandla]],
  levels:{n:5,names:['Avläs från bild','Procent och bråk','Omvandla']},
  theory:`<h3>Vad är procent?</h3>
<p><b>Procent</b> (%) betyder "per hundra". 1% = en hundradel.</p>
<div class="vis" style="margin:8px 0">${hundredSquareSVG(25)}<br><small>25 av 100 rutor = 25%</small></div>
<h3>Procent, bråk och decimal</h3>
<table class="vt"><tr><th>Procent</th><td>50%</td><td>25%</td><td>10%</td><td>75%</td><td>20%</td></tr>
<tr><th>Bråk</th><td>${M(frac(1,2))}</td><td>${M(frac(1,4))}</td><td>${M(frac(1,10))}</td><td>${M(frac(3,4))}</td><td>${M(frac(1,5))}</td></tr>
<tr><th>Decimal</th><td>0,5</td><td>0,25</td><td>0,1</td><td>0,75</td><td>0,2</td></tr></table>`},

 {id:'samband',
  art:`<svg viewBox="0 0 28 22" aria-hidden="true"><circle cx="14" cy="3" r="2.5" fill="currentColor"/><circle cx="3" cy="19" r="2.5" fill="currentColor"/><circle cx="25" cy="19" r="2.5" fill="currentColor"/><line x1="14" y1="5.5" x2="4.5" y2="17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="14" y1="5.5" x2="23.5" y2="17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="5.5" y1="19" x2="22.5" y2="19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  name:'Samband bråk, decimal och procent',icon:'↔',c:'#6b4f41',cl:'#f0e8e2',
  lv:[[sambandTask],[sambandTask],[sambandTask]],
  levels:{n:5,names:['Enkla samband','Fler former','Blandat']},
  theory:`<h3>Tre sätt – samma tal</h3>
<p>Bråk, decimal och procent är tre olika sätt att skriva samma sak.</p>
<table class="vt"><tr><th>Bråk</th><th>Decimal</th><th>Procent</th></tr>
<tr><td>${M(frac(1,2))}</td><td>0,5</td><td>50%</td></tr>
<tr><td>${M(frac(1,4))}</td><td>0,25</td><td>25%</td></tr>
<tr><td>${M(frac(3,4))}</td><td>0,75</td><td>75%</td></tr>
<tr><td>${M(frac(1,5))}</td><td>0,2</td><td>20%</td></tr>
<tr><td>${M(frac(1,10))}</td><td>0,1</td><td>10%</td></tr></table>
<h3>Omvandla</h3>
<ul class="rules"><li>Bråk → decimal: dela täljaren med nämnaren</li>
<li>Decimal → procent: multiplicera med 100</li>
<li>Procent → bråk: skriv ${M(frac('x',100))} och förkorta</li></ul>`},

 {id:'delantal',
  art:`<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="2" y="6" width="22" height="14" rx="2" fill="#dfe8d6" stroke="currentColor" stroke-width="1.5"/><rect x="2" y="6" width="8" height="14" rx="2" fill="#45765c" stroke="currentColor" stroke-width="1.5"/></svg>`,
  name:'Beräkna del av antal',icon:'½×20',c:'#5f8a6e',cl:'#e7f0e6',
  lv:[[delAvAntal],[delAvAntal,procentAvAntal],[procentAvAntal]],
  levels:{n:5,names:['Del av antal','Procent av antal','Blandat']},
  theory:`<h3>Bråk av ett antal</h3>
<div class="ex">${M(frac(3,4)+' av 20')}: 20 ÷ 4 = 5 (en del). &nbsp;3 × 5 = 15.</div>
<h3>Procent av ett antal</h3>
<div class="ex">30% av 60: &nbsp; 1% = 60 ÷ 100 = 0,6. &nbsp; 30% = 30 × 0,6 = 18.<br>
<i>Enklare:</i> 10% = 6. &nbsp; 30% = 3 × 6 = 18.</div>
<h3>Kom ihåg</h3>
<ul class="rules"><li>50% = hälften</li><li>25% = en fjärdedel</li><li>10% = en tiondel</li><li>75% = tre fjärdedelar</li></ul>`},

 {id:'sannol',
  art:`<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 3a10 10 0 1 1 0 20A10 10 0 0 1 13 3z" fill="#dfe8d6" stroke="currentColor" stroke-width="1.5"/><path d="M13 13V3A10 10 0 0 1 23 13Z" fill="#45765c"/></svg>`,
  name:'Sannolikhet',icon:'P',c:'#3e5a4b',cl:'#e3ebe5',
  lv:[[sannolEnkel],[sannolEnkel],[sannolEnkel,sannolKomplement]],
  levels:{n:5,names:['Enkla utfall','Fler scenarier','Komplement']},
  theory:`<h3>Vad är sannolikhet?</h3>
<p>Sannolikhet visar hur troligt det är att något händer – till exempel att slå en 6:a eller dra en röd kula.</p>
<p>Du skriver det som ett bråk:</p>
<div class="ex"><b>Täljare</b> = antal sätt det kan hända<br><b>Nämnare</b> = totalt antal möjliga utfall</div>
<h3>Exempel – tärning</h3>
<div class="vis" style="display:flex;gap:16px;align-items:center;margin:8px 0">${fracCircleSVG(6,1,C1)}<div>Du vill ha en 3:a.<br>1 sida visar 3:a – 6 sidor totalt.<br>Sannolikhet = ${M(frac(1,6))}</div></div>
<h3>Troligt eller osannolikt?</h3>
<ul class="rules"><li>Kan aldrig hända → 0 (t.ex. slå en 7:a med vanlig tärning)</li><li>Lika troligt som inte → ${M(frac(1,2))} (t.ex. krona eller klave)</li><li>Händer alltid → 1</li></ul>
<h3>Chansen att det INTE händer</h3>
<p>Räkna ut hur många delar som <b>inte</b> är det du letar efter.</p>
<div class="ex">En snurra med 6 delar – 2 är gröna.<br>Gröna delar: 2.&nbsp;&nbsp;Inte gröna delar: 6 − 2 = 4.<br>Chansen att <b>inte</b> landa på grönt = ${M(frac(4,6))} = ${M(frac(2,3))}</div>`}
];

registerChapter({id:'brak',topics:TOPICS});
})();
