(()=>{

const C1='#9a7c58',C2='#6b5340';

/* Platshållare tills riktiga uppgifter läggs till */
function platshallare(){
  const a=R(2,9),b=R(2,9);
  return{q:`Uppgifter för detta område tillkommer. Under tiden: Beräkna ${a} + ${b}.`,
    type:'num',ans:a+b,
    steps:[`${a} + ${b} = ${a+b}.`],final:`Svar: ${a+b}`};}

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
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Enheter','Omvandla','Blandade']},
  theory:`<h3>Längdenheter och omvandling</h3><p>Teori tillkommer.</p>`},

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
