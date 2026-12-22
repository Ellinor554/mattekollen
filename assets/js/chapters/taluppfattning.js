/* =====================================================================
   Kapitel: Taluppfattning och tals användning
   ===================================================================== */
(()=>{

function platshallare(){
  return{q:'Uppgifter för detta område är under konstruktion.',type:'num',ans:0,
    steps:['Kommer snart!'],final:'Svar: –'};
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
  lv:[[platshallare],[platshallare],[platshallare]],
  levels:{n:5,names:['Positionsvärde','Jämföra tal','Tallinjen']},
  theory:`<h3>Grundläggande taluppfattning</h3><p>Teori tillkommer.</p>`},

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
