/* =====================================================================
   Motor: gemensam för alla kapitel
   ===================================================================== */
const ICON={
 chart:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 pen:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
 check:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/></svg>',
 book:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 8h6"/></svg>',
 bulb:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
 doc:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>'
};
/* =====================================================================
   Hjälpfunktioner
   ===================================================================== */
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const fmt=n=>{const r=Math.round(n*1000)/1000;return (r<0?'−':'')+String(Math.abs(r)).replace('.',',');};
const M=s=>`<span class="m">${s}</span>`;
const V=v=>`<i>${v}</i>`;
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const coefV=(c,v)=>(c===1?'':c)+V(v);           // 3x, x
const coefS=(c,v)=>(c===1?'':c+'*')+v;          // för tolkaren

/* ---------- Numeriska uttryck: stegvis beräkning ---------- */
function show(t){let s='';t.forEach((x,i)=>{if(typeof x==='number')s+=fmt(x);else if(x==='(')s+='(';else if(x===')')s+=')';else s+=' '+x+' ';});return s;}
function apply(a,op,b){return op==='·'?a*b:op==='/'?a/b:op==='+'?a+b:a-b;}
function evalFlat(t){t=t.slice();let i;while((i=t.findIndex(x=>x==='·'||x==='/'))>=0)t.splice(i-1,3,apply(t[i-1],t[i],t[i+1]));while(t.length>1)t.splice(0,3,apply(t[0],t[1],t[2]));return t[0];}
/* Visuellt stöd: markerar den del som räknas och visar resultatet under en klammer */
function markHTML(t,a,b,v){const pre=show(t.slice(0,a)),mid=show(t.slice(a,b+1)),post=show(t.slice(b+1));
  return `<div class="vis vis-num">${M(`${pre}<span class="grp"><span class="grp-e">${mid.trim()}</span><span class="grp-r">${fmt(v)}</span></span>${post}`)}</div>`;}
function evalSteps(tokens){
  const steps=[];let t=tokens.slice(),i;
  while(t.includes('(')){
    const c=t.indexOf(')'),o=t.lastIndexOf('(',c),inner=t.slice(o+1,c),v=evalFlat(inner),mk=markHTML(t,o,c,v);
    t.splice(o,c-o+1,v);
    steps.push(`Räkna parentesen först: ${M(show(inner)+' = '+fmt(v))}${mk}<div class="calc">${M(show(t))}</div>`);
  }
  while((i=t.findIndex(x=>x==='·'||x==='/'))>=0){
    const a=t[i-1],op=t[i],b=t[i+1],v=apply(a,op,b),mk=markHTML(t,i-1,i+1,v);t.splice(i-1,3,v);
    steps.push(`Räkna ${op==='·'?'multiplikationen':'divisionen'} först: ${M(fmt(a)+' '+op+' '+fmt(b)+' = '+fmt(v))}${mk}<div class="calc">${M(show(t))}</div>`);
  }
  while(t.length>1){
    const a=t[0],op=t[1],b=t[2],v=apply(a,op,b),more=t.length>3,mk=more?markHTML(t,0,2,v):'';t.splice(0,3,v);
    steps.push(`${op==='+'?'Addera':'Subtrahera'}${more?' (från vänster)':''}: ${M(fmt(a)+' '+op+' '+fmt(b)+' = '+fmt(v))}${mk}${t.length>1?`<div class="calc">${M(show(t))}</div>`:''}`);
  }
  return {v:t[0],steps};
}

/* ---------- Tolk för algebraiska svar ---------- */
function tokenize(s){
  s=s.toLowerCase().replace(/[·×⋅∙*]/g,'*').replace(/[−–—]/g,'-').replace(/÷|:/g,'/').replace(/,/g,'.');
  const out=[];let i=0;
  while(i<s.length){const ch=s[i];
    if(/\s/.test(ch)){i++;continue;}
    if(/[0-9.]/.test(ch)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;const n=s.slice(i,j);if((n.match(/\./g)||[]).length>1||n==='.')throw 0;out.push({t:'n',v:parseFloat(n)});i=j;continue;}
    if(/[a-z]/.test(ch)){out.push({t:'v',v:ch});i++;continue;}
    if('+-*/()'.includes(ch)){out.push({t:ch});i++;continue;}
    throw 0;
  }
  const res=[];
  for(const b of out){const a=res[res.length-1];
    if(a&&(a.t==='n'||a.t==='v'||a.t===')')&&(b.t==='n'||b.t==='v'||b.t==='('))res.push({t:'*'});
    res.push(b);}
  return res;
}
function parse(tk){let p=0;const pk=()=>tk[p];
  const expr=()=>{let n=term();while(pk()&&(pk().t==='+'||pk().t==='-')){const op=tk[p++].t;n={op,l:n,r:term()};}return n;};
  const term=()=>{let n=un();while(pk()&&(pk().t==='*'||pk().t==='/')){const op=tk[p++].t;n={op,l:n,r:un()};}return n;};
  const un=()=>{if(pk()&&pk().t==='-'){p++;return{op:'neg',l:un()};}if(pk()&&pk().t==='+'){p++;return un();}return prim();};
  const prim=()=>{const t=tk[p++];if(!t)throw 0;if(t.t==='n')return{num:t.v};if(t.t==='v')return{v:t.v};
    if(t.t==='('){const n=expr();if(!pk()||pk().t!==')')throw 0;p++;return n;}throw 0;};
  const n=expr();if(p!==tk.length)throw 0;return n;}
function evalTree(n,env){if(n.num!==undefined)return n.num;
  if(n.v!==undefined){if(!(n.v in env))env[n.v]=1.37+Math.random()*4.1;return env[n.v];}
  const l=evalTree(n.l,env);if(n.op==='neg')return -l;const r=evalTree(n.r,env);
  return n.op==='+'?l+r:n.op==='-'?l-r:n.op==='*'?l*r:l/r;}
function countTerms(tk){let d=0,c=1;tk.forEach((t,i)=>{if(t.t==='(')d++;else if(t.t===')')d--;
  else if((t.t==='+'||t.t==='-')&&d===0&&i>0&&['n','v',')'].includes(tk[i-1].t))c++;});return c;}
function exprEqual(a,b){const ta=parse(tokenize(a)),tb=parse(tokenize(b));
  for(let k=0;k<5;k++){const env={};const va=evalTree(ta,env),vb=evalTree(tb,env);
    if(!isFinite(va)||Math.abs(va-vb)>1e-7*Math.max(1,Math.abs(vb)))return false;}return true;}
function stripUnits(s){return s.replace(/\b(kr|cm|km|dl|kg|st)\b\.?/gi,'').replace(/år/gi,'').trim();}
function parseNum(s){s=stripUnits(s).replace(/^[a-z]\s*=\s*/i,'').replace(/[−–]/g,'-').replace(/\s/g,'').replace(',','.');
  return /^-?\d+(\.\d+)?$/.test(s)?parseFloat(s):null;}

