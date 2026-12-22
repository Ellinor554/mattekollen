/* =====================================================================
   Kapitel: Algebra och matematiska samband
   Uppgiftsgeneratorer, förklaringar och visuellt stöd för kapitlet.
   Allt ligger i en egen funktion så att flera kapitel kan laddas samtidigt.
   ===================================================================== */
(()=>{
/* =====================================================================
   Uppgiftsgeneratorer – alla siffror slumpas fram varje gång
   ===================================================================== */
function numTask(templates){
  for(let tries=0;tries<200;tries++){const tk=pick(templates)();const r=evalSteps(tk);
    if(r.v>=0&&Number.isInteger(r.v)&&r.v<=200){
      return{q:`Beräkna: <span class="big">${M(show(tk)+' =')}</span>`,type:'num',ans:r.v,
        steps:['Prioriteringsregler: först parenteser, sedan multiplikation och division, sist addition och subtraktion (från vänster till höger).',...r.steps],
        final:`Svar: ${M(fmt(r.v))}`};}}
}
const GEN_NUM=[
  ()=>numTask([()=>[R(2,20),'+',R(2,9),'·',R(2,9)],()=>{const b=R(2,6),c=R(2,6);return[b*c+R(1,15),'−',b,'·',c];},()=>[R(2,9),'·',R(2,9),'+',R(2,15)],()=>{const d=R(2,6);return[R(12,40),'−',d*R(2,6),'/',d];}]),
  ()=>numTask([()=>[R(2,9),'·',R(2,9),'+',R(2,9),'·',R(2,9)],()=>{const b=R(2,6);return[b*R(2,9),'/',b,'+',R(2,9),'·',R(2,9)];},()=>{const d=R(2,6);return[R(3,9),'·',R(3,9),'−',d*R(2,9),'/',d];},()=>{const b=R(2,6),d=R(2,6);return[b*R(4,10),'/',b,'−',d*R(1,3),'/',d];}]),
  ()=>numTask([()=>[R(5,20),'+',R(2,6),'·',R(2,5),'−',R(2,5),'·',R(2,4)],()=>{const a=R(2,5);return[a*R(3,6)*2,'/',a,'+',R(5,20),'−',R(2,4),'·',R(2,5)];},()=>[R(2,6),'·',R(2,6),'−',R(2,9),'−',R(2,4),'·',R(2,3)]]),
  ()=>numTask([()=>['(',R(2,12),'+',R(2,9),')','·',R(2,6)],()=>{const b=R(2,9);return['(',b+R(1,9),'−',b,')','·',R(2,9)];},()=>[R(30,70),'−','(',R(2,9),'+',R(2,9),')','·',R(2,3)],()=>{const s=R(2,5);const q=R(2,6);const a=R(1,s*q-1);return['(',a,'+',s*q-a,')','/',s];}])
];

function valueTask(kind){
  if(kind===undefined)kind=R(0,2);const v=pick(['x','y','a','n']);
  if(kind===0){const a=pick([1,2,3,4,5]),b=R(2,15),val=Math.random()<.25?R(1,9)+.5:R(1,10);
    const tk=a===1?[val,'+',b]:[a,'·',val,'+',b];const r=evalSteps(tk);
    return{q:`Beräkna värdet av uttrycket ${M(coefV(a,v)+' + '+b)} för ${M(V(v)+' = '+fmt(val))}`,type:'num',ans:r.v,
      steps:[(a>1?`${M(coefV(a,v))} betyder ${M(a+' · '+V(v))}. `:'')+`Byt ut ${M(V(v))} mot ${M(fmt(val))}:<div class="calc">${M(show(tk))}</div>`,...r.steps],final:`Svar: ${M(fmt(r.v))}`};}
  if(kind===1){const a=R(2,6),val=R(2,6),c=a*val+R(1,15);const tk=[c,'−',a,'·',val];const r=evalSteps(tk);
    return{q:`Beräkna värdet av uttrycket ${M(c+' − '+coefV(a,v))} för ${M(V(v)+' = '+val)}`,type:'num',ans:r.v,
      steps:[`${M(coefV(a,v))} betyder ${M(a+' · '+V(v))}. Byt ut ${M(V(v))} mot ${M(val)}:<div class="calc">${M(show(tk))}</div>`,...r.steps],final:`Svar: ${M(fmt(r.v))}`};}
  const [p,q]=pick([['a','b'],['x','y'],['m','n']]);const a=R(2,6),b=R(2,6),va=R(1,10),vb=R(1,8);const tk=[a,'·',va,'+',b,'·',vb];const r=evalSteps(tk);
  return{q:`Beräkna värdet av uttrycket ${M(coefV(a,p)+' + '+coefV(b,q))} för ${M(V(p)+' = '+va)} och ${M(V(q)+' = '+vb)}`,type:'num',ans:r.v,
    steps:[`Byt ut ${M(V(p))} mot ${M(va)} och ${M(V(q))} mot ${M(vb)}:<div class="calc">${M(show(tk))}</div>`,...r.steps],final:`Svar: ${M(fmt(r.v))}`};
}
function writeExprTask(set){
  const k=R(2,9),p=R(5,60),q=R(5,30),names=['Sara','Omar','Lea','Elias','Nora','Liam','Maja','Adam'];const nm=pick(names);
  const S=[
    ()=>({q:`Skriv ett uttryck för ett tal som är ${k} större än ${M(V('x'))}.`,ans:`x+${k}`,show:M(`${V('x')} + ${k}`),steps:[`”Större än” betyder att vi lägger till. Vi utgår från ${M(V('x'))} och adderar ${k}.`]}),
    ()=>({q:`Skriv ett uttryck för ett tal som är ${k} mindre än ${M(V('x'))}.`,ans:`x-${k}`,show:M(`${V('x')} − ${k}`),steps:[`”Mindre än” betyder att vi drar bort. Vi utgår från ${M(V('x'))} och subtraherar ${k}.`,`Obs! ${M(`${k} − ${V('x')}`)} är något annat – ordningen spelar roll vid subtraktion.`]}),
    ()=>({q:`Skriv ett uttryck för ett tal som är ${k} gånger så stort som ${M(V('x'))}.`,ans:`${k}*x`,show:M(coefV(k,'x')),steps:[`”Gånger så stort” betyder multiplikation: ${M(`${k} · ${V('x')}`)}.`,`Multiplikationstecknet framför en bokstav brukar man inte skriva, så det blir ${M(coefV(k,'x'))}.`]}),
    ()=>({q:`${nm} är ${M(V('x'))} år. Skriv ett uttryck för hur gammal ${nm} är om ${k} år.`,ans:`x+${k}`,show:M(`${V('x')} + ${k}`),steps:[`Om ${k} år har ${nm} blivit ${k} år äldre, alltså lägger vi till ${k}.`]}),
    ()=>({q:`${nm} är ${M(V('x'))} år. Skriv ett uttryck för hur gammal ${nm} var för ${k} år sedan.`,ans:`x-${k}`,show:M(`${V('x')} − ${k}`),steps:[`För ${k} år sedan var ${nm} ${k} år yngre, alltså drar vi bort ${k}.`]}),
    ()=>({q:`${nm} får ${p} kr i veckopeng. Skriv ett uttryck för hur mycket ${nm} har fått efter ${M(V('x'))} veckor.`,ans:`${p}*x`,show:M(coefV(p,'x')),steps:[`Varje vecka kommer ${p} kr. Efter ${M(V('x'))} veckor har ${nm} fått ${M(`${p} · ${V('x')}`)} kr.`,`Det skrivs kortare ${M(coefV(p,'x'))}.`]}),
    ()=>({q:`${nm} köper en bok för ${p} kr och betalar med ${M(V('y'))} kr. Skriv ett uttryck för hur mycket ${nm} får tillbaka.`,ans:`y-${p}`,show:M(`${V('y')} − ${p}`),steps:[`Man får tillbaka det man betalar med minus det varan kostar.`,`Betalar med ${M(V('y'))}, varan kostar ${p}: ${M(`${V('y')} − ${p}`)}.`]}),
    ()=>({q:`${nm} köper ${M(V('x'))} glassar för ${q} kr styck och ${M(V('y'))} läsk för ${k+5} kr styck. Skriv ett uttryck för vad ${nm} ska betala.`,ans:`${q}*x+${k+5}*y`,show:M(`${coefV(q,'x')} + ${coefV(k+5,'y')}`),steps:[`Glassarna kostar ${M(`${q} · ${V('x')}`)} = ${M(coefV(q,'x'))} kr.`,`Läsken kostar ${M(`${k+5} · ${V('y')}`)} = ${M(coefV(k+5,'y'))} kr.`,`Lägg ihop: ${M(`${coefV(q,'x')} + ${coefV(k+5,'y')}`)}.`]}),
    ()=>({q:`En kvadrat har sidan ${M(V('s'))} cm. Skriv ett uttryck för kvadratens omkrets.`,ans:`4*s`,show:M(coefV(4,'s')),steps:[`Omkretsen är alla sidor tillsammans. En kvadrat har fyra lika långa sidor.`,`${M(`${V('s')} + ${V('s')} + ${V('s')} + ${V('s')} = 4${V('s')}`)}`]}),
    ()=>({q:`En rektangel har sidorna ${M(V('a'))} cm och ${M(V('b'))} cm. Skriv ett uttryck för rektangelns omkrets.`,ans:`2*a+2*b`,show:M(`2${V('a')} + 2${V('b')}`),steps:[`En rektangel har två sidor som är ${M(V('a'))} och två sidor som är ${M(V('b'))}.`,`${M(`${V('a')} + ${V('a')} + ${V('b')} + ${V('b')} = 2${V('a')} + 2${V('b')}`)}`]}),
    ()=>({q:`En pizza delas i ${M(V('x'))} lika stora bitar. Ett paket ost räcker till ${k*4} bitar. Skriv ett uttryck för hur många pizzor osten räcker till.`,ans:`${k*4}/x`,show:M(frac(k*4,V('x'))),steps:[`Varje pizza behöver ${M(V('x'))} bitar ost. Vi delar antalet bitar med ${M(V('x'))}.`,`${M(`${k*4} / ${V('x')}`)}, som också kan skrivas ${M(frac(k*4,V('x')))}.`]})
  ];
  const t=(set==='easy'?pick(S.slice(0,5)):set==='hard'?pick(S.slice(5)):pick(S))();
  return{q:t.q,type:'expr',ans:t.ans,show:t.show,steps:t.steps,final:`Svar: ${t.show}`};
}

/* ---------- Förenkling ---------- */
function termHTML(c,v,first){const a=Math.abs(c),body=v?(a===1?'':a)+V(v):String(a);return first?(c<0?'−':'')+body:(c<0?' − ':' + ')+body;}
const polyHTML=ts=>ts.map((t,i)=>termHTML(t.c,t.v,i===0)).join('');
const polyStr=ts=>ts.map((t,i)=>{const a=Math.abs(t.c),b=t.v?(a===1?'':a+'*')+t.v:String(a);return(t.c<0?'-':(i?'+':''))+b;}).join('');
function simplifyTask(kind){
  let terms,ok=false;const [v,w]=pick([['x','y'],['a','b'],['y','z'],['m','n']]);
  if(kind===undefined)kind=R(0,3);
  for(let t=0;t<200&&!ok;t++){
    const s=()=>pick([1,-1]);
    if(kind===0){terms=[{c:R(2,9),v},{c:s()*R(1,9),v},{c:s()*R(1,6),v}];if(Math.random()<.4)terms=terms.slice(0,2);}
    else if(kind===1)terms=[{c:R(2,9),v},{c:R(1,7),v:w},{c:s()*R(1,7),v},{c:s()*R(1,7),v:w}];
    else if(kind===2)terms=[{c:R(2,9),v},{c:R(1,12),v:''},{c:s()*R(1,8),v},{c:s()*R(1,12),v:''}];
    else{const b=R(1,6);terms=[{c:R(5,9),v},{c:-b,v:w},{c:-R(1,4),v},{c:b,v:w}];}
    const sum={};terms.forEach(t=>sum[t.v]=(sum[t.v]||0)+t.c);
    ok=sum[v]>0&&(kind!==1||sum[w]!==0)&&(kind!==2||sum['']!==0);
  }
  const groups=[...new Set(terms.map(t=>t.v))];
  const res=groups.map(g=>({c:terms.filter(t=>t.v===g).reduce((a,t)=>a+t.c,0),v:g})).filter(t=>t.c!==0);
  const steps=['Bara termer av samma sort kan slås ihop: '+groups.map(g=>g?`${M(V(g))}-termer`:'vanliga tal (konstanter)').join(' och ')+'.'+chipRow(terms,groups)];
  if(groups.length>1){const sorted=groups.flatMap(g=>terms.filter(t=>t.v===g));steps.push(`Flytta ihop termer av samma sort (tecknet framför följer med):<div class="calc">${M(polyHTML(sorted))}</div>${chipBins(terms,groups,[])}`);}
  const done=[];
  groups.forEach(g=>{done.push(g);const gt=terms.filter(t=>t.v===g),sum=gt.reduce((a,t)=>a+t.c,0);
    const name=g?`${M(V(g))}-termerna`:'talen';
    steps.push(`Räkna ihop ${name}: ${M(polyHTML(gt)+' = '+(sum===0?'0':termHTML(sum,g,true)))}`+(g&&gt.some(t=>Math.abs(t.c)===1)?` <br><small>(Kom ihåg: ${M(V(g))} betyder ${M('1'+V(g))}.)</small>`:'')+(sum===0?' <br><small>Termerna tar ut varandra.</small>':'')+chipBins(terms,groups,done.slice()));});
  return{q:`Förenkla uttrycket: <span class="big">${M(polyHTML(terms))}</span>`,type:'expr',ans:polyStr(res),terms:res.length,show:M(polyHTML(res)),steps,final:`Svar: ${M(polyHTML(res))}`};
}

/* ---------- Visuellt stöd: Förenkling (sorteringsbrickor) ---------- */
function chipCls(g,groups){const i=groups.indexOf(g);return g===''?'cc':(i===0?'c0':'c1');}
function chip(t,groups){return `<span class="tchip ${chipCls(t.v,groups)}${t.c<0?' neg':''}">${M(termHTML(t.c,t.v,true))}</span>`;}
function chipRow(terms,groups){return `<div class="vis vis-chips">${terms.map(t=>chip(t,groups)).join('')}</div><div class="vis vis-cap">Samma färg betyder samma sort. Ofyllda brickor har minustecken – de dras ifrån.</div>`;}
function chipBins(terms,groups,done){return `<div class="vis vis-bins">${groups.map(g=>{const gt=terms.filter(t=>t.v===g),sum=gt.reduce((a,t)=>a+t.c,0);
  return `<div class="bin ${chipCls(g,groups)}"><div class="bin-l">${g?M(V(g))+'-termer':'Tal'}</div><div class="bin-c">${gt.map(t=>chip(t,groups)).join('')}</div>${done.includes(g)?`<div class="bin-r">${sum===0?'<span class="tchip zero">0</span>':chip({c:sum,v:g},groups)}</div>`:''}</div>`;}).join('')}</div>`;}

/* ---------- Visuellt stöd: Proportionalitet (dubbel tallinje) ---------- */
let SVGID=0;
function arrowDefs(id){return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#6b4f41"/></marker></defs>`;}
function dnlSVG(n,m,p,qu,u,stage){const id='ar'+(++SVGID),W=580,L=104,Rr=W-34,mx=Math.max(n,m),X=v=>L+(Rr-L)*v/mx,y1=92,y2=150,H=232;
  let g=`<svg class="dnl" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Dubbel tallinje">${arrowDefs(id)}`;
  g+=`<text x="8" y="${y1+5}" class="dl">${qu}</text><text x="8" y="${y2+5}" class="dl">${u}</text>`;
  g+=`<line x1="${L}" y1="${y1}" x2="${Rr}" y2="${y1}" class="dline"/><line x1="${L}" y1="${y2}" x2="${Rr}" y2="${y2}" class="dline"/>`;
  const marks=[[0,0,''],[1,p,'k1'],[n,n*p,'kn']];if(stage>=2)marks.push([m,m*p,'km']);
  marks.forEach(([q,val,c])=>{const x=X(q);g+=`<line x1="${x}" y1="${y1-6}" x2="${x}" y2="${y1+6}" class="dtick"/><line x1="${x}" y1="${y2-6}" x2="${x}" y2="${y2+6}" class="dtick"/>`;
    g+=`<text x="${x}" y="${y1-13}" text-anchor="middle" class="dn ${c}">${fmt(q)}</text><text x="${x}" y="${y2+25}" text-anchor="middle" class="dn ${c}">${fmt(val)}</text>`;
    if(q>0)g+=`<line x1="${x}" y1="${y1+8}" x2="${x}" y2="${y2-8}" class="dpair"/>`;});
  const arc=(a,b,up,lab,cls)=>{const xa=X(a)+(b>a?6:-6),xb=X(b)+(b>a?-6:6),y=up?y1-36:y2+36,h=(up?-1:1)*(26+Math.abs(xb-xa)*0.06),pk=y+h/2;
    return `<path d="M${xa},${y} Q${(xa+xb)/2},${y+h} ${xb},${y}" class="darc ${cls}" marker-end="url(#${id})"/><text x="${(xa+xb)/2}" y="${up?pk-6:pk+16}" text-anchor="middle" class="dal ${cls}">${lab}</text>`;};
  if(stage===1)g+=arc(n,1,true,'/ '+n,'')+arc(n,1,false,'/ '+n,'');
  else g+=arc(1,m,true,'· '+m,'dal2')+arc(1,m,false,'· '+m,'dal2');
  return `<div class="vis vis-dnl">${g}</svg></div>`;}
function tableArrowHTML(xs,ys,k,miss,hide){const cell=(r,i,v)=>(miss&&miss.row===r&&miss.i===i)?`<td class="miss">${hide?'?':fmt(v)}</td>`:`<td>${fmt(v)}</td>`;
  return `<div class="vis"><table class="vt vt-arr"><tr><th>x</th>${xs.map((v,i)=>cell('x',i,v)).join('')}</tr><tr class="arr"><th></th>${xs.map(()=>`<td>↓ · ${k}</td>`).join('')}</tr><tr><th>y</th>${ys.map((v,i)=>cell('y',i,v)).join('')}</tr></table></div>`;}
function tableQuotHTML(xs,ys){const q=xs.map((x,i)=>ys[i]/x),same=q.every(v=>Math.abs(v-q[0])<1e-9);
  return `<div class="vis"><table class="vt"><tr><th>x</th>${xs.map(v=>`<td>${fmt(v)}</td>`).join('')}</tr><tr><th>y</th>${ys.map(v=>`<td>${fmt(v)}</td>`).join('')}</tr><tr class="quot"><th>y / x</th>${q.map(v=>`<td class="${same?'qs':'qd'}">${fmt(v)}</td>`).join('')}</tr></table></div>`;}

/* ---------- Visuellt stöd: Mönster (hoppbågar) ---------- */
function hopSVG(vals,labels,mi,reveal,sub){const id='ar'+(++SVGID),cw=74,bw=54,bh=40,n=vals.length,W=n*cw+12,top=labels.some(l=>l!=null)?40:6,H=top+bh+(sub?34:14);
  let g=`<svg class="hops" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Talföljd med steg">${arrowDefs(id)}`;
  const cx=i=>8+i*cw+cw/2;
  vals.forEach((v,i)=>{const miss=i===mi,x=cx(i)-bw/2;
    g+=`<rect x="${x}" y="${top}" width="${bw}" height="${bh}" rx="7" class="${miss?(reveal?'hb hr':'hb hm'):'hb'}"/><text x="${cx(i)}" y="${top+26}" text-anchor="middle" class="hn${miss&&reveal?' hnr':''}">${miss&&!reveal?'?':fmt(v)}</text>`;
    if(sub&&(!miss||reveal))g+=`<text x="${cx(i)}" y="${top+bh+20}" text-anchor="middle" class="hs">${sub[i]}</text>`;});
  labels.forEach((lab,i)=>{if(lab==null)return;const a=cx(i)+4,b=cx(i+1)-4,hl=reveal&&(i===mi||i+1===mi);
    g+=`<path d="M${a},${top-2} Q${(a+b)/2},${top-34} ${b},${top-2}" class="harc${hl?' hhl':''}" marker-end="url(#${id})"/><text x="${(a+b)/2}" y="${top-22}" text-anchor="middle" class="hl${hl?' hhl':''}">${lab}</text>`;});
  return `<div class="vis vis-hops">${g}</svg></div>`;}
const knownLabels=(labs,mi,reveal)=>labs.map((l,i)=>(reveal||(i!==mi&&i+1!==mi))?l:null);

/* ---------- Mönster ---------- */
function seqArith(){let d,a0,seq;
  for(;;){d=R(2,9)*pick([1,-1]);a0=d>0?R(1,40):R(-d*6+1,100);seq=[...Array(6)].map((_,i)=>a0+i*d);if(seq.every(x=>x>0))break;}
  const mi=R(0,5),j=mi>=2?0:(mi===0?1:2),dir=d>0?'ökar':'minskar';
  const near=mi>0?seq[mi-1]:seq[mi+1];
  return{q:`Vilket tal saknas i talföljden?${seqHTML(seq,mi)}`,type:'num',ans:seq[mi],
    steps:[`Titta på skillnaden mellan två tal som står bredvid varandra: ${M(fmt(seq[j+1])+' − '+fmt(seq[j])+' = '+fmt(d))}.`,`Talföljden ${dir} med ${Math.abs(d)} varje steg.${hopSVG(seq,knownLabels(seq.slice(1).map(()=>(d>0?'+':'−')+Math.abs(d)),mi,false),mi,false)}`,
      mi>0?`Talet före luckan är ${fmt(near)}: ${M(fmt(near)+(d>0?' + ':' − ')+Math.abs(d)+' = '+fmt(seq[mi]))}`:`Talet efter luckan är ${fmt(near)}, så vi går baklänges: ${M(fmt(near)+(d>0?' − ':' + ')+Math.abs(d)+' = '+fmt(seq[mi]))}`].map((x,i)=>i===2?x+hopSVG(seq,seq.slice(1).map(()=>(d>0?'+':'−')+Math.abs(d)),mi,true):x),final:`Svar: ${M(fmt(seq[mi]))}`};}
function seqGeo(){const r=pick([2,2,3]),base=r===3?R(1,4):R(1,9);let seq=[...Array(6)].map((_,i)=>base*r**i);const desc=Math.random()<.5;if(desc)seq.reverse();
  const mi=R(0,5),j=mi>=2?0:(mi===0?1:2);
  return{q:`Vilket tal saknas i talföljden?${seqHTML(seq,mi)}`,type:'num',ans:seq[mi],
    steps:[`Skillnaden är inte densamma hela tiden, så prova med multiplikation eller division: ${M(fmt(seq[j+1])+(desc?' = '+fmt(seq[j])+' / '+r:' = '+fmt(seq[j])+' · '+r))}.`,
      (desc?`Varje tal är ${r===2?'hälften':'en tredjedel'} av talet före – vi delar med ${r} varje gång.`:`Varje tal är ${r===2?'dubbelt':'tre gånger'} så stort som talet före – vi multiplicerar med ${r}.`)+hopSVG(seq,knownLabels(seq.slice(1).map(()=>(desc?'/ ':'· ')+r),mi,false),mi,false),
      mi>0?`${M(fmt(seq[mi-1])+(desc?' / ':' · ')+r+' = '+fmt(seq[mi]))}`:`Gå baklänges från talet efter: ${M(fmt(seq[1])+(desc?' · ':' / ')+r+' = '+fmt(seq[0]))}`].map((x,i)=>i===2?x+hopSVG(seq,seq.slice(1).map(()=>(desc?'/ ':'· ')+r),mi,true):x),final:`Svar: ${M(fmt(seq[mi]))}`};}
function seqGrowing(){const a0=R(0,10),d0=R(1,4),inc=pick([1,1,2]);const seq=[a0];for(let i=0;i<5;i++)seq.push(seq[i]+d0+i*inc);const mi=R(3,5);
  const diffs=seq.slice(1).map((x,i)=>x-seq[i]);
  return{q:`Vilket tal saknas i talföljden?${seqHTML(seq,mi)}`,type:'num',ans:seq[mi],
    steps:[`Räkna skillnaderna mellan talen som syns: ${diffs.slice(0,mi-1).map(fmt).join(', ')}.${hopSVG(seq,knownLabels(diffs.map(v=>'+'+v),mi,false),mi,false)}`,`Skillnaden växer med ${inc} varje gång. Nästa skillnad blir alltså ${diffs[mi-1]}.`,`${M(fmt(seq[mi-1])+' + '+diffs[mi-1]+' = '+fmt(seq[mi]))}${hopSVG(seq,diffs.map(v=>'+'+v),mi,true)}`],final:`Svar: ${M(fmt(seq[mi]))}`};}
function seqSquares(){const desc=Math.random()<.4,n0=desc?R(5,9):R(1,5);const ns=[...Array(6)].map((_,i)=>desc?n0+5-i:n0+i);const seq=ns.map(n=>n*n);const mi=R(0,5);
  return{q:`Vilket tal saknas i talföljden?${seqHTML(seq,mi)}`,type:'num',ans:seq[mi],
    steps:[`Skillnaderna är inte lika, men talen är kvadrattal: ${ns.filter((_,i)=>i!==mi).slice(0,3).map(n=>M(n+' · '+n+' = '+n*n)).join(', ')} …${hopSVG(seq,[],mi,false,ns.map(n=>n+'·'+n))}`,`Luckan står där ${M(ns[mi]+' · '+ns[mi])} ska vara.`,`${M(ns[mi]+' · '+ns[mi]+' = '+seq[mi])}${hopSVG(seq,[],mi,true,ns.map(n=>n+'·'+n))}`],final:`Svar: ${M(fmt(seq[mi]))}`};}
function seqFormula(){const a=R(2,7),b=R(1,9),minus=Math.random()<.5,k=pick([4,6,10,20,50,100]);const tk=[a,'·',k,minus?'−':'+',b];const r=evalSteps(tk);
  const e=`${a}${V('n')} ${minus?'−':'+'} ${b}`;
  return{q:`Talen i en talföljd räknas ut med uttrycket ${M(e)}, där ${M(V('n'))} är talets nummer i följden. Vilket är tal nummer ${k}?`,type:'num',ans:r.v,
    steps:[`Tal nummer ${k} betyder att ${M(V('n')+' = '+k)}. Byt ut ${M(V('n'))} mot ${k}:<div class="calc">${M(show(tk))}</div>`,...r.steps],final:`Svar: ${M(fmt(r.v))}`};}
function figTask(){const kind=pick(['sticks','dots','cross','sticksInv','crossInv']);
  if(kind==='sticks'||kind==='sticksInv'){const f=n=>3*n+1;
    if(kind==='sticks'){const N=R(4,12);return{q:`Hur många tändstickor behövs till figur ${N}?${figRow(sticksSVG)}`,type:'num',ans:f(N),
      steps:[`Räkna stickorna: figur 1 har 4, figur 2 har 7, figur 3 har 10.${hopSVG([4,7,10],['+3','+3'],-1,false,['Figur 1','Figur 2','Figur 3'])}`,`Varje ny ruta kräver 3 nya stickor. Det börjar med 1 extra sticka till vänster, så figur ${M(V('n'))} har ${M('3'+V('n')+' + 1')} stickor.`,`Figur ${N}: ${M('3 · '+N+' + 1 = '+f(N))}`],final:`Svar: ${f(N)} stickor`};}
    const N=R(6,30);return{q:`Mönstret fortsätter på samma sätt. Vilket nummer har den figur som består av ${f(N)} tändstickor?${figRow(sticksSVG)}`,type:'num',ans:N,
      steps:[`Figurerna har 4, 7, 10 … stickor – det ökar med 3. Figur ${M(V('n'))} har ${M('3'+V('n')+' + 1')} stickor.${hopSVG([4,7,10],['+3','+3'],-1,false,['Figur 1','Figur 2','Figur 3'])}`,`Lös ${M('3'+V('n')+' + 1 = '+f(N))}: ta bort 1 → ${M('3'+V('n')+' = '+(f(N)-1))}`,`Dividera med 3: ${M(V('n')+' = '+N)}`],final:`Svar: figur ${N}`};}
  if(kind==='dots'){const N=R(4,10);return{q:`Hur många prickar är det i figur ${N}?${figRow(dotsSVG)}`,type:'num',ans:N*N,
    steps:[`Figur 1 har 1 prick, figur 2 har 4, figur 3 har 9.${hopSVG([1,4,9],['+3','+5'],-1,false,['1·1','2·2','3·3'])}`,`Figur ${M(V('n'))} är en kvadrat med ${M(V('n'))} rader och ${M(V('n'))} prickar i varje rad: ${M(V('n')+' · '+V('n'))}.`,`Figur ${N}: ${M(N+' · '+N+' = '+N*N)}`],final:`Svar: ${N*N} prickar`};}
  const f=n=>4*n+1;
  if(kind==='cross'){const N=R(4,12);return{q:`Hur många rutor är det i figur ${N}?${figRow(crossSVG)}`,type:'num',ans:f(N),
    steps:[`Figur 1 har 5 rutor, figur 2 har 9, figur 3 har 13 – det ökar med 4.${hopSVG([5,9,13],['+4','+4'],-1,false,['Figur 1','Figur 2','Figur 3'])}`,`Det finns en ruta i mitten och fyra armar. I figur ${M(V('n'))} är varje arm ${M(V('n'))} rutor lång: ${M('4'+V('n')+' + 1')}.`,`Figur ${N}: ${M('4 · '+N+' + 1 = '+f(N))}`],final:`Svar: ${f(N)} rutor`};}
  const N=R(6,40);return{q:`Mönstret fortsätter på samma sätt. Vilket nummer har den figur som har ${f(N)} rutor?${figRow(crossSVG)}`,type:'num',ans:N,
    steps:[`Figurerna har 5, 9, 13 … rutor. Figur ${M(V('n'))} har ${M('4'+V('n')+' + 1')} rutor (mittrutan + fyra armar).${hopSVG([5,9,13],['+4','+4'],-1,false,['Figur 1','Figur 2','Figur 3'])}`,`Lös ${M('4'+V('n')+' + 1 = '+f(N))}: ta bort 1 → ${M('4'+V('n')+' = '+(f(N)-1))}`,`Dividera med 4: ${M(V('n')+' = '+N)}`],final:`Svar: figur ${N}`};}

/* ---------- Ekvationer ---------- */
/* Visuellt stöd: balansvåg. Ett föremål är {t:'x'|'n', v, g} där g = tas bort (streckad). */
function balanceSVG(L,Rt,v){const W=560,iw=38,ih=32,gap=6,per=5,cxL=150,cxR=410;
  const rows=a=>Math.max(1,Math.ceil(a.length/per)),stackH=Math.max(rows(L),rows(Rt))*(ih+gap);
  const plateY=14+stackH,beamY=plateY+18,baseY=beamY+56,H=baseY+12;
  let g=`<svg class="bal" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Balansvåg">`;
  g+=`<polygon points="${W/2},${beamY} ${W/2-34},${baseY} ${W/2+34},${baseY}" fill="#e6dfd3" stroke="#9a8f80" stroke-width="1.5"/><rect x="${W/2-70}" y="${baseY}" width="140" height="8" rx="3" fill="#cfc6b6"/>`;
  g+=`<line x1="40" y1="${beamY}" x2="${W-40}" y2="${beamY}" stroke="#6b4f41" stroke-width="5" stroke-linecap="round"/><circle cx="${W/2}" cy="${beamY}" r="6" fill="#6b4f41"/>`;
  [cxL,cxR].forEach(cx=>{g+=`<line x1="${cx}" y1="${beamY}" x2="${cx}" y2="${plateY+4}" stroke="#6b4f41" stroke-width="3"/><rect x="${cx-118}" y="${plateY}" width="236" height="7" rx="3.5" fill="#6b4f41"/>`;});
  const side=(arr,cx)=>{arr.forEach((it,i)=>{const r=Math.floor(i/per),inRow=Math.min(per,arr.length-r*per),k=i%per;
      const x0=cx-(inRow*iw+(inRow-1)*gap)/2+k*(iw+gap),y0=plateY-(r+1)*(ih+gap)+gap-2;
      const isX=it.t==='x',fill=it.g?'none':(isX?'#d9c4a6':'#45765c'),st=it.g?'#b3a48d':(isX?'#9a7c58':'#2f5642');
      g+=`<rect x="${x0}" y="${y0}" width="${iw}" height="${ih}" rx="5" fill="${fill}" stroke="${st}" stroke-width="1.6"${it.g?' stroke-dasharray="4 3"':''}/>`;
      g+=`<text x="${x0+iw/2}" y="${y0+ih/2+5}" text-anchor="middle" class="${isX?'bx':'bn'}${it.g?' bg':''}">${isX?(v||'x'):fmt(it.v)}</text>`;});};
  side(L,cxL);side(Rt,cxR);
  return `<div class="vis vis-bal">${g}</svg></div>`;}
const BX=(n,g)=>[...Array(n)].map(()=>({t:'x',g})),BN=(v,g)=>({t:'n',v,g});
const balLegend=v=>`<div class="vis bal-legend"><span><i class="lx"></i>en ask = ${M(V(v))} (okänd vikt)</span><span><i class="ln"></i>vikt med känt värde</span><span><i class="lg"></i>tas bort från båda sidor</span></div>`;
function eqTask(kind){if(kind===undefined)kind=R(0,3);const v=pick(['x','y','z']);const x=R(1,12),a=R(2,9),b=R(1,20);
  const chk=s=>`Kontrollera genom att sätta in ${M(V(v)+' = '+fmt(x))}: ${s} ✓`;
  if(kind===0){const c=a*x+b;return{q:`Lös ekvationen: <span class="big">${M(`${a}${V(v)} + ${b} = ${c}`)}</span>`,type:'num',ans:x,
    steps:[`Målet är att få ${M(V(v))} ensam. Tänk på ekvationen som en våg i balans: det du gör på ena sidan måste du göra på andra sidan också.${balanceSVG([...BX(a),BN(b)],[BN(c)],v)}${balLegend(v)}`,
      `Ta bort ${M('+ '+b)} genom att subtrahera ${b} på båda sidor:<div class="calc">${M(`${a}${V(v)} + ${b} − ${b} = ${c} − ${b}`)}</div><div class="calc">${M(`${a}${V(v)} = ${c-b}`)}</div>${balanceSVG([...BX(a),BN(b,1)],[BN(c-b),BN(b,1)],v)}`,
      `${M(a+V(v))} betyder ${M(a+' · '+V(v))}. Dela båda sidor med ${a}:<div class="calc">${M(frac(a+V(v),a)+' = '+frac(c-b,a))}</div><div class="calc">${M(V(v)+' = '+x)}</div>${balanceSVG(BX(a),[...Array(a)].map(()=>BN(x)),v)}<div class="vis vis-cap">${c-b} delas i ${a} lika delar. Varje ask väger lika mycket som en vikt på ${x}.</div>`,chk(M(`${a} · ${x} + ${b} = ${c}`))],final:`Svar: ${M(V(v)+' = '+x)}`};}
  if(kind===1){const c=a*x-b;if(c<1)return eqTask(kind);return{q:`Lös ekvationen: <span class="big">${M(`${a}${V(v)} − ${b} = ${c}`)}</span>`,type:'num',ans:x,
    steps:[`Målet är att få ${M(V(v))} ensam. Gör samma sak på båda sidor.`,
      `Ta bort ${M('− '+b)} genom att addera ${b} på båda sidor:<div class="calc">${M(`${a}${V(v)} − ${b} + ${b} = ${c} + ${b}`)}</div><div class="calc">${M(`${a}${V(v)} = ${c+b}`)}</div>`,
      `Dividera båda sidor med ${a}:<div class="calc">${M(frac(a+V(v),a)+' = '+frac(c+b,a))}</div><div class="calc">${M(V(v)+' = '+x)}</div>`,chk(M(`${a} · ${x} − ${b} = ${c}`))],final:`Svar: ${M(V(v)+' = '+x)}`};}
  const d=R(2,6),q=R(2,9),X=d*q,bb=R(1,12);
  if(kind===2){const c=q+bb;return{q:`Lös ekvationen: <span class="big">${M(frac(V(v),d)+` + ${bb} = ${c}`)}</span>`,type:'num',ans:X,
    steps:[`${M(frac(V(v),d))} betyder ${M(V(v)+' / '+d)}. Vi vill få ${M(V(v))} ensam.`,
      `Subtrahera ${bb} på båda sidor:<div class="calc">${M(frac(V(v),d)+` = ${c} − ${bb}`)}</div><div class="calc">${M(frac(V(v),d)+' = '+q)}</div>`,
      `Division tas bort med multiplikation. Multiplicera båda sidor med ${d}:<div class="calc">${M(V(v)+' = '+q+' · '+d)}</div><div class="calc">${M(V(v)+' = '+X)}</div>`,
      `Kontrollera: ${M(X+' / '+d+' + '+bb+' = '+q+' + '+bb+' = '+c)} ✓`],final:`Svar: ${M(V(v)+' = '+X)}`};}
  const c=q-bb;if(c<1)return eqTask(kind);return{q:`Lös ekvationen: <span class="big">${M(frac(V(v),d)+` − ${bb} = ${c}`)}</span>`,type:'num',ans:X,
    steps:[`${M(frac(V(v),d))} betyder ${M(V(v)+' / '+d)}. Vi vill få ${M(V(v))} ensam.`,
      `Addera ${bb} på båda sidor:<div class="calc">${M(frac(V(v),d)+` = ${c} + ${bb}`)}</div><div class="calc">${M(frac(V(v),d)+' = '+q)}</div>`,
      `Multiplicera båda sidor med ${d}:<div class="calc">${M(V(v)+' = '+q+' · '+d+' = '+X)}</div>`,
      `Kontrollera: ${M(X+' / '+d+' − '+bb+' = '+q+' − '+bb+' = '+c)} ✓`],final:`Svar: ${M(V(v)+' = '+X)}`};}
const sticks=n=>'<span class="stick"></span>'.repeat(n);
const boxes=(n,l='?')=>`<span class="mbox">${l}</span>`.repeat(n);
function boxTask(variant){
  if(variant===undefined?Math.random()<.7:variant===1){const k=R(2,4),x=R(2,8),m=R(1,9),tot=k*x+m;
    return{q:`Det är lika många tändstickor i varje ask. Hur många tändstickor är det i en ask?<div class="balance"><div class="side">${boxes(k)}<span class="op">+</span>${sticks(m)}<span class="cnt">${k} askar och ${m} stickor</span></div><span class="op">=</span><div class="side">${sticks(tot)}<span class="cnt">${tot} stickor</span></div></div>`,type:'num',ans:x,
      steps:[`Kalla antalet stickor i en ask för ${M(V('x'))}. Då kan bilden skrivas som en ekvation:<div class="calc">${M(`${k}${V('x')} + ${m} = ${tot}`)}</div>`,
        `Ta bort ${m} stickor från båda sidor:<div class="calc">${M(`${k}${V('x')} = ${tot-m}`)}</div>`,`Dividera ${tot-m} med ${k} (en ask för varje grupp):<div class="calc">${M(`${V('x')} = ${tot-m} / ${k} = ${x}`)}</div>`,
        `Kontroll: ${M(`${k} · ${x} + ${m} = ${tot}`)} ✓`],final:`Svar: ${x} stickor i varje ask`};}
  const x=R(2,7),m=R(1,8),tot=3*x+m;
  return{q:`I ask B är det dubbelt så många tändstickor som i ask A. Hur många tändstickor är det i ask A?<div class="balance"><div class="side">${boxes(1,'A')}<span class="op">+</span>${boxes(1,'B')}<span class="op">+</span>${sticks(m)}</div><span class="op">=</span><div class="side">${sticks(tot)}<span class="cnt">${tot} stickor</span></div></div>`,type:'num',ans:x,
    steps:[`Kalla antalet i ask A för ${M(V('x'))}. Ask B har dubbelt så många, alltså ${M('2'+V('x'))}.`,`Ekvation:<div class="calc">${M(`${V('x')} + 2${V('x')} + ${m} = ${tot}`)}</div><div class="calc">${M(`3${V('x')} + ${m} = ${tot}`)}</div>`,
      `Subtrahera ${m}: ${M(`3${V('x')} = ${tot-m}`)}. Dividera med 3: ${M(V('x')+' = '+x)}.`,`Ask A har ${x} och ask B har ${2*x}. Kontroll: ${M(`${x} + ${2*x} + ${m} = ${tot}`)} ✓`],final:`Svar: ${x} stickor i ask A`};}

function eqBoth(){const v=pick(['x','y','z']);let x,a,b,c,d;
  do{x=R(1,10);c=R(1,5);a=c+R(1,4);b=R(1,15);d=(a-c)*x+b;}while(d===b);
  const k=a-c,L=`${a}${V(v)} + ${b}`,Rr=`${coefV(c,v)} + ${d}`;
  return{q:`Lös ekvationen: <span class="big">${M(L+' = '+Rr)}</span>`,type:'num',ans:x,
    steps:[`Det finns ${M(V(v))} på båda sidor. Samla först alla ${M(V(v))} på samma sida.${balanceSVG([...BX(a),BN(b)],[...BX(c),BN(d)],v)}${balLegend(v)}`,
      `Subtrahera ${M(coefV(c,v))} på båda sidor:<div class="calc">${M(`${a}${V(v)} − ${coefV(c,v)} + ${b} = ${d}`)}</div><div class="calc">${M(`${coefV(k,v)} + ${b} = ${d}`)}</div>${balanceSVG([...BX(k),BN(b),...BX(c,1)],[BN(d),...BX(c,1)],v)}`,
      `Subtrahera ${b} på båda sidor:<div class="calc">${M(`${coefV(k,v)} = ${d-b}`)}</div>${balanceSVG([...BX(k),BN(b,1)],[BN(d-b),BN(b,1)],v)}`,
      (k===1?`Nu står ${M(V(v))} ensam: ${M(V(v)+' = '+x)}`:`Dividera båda sidor med ${k}:<div class="calc">${M(V(v)+' = '+(d-b)+' / '+k+' = '+x)}</div>`)+balanceSVG(BX(k),[...Array(k)].map(()=>BN(x)),v),
      `Kontrollera: vänster led ${M(`${a} · ${x} + ${b} = ${a*x+b}`)}, höger led ${M(`${c} · ${x} + ${d} = ${c*x+d}`)} ✓`],final:`Svar: ${M(V(v)+' = '+x)}`};}
function eqParen(){const v=pick(['x','y','z']),a=R(2,6),minus=Math.random()<.4;let x,b;do{x=R(1,12);b=R(1,9);}while(minus&&x<=b);
  const inner=minus?x-b:x+b,c=a*inner,op=minus?'−':'+';
  return{q:`Lös ekvationen: <span class="big">${M(`${a}(${V(v)} ${op} ${b}) = ${c}`)}</span>`,type:'num',ans:x,
    steps:[`${M(`${a}(${V(v)} ${op} ${b})`)} betyder ${M(`${a} · (${V(v)} ${op} ${b})`)}: ${a} gånger hela parentesen.`,
      `Dividera båda sidor med ${a}, så försvinner gångertecknet framför parentesen:<div class="calc">${M(`${V(v)} ${op} ${b} = ${c} / ${a}`)}</div><div class="calc">${M(`${V(v)} ${op} ${b} = ${inner}`)}</div>`,
      `${minus?'Addera':'Subtrahera'} ${b} på båda sidor:<div class="calc">${M(`${V(v)} = ${inner} ${minus?'+':'−'} ${b} = ${x}`)}</div>`,
      `Kontrollera: ${M(`${a}(${x} ${op} ${b}) = ${a} · ${inner} = ${c}`)} ✓`],final:`Svar: ${M(V(v)+' = '+x)}`};}
const GEN_NUM3=()=>numTask([()=>['(',R(2,9),'+',R(2,9),')','·',R(2,5),'−',R(2,12)],()=>{const c=R(2,6);return[R(2,6),'·','(',c+R(1,6),'−',c,')','+',R(2,15)];},
  ()=>{const c=R(2,5),q=R(2,6),b=R(1,c*q-1);return['(',c*q+b,'−',b,')','/',c];},()=>[R(2,20),'+','(',R(2,6),'+',R(2,6),')','·',R(2,4)],()=>{const b=R(2,6);return['(',R(6,12),'−',b,')','·','(',R(1,4),'+',R(1,4),')'];}]);

/* ---------- Proportionalitet & koordinatsystem ---------- */
function propPrice(){const C=[
   {t:(n,c,m)=>`${n} kg äpplen kostar ${c} kr. Vad kostar ${m} kg?`,one:'1 kg',qu:'kg',u:'kr',p:[12,32]},
   {t:(n,c,m)=>`${pick(['Elin','Hugo','Alva','Noah'])} tjänar ${c} kr på ${n} timmar. Hur mycket tjänar hen på ${m} timmar?`,one:'1 timme',qu:'timmar',u:'kr',p:[9,16],mul:10},
   {t:(n,c,m)=>`En bil kör ${c} km på ${n} timmar med samma fart hela tiden. Hur långt kör den på ${m} timmar?`,one:'1 timme',qu:'timmar',u:'km',p:[5,9],mul:10},
   {t:(n,c,m)=>`${n} biobiljetter kostar ${c} kr. Vad kostar ${m} biljetter?`,one:'1 biljett',qu:'biljetter',u:'kr',p:[9,14],mul:10},
   {t:(n,c,m)=>`Till ${n} portioner gröt behövs ${c} dl mjölk. Hur många dl mjölk behövs till ${m} portioner?`,one:'1 portion',qu:'portioner',u:'dl',p:[2,4]}];
  const ctx=pick(C),p=R(...ctx.p)*(ctx.mul||1),n=R(2,6);let m;do{m=R(2,10);}while(m===n);
  return{q:ctx.t(n,p*n,m),type:'num',ans:p*m,
    steps:[`Det är proportionalitet: dubbelt så mycket av det ena ger dubbelt så mycket av det andra.`,`Räkna först ut hur mycket det blir för ${ctx.one}:<div class="calc">${M(`${p*n} / ${n} = ${p}`)} ${ctx.u}</div>${dnlSVG(n,m,p,ctx.qu,ctx.u,1)}<div class="vis vis-cap">Övre linjen och undre linjen hör ihop. Dividerar du med ${n} upptill måste du dividera med ${n} nertill också.</div>`,`Multiplicera med ${m}:<div class="calc">${M(`${m} · ${p} = ${p*m}`)} ${ctx.u}</div>${dnlSVG(n,m,p,ctx.qu,ctx.u,2)}`],final:`Svar: ${p*m} ${ctx.u}`};}
function propTable(){const k=R(2,9),xs=shuffle([1,2,3,4,5,6,8,10]).slice(0,4).sort((a,b)=>a-b),ys=xs.map(x=>k*x),mi=R(0,3),row=Math.random()<.3?'x':'y';
  const j=mi===0?1:0;const ans=row==='y'?ys[mi]:xs[mi];
  return{q:`${M(V('x'))} och ${M(V('y'))} är proportionella. Vilket tal ska stå i den gula rutan?${tableHTML(xs,ys,{row,i:mi})}`,type:'num',ans,
    steps:[`Vid proportionalitet är ${M(V('y')+' / '+V('x'))} alltid samma tal, proportionalitetskonstanten ${M(V('k'))}.`,`Använd en hel kolumn: ${M(V('k')+' = '+ys[j]+' / '+xs[j]+' = '+k)}. Alltså gäller ${M(V('y')+' = '+k+V('x'))}.${tableArrowHTML(xs,ys,k,{row,i:mi},true)}<div class="vis vis-cap">Varje ${M(V('y'))} är ${k} gånger så stort som ${M(V('x'))} ovanför.</div>`,
      (row==='y'?`${M(V('y')+' = '+k+' · '+xs[mi]+' = '+ys[mi])}`:`${M(V('y'))} ska vara ${ys[mi]}. Då är ${M(V('x')+' = '+ys[mi]+' / '+k+' = '+xs[mi])}`)+tableArrowHTML(xs,ys,k,{row,i:mi})],final:`Svar: ${ans}`};}
function propYesNo(){const k=R(2,6),prop=Math.random()<.5,mm=prop?0:R(1,5),xs=shuffle([1,2,3,4,5,6]).slice(0,4).sort((a,b)=>a-b),ys=xs.map(x=>k*x+mm);
  const qs=xs.map((x,i)=>ys[i]/x);
  return{q:`Är ${M(V('x'))} och ${M(V('y'))} proportionella? Svara <b>ja</b> eller <b>nej</b>.${tableHTML(xs,ys)}`,type:'text',ans:[prop?'ja':'nej'],show:prop?'ja':'nej',
    steps:[`Räkna ut ${M(V('y')+' / '+V('x'))} i varje kolumn. Är det samma tal hela tiden är det proportionalitet.`,xs.map((x,i)=>M(ys[i]+' / '+x+' = '+fmt(qs[i]))).join(' &nbsp; ')+tableQuotHTML(xs,ys)+`<div class="vis vis-cap">${prop?'Alla kvoter är lika – gröna.':'Kvoterna är olika.'}</div>`,
      prop?`Kvoten är alltid ${k}. Tabellen visar proportionalitet (${M(V('y')+' = '+k+V('x'))}).`:`Kvoten ändras – alltså är det inte proportionalitet. (Tips: om ${M(V('x'))} fördubblas blir ${M(V('y'))} inte dubbelt så stort.)`],final:`Svar: ${prop?'ja':'nej'}`};}

/* ---------- Koordinatsystem: nivå 1 = första kvadranten (0–8), nivå 2 = alla fyra (−10 till 10) ---------- */
const CR=lvl=>lvl===2?{min:-10,max:10}:{min:0,max:8};
const rc=lvl=>lvl===2?R(-10,10):R(0,8);
const par=v=>v<0?`(${fmt(v)})`:fmt(v);
function dirText(x,y){const h=x===0?'står kvar på y-axeln':`går ${Math.abs(x)} steg åt ${x>0?'höger':'vänster'}`;const v=y===0?'stannar på x-axeln':`${Math.abs(y)} steg ${y>0?'uppåt':'nedåt'}`;return x===0?`Du ${h} och går ${v}`:`Du ${h} och sedan ${v}`;}
function coordRead(lvl){let x,y;do{x=rc(lvl);y=rc(lvl);}while((x===0&&y===0)||(lvl===2&&x>=0&&y>=0&&Math.random()<.8));const l=pick(['A','B','C','D','P']);
  const st=[`En punkts koordinater skrivs ${M('('+V('x')+', '+V('y')+')')} – först hur långt åt sidan, sedan hur långt upp eller ner.`];
  if(lvl===2){st.push(`Gå rakt ${y>=0?'ner':'upp'} från punkten till ${M(V('x'))}-axeln: du hamnar på ${fmt(x)}.`+(x<0?` Punkten ligger till <b>vänster</b> om origo, så ${M(V('x'))}-koordinaten är negativ.`:''));
    st.push(`Gå vågrätt från punkten till ${M(V('y'))}-axeln: du hamnar på ${fmt(y)}.`+(y<0?` Punkten ligger <b>under</b> origo, så ${M(V('y'))}-koordinaten är negativ.`:''));}
  else{st.push(`Gå rakt ner från punkten till ${M(V('x'))}-axeln: du hamnar på ${x}. Alltså ${M(V('x')+' = '+x)}.`,`Gå vågrätt från punkten till ${M(V('y'))}-axeln: du hamnar på ${y}. Alltså ${M(V('y')+' = '+y)}.`);}
  return{q:`Vilka koordinater har punkten ${l}?<div style="margin-top:8px">${gridSVG([{x,y,l}],0,CR(lvl))}</div>`,type:'point',ans:[x,y],show:M(`(${fmt(x)}, ${fmt(y)})`),
    steps:st,final:`Svar: ${M(`(${fmt(x)}, ${fmt(y)})`)}`};}
function coordFind(lvl){const L=['A','B','C','D'],pts=[],has=p=>pts.some(q=>q.x===p.x&&q.y===p.y);
  let T;do{T={x:rc(lvl),y:rc(lvl)};}while((T.x===0&&T.y===0)||(lvl===2&&(T.x===0||T.y===0||(T.x>0&&T.y>0))));pts.push(T);
  // fällor: omvänd ordning och (på nivå 2) fel tecken
  const traps=[{x:T.y,y:T.x}];if(lvl===2)traps.push({x:-T.x,y:T.y},{x:T.x,y:-T.y});
  shuffle(traps).forEach(p=>{if(pts.length<4&&!has(p))pts.push(p);});
  while(pts.length<4){const p={x:rc(lvl),y:rc(lvl)};if(!has(p)&&!(p.x===0&&p.y===0))pts.push(p);}
  const order=shuffle([0,1,2,3]),P=order.map(i=>({...pts[i]}));P.forEach((p,i)=>p.l=L[i]);const t=order.indexOf(0);
  return{q:`Vilken punkt har koordinaterna ${M(`(${fmt(T.x)}, ${fmt(T.y)})`)}? Svara med en bokstav.<div style="margin-top:8px">${gridSVG(P,0,CR(lvl))}</div>`,type:'text',ans:[L[t].toLowerCase()],show:L[t],
    steps:[`Börja i origo ${M('(0, 0)')}. Den första koordinaten säger hur långt åt sidan du ska gå, den andra hur långt upp eller ner.`+(lvl===2?' Negativt tal betyder vänster respektive nedåt.':''),
      `${dirText(T.x,T.y)}.`+(T.x!==T.y?` Se upp så att du inte blandar ihop med ${M(`(${fmt(T.y)}, ${fmt(T.x)})`)}!`:''),`Där ligger punkt ${L[t]}.`],final:`Svar: ${L[t]}`};}
function coordAxis(lvl){const onX=Math.random()<.5,L=['A','B','C','D'],pts=[],t=R(0,3);
  const nz=()=>{let v;do{v=rc(lvl);}while(v===0);return v;};
  for(let i=0;i<4;i++){let p;do{p=i===t?(onX?{x:nz(),y:0}:{x:0,y:nz()}):{x:nz(),y:nz()};}while(pts.some(q=>q.x===p.x&&q.y===p.y));pts.push(p);}
  pts.forEach((p,i)=>p.l=L[i]);const T=pts[t];
  return{q:`Vilken av punkterna ligger på ${M(V(onX?'x':'y'))}-axeln? Svara med en bokstav.<div style="margin-top:8px">${gridSVG(pts,0,CR(lvl))}</div>`,type:'text',ans:[L[t].toLowerCase()],show:L[t],
    steps:[`En punkt på ${M(V('x'))}-axeln har ${M(V('y')+' = 0')}. En punkt på ${M(V('y'))}-axeln har ${M(V('x')+' = 0')}.`,
      `Leta efter punkten där ${M(V(onX?'y':'x'))}-koordinaten är 0.`,`Punkt ${L[t]} har koordinaterna ${M(`(${fmt(T.x)}, ${fmt(T.y)})`)}.`],final:`Svar: ${L[t]}`};}

function propGraph(){const k=pick([1,2,0.5]);const xs=[1,2,3,4,5,6,7,8].filter(x=>k*x<=8&&Number.isInteger(k*x));const x=pick(xs.filter(v=>v>1)),y=k*x;
  const x0=k===0.5?2:1,y0=k*x0;
  return{q:`Grafen visar ett proportionellt samband. Vad är ${M(V('y'))} när ${M(V('x')+' = '+x)}?<div style="margin-top:8px">${gridSVG([],k)}</div>`,type:'num',ans:y,
    steps:[`En proportionell graf är en rät linje som går genom origo ${M('(0, 0)')}.`,`Läs av en punkt på linjen: när ${M(V('x')+' = '+x0)} är ${M(V('y')+' = '+fmt(y0))}. Då är ${M(V('k')+' = '+fmt(y0)+' / '+x0+' = '+fmt(k))}, alltså ${M(V('y')+' = '+(k===1?'':fmt(k))+V('x'))}.`,
      `Gå till ${M(V('x')+' = '+x)} på ${M(V('x'))}-axeln, upp till linjen och vågrätt till ${M(V('y'))}-axeln: ${M(V('y')+' = '+fmt(k)+' · '+x+' = '+fmt(y))}.<div class="vis" style="margin-top:8px">${gridSVG([{x,y,l:'',c:'#9a4f3d'}],k,{guide:{x,y}})}</div>`],final:`Svar: ${M(fmt(y))}`};}
/* =====================================================================
   Områden
   ===================================================================== */
const TOPICS=[
 {id:'prop',art:'<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 23H24M3 23V2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3 23L22 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',name:'Proportionalitet',icon:'y=kx',c:'#45765c',cl:'#e6eee6',desc:'Samband där två storheter ökar i samma takt.',
  gens:[],lv:[[propPrice],[propTable,propYesNo],[propGraph,propGraph,propPrice,propTable]],levels:{n:5,names:['Pris och mängd','Tabeller','Grafer och blandat']},
  theory:`<h3>Vad betyder proportionalitet?</h3><p>Två storheter är <b>proportionella</b> om de växer i samma takt: blir den ena dubbelt så stor, blir den andra också dubbelt så stor. Kvoten ${M(V('y')+' / '+V('x'))} är då alltid samma tal. Det talet kallas <b>proportionalitetskonstant</b> ${M(V('k'))}.</p>
   <div class="ex">${tableHTML([1,2,3,5],[4,8,12,20])}${M(V('k')+' = 8 / 2 = 4')} &nbsp;→&nbsp; ${M(V('y')+' = 4'+V('x'))}</div>
   <h3>Räkna med proportionalitet</h3><p>Räkna ut vad <i>en</i> kostar (eller väger, eller tar) först. Sedan multiplicerar du.</p>
   <div class="ex">3 kg kostar 54 kr. &nbsp;1 kg: ${M('54 / 3 = 18')} kr. &nbsp;5 kg: ${M('5 · 18 = 90')} kr.</div>
   <h3>Grafen</h3><p>Ritar man ett proportionellt samband i ett koordinatsystem blir det en <b>rät linje genom origo</b>.</p>`},
 {id:'koord',art:'<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 2V24M2 13H24" stroke="currentColor" stroke-width="1.6"/><circle cx="19" cy="7" r="3" fill="#9a4f3d"/></svg>',name:'Koordinatsystem',icon:'(x,y)',c:'#5e7f78',cl:'#e4ecea',desc:'Läs av och hitta punkter med hjälp av koordinater.',
  gens:[coordRead,coordRead,coordFind,coordAxis],levels:{n:5,names:['Första kvadranten','Alla fyra kvadranter'],split:[0.4],top:'Hela koordinatsystemet, från −10 till 10',up:'Rätt! Du klarar första kvadranten. Nästa uppgift använder <b>alla fyra kvadranter</b>, med koordinater från −10 till 10.'},
  theory:`<h3>Axlar och origo</h3><p>Ett koordinatsystem har en vågrät <b>${V('x')}-axel</b> och en lodrät <b>${V('y')}-axel</b>. De möts i <b>origo</b>, ${M('(0, 0)')}.</p>
   <h3>Koordinater</h3><p>En punkt beskrivs med två tal, ${M('('+V('x')+', '+V('y')+')')}. Det första talet säger hur långt åt sidan, det andra hur långt upp eller ner.</p>
   <div class="ex">Punkten ${M('(5, 2)')}: gå 5 steg åt höger och sedan 2 steg uppåt.</div>
   <p><b>Minnesregel:</b> först ${M(V('x'))}, sedan ${M(V('y'))} – ”gå in i huset innan du går upp för trappan”. ${M('(5, 2)')} och ${M('(2, 5)')} är olika punkter!</p>
   <h3>Negativa koordinater</h3><p>Axlarna fortsätter förbi origo. Till vänster om origo är ${M(V('x'))} negativt, och under origo är ${M(V('y'))} negativt.</p>
   <div class="ex">Punkten ${M('(−4, 3)')}: gå 4 steg åt <b>vänster</b> och 3 steg uppåt.<br>Punkten ${M('(2, −6)')}: gå 2 steg åt höger och 6 steg <b>nedåt</b>.</div>
   <h3>De fyra kvadranterna</h3><p>Axlarna delar koordinatsystemet i fyra delar, <b>kvadranter</b>. De numreras moturs med början uppe till höger.</p>
   <div style="margin:8px 0">${gridSVG([],0,{min:-10,max:10,quads:true}).replace('<svg ','<svg style="max-width:300px" ')}</div>
   <div class="ex">Kvadrant 1: ${M('(+, +)')} &nbsp; Kvadrant 2: ${M('(−, +)')} &nbsp; Kvadrant 3: ${M('(−, −)')} &nbsp; Kvadrant 4: ${M('(+, −)')}</div>
   <h3>Punkter på axlarna</h3><p>En punkt på ${M(V('x'))}-axeln har ${M(V('y')+' = 0')}, till exempel ${M('(4, 0)')}. En punkt på ${M(V('y'))}-axeln har ${M(V('x')+' = 0')}, till exempel ${M('(0, −3)')}.</p>`},
 {id:'num',art:'<svg viewBox="0 0 30 26" aria-hidden="true"><text x="15" y="17" text-anchor="middle" style="font-family:\'STIX Two Text\',serif;font-size:11px" fill="currentColor">2+3·4</text><path d="M14 20h12" stroke="currentColor" stroke-width="1.4"/></svg>',name:'Numeriska uttryck och prioriteringsregler',icon:'2+3·4',c:'#6e7a66',cl:'#eaede4',desc:'I vilken ordning räknar man när ett uttryck har flera räknesätt?',
  gens:[],lv:[[GEN_NUM[0]],[GEN_NUM[1],GEN_NUM[2]],[GEN_NUM[3],GEN_NUM3]],levels:{n:5,names:['Två räknesätt','Tre eller fler räknesätt','Parenteser']},
  theory:`<h3>Prioriteringsregler</h3><p>När ett uttryck innehåller flera räknesätt räknar man i den här ordningen:</p>
   <ol class="rules"><li><b>Parenteser</b></li><li><b>Multiplikation och division</b></li><li><b>Addition och subtraktion</b></li></ol>
   <p>Räknesätt på samma nivå räknas från vänster till höger.</p>
   <div class="ex">${M('7 + 3 · 4 = 7 + 12 = 19')}<br>${M('(7 + 3) · 4 = 10 · 4 = 40')}<br>${M('20 − 8 / 2 = 20 − 4 = 16')}</div>
   <p><b>Vanligt fel:</b> att räkna från vänster rakt igenom. ${M('7 + 3 · 4')} är <i>inte</i> 40!</p>`},
 {id:'alg',art:'<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M7 9h12l2 14H5z" fill="#d9c4a6" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M9 9c0-4 8-4 8 0" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="13" y="20" text-anchor="middle" style="font-family:\'STIX Two Text\',serif;font-style:italic;font-size:9px" fill="#4a3a31">x</text></svg>',name:'Algebraiska uttryck',icon:'x+5',c:'#6b4f41',cl:'#f0e8e2',desc:'Uttryck med bokstäver (variabler) – teckna dem och räkna ut deras värde.',
  gens:[],lv:[[()=>valueTask(0),()=>valueTask(1)],[()=>writeExprTask('easy'),()=>writeExprTask('easy'),()=>valueTask(2)],[()=>writeExprTask('hard')]],levels:{n:5,names:['Värdet av uttryck','Teckna uttryck','Uttryck i vardagen']},
  theory:`<h3>Variabler</h3><p>En bokstav i ett uttryck, till exempel ${M(V('x'))}, står för ett tal som kan variera. Den kallas <b>variabel</b>.</p>
   <p>${M('3'+V('x'))} betyder ${M('3 · '+V('x'))}. Man skriver inte ut gångertecknet framför en bokstav.</p>
   <h3>Teckna ett uttryck</h3><div class="ex">4 mer än ${M(V('x'))}: ${M(V('x')+' + 4')}<br>4 mindre än ${M(V('x'))}: ${M(V('x')+' − 4')}<br>4 gånger så mycket som ${M(V('x'))}: ${M('4'+V('x'))}<br>${M(V('x'))} delat i 4 delar: ${M(frac(V('x'),4))}</div>
   <h3>Värdet av ett uttryck</h3><p>Byt ut bokstaven mot talet och räkna med prioriteringsreglerna.</p>
   <div class="ex">${M('15 − 2'+V('y'))} för ${M(V('y')+' = 4')}: &nbsp;${M('15 − 2 · 4 = 15 − 8 = 7')}</div>`},
 {id:'forenk',art:'<svg viewBox="0 0 28 22" aria-hidden="true"><rect x="1" y="2" width="12" height="9" rx="2" fill="#ecdfc9" stroke="#9a7c58"/><rect x="15" y="2" width="12" height="9" rx="2" fill="#ecdfc9" stroke="#9a7c58"/><rect x="8" y="13" width="12" height="8" rx="2" fill="#dfe8d6" stroke="#5f8a6e"/></svg>',name:'Förenkling',icon:'3x+x',c:'#9a7c58',cl:'#f3ece1',desc:'Slå ihop termer av samma sort så att uttrycket blir kortare.',
  gens:[],lv:[[()=>simplifyTask(0)],[()=>simplifyTask(2)],[()=>simplifyTask(1),()=>simplifyTask(3)]],levels:{n:5,names:['En variabel','Variabler och tal','Två variabler']},
  theory:`<h3>Termer av samma sort</h3><p>Ett uttryck består av <b>termer</b> som skiljs åt av plus- och minustecken. Bara termer av samma sort kan slås ihop – ${M(V('x'))}-termer med ${M(V('x'))}-termer, ${M(V('y'))}-termer med ${M(V('y'))}-termer och vanliga tal med vanliga tal.</p>
   <div class="ex">${M('4'+V('x')+' + 2'+V('x')+' = 6'+V('x'))} &nbsp;(4 stycken ${M(V('x'))} och 2 stycken ${M(V('x'))})</div>
   <div class="ex">${M('5'+V('a')+' + 3'+V('b')+' − 2'+V('a')+' + '+V('b'))} = ${M('(5'+V('a')+' − 2'+V('a')+') + (3'+V('b')+' + '+V('b')+')')} = ${M('3'+V('a')+' + 4'+V('b'))}</div>
   <p><b>Kom ihåg:</b> ${M(V('x'))} betyder ${M('1'+V('x'))}. Tecknet <i>framför</i> en term hör till termen när du flyttar den.</p>`},
 {id:'monster',art:'<svg viewBox="0 0 28 22" aria-hidden="true" fill="currentColor"><circle cx="3" cy="19" r="2"/><circle cx="9" cy="19" r="2"/><circle cx="9" cy="13" r="2"/><circle cx="15" cy="19" r="2"/><circle cx="15" cy="13" r="2"/><circle cx="15" cy="7" r="2"/><circle cx="21" cy="19" r="2"/><circle cx="21" cy="13" r="2"/><circle cx="21" cy="7" r="2"/><circle cx="21" cy="1.5" r="1.5"/></svg>',name:'Mönster',icon:'1 4 9',c:'#5f8a6e',cl:'#e7f0e6',desc:'Talföljder och figurmönster – hitta regeln och fortsätt mönstret.',
  gens:[],lv:[[seqArith],[seqGeo,seqGrowing,seqSquares],[seqFormula,figTask,figTask]],levels:{n:5,names:['Lika stora steg','Andra talföljder','Figurer och formler']},
  theory:`<h3>Talföljder</h3><p>Leta efter regeln. Börja med att räkna <b>skillnaden</b> (differensen) mellan talen som står bredvid varandra.</p>
   <div class="ex">3, 7, 11, 15 … &nbsp;ökar med 4 varje gång.<br>2, 6, 18, 54 … &nbsp;multipliceras med 3 varje gång.<br>1, 3, 6, 10 … &nbsp;skillnaden växer: 2, 3, 4 …<br>1, 4, 9, 16 … &nbsp;kvadrattal: ${M('1·1, 2·2, 3·3 …')}</div>
   <h3>Formel för en talföljd</h3><p>Om skillnaden alltid är densamma kan talföljden skrivas med en formel, t.ex. ${M('4'+V('n')+' − 1')}, där ${M(V('n'))} är talets nummer. Tal nummer 10 blir ${M('4 · 10 − 1 = 39')}.</p>
   <h3>Figurmönster</h3><p>Räkna i de första figurerna, se hur mycket det ökar per figur och försök beskriva figur ${M(V('n'))} med ett uttryck.</p>`},
 {id:'ekv',art:'<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M3 9H25M14 9V21M8 21H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="2" y="2" width="7" height="6" rx="1.5" fill="#d9c4a6"/><rect x="19" y="2" width="7" height="6" rx="1.5" fill="#45765c"/></svg>',name:'Ekvationer',icon:'x=?',c:'#3e5a4b',cl:'#e3ebe5',desc:'Hitta värdet på det okända talet så att båda sidor blir lika.',
  gens:[],lv:[[()=>eqTask(0),()=>boxTask(1)],[()=>eqTask(1),()=>eqTask(2),()=>eqTask(3),()=>boxTask(2)],[eqBoth,eqParen]],levels:{n:5,names:['Ett steg med plus','Minus och division','x på båda sidor och parenteser']},
  theory:`<h3>Vad är en ekvation?</h3><p>En ekvation är en likhet där ett tal är okänt. Tänk på en våg i balans: det du gör på ena sidan måste du göra på andra sidan också.</p>
   ${balanceSVG([...BX(3),BN(5)],[BN(20)],'x')}<p class="vis vis-cap">Vågen visar ${M('3'+V('x')+' + 5 = 20')}: tre askar och en vikt på 5 väger lika mycket som 20.</p>
   <h3>Gör det motsatta</h3><ul class="rules"><li>${M('+')} tas bort med ${M('−')} (och tvärtom)</li><li>${M('·')} tas bort med ${M('/')} (och tvärtom)</li></ul>
   <div class="ex">${M('3'+V('x')+' + 5 = 20')}<br>${M('3'+V('x')+' = 15')} &nbsp;<small>(−5 på båda sidor)</small><br>${M(V('x')+' = 5')} &nbsp;<small>(/3 på båda sidor)</small></div>
   <p><b>Kontrollera alltid:</b> ${M('3 · 5 + 5 = 20')} ✓</p>
   <h3>${M(V('x'))} på båda sidor</h3><p>Samla först alla ${M(V('x'))} på samma sida genom att subtrahera den minsta ${M(V('x'))}-termen från båda sidor.</p>
   <div class="ex">${M('5'+V('x')+' + 2 = 3'+V('x')+' + 10')}<br>${M('2'+V('x')+' + 2 = 10')} &nbsp;<small>(−3${V('x')} på båda sidor)</small><br>${M('2'+V('x')+' = 8')} &nbsp;<small>(−2)</small><br>${M(V('x')+' = 4')} &nbsp;<small>(/2)</small></div>
   <h3>Ekvationer med parentes</h3><p>${M('4('+V('x')+' + 3)')} betyder 4 gånger hela parentesen. Dividera båda sidor med talet framför parentesen först.</p>
   <div class="ex">${M('4('+V('x')+' + 3) = 28')}<br>${M(V('x')+' + 3 = 7')} &nbsp;<small>(/4 på båda sidor)</small><br>${M(V('x')+' = 4')} &nbsp;<small>(−3)</small></div>`}
];

registerChapter({id:'algebra',topics:TOPICS});
})();
