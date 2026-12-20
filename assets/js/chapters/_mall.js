/* =====================================================================
   MALL för ett nytt kapitel – kopiera till t.ex. geometri.js
   och lägg till kapitlet i assets/js/site.js (ready:true när det är klart).

   En uppgiftsgenerator är en funktion som returnerar ett objekt:
     q      HTML för uppgiften (text, figurer)
     type   'num' (tal) | 'expr' (uttryck) | 'point' (x, y) | 'text' (ord/bokstav)
     ans    rätt svar: tal, uttryck som text ('3*x+2'), [x, y] eller lista med godkända ord
     show   (frivilligt) hur rätt svar visas i förhörets resultat
     steps  lista med förklaringssteg (HTML). Lägg bilder i <div class="vis">…</div>
            så går de att slå av med knappen "Visuellt stöd".
     final  sista raden i förklaringen, t.ex. 'Svar: 12 cm'
   Hjälpfunktioner från engine.js: R(min,max), pick(lista), shuffle(lista),
   fmt(tal), M(matte-html), V(variabel), frac(täljare,nämnare), evalSteps(...).
   ===================================================================== */
(()=>{

function exempelUppgift(){
  const a=R(2,9),b=R(2,9);
  return{q:`Beräkna: <span class="big">${M(a+' · '+b+' =')}</span>`,type:'num',ans:a*b,
    steps:[`Multiplicera ${a} med ${b}.`],final:`Svar: ${M(fmt(a*b))}`};
}

const TOPICS=[
  {id:'exempel',name:'Exempelområde',icon:'a·b',c:'#45765c',cl:'#e6eee6',desc:'En kort beskrivning av området.',
   gens:[],lv:[[exempelUppgift],[exempelUppgift],[exempelUppgift]],
   levels:{n:5,names:['Nivå ett','Nivå två','Nivå tre']},
   theory:`<h3>Rubrik</h3><p>Genomgång av området.</p>`}
];

registerChapter({id:'mall',topics:TOPICS});
})();
