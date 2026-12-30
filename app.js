'use strict';
(()=>{
const $=id=>document.getElementById(id);
const app=$('app'),nav=$('nav'),top=$('top');
const storage=window.TraceLocal||{
  lire:()=>localStorage.getItem('trace-ia-v2'),
  sauver:s=>{localStorage.setItem('trace-ia-v2',s);return true},
  commencer:()=>{},interruption:()=>false
};
const prenom=safeName();
function safeName(){return (document.body.dataset.eleve||'').replace(/[^a-zA-ZÀ-ÿ -]/g,'').slice(0,20)}
const seed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const number=n=>String(n).padStart(2,'0');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let state,lessons,list,view='accueil',fatal=false,draw=0,stamp=0,intro=!localStorage.getItem('trace-intro-ok');
function error(){
 fatal=true;nav.innerHTML='';top.innerHTML='';
 app.innerHTML='<h1>Pause du cours</h1><p>Impossible de lire ou d’enregistrer ta progression. Aucune réponse supplémentaire ne sera comptée. Vérifie l’espace libre et la mise à jour d’Android System WebView.</p><button class="cta" id="retry">Réessayer</button>';
 $('retry').onclick=()=>location.reload();
}
function save(){
 try{if(fatal||!Trace.etatValide(state)||!storage.sauver(JSON.stringify(state)))throw Error('état');return true}
 catch(_){error();return false}
}
function load(){
 lessons=parcours(state.seed);list=lessons.flatMap(ch=>ch.cases);
}
const paths={arrow:'M4 12h16m-7-7 7 7-7 7',accueil:'m3 10 9-7 9 7v10H15v-7H9v7H3z',plan:'M5 5h14M5 12h14M5 19h8',stats:'M5 20v-6m7 6V4m7 16V9',hint:'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zm1 4h4',check:'m4 12 5 5L20 6'};
const ic=k=>'<svg aria-hidden="true" class="ic" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const btn=(a,t,cls='cta',i='arrow')=>'<button type="button" class="'+cls+'" data-act="'+a+'">'+t+(i?ic(i):'')+'</button>';
const mainBtn=(a,t)=>'<div class="push">'+btn(a,t)+'</div>';
const cap=(t,cls='eyebrow')=>'<div class="'+cls+'">'+t+'</div>';
const sample=t=>t?'<pre class="sample">'+safe(t)+'</pre>':'';
const canvas='<canvas id="jarvis" width="600" height="497" role="img" aria-label="Jarvis animé"></canvas>';
function jarvis(message){return '<div class="person">'+canvas+'<div><div class="eyes">JARVIS</div><p>'+message+'</p></div></div>'}
function dial(){
 const fraction=state.historique.length/80;
 let marks='';
 for(let i=0;i<80;i++){
   const a=(i/79*256-128)*Math.PI/180;
   const s=Math.sin(a),c=-Math.cos(a),r=i%8?113:107;
   const color=i<80*fraction?'#f7f7f8':(i===state.historique.length?'#ff4943':(i%8?'#4a4a4e':'#88888e'));
   marks+='<path d="M'+(160+s*r).toFixed(2)+' '+(137+c*r).toFixed(2)+'L'+(160+s*121).toFixed(2)+' '+(137+c*121).toFixed(2)+'" stroke="'+color+'" stroke-width="'+(i%8?2:3)+'" stroke-linecap="round"/>';
 }
 return '<div class="stage"><svg viewBox="0 0 320 226" aria-hidden="true">'+marks+'</svg>'+canvas+'<div class="name">JARVIS</div></div>';
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function animate(mode){
 cancelAnimationFrame(draw);
 const c=$('jarvis');if(!c)return;
 try{
   const j=V.neuf('jarvis',0.3),g=c.getContext('2d');
   if(!g)throw Error('Canvas');
   if(!g.roundRect)g.roundRect=function(x,y,w,h,r){
     r=Math.min(w/2,h/2,r);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);
     this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();
   };
   j.maj(mode,0);j.avancer(.43);
   const started=performance.now();let prev=0;
   function frame(t){
     if(!c.isConnected)return;
     if(!document.hidden&&(!prev||t-prev>32)){
       if(mode==='content'&&t-started>1700)j.maj('veille',0);
       j.avancer(prev?Math.min(.08,(t-prev)/1000):.03);prev=t;
       j.dessiner(g,c.width,c.height);
     }
     if(!reduced)draw=requestAnimationFrame(frame);
   }
   frame(started);
 }catch(e){c.outerHTML='<span class="dot">JARVIS</span>';console.warn(e)}
}
function groupResults(i){return state.historique.slice(8*i,8*i+8)}
function steps(i,current=false){
 const h=groupResults(i);
 let b='<div class="steps" aria-label="'+h.length+' réponses sur 8">';
 for(let k=0;k<8;k++)b+='<i class="'+(h[k]?(h[k].point?'scored':'lost'):(current&&k===h.length?'current':''))+'"></i>';
 return b+'</div>';
}
const label=i=>'Chapitre '+number(i+1)+' / 10';
function dashboard(i,ch){
 const n=state.historique.length,end=state.phase==='fin';
 const next=end?'Revoir mon bilan':state.phase==='corrige'?'Voir la correction':state.phase==='bilan'?'Bilan du chapitre':n?'Continuer':'Commencer';
 return dial()+'<section class="room"><h1 class="dot">'+(end?(prenom?'Bravo, '+prenom+' !':'Bravo !'):n?'On continue ?':(prenom?'Salut, '+prenom+' !':'Salut !'))+'</h1><p class="muted">'+(end?'Tu as terminé les 80 questions.':n?'Tu as répondu à '+n+' question'+(n>1?'s':'')+' sur 80.':'Je suis Jarvis. On va découvrir comment fonctionne une IA, un défi à la fois.')+'</p></section>'+
 '<section class="chapter"><div class="row">'+cap(end?'Parcours terminé':label(i),'tag')+cap(end?Trace.score(state.historique)+' / 80':groupResults(i).length+' / 8','micro')+'</div><h2>'+(end?'Ton résultat':ch.titre)+'</h2>'+(end?'':steps(i))+'<p>'+(end?'Revois tes erreurs et lance une nouvelle série quand tu veux.':ch.but)+'</p></section>'+mainBtn('cours',next);
}
function plan(){
 return '<h1 class="dot">Mon parcours</h1><p class="muted">Dix chapitres de huit questions. Chaque chapitre commence par une fiche avec un exemple.</p><div>'+lessons.map((ch,i)=>{
   const h=groupResults(i),now=i===Trace.chapitre(state)&&h.length!==8;
   return '<div class="trail"><span class="'+(now?'active':'')+'">'+number(i+1)+'</span><div><strong>'+ch.titre+'</strong>'+cap(h.length===8?(Trace.score(h)>=6?'Validé':'À retravailler'):now?'En cours':'À venir','micro')+'</div><div class="small">'+(h.length===8?Trace.score(h)+' pts':h.length+' / 8')+'</div></div>'
 }).join('')+'</div>'+mainBtn('cours','Reprendre');
}
function detail(r){
 const q=list[r.id];
 return '<details><summary>'+safe(q.q)+'</summary>'+sample(q.box)+'<p class="muted">Ta réponse · '+safe(r.rep)+'</p><p><strong>Solution · '+safe(q.answers[0])+'</strong></p><p>'+safe(q.why)+'</p>'+(r.motif?'<p class="small">Entraînement · '+safe(r.motif)+'</p>':'')+'</details>';
}
function review(h){
 const missed=h.filter(x=>!x.point);
 if(!missed.length)return '';
 return '<div class="line"><h2>À revoir</h2>'+missed.map(detail).join('')+'</div>';
}
function stat(h,max){
 const s=Trace.score(h),pr=h.filter(t=>t.motif).length;
 return '<section class="box"><div class="stat"><b>'+s+'<small>/'+max+'</small></b><p>réponse'+(s===1?'':'s')+' juste'+(s===1?'':'s')+' sans aide</p></div><p class="small">'+h.length+' réponse'+(h.length===1?'':'s')+' donnée'+(h.length===1?'':'s')+' · '+pr+' en entraînement</p></section>';
}
function stats(end){
 const h=state.historique;
 const valid=lessons.filter((c,i)=>groupResults(i).length===8&&Trace.score(groupResults(i))>=6).length;
 return cap('Série '+number(state.tour))+'<h1 class="dot">'+(end?'Parcours terminé':'Mon bilan')+'</h1>'+stat(h,80)+
 jarvis(end?'Tu as terminé les dix chapitres. Tu peux reprendre les questions avec de nouvelles données.':'Le premier essai compte. Avec un indice ou une sortie de l’appli, tu passes en entraînement pour cette question.')+
 '<p>'+valid+' chapitre'+(valid===1?'':'s')+' sur 10 validé'+(valid===1?'':'s')+' avec au moins 6 points sur 8.</p>'+
 (state.dernier!==null?'<p class="small">Score de la série précédente · '+state.dernier+' / 80</p>':'')+
 (end?btn('confirmer','Nouvelle série'):btn('cours',h.length?'Reprendre':'Commencer'))+review(h)+
 '<p class="small line">Trace IA 2.0 · Hors ligne<br>Ta progression reste sur cet appareil.</p>';
}
function lesson(i,ch){
 return cap(label(i),'tag')+'<h1>'+ch.titre+'</h1><p>'+ch.fiche+'</p><div class="room">'+cap('Exemple')+sample(ch.exemple)+'</div>'+
 jarvis(i===0?'Écris tes réponses toi-même. Un indice, un collage ou une sortie de l’appli rend la question hors score.':'Il te faut six bonnes réponses sans aide pour valider ce chapitre. Une erreur ne bloque jamais la suite.')+
 '<div class="push room">'+btn('ouvrir','Lancer les 8 défis')+btn('accueil','Retour à l’accueil','discret','')+'</div>';
}
function test(i,ch){
 const q=list[Trace.id(state)],num=groupResults(i).length+1;
 return '<div class="room"><div class="row">'+cap('Défi '+number(num)+' / 08','tag')+cap(label(i),'micro')+'</div>'+steps(i,true)+'</div>'+
 jarvis(ch.titre)+'<h1 id="question">'+safe(q.q)+'</h1>'+sample(q.box)+
 '<div id="warning" class="bump" role="status" hidden></div><div id="clue" class="box" hidden>'+cap('Indice de Jarvis')+'<p>'+safe(ch.rappel)+'</p></div>'+
 '<form id="answer" autocomplete="off"><input id="rep" aria-labelledby="question" maxlength="80" inputmode="'+(q.numeric?'numeric':'text')+'" enterkeyhint="done" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="'+(q.numeric?'Un nombre':'Ta réponse')+'"><button id="submit" class="cta" type="submit" disabled>Valider'+ic('check')+'</button></form>'+
 '<div class="row">'+btn('indice','Indice · 0 pt','secondary','hint')+btn('pause','Pause · 0 pt','discret','')+'</div>';
}
function alertStatus(){
 if(!$('warning'))return;
 const motif=state.motif;
 $('warning').hidden=!motif;
 $('warning').textContent=motif?motif+' · Entraînement sans point pour ce défi.':'';
 $('clue').hidden=!state.aide;
 const indice=document.querySelector('[data-act="indice"]');if(indice)indice.hidden=state.aide;
}
function train(m){
 if(state.phase==='question'&&Trace.entrainer(state,m)&&save())alertStatus();
}
function interrupted(){
 if(state.phase==='question'&&view==='cours')train('Interruption');
}
window.pauseTrace=interrupted;
window.repriseTrace=()=>{if(storage.interruption())interrupted()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupted()});
window.addEventListener('pagehide',interrupted);
function bindTest(){
 const inp=$('rep'),form=$('answer'),q=list[Trace.id(state)];
 if(!inp)return;
 const token=stamp;
 const paste=ev=>{ev.preventDefault();train('Collage bloqué')};
 for(const ev of ['paste','drop'])inp.addEventListener(ev,paste);
 inp.addEventListener('beforeinput',ev=>{if(/insertFromPaste|insertFromDrop|insertFromYank/i.test(ev.inputType))paste(ev)});
 inp.oninput=ev=>{
   if(/insertFromPaste|insertFromDrop|insertFromYank/i.test(ev.inputType)){inp.value='';train('Collage bloqué')}
   $('submit').disabled=!inp.value.trim();
 };
 form.onsubmit=ev=>{
   ev.preventDefault();
   if(stamp!==token||state.phase!=='question'||!inp.value.trim())return;
   if(document.hidden||storage.interruption())train('Interruption');
   if(Trace.noter(state,q,inp.value)&&save()){inp.blur();render()}
 };
 if(storage.interruption())train('Interruption');
 alertStatus();
}
function correction(i){
 const h=state.historique,r=h[h.length-1],q=list[r.id];
 const verdict=r.point?'Bien joué !':r.correct?'Réponse juste':'À retenir';
 return '<div class="room"><div class="row">'+cap('Défi '+number(groupResults(i).length)+' / 08')+cap(r.point?'+1 point':'0 point',r.point?'eyebrow':'tag')+'</div>'+steps(i)+'</div>'+
 '<h1 class="dot">'+verdict+'</h1>'+jarvis(safe(q.why))+
 '<section class="box">'+cap('Réponse attendue')+'<h2>'+safe(q.answers[0])+'</h2><p class="small">Ta réponse · '+safe(r.rep)+'</p></section>'+
 (r.motif?'<div class="bump">'+safe(r.motif)+' · Ce défi était en entraînement.</div>':'')+
 '<div class="room"><p>'+safe(q.q)+'</p>'+sample(q.box)+'</div>'+mainBtn('suite',h.length%8?'Défi suivant':'Voir le bilan');
}
function result(i,ch){
 const h=groupResults(i),ok=Trace.score(h)>=6;
 return cap(label(i))+'<h1 class="dot">'+(ok?'Chapitre validé':'À retravailler')+'</h1>'+stat(h,8)+
 jarvis(ok?'Objectif atteint. Garde en tête ce que tu as appris.':'Il faut 6 points pour valider. Relis tes erreurs puis avance, tu les retravailleras à la prochaine série.')+
 '<div class="box"><h2>'+ch.titre+'</h2><p>'+ch.rappel+'</p></div>'+
 btn('suite',i===9?'Bilan final':'Chapitre suivant')+review(h)+btn('accueil','Retour à l’accueil','discret','');
}
function welcome(){
 return '<div class="room">'+dial()+
 '<div class="eyebrow">00 // Bienvenue</div>'+
 '<h1 class="dot">Bienvenue dans Trace.</h1>'+
 '<p class="small">Jarvis va t’accompagner étape par étape. Ici, pas de cours longs ni de blabla : des fiches courtes, des schémas clairs et des vrais cas concrets pour maîtriser l’IA, les outils no-code, le business et l’opsec.</p>'+
 '<pre class="sample">  [1] Fiche + schéma\n         ↓\n  [2] 8 défis concrets\n         ↓\n  [3] Bilan & progression</pre>'+
 '<section class="box"><h2>Comment ça marche ?</h2><p class="small">• 10 chapitres pratiques (80 défis au total)<br>• Tape tes réponses, Jarvis corrige et t’explique pourquoi<br>• Sauvegardé 100 % sur ton téléphone, sans compte</p></section>'+
 mainBtn('commencer','Commencer avec Jarvis')+'</div>';
}
function render(){
 if(fatal)return;
 stamp++;
 const i=Trace.chapitre(state),ch=lessons[i],p=state.phase,course=view==='cours';
 top.innerHTML='<span>'+Trace.score(state.historique)+' / 80 pts</span><span class="profile">'+(prenom[0]||'T')+'</span>';
 if(intro){
   nav.innerHTML='';app.className='home';
   app.innerHTML=welcome();window.scrollTo(0,0);animate('ecoute');return;
 }
 nav.innerHTML=course&&p!=='fin'?'':[['accueil','Accueil'],['plan','Cours'],['stats','Bilan']].map(([key,title])=>'<button data-act="'+key+'" class="'+(view===key||(course&&key==='stats')?'active':'')+'">'+ic(key)+title+'</button>').join('');
 app.className=view==='accueil'?'home':course&&p==='question'?'quiz':'';
 let html,mode='veille';
 if(!course)html=view==='accueil'?dashboard(i,ch):view==='plan'?plan():stats(false);
 else if(p==='cours'){html=lesson(i,ch);mode='ecoute'}
 else if(p==='question'){html=test(i,ch);mode='pense'}
 else if(p==='corrige'){html=correction(i);mode=state.historique[state.historique.length-1].correct?'content':'erreur'}
 else if(p==='bilan'){html=result(i,ch);mode=Trace.score(groupResults(i))>=6?'content':'veille'}
 else {html=stats(true);mode='content'}
 app.innerHTML=html;window.scrollTo(0,0);animate(mode);
 if(course&&p==='question')bindTest();
}
function go(a){
 if(fatal)return;
 if(a==='commencer'){localStorage.setItem('trace-intro-ok','1');intro=false;render();return}
 if(a==='indice'){train('Indice');return}
 if(a==='pause'){train('Pause');view='accueil'}
 else if(['accueil','plan','stats','cours'].includes(a))view=a;
 else if(a==='ouvrir'||a==='suite'){
   if(!(a==='ouvrir'?Trace.ouvrir(state):Trace.suite(state)))return;
   if(state.phase==='question')storage.commencer();
   if(!save())return;
 }else if(a==='confirmer'&&state.phase==='fin'){
   app.innerHTML='<h1>Repartir pour 80 défis ?</h1><p>Ton score final sera conservé. Les détails et les corrigés de cette série seront remplacés.</p>'+btn('neuf','Nouvelle série')+btn('cours','Garder mon bilan','cta alt','');window.scrollTo(0,0);return;
 }else if(a==='neuf'){
   if(!Trace.recommencer(state,seed())||!save())return;
   load();view='accueil';
 }else return;
 render();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled||!b.isConnected)return;
 go(b.dataset.act);
});
try{
 const s=storage.lire();
 state=s?JSON.parse(s):Trace.neuf(seed());
 if(!Trace.etatValide(state))throw Error('lecture');
 if(state.phase==='question'){Trace.entrainer(state,'Reprise');view='cours'}
 if(state.phase==='corrige'||state.phase==='bilan')view='cours';
 if(!save())return;
 load();render();
}catch(e){console.error(e);error()}
})();