/* Rättning: {ok:true/false, msg?} – ok:null betyder fel format */
function check(task,input){
  const s=input.trim();if(!s)return{ok:null,msg:'Skriv ett svar först.'};
  if(task.type==='num'){const v=parseNum(s);if(v===null)return{ok:null,msg:'Skriv bara ett tal som svar.'};return{ok:Math.abs(v-task.ans)<1e-9};}
  if(task.type==='text'||task.type==='cells'){return{ok:task.ans.includes(s.toLowerCase().replace(/[.\s!]/g,''))};}
  if(task.type==='point'){const m=s.replace(/[−–]/g,'-').match(/-?\d+/g);
    if(!m||m.length!==2)return{ok:null,msg:'Skriv koordinaterna som (x, y), t.ex. (3, 5).'};
    return{ok:+m[0]===task.ans[0]&&+m[1]===task.ans[1]};}
  if(task.type==='expr'){let eq;try{eq=exprEqual(stripUnits(s),task.ans);}catch(e){return{ok:null,msg:'Det gick inte att läsa uttrycket. Skriv t.ex. 3x + 2'};}
    if(eq&&task.terms&&countTerms(tokenize(stripUnits(s)))>task.terms)return{ok:false,msg:'Värdet stämmer, men uttrycket går att förenkla mer.'};
    return{ok:eq};}
}
const HINT={num:'',expr:'',point:'',text:''};

