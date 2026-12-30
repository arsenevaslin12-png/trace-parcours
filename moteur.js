'use strict';
// Un parcours est une permutation finie. Une erreur modifie le bilan, jamais le tirage.
const Trace=(()=>{
 const TAILLE=8, TOTAL=80;
 const normal=s=>String(s).toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘ʼ]/g,"'").replace(/\s+/g,' ');
 function ordre(seed){
   let n=(seed^0x52e647a5)>>>0;
   let ids=[];
   for(let debut=0;debut<TOTAL;debut+=TAILLE){
     const bloc=Array.from({length:TAILLE},(_,i)=>debut+i);
     for(let i=TAILLE-1;i>0;i--){
       n=(Math.imul(n,1664525)+1013904223)>>>0;
       const j=Math.floor(n/4294967296*(i+1));
       [bloc[i],bloc[j]]=[bloc[j],bloc[i]];
     }
     ids.push(...bloc);
   }
   return ids;
 }
 function neuf(seed,tour=1,dernier=null){
   return {v:2,seed:seed>>>0,tour,dernier,phase:'cours',historique:[],motif:'',aide:false};
 }
 function correct(q,texte) {return q.answers.some(a=>q.strict?a===texte.trim():normal(a)===normal(texte))}
 const compteur=e=>e.historique.length;
 function chapitre(e){return Math.min(9,Math.floor((compteur(e)-(e.phase==='corrige'||e.phase==='bilan'?1:0))/TAILLE))}
 const score=h=>h.filter(t=>t.point).length;
 function position(e){return compteur(e)-(e.phase==='corrige'?1:0)}
 const id=e=>ordre(e.seed)[position(e)];
 const etatValide=e=>{
   if(!e||e.v!==2||!Number.isInteger(e.seed)||e.seed!==(e.seed>>>0)||!Number.isInteger(e.tour)||e.tour<1||
      !Array.isArray(e.historique)||e.historique.length>TOTAL||typeof e.aide!=='boolean'||typeof e.motif!=='string')return false;
   const n=compteur(e),p=e.phase;
   if(!({cours:n<TOTAL&&n%8===0,question:n<TOTAL,corrige:n>0,bilan:n>0&&n%8===0,fin:n===TOTAL})[p])return false;
   const liste=ordre(e.seed);
   return e.historique.every((r,i)=>r&&liste[i]===r.id&&typeof r.rep==='string'&&typeof r.correct==='boolean'&&typeof r.motif==='string'&&r.point===(r.correct&&!r.motif));
 };
 function ouvrir(e){
   if(e.phase!=='cours')return false;
   e.phase='question';return true;
 }
 function entrainer(e,motif) {
   if(e.phase!=='question'||!motif)return false;
   if(motif==='Indice')e.aide=true;
   e.motif=e.motif||motif;return true;
 }
 function noter(e,q,rep) {
   if(e.phase!=='question'||!q||q.id!==id(e)||typeof rep!=='string'||rep.length>80||!normal(rep))return false;
   const ok=correct(q,rep),point=ok&&!e.motif;
   e.historique.push({id:q.id,rep:rep.trim(),correct:ok,motif:e.motif,point});
   e.phase='corrige';e.aide=false;e.motif='';return true;
 }
 function suite(e) {
   if(e.phase==='corrige')e.phase=compteur(e)%8?'question':'bilan';
   else if(e.phase==='bilan')e.phase=compteur(e)===TOTAL?'fin':'cours';
   else return false;
   return true;
 }
 function recommencer(e,seed) {
   if(e.phase!=='fin'||compteur(e)!==TOTAL)return false;
   if(e.seed===(seed>>>0))seed++;
   Object.assign(e,neuf(seed,e.tour+1,score(e.historique)));return true;
 }
 return {neuf,ordre,correct,id,chapitre,score,ouvrir,entrainer,noter,suite,recommencer,etatValide,position,TAILLE,TOTAL};
})();
if(typeof module!=='undefined')module.exports=Trace;
