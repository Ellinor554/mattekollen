/* =====================================================================
   Inställningar för hela sidan.
   Lägg till ett kapitel:
   1. Skapa assets/js/chapters/<id>.js (se _mall.js).
   2. Ändra raden för kapitlet här nedan till ready:true.
   Bilderna (art) finns i assets/js/art.js.
   ===================================================================== */
const SITE={
  name:'Matematik',
  kicker:'Årskurs 4–6',
  headline:'Se hur matematiken hänger ihop.',
  tagline:'Nya uppgifter varje gång, förklaringar med bilder steg för steg och förhör där du ser vad du kan.',
  footer:'Utgår från Lgr22, centralt innehåll för årskurs 4–6',
  grades:[
    {id:'4', name:'Årskurs 4', short:'Åk 4', ready:false},
    {id:'5', name:'Årskurs 5', short:'Åk 5', ready:false},
    {id:'6', name:'Årskurs 6', short:'Åk 6', ready:true}
  ],
  chapters:[
    {id:'taluppfattning', grade:'6', nr:'01', name:'Taluppfattning och tals användning', short:'Taluppfattning',
     desc:'Positionssystemet, negativa tal och räknesätten.', art:'tallinje', bg:'#e9dfcc', c:'#6b4f41', ready:false},
    {id:'brak', grade:'6', nr:'02', name:'Bråk, decimaltal och procent', short:'Bråk och procent',
     desc:'Jämföra och växla mellan bråk, decimaltal och procent.', art:'brak', bg:'#dfe8d6', c:'#45765c', ready:false},
    {id:'algebra', grade:'6', nr:'03', name:'Algebra och matematiska samband', short:'Algebra',
     desc:'Proportionalitet, koordinatsystem, uttryck, förenkling, mönster och ekvationer.', art:'algebra', bg:'#2f4c3c', dark:true, c:'#45765c', ready:true},
    {id:'geometri', grade:'6', nr:'04', name:'Geometri', short:'Geometri',
     desc:'Omkrets, area, vinklar, volym och skala.', art:'geometri', bg:'#ece5d8', c:'#9a7c58', ready:false},
    {id:'nationella-prov', grade:'6', nr:'05', name:'Nationella prov', short:'Nationella prov',
     desc:'Blandade övningsprov från alla områden.', art:'prov', bg:'#4a3a31', dark:true, c:'#4a3a31', ready:false}
  ]
};