/* ---------- Ritfunktioner ---------- */
function gridSVG(pts,k,opt){opt=opt||{};const mn=opt.min??0,mx=opt.max??8,full=mn<0,s=full?21:30,pad=full?24:32,n=mx-mn,W=pad*2+n*s,H=W;
  const X=v=>pad+(v-mn)*s,Y=v=>H-pad-(v-mn)*s,step=full?2:1;let g=`<svg class="cgrid" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for(let v=mn;v<=mx;v++){g+=`<line class="gl${full&&v%5===0?' gl5':''}" x1="${X(v)}" y1="${Y(mn)}" x2="${X(v)}" y2="${Y(mx)}"/><line class="gl${full&&v%5===0?' gl5':''}" x1="${X(mn)}" y1="${Y(v)}" x2="${X(mx)}" y2="${Y(v)}"/>`;}
  if(opt.quads)[[1,1,'1'],[-1,1,'2'],[-1,-1,'3'],[1,-1,'4']].forEach(([a,b,t])=>{g+=`<text class="ql" x="${X(a*mx/2)}" y="${Y(b*mx/2)+14}" text-anchor="middle">${t}</text>`;});
  const ax0=X(0),ay0=Y(0);
  g+=`<line class="ax" x1="${X(mn)-(full?8:0)}" y1="${ay0}" x2="${X(mx)+14}" y2="${ay0}"/><line class="ax" x1="${ax0}" y1="${Y(mn)+(full?8:0)}" x2="${ax0}" y2="${Y(mx)-14}"/>`;
  g+=`<polygon points="${X(mx)+18},${ay0} ${X(mx)+10},${ay0-4} ${X(mx)+10},${ay0+4}" fill="#4a443d"/><polygon points="${ax0},${Y(mx)-18} ${ax0-4},${Y(mx)-10} ${ax0+4},${Y(mx)-10}" fill="#4a443d"/>`;
  g+=`<text x="${X(mx)+10}" y="${ay0+16}" style="font-style:italic;font-size:13px">x</text><text x="${ax0-16}" y="${Y(mx)-8}" style="font-style:italic;font-size:13px">y</text>`;
  for(let v=mn;v<=mx;v++){if(v===0||v%step)continue;const t=fmt(v);
    g+=`<text class="nl" x="${X(v)}" y="${ay0+15}" text-anchor="middle">${t}</text><text class="nl" x="${ax0-6}" y="${Y(v)+4}" text-anchor="end">${t}</text>`;}
  g+=`<text class="nl" x="${ax0-6}" y="${ay0+15}" text-anchor="end">0</text>`;
  if(opt.guide){const G=opt.guide;g+=`<path d="M${X(G.x)},${Y(0)} L${X(G.x)},${Y(G.y)} L${X(0)},${Y(G.y)}" fill="none" stroke="#9a4f3d" stroke-width="2" stroke-dasharray="6 4"/>`;}
  if(k){const xe=Math.min(mx,mx/k);g+=`<line x1="${ax0}" y1="${ay0}" x2="${X(xe)}" y2="${Y(k*xe)}" stroke="#45765c" stroke-width="2.4" stroke-linecap="round"/>`;}
  pts.forEach(p=>{const px=X(p.x),py=Y(p.y),lx=p.x>=mx-1?-16:7;g+=`<circle cx="${px}" cy="${py}" r="5" fill="${p.c||'#6b4f41'}"/><text class="pl" x="${px+lx}" y="${py-7}">${p.l}</text>`;});
  return g+'</svg>';}
function stickLine(x1,y1,x2,y2){return `<line class="st" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle class="sth" cx="${x2}" cy="${y2}" r="2.8"/>`;}
function sticksSVG(n){const s=28,p=6,W=n*s+p*2,H=s+p*2;let g=`<svg width="${W}" height="${H}">`;
  for(let i=0;i<n;i++){g+=stickLine(p+i*s+3,p,p+(i+1)*s-3,p)+stickLine(p+i*s+3,p+s,p+(i+1)*s-3,p+s);}
  for(let i=0;i<=n;i++)g+=stickLine(p+i*s,p+s-3,p+i*s,p+3);return g+'</svg>';}
function dotsSVG(n){const s=14,p=6,W=n*s+p*2-4;let g=`<svg width="${W}" height="${W}">`;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)g+=`<circle cx="${p+3+i*s}" cy="${p+3+j*s}" r="4.5" fill="#45765c"/>`;return g+'</svg>';}
function crossSVG(n){const s=13,N=2*n+1,W=N*s+4;let g=`<svg width="${W}" height="${W}">`;
  const cell=(i,j)=>`<rect x="${2+i*s}" y="${2+j*s}" width="${s}" height="${s}" fill="#dfe8d6" stroke="#6e7a66" stroke-width="1.4"/>`;
  g+=cell(n,n);for(let k=1;k<=n;k++){g+=cell(n+k,n)+cell(n-k,n)+cell(n,n+k)+cell(n,n-k);}return g+'</svg>';}
function figRow(fn){return `<div class="figs">${[1,2,3].map(k=>`<figure>${fn(k)}<figcaption>Figur ${k}</figcaption></figure>`).join('')}</div>`;}
function seqHTML(arr,mi){return `<div class="seq">${arr.map((x,i)=>i===mi?'<span class="miss">?</span>':`<span>${fmt(x)}</span>`).join('')}</div>`;}
function tableHTML(xs,ys,miss){ // miss = {row:'x'|'y', i}
  const cell=(r,i,v)=>(miss&&miss.row===r&&miss.i===i)?'<td class="miss">?</td>':`<td>${fmt(v)}</td>`;
  return `<table class="vt"><tr><th>x</th>${xs.map((v,i)=>cell('x',i,v)).join('')}</tr><tr><th>y</th>${ys.map((v,i)=>cell('y',i,v)).join('')}</tr></table>`;}

const PROG={id:'progress',name:'Mina framsteg',icon:ICON.chart,c:'#45765c',cl:'#e6eee6'};
const PROV={id:'prov',name:'Provläge',icon:ICON.doc,c:'#4a3a31',cl:'#ede6dd'};
/* ---------- Kapitel ----------
   Varje kapitelfil (assets/js/chapters/<id>.js) anropar registerChapter.
   Namn, ikon och färg för kapitlet står i assets/js/site.js. */
const CHAPTERS={};
let CH=null,TOPICS=[],TOPIC={};
function registerChapter(c){const meta=(typeof SITE!=='undefined'&&SITE.chapters.find(x=>x.id===c.id))||{};CHAPTERS[c.id]=Object.assign({},meta,c);}
function useChapter(id){CH=CHAPTERS[id];TOPICS=CH.topics;TOPIC=Object.fromEntries(TOPICS.map(t=>[t.id,t]));}

const gensFor=(T,l)=>T.lv?T.lv[l-1]:T.gens;
const nLevels=T=>T.levels?T.levels.names.length:1;
function levelAt(T,c,share){if(!T.levels)return 1;const sp=T.levels.split||[...Array(nLevels(T)-1)].map((_,i)=>(i+1)/nLevels(T));let l=1;sp.forEach(f=>{if(c>=Math.round(share*f))l++;});return l;}
/* Bygger en blandad lista med uppgifter – svårare ju längre in man kommer */
function makeTasks(ids,n){const out=[],seen=new Set(),order=shuffle(ids),last={},cnt={};
  const share={};ids.forEach(id=>share[id]=Math.ceil(n/ids.length));
  for(let i=0;out.length<n&&i<n*20;i++){const id=order[out.length%order.length],T=TOPIC[id];
    const c=cnt[id]||0,lvl=levelAt(T,c,share[id]),G=gensFor(T,lvl);
    let g=pick(G);if(G.length>1&&g===last[id])g=pick(G);last[id]=g;
    const t=g(lvl);if(seen.has(t.q))continue;seen.add(t.q);t.topic=id;t.lvl=lvl;cnt[id]=c+1;out.push(t);}
  return out;}


/* =====================================================================
   Mina framsteg – sparas i elevens webbläsare (localStorage)
   ===================================================================== */
const PASS=0.7, PKEY='matte-framsteg';
const memStore={};
/* Data: {v:2, name, days:{'2026-12-20':{practice:{'algebra/ekv':{right,lvl}}, tests:[{ch,kind,ids,score,total,per,t}]}}} */
function migrateOld(){try{const old=JSON.parse(localStorage.getItem('algebra-framsteg')||'null');if(!old||!old.days)return null;
  const d={v:2,name:old.name||'',days:{}};Object.entries(old.days).forEach(([k,day])=>{const nd={practice:{},tests:[]};
    Object.entries(day.practice||{}).forEach(([t,e])=>nd.practice['algebra/'+t]=e);(day.tests||[]).forEach(t=>nd.tests.push(Object.assign({ch:'algebra'},t)));d.days[k]=nd;});
  localStorage.setItem(PKEY,JSON.stringify(d));localStorage.removeItem('algebra-framsteg');return d;}catch(e){return null;}}
function loadP(){try{const d=JSON.parse(localStorage.getItem(PKEY)||'null');if(d&&d.days)return d;const m=migrateOld();if(m)return m;}catch(e){}return memStore.d||{v:2,name:'',days:{}};}
function saveP(d){memStore.d=d;try{localStorage.setItem(PKEY,JSON.stringify(d));}catch(e){}}
function dayKey(t){const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dayOf(d,k){return d.days[k]||(d.days[k]={practice:{},tests:[]});}
function logPractice(topic,lvl){const d=loadP(),day=dayOf(d,dayKey()),key=CH.id+'/'+topic,e=day.practice[key]||(day.practice[key]={right:0,tried:0,lvl:1});e.right++;e.lvl=Math.max(e.lvl,lvl);saveP(d);}
function logLevel(topic,lvl){const d=loadP(),day=dayOf(d,dayKey()),key=CH.id+'/'+topic,e=day.practice[key]||(day.practice[key]={right:0,tried:0,lvl:1});e.lvl=Math.max(e.lvl,lvl);saveP(d);}
function logAttempt(topic){const d=loadP(),day=dayOf(d,dayKey()),key=CH.id+'/'+topic,e=day.practice[key]||(day.practice[key]={right:0,tried:0,lvl:1});e.tried=(e.tried||0)+1;saveP(d);}
function logTest(kind,ids,score,total,per){const d=loadP();dayOf(d,dayKey()).tests.push({ch:CH.id,kind,ids,score,total,per,t:Date.now()});saveP(d);}
const passed=(a,b)=>b>0&&a/b>=PASS-1e-9;

/* =====================================================================
   Gemensamt för alla sidor
   ===================================================================== */
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setColors(t){document.documentElement.style.setProperty('--c',t.c);document.documentElement.style.setProperty('--cl',t.cl);}
const gradeOf=id=>SITE.grades.find(g=>g.id===id)||{name:'',short:''};
const artOf=c=>(typeof ART!=='undefined'&&ART[c.art])||'';
function topbar(active,crumbs){return `<header class="topbar"><div class="tb-in">
  <div class="tb-left"><a class="brand" href="index.html">${esc(SITE.name)}</a>${crumbs?`<nav class="crumbs" aria-label="Brödsmulor">${crumbs}</nav>`:''}</div>
  <nav class="tb-nav" aria-label="Huvudmeny"><a href="framsteg.html"${active==='progress'?' aria-current="page"':''}>Mina framsteg</a></nav></div></header>`;}
function footerHTML(){return `<footer class="site-foot"><div class="sf-in"><span>${esc(SITE.footer)}</span><span>Dina framsteg sparas bara på den här datorn.</span></div></footer>`;}
/* Vald årskurs sparas, så att eleven landar rätt nästa gång */
function savedGrade(){let g=null;try{g=localStorage.getItem('matte-ak');}catch(e){}const ok=SITE.grades.find(x=>x.id===g&&x.ready);return ok?ok.id:(SITE.grades.find(x=>x.ready)||SITE.grades[0]).id;}
function saveGrade(g){try{localStorage.setItem('matte-ak',g);}catch(e){}}
function gradeTabs(sel,id){return `<div class="seg" role="tablist" aria-label="Välj årskurs" id="${id}">${SITE.grades.map(g=>`<button role="tab" data-g="${g.id}" aria-selected="${g.id===sel}"${g.ready?'':' aria-disabled="true" title="Kommer snart"'} class="${g.id===sel?'on':''}">${esc(g.short)}</button>`).join('')}</div>`;}
function bindGradeTabs(id,cb){document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{const g=SITE.grades.find(x=>x.id===b.dataset.g);if(!g||!g.ready)return;saveGrade(g.id);cb(g.id);});}
function chapterTile(c){const tag=c.ready?'a':'div',href=c.ready?` href="kapitel.html?k=${encodeURIComponent(c.id)}"`:'';
  return `<${tag} class="tile${c.ready?'':' soon'}"${href}><div class="tile-art${c.dark?' dark':''}" style="background:${c.bg}">${artOf(c)}</div>
  <div class="tile-txt"><span class="kick${c.ready?' open':''}">${esc(c.nr||'')} · ${c.ready?'Öppet nu':'Kommer snart'}</span><b>${esc(c.name)}</b><span class="d">${esc(c.desc||'')}</span>${c.ready?'<span class="go">Börja öva →</span>':''}</div></${tag}>`;}
/* Laddar kapitelfiler i ordning, sedan körs done() */
function loadChapters(ids,done){const left=ids.filter(id=>!CHAPTERS[id]);if(!left.length)return done();
  const sc=document.createElement('script');sc.src='assets/js/chapters/'+left[0]+'.js';sc.onload=()=>loadChapters(ids,done);
  sc.onerror=()=>{console.warn('Kunde inte ladda kapitel',left[0]);CHAPTERS[left[0]]=null;loadChapters(ids.filter(x=>x!==left[0]),done);};document.head.appendChild(sc);}

/* =====================================================================
   Kapitelsida: kapitel.html?k=<id>
   ===================================================================== */
function startChapter(chId){
if(!SITE.chapters.some(c=>c.id===chId&&c.ready)){location.replace('index.html');return;}
loadChapters([chId],()=>{useChapter(chId);initChapter();});}
function initChapter(){
document.title=CH.name+' – '+SITE.name;document.body.classList.add('chapter');
const G=gradeOf(CH.grade);
document.getElementById('topbar').outerHTML=topbar('',`<span>${esc(G.name)}</span><span aria-hidden="true">/</span><span class="cur">${esc(CH.name)}</span>`);
document.getElementById('foot').outerHTML=footerHTML();
/* =====================================================================
   Gränssnitt
   ===================================================================== */
let VIS=true;try{VIS=localStorage.getItem('matte-vis')!=='0';}catch(e){}
const S={lvl:1,lvlRight:0,topic:null,task:null,lastGen:null,count:0,streak:0,right:0,tried:0,attempted:false,usedHelp:false,solved:false,shown:0};
const sb=document.getElementById('sidebar'),main=document.getElementById('main');
document.getElementById('chCard').innerHTML=`<button class="sb-card${CH.dark?' dark':''}" id="chHome" style="background:${CH.bg}"><span class="sb-art">${artOf(CH)}</span><b>${esc(CH.name)}</b><span>${esc(G.name)} · ${TOPICS.length} områden</span></button>`;
document.getElementById('chHome').onclick=()=>welcome();
/* Dölj/visa sidopanelen – valet sparas */
const sbT=document.getElementById('sbToggle');
function setSidebar(collapsed){document.body.classList.toggle('sb-collapsed',collapsed);sbT.setAttribute('aria-expanded',String(!collapsed));
  const t=collapsed?'Visa sidopanelen':'Dölj sidopanelen';sbT.setAttribute('aria-label',t);sbT.title=t;try{localStorage.setItem('matte-sb',collapsed?'1':'0');}catch(e){}}
sbT.onclick=()=>setSidebar(!document.body.classList.contains('sb-collapsed'));
try{if(localStorage.getItem('matte-sb')==='1')setSidebar(true);}catch(e){}
function setColors(t){document.documentElement.style.setProperty('--c',t.c);document.documentElement.style.setProperty('--cl',t.cl);}

const sbList=document.getElementById('sbList');
[...TOPICS,PROV].forEach(t=>{const b=document.createElement('button');b.className='topic-btn'+(t.id==='prov'?' prov':'');b.dataset.id=t.id;
  b.style.setProperty('--c',t.c);b.style.setProperty('--cl',t.cl);
  b.innerHTML=t.id==='prov'?`<span class="ico">${t.icon}</span><span class="lbl">Provläge för kapitlet</span><span class="arr" aria-hidden="true">→</span>`:`<span class="ico">${t.art||t.icon}</span><span class="lbl">${t.name}</span>`;b.title=t.name;b.setAttribute('aria-label',t.name);b.onclick=()=>t.id==='prov'?openProvPage():openTopic(t.id);(t.id==='prov'?sb:sbList).appendChild(b);});
function markActive(id){sb.querySelectorAll('.topic-btn').forEach(b=>b.classList.toggle('active',b.dataset.id===id));}

function welcome(){markActive(null);setColors({c:CH.c||'#45765c',cl:'#e6eee6'});main.innerHTML=`
  <section class="ch-intro"><div><div class="kicker">${esc(G.name)}</div><h1>${esc(CH.name)}</h1><p>Välj ett område. Där kan du öva med nya uppgifter, läsa förklaringar med bilder och förhöra dig själv.</p></div>
  <div class="ch-intro-art${CH.dark?' dark':''}" style="background:${CH.bg}">${artOf(CH)}</div></section>
  <div class="area-grid">${(()=>{const n=TOPICS.length,rows=Math.ceil(n/2);return[...Array(rows*2)].map((_,p)=>{const row=Math.floor(p/2),col=p%2,i=col*rows+row;if(i>=n)return'';const T=TOPICS[i];return`<button class="area-tile" data-open="${T.id}"><span class="at-ico" style="background:${T.cl};color:${T.c}">${T.art||T.icon}</span><span class="at-txt"><span class="kick">Område ${i+1}</span><b>${T.name}</b></span></button>`;}).join('');})()}</div>
  <div class="howto"><div><b>Övning</b>Nya uppgifter varje gång. Fastnar du kan du visa en förklaring steg för steg.</div>
  <div><b>Förhör</b>20 uppgifter utan hjälp. Du får ditt resultat i slutet.</div>
  <div><b>Provläge</b>20 blandade uppgifter från alla områden – som ett riktigt prov.</div></div>`;
  main.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openTopic(b.dataset.open));window.scrollTo(0,0);}

function openTopic(id){const T=TOPIC[id];S.topic=id;S.lvl=1;S.lvlRight=0;S.lastGen=null;S.count=0;S.streak=0;S.right=0;S.tried=0;markActive(id);setColors(T);
  main.innerHTML=`
  <div class="topic-head"><div class="th-txt"><div class="kicker">Område ${TOPICS.indexOf(T)+1} av ${TOPICS.length}</div><h1>${T.name}</h1></div></div>
  <section class="panel explain" id="explainPanel"><h2>Förklaring</h2><div id="explain">${T.theory}</div>
  <div class="p-actions"><button class="btn primary" id="startBtn">Starta övningar →</button></div></section>`;
  document.getElementById('startBtn').onclick=startPractice;
  window.scrollTo(0,0);}

function startPractice(){const T=TOPIC[S.topic];
  main.innerHTML=`
  <div class="topic-head"><div class="th-txt"><div class="kicker">Område ${TOPICS.indexOf(T)+1} av ${TOPICS.length}</div><h1>${T.name}</h1></div>
  <div class="modes seg" role="tablist" aria-label="Läge">
    <button class="mode active on" id="mPractice" role="tab" aria-selected="true">Övning</button>
    <button class="mode" id="mQuiz" role="tab" aria-selected="false">Förhör</button>
    <button class="mode" id="mTheory" role="tab" aria-selected="false">Förklaring</button>
  </div></div>
  <section class="panel" id="practice">
    <div class="p-top"><span class="badge" id="qnum"></span><span class="stats" id="stats"></span></div>
    <div class="question" id="q"></div>
    <div class="answer-row"><input class="ans" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ditt svar"><button class="btn primary" id="checkBtn">Kontrollera</button></div>
    <div class="fmt-hint" id="hint"></div>
    <div class="feedback" id="fb"></div>
    <div class="p-actions"><button class="btn ghost" id="helpBtn">${ICON.bulb} Visa förklaring</button><button class="btn" id="nextBtn">Ny uppgift →</button></div>
  </section>
  <section class="panel explain" id="explainPanel" hidden><h2>Förklaring</h2><div id="explain"></div></section>`;
  document.getElementById('checkBtn').onclick=doCheck;
  document.getElementById('nextBtn').onclick=newTask;
  document.getElementById('helpBtn').onclick=()=>{showSteps();};
  document.getElementById('ans').addEventListener('keydown',e=>{if(e.key==='Enter'){S.solved?newTask():doCheck();}});
  document.getElementById('mQuiz').onclick=()=>openQuiz([S.topic],T.name,'Förhör');
  document.getElementById('mPractice').onclick=()=>{document.getElementById('practice').scrollIntoView({behavior:'smooth'});document.getElementById('ans').focus();};
  document.getElementById('mTheory').onclick=()=>{showTheory();document.getElementById('explainPanel').scrollIntoView({behavior:'smooth'});};
  newTask();window.scrollTo(0,0);
}
function updateLevels(){}
function updateStats(){document.getElementById('stats').innerHTML=`Rätt i rad: <b>${S.streak}</b> &nbsp;·&nbsp; Rätt: <b>${S.right}</b> av ${S.tried}`;}
function newTask(){const T=TOPIC[S.topic],lvl=T.levels?S.lvl:1,G=gensFor(T,lvl);let g;do{g=pick(G);}while(G.length>1&&g===S.lastGen);S.lastGen=g;
  if(S._cellsEnter){document.removeEventListener('keydown',S._cellsEnter);S._cellsEnter=null;}
  S.task=g(lvl);updateLevels();S.count++;S.attempted=false;S.usedHelp=false;S.solved=false;S.shown=0;
  document.getElementById('qnum').textContent='Uppgift '+S.count;
  document.getElementById('q').innerHTML=S.task.q;
  const a=document.getElementById('ans');a.value='';a.className='ans';a.disabled=false;a.readOnly=false;
  const isCells=S.task.type==='cells';
  a.style.display=isCells?'none':'';
  if(!isCells)a.placeholder=S.task.type==='point'?'(x, y)':'Ditt svar';
  document.getElementById('hint').textContent=HINT[S.task.type]||'';
  const fb=document.getElementById('fb');fb.className='feedback';fb.textContent='';
  document.getElementById('checkBtn').disabled=false;
  const ep=document.getElementById('explainPanel');if(ep)ep.hidden=true;
  updateStats();if(isCells)setupCells('#q');else a.focus({preventScroll:true});}
function doCheck(){if(S.solved)return;const a=document.getElementById('ans'),fb=document.getElementById('fb');
  const isCells=S.task.type==='cells';let inputVal;
  if(isCells){
    const cells=[...document.querySelectorAll('#q .cell-ans')];
    if(cells.some(c=>!c.value.trim())){fb.className='feedback info';fb.textContent='Fyll i alla rutor.';return;}
    const intStr=cells.filter(c=>c.dataset.int==='1').map(c=>c.value).join('').replace(/^0+/,'')||'0';
    const decStr=cells.filter(c=>c.dataset.int==='0').map(c=>c.value).join('').replace(/0+$/,'');
    inputVal=decStr?intStr+','+decStr:intStr;
  }else{inputVal=a.value;}
  const r=check(S.task,inputVal);
  if(r.ok===null){fb.className='feedback info';fb.textContent=r.msg;return;}
  if(!S.attempted){S.attempted=true;S.tried++;logAttempt(S.topic);}
  if(r.ok){S.solved=true;if(isCells){[...document.querySelectorAll('#q .cell-ans')].forEach(c=>{c.disabled=true;c.style.background='#d4f7d4';});}else{a.className='ans ok';a.readOnly=true;}
    if(!S.usedHelp&&S.streak>=0){S.streak++;}S.right++;if(!S.usedHelp)logPractice(S.topic,S.lvl);
    fb.className='feedback ok';fb.innerHTML=pick(['Rätt!','Snyggt!','Helt rätt!','Bra jobbat!'])+(S.usedHelp?' Nu kan du prova en ny uppgift på egen hand.':' Tryck Enter för nästa uppgift.');
    document.getElementById('checkBtn').disabled=true;
    const T=TOPIC[S.topic];if(T.levels&&S.lvl<nLevels(T)&&!S.usedHelp){S.lvlRight++;updateLevels();if(S.lvlRight>=T.levels.n){const done=S.lvl;S.lvl++;logLevel(S.topic,S.lvl);S.lvlRight=0;S.lastGen=null;fb.innerHTML=pick(['Rätt!','Snyggt!','Helt rätt!','Bra jobbat!'])+' Tryck Enter för nästa uppgift.';updateLevels();}}}
  else{S.streak=0;if(!isCells)a.className='ans bad';fb.className='feedback bad';fb.innerHTML=(r.msg||'Inte riktigt.')+' Försök igen – eller tryck på <b>Visa förklaring</b>.';}
  updateStats();}
function setupCells(sel){
  const cells=[...document.querySelectorAll(sel+' .cell-ans')];
  cells.forEach((c,i)=>{
    c.addEventListener('input',()=>{
      c.value=c.value.replace(/[^0-9]/g,'').slice(-1);
      if(c.value&&i>0)cells[i-1].focus();
    });
    c.addEventListener('keydown',e=>{
      if(e.key==='Backspace'&&!c.value&&i<cells.length-1){e.preventDefault();cells[i+1].focus();}
      if(e.key==='ArrowLeft'&&i>0){e.preventDefault();cells[i-1].focus();}
      if(e.key==='ArrowRight'&&i<cells.length-1){e.preventDefault();cells[i+1].focus();}
    });
  });
  if(cells.length)cells[cells.length-1].focus({preventScroll:true});
  if(sel==='#q'){
    if(S._cellsEnter)document.removeEventListener('keydown',S._cellsEnter);
    S._cellsEnter=e=>{if(e.key==='Enter'){S.solved?newTask():doCheck();}};
    document.addEventListener('keydown',S._cellsEnter);
  }
}
function showTheory(){const ep=document.getElementById('explainPanel');if(ep)ep.hidden=false;document.getElementById('explain').innerHTML=TOPIC[S.topic].theory;}
function showSteps(){S.usedHelp=true;if(S.shown===0)S.shown=1;const ep=document.getElementById('explainPanel');if(!ep)return;ep.hidden=false;renderSteps();ep.scrollIntoView({behavior:'smooth',block:'start'});}
function renderSteps(){const t=S.task,all=[...t.steps,t.final],n=Math.min(S.shown,all.length);
  const hasVis=all.some(x=>x.includes('class="vis'));
  document.getElementById('explain').innerHTML=`<div class="steps-head"><h3>Så här kan du lösa uppgiften</h3>${hasVis?`<label class="switch"><input type="checkbox" id="visT"${VIS?' checked':''}><span class="sw" aria-hidden="true"></span>Visuellt stöd</label>`:''}</div><div class="recap">${t.q}</div>
   <ol class="steps">${all.slice(0,n).map((s,i)=>`<li class="${i===all.length-1?'final':''}">${s}</li>`).join('')}</ol>
   <div class="p-actions">${n<all.length?`<button class="btn primary" id="stepNext">Visa nästa steg</button>`:''}
   <button class="btn" id="backTheory">Visa teori för området</button></div>`;
  const sn=document.getElementById('stepNext');if(sn){sn.onclick=()=>{S.shown++;renderSteps();};}
  document.getElementById('backTheory').onclick=showTheory;
  const vt=document.getElementById('visT');if(vt)vt.onchange=()=>{VIS=vt.checked;document.body.classList.toggle('novis',!VIS);try{localStorage.setItem('matte-vis',VIS?'1':'0');}catch(e){}};}


/* ---------- Provläge-sida ---------- */
function openProvPage(){markActive('prov');setColors(PROV);S.topic=null;
  main.innerHTML=`<div class="hero"><h1>Provläge</h1><p>Du får 20 blandade uppgifter från de områden du väljer nedan. Ingen hjälp och inga förklaringar – resultatet visas när du lämnat in.</p>
  <div class="chips">${TOPICS.map(t=>`<label class="chip"><input type="checkbox" value="${t.id}" checked> ${t.name}</label>`).join('')}</div>
  <button class="btn dark" id="startProv" style="font-size:1.1rem;padding:14px 26px">Starta provet →</button><div class="warn" id="provWarn"></div></div>`;
  document.getElementById('startProv').onclick=()=>{const ids=[...main.querySelectorAll('.chip input:checked')].map(i=>i.value);
    if(!ids.length){document.getElementById('provWarn').textContent='Välj minst ett område.';return;}openQuiz(ids,'Blandade uppgifter','Provläge');};}

/* ---------- Förhör / prov (overlay) ---------- */
const Q={tasks:[],i:0,answers:[],ids:[],title:'',kicker:'',done:false,warned:false};
/* Krok för automatiska tester (läser bara, ändrar inget) */
window.__app={task:()=>S.task,quiz:()=>Q,level:()=>S.lvl};
const ov=document.getElementById('overlay'),qb=document.getElementById('quizBody'),bar=document.getElementById('progBar');
function openQuiz(ids,title,kicker){Object.assign(Q,{tasks:makeTasks(ids,20),i:0,answers:[],ids,title,kicker,done:false,warned:false});
  document.getElementById('quizTitle').textContent=title;document.getElementById('quizKicker').textContent=kicker;
  ov.classList.add('open');document.body.style.overflow='hidden';renderQ();}
function closeQuiz(){if(!Q.done&&Q.i>0&&!confirm('Vill du avbryta? Dina svar sparas inte.'))return;ov.classList.remove('open');document.body.style.overflow='';}
document.getElementById('quizClose').onclick=closeQuiz;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open'))closeQuiz();});
function renderQ(){const t=Q.tasks[Q.i],last=Q.i===Q.tasks.length-1;const isCells=t.type==='cells';bar.style.width=(Q.i/Q.tasks.length*100)+'%';Q.warned=false;
  qb.innerHTML=`<div class="qcount">Uppgift ${Q.i+1} av ${Q.tasks.length}${Q.ids.length>1?' · '+TOPIC[t.topic].name:''}</div>
   <div class="question">${t.q}</div>
   <div class="answer-row">${!isCells?`<input class="ans" id="qa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t.type==='point'?'(x, y)':'Ditt svar'}">`:''}` +
   `<button class="btn primary" id="qNext">${last?'Lämna in ✓':'Nästa →'}</button></div>
   <div class="fmt-hint">${HINT[t.type]||''}</div><div class="warn" id="qWarn"></div>`;
  if(!isCells){const inp=document.getElementById('qa');inp.focus();}else setupCells('#quizBody');
  const go=()=>{
    let v;
    if(isCells){
      const cells=[...document.querySelectorAll('#quizBody .cell-ans')];
      if(cells.some(c=>!c.value.trim())){if(!Q.warned){Q.warned=true;document.getElementById('qWarn').textContent='Fyll i alla rutor. Tryck igen för att hoppa över.';}else{Q.answers[Q.i]='';Q.i++;Q.i<Q.tasks.length?renderQ():renderResult();}return;}
      const intStr=cells.filter(c=>c.dataset.int==='1').map(c=>c.value).join('').replace(/^0+/,'')||'0';
      const decStr=cells.filter(c=>c.dataset.int==='0').map(c=>c.value).join('').replace(/0+$/,'');
      v=decStr?intStr+','+decStr:intStr;
    }else{
      v=document.getElementById('qa').value.trim();
      if(!v&&!Q.warned){Q.warned=true;document.getElementById('qWarn').textContent='Du har inte skrivit något svar. Tryck igen för att hoppa över.';return;}
      if(v){const r=check(t,v);if(r.ok===null&&!Q.warned){Q.warned=true;document.getElementById('qWarn').textContent=r.msg+' (Tryck igen för att gå vidare ändå.)';return;}}
    }
    Q.answers[Q.i]=v;Q.i++;Q.i<Q.tasks.length?renderQ():renderResult();};
  document.getElementById('qNext').onclick=go;
  if(!isCells&&document.getElementById('qa'))document.getElementById('qa').addEventListener('keydown',e=>{if(e.key==='Enter')go();});}
function renderResult(){Q.done=true;bar.style.width='100%';
  const res=Q.tasks.map((t,i)=>check(t,Q.answers[i]||'').ok===true);const score=res.filter(Boolean).length,pct=Math.round(score/Q.tasks.length*100);
  {const per={};Q.tasks.forEach((t,i)=>{per[t.topic]=per[t.topic]||[0,0];per[t.topic][1]++;if(res[i])per[t.topic][0]++;});logTest(Q.kicker==='Provläge'?'prov':'forhor',Q.ids,score,Q.tasks.length,per);}
  const msg=pct>=90?'Fantastiskt! Du har riktigt bra koll.':pct>=70?'Bra jobbat! Titta på de uppgifter som blev fel.':pct>=50?'På god väg – öva lite till på det som blev fel.':'Fortsätt öva! Använd övningsläget och förklaringarna.';
  const per={};Q.tasks.forEach((t,i)=>{per[t.topic]=per[t.topic]||[0,0];per[t.topic][1]++;if(res[i])per[t.topic][0]++;});
  qb.innerHTML=`<div class="result-top"><div class="score">${score}<small> / ${Q.tasks.length}</small></div><div class="pass-badge ${passed(score,Q.tasks.length)?'ok':'no'}">${passed(score,Q.tasks.length)?'Godkänt':'Inte godkänt än – gränsen är '+Math.ceil(PASS*Q.tasks.length)+' rätt'}</div><p style="font-size:1.1rem;margin:10px 0 0">${msg}</p></div>
   ${Q.ids.length>1?`<table class="review"><tr><th>Område</th><th>Rätt</th></tr>${Object.entries(per).map(([id,[a,b]])=>`<tr><td>${TOPIC[id].name}</td><td><b>${a}</b> av ${b}</td></tr>`).join('')}</table><br>`:''}
   <table class="review"><tr><th></th><th>Uppgift</th><th>Ditt svar</th><th>Rätt svar</th></tr>
   ${Q.tasks.map((t,i)=>`<tr class="${res[i]?'r-ok':'r-bad'}"><td>${res[i]?'✓':'✗'}</td><td class="qt">${t.type==='cells'?t.q.replace(/<input[^>]*>/g,'<span style="display:inline-block;min-width:1.2em;border-bottom:1.5px solid #888">&nbsp;</span>'):t.q}</td><td>${Q.answers[i]?Q.answers[i].replace(/</g,'&lt;'):'<i style="color:#999">inget svar</i>'}</td><td>${t.show||M(fmt(t.ans))}</td></tr>`).join('')}</table>
   <div class="p-actions center" style="justify-content:center"><button class="btn primary" id="again">Gör ett nytt ${Q.kicker==='Provläge'?'prov':'förhör'}</button><button class="btn" id="closeR">Stäng</button></div>`;
  document.getElementById('again').onclick=()=>openQuiz(Q.ids,Q.title,Q.kicker);document.getElementById('closeR').onclick=closeQuiz;qb.parentElement.scrollTop=0;}

document.body.classList.toggle('novis',!VIS);
const first=new URLSearchParams(location.search).get('o');if(first&&TOPIC[first])openTopic(first);else welcome();
document.body.style.visibility='';
}

/* =====================================================================
   Mina framsteg: framsteg.html – samlar alla kapitel
   ===================================================================== */
function dayTitle(k){const [y,m,d]=k.split('-').map(Number);const s=new Date(y,m-1,d).toLocaleDateString('sv-SE',{weekday:'long',day:'numeric',month:'long'});return s.charAt(0).toUpperCase()+s.slice(1);}
const clock=t=>new Date(t).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'});
function badge(a,b){return passed(a,b)?'<span class="pb ok">Godkänt</span>':'<span class="pb no">Inte godkänt</span>';}
function startProgress(){document.body.classList.add('page');
  const ready=SITE.chapters.filter(c=>c.ready).map(c=>c.id);
  loadChapters(ready,()=>renderProgress(savedGrade()));}
function renderProgress(grade){setColors({c:'#45765c',cl:'#e6eee6'});const d=loadP(),keys=Object.keys(d.days).sort().reverse();
  const chs=SITE.chapters.filter(c=>c.grade===grade&&CHAPTERS[c.id]).map(c=>c.id),G=gradeOf(grade);
  const tName=(ch,id)=>{const C=CHAPTERS[ch],T=C&&C.topics.find(t=>t.id===id);return T?T.name:id;};
  const multi=chs.length>1;
  const best=(ch,f)=>{let b=null;keys.forEach(k=>d.days[k].tests.filter(t=>t.ch===ch&&f(t)).forEach(t=>{if(!b||t.score/t.total>b.score/b.total)b=t;}));return b;};
  const overview=chs.map(ch=>{const C=CHAPTERS[ch],started=[],not=[];
    C.topics.forEach(T=>{let right=0,tried=0,lvl=0;keys.forEach(k=>{const p=d.days[k].practice[ch+'/'+T.id];if(p){right+=p.right;tried+=(p.tried||p.right);lvl=Math.max(lvl,p.lvl);}});
      const b=best(ch,t=>t.kind==='forhor'&&t.ids.length===1&&t.ids[0]===T.id),nl=T.levels?T.levels.names.length:1;
      if(!right&&!lvl&&!b){not.push(T.name);return;}
      const st=b?(passed(b.score,b.total)?'<span class="pb ok">Godkänt</span>':'<span class="pb no">Inte godkänt än</span>'):'<span class="pb none">Inget förhör</span>';
      started.push(`<div class="pcard"><div class="pc-top"><span class="pc-ico" style="background:${T.cl};color:${T.c}" aria-hidden="true">${T.art||T.icon}</span>${st}</div>
        <b>${T.name}</b><div class="lvlbar" role="img" aria-label="Nivå ${lvl||0} av ${nl}">${[...Array(nl)].map((_,i)=>`<i class="${i<lvl?'f':''}"></i>`).join('')}</div>
        <div class="pc-meta">${lvl?`Nivå ${lvl} av ${nl}`:'Ingen nivå än'} · ${tried} gjorda · ${right} rätt${b?` · Förhör ${b.score}/${b.total}`:''}</div></div>`);});
    const bp=best(ch,t=>t.kind==='prov');
    const provCard=`<div class="pcard prov"><div class="pc-top"><span class="pc-ico" style="background:#4a3a31;color:#f3eee3" aria-hidden="true">${ICON.doc}</span>${bp?badge(bp.score,bp.total):'<span class="pb none">Inget prov</span>'}</div><b>Provläge</b><div class="pc-meta">${bp?`Bästa resultat ${bp.score} / ${bp.total}`:'Inte gjort än'}</div></div>`;
    return `<section class="p-chap"><h2>${esc(C.name)}</h2><div class="pgrid">${started.join('')}${provCard}${not.length?`<div class="pcard rest"><span class="kick">Inte påbörjade</span><p>${not.join(', ')}</p></div>`:''}</div></section>`;}).join('');
  const log=keys.map(k=>{const day=d.days[k],rows=[];
    chs.forEach(ch=>{const C=CHAPTERS[ch];C.topics.forEach(T=>{const p=day.practice[ch+'/'+T.id];
      if(p)rows.push(`<span class="lg-k">Övning</span><span class="lg-n">${multi?esc(C.short||C.name)+' · ':''}${T.name}</span><span class="lg-v">${p.tried||p.right} gjorda · ${p.right} rätt${T.levels?` · nådde nivå ${p.lvl}`:''}</span>`);});});
    day.tests.filter(t=>chs.includes(t.ch)).sort((a,b)=>a.t-b.t).forEach(t=>{const C=CHAPTERS[t.ch];
      const name=t.kind==='prov'?(t.ids.length===C.topics.length?'Alla områden':t.ids.map(i=>tName(t.ch,i)).join(', ')):tName(t.ch,t.ids[0]);
      const per=t.kind==='prov'?`<div class="lg-per">${Object.entries(t.per).map(([id,[a,b]])=>`${tName(t.ch,id)} ${a}/${b}`).join(' · ')}</div>`:'';
      rows.push(`<span class="lg-k">${t.kind==='prov'?'Prov':'Förhör'}</span><span class="lg-n">${multi?esc(C.short||C.name)+' · ':''}${name}<small> kl. ${clock(t.t)}</small>${per}</span><span class="lg-v">${t.score} / ${t.total} ${badge(t.score,t.total)}</span>`);});
    return rows.length?`<section class="day"><h3>${dayTitle(k)}</h3><ul>${rows.map(r=>`<li>${r}</li>`).join('')}</ul></section>`:'';}).join('');
  const today=new Date().toLocaleDateString('sv-SE',{day:'numeric',month:'long',year:'numeric'});
  document.getElementById('app').innerHTML=`${topbar('progress')}<main class="page-main">
  <div class="print-head"><div><b>Mina framsteg</b> – ${esc(SITE.name)}, ${esc(G.name.toLowerCase())}</div><div><span id="phName">${d.name?esc(d.name)+' · ':''}</span>Utskriven ${today}</div></div>
  <section class="p-hero"><div class="p-hero-txt"><h1>Mina framsteg</h1><p>Det du har klarat, dag för dag. Sparas bara på den här datorn – spara som PDF för att lämna in.</p><div class="no-print">${gradeTabs(grade,'pGrades')}</div></div>
    <div class="namecard no-print"><label for="pName" class="fl">Ditt namn <small>(visas på PDF:en)</small></label><input class="ans name-in" id="pName" value="${esc(d.name||'')}" placeholder="För- och efternamn" autocomplete="name"><button class="btn primary" id="pdfBtn">Spara som PDF</button></div></section>
  ${overview||`<p class="empty">Det finns inga kapitel för ${esc(G.name.toLowerCase())} än.</p>`}
  <p class="fmt-hint">Godkänt = minst ${Math.round(PASS*100)} % rätt (${Math.ceil(PASS*20)} av 20). Rätt i övning räknar bara uppgifter du klarat utan att titta på förklaringen.</p>
  <h2 class="p-h2">Dag för dag</h2><section class="panel daylog">${log||'<p class="empty">Här kommer dina framsteg att synas när du har övat, gjort ett förhör eller ett prov.</p>'}</section>
  <div class="p-actions no-print"><button class="btn" id="clearBtn">Rensa mina framsteg</button></div></main>${footerHTML()}`;
  bindGradeTabs('pGrades',g=>renderProgress(g));
  const ni=document.getElementById('pName');ni.addEventListener('input',()=>{const x=loadP();x.name=ni.value.trim();saveP(x);document.getElementById('phName').textContent=x.name?x.name+' · ':'';});
  document.getElementById('pdfBtn').onclick=()=>{const x=loadP();x.name=ni.value.trim();saveP(x);window.print();};
  document.getElementById('clearBtn').onclick=()=>{if(confirm('Vill du ta bort alla dina sparade framsteg? Det går inte att ångra.')){saveP({v:2,name:loadP().name,days:{}});renderProgress(grade);}};
  document.body.style.visibility='';}

/* =====================================================================
   Startsida: index.html
   ===================================================================== */
function startHome(){document.body.classList.add('page','home');setColors({c:'#45765c',cl:'#e6eee6'});renderHome(savedGrade());}
function renderHome(grade){const G=gradeOf(grade),chs=SITE.chapters.filter(c=>c.grade===grade);
  const soon=SITE.grades.filter(g=>!g.ready).map(g=>g.short);
  document.getElementById('app').innerHTML=`${topbar('home')}<main class="page-main">
  <section class="home-hero"><div class="hh-txt"><div class="kicker">${esc(SITE.kicker)}</div><h1>${esc(SITE.headline)}</h1><p>${esc(SITE.tagline)}</p>
    <div class="hh-grade">${gradeTabs(grade,'hGrades')}${soon.length?`<span class="hh-note">${soon.join(' och ')} kommer snart</span>`:''}</div></div>
    <div class="hh-art">${(typeof ART!=='undefined'&&ART.hero)||''}</div></section>
  <h2 class="grade-h">${esc(G.name)}</h2>
  ${chs.length?`<div class="tiles">${chs.map(chapterTile).join('')}</div>`:`<p class="empty">Kapitlen för ${esc(G.name.toLowerCase())} kommer snart.</p>`}
  </main>${footerHTML()}`;
  bindGradeTabs('hGrades',g=>renderHome(g));document.body.style.visibility='';}
