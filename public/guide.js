(()=>{
const id=x=>document.getElementById(x),flight=document.body.dataset.scout==='flight',scout=id('scout'),pilot=id('pilot'),wire=id('wire'),box=id('guidebox'),pause=id('pausebot'),rest=id('restbot'),speech=id('speech'),feedback=id('feedback'),track=wire.querySelector('.track');
const key='pause-'+document.body.dataset.scout, reduced=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=reduced.matches;
try{quiet=localStorage.getItem(key)===null?quiet:localStorage.getItem(key)==='1'}catch{}
let frame, docked=false, last=-1, greeting=false, timeout, timer, initial=true, loading=document.readyState!=='complete';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const say=text=>{
 if(quiet||box.open||!docked)return;
 speech.textContent=text;scout.classList.add('talk');clearTimeout(timeout);timeout=setTimeout(()=>scout.classList.remove('talk'),2850);
};
const targets=(flight?['choix','rivage','offres','demande-rapide','masterclass']:['atelier','portfolio','services','contact']).map(id);
let settleTimer;
function settle(){
 if(!docked||box.open||scout.style.visibility==='hidden')return;
 const w=document.documentElement.clientWidth,h=innerHeight;
 const blocked=[];
 const range=document.createRange();
 for(const el of document.querySelectorAll('main p,main h1,main h2,main h3,main li,main label,main strong,main small,main summary,main output,main a,main button,main input,main textarea,main select,main video,footer a')){
 const r=el.getBoundingClientRect();
 if(r.right<w-77||r.top>h||r.bottom<0||r.width===0)continue;
 if(el.matches('a,button,input,textarea,select,video,summary')){blocked.push(r);continue}
 range.selectNodeContents(el);
 for(const rect of range.getClientRects())if(rect.right>w-72)blocked.push(rect)
 }
 const start=scout.getBoundingClientRect().top;
 let best=Infinity,dest=0;
 for(let top=h-109;top>Math.max(85,h-325);top-=5){
 let score=Math.abs(top-start)*.12;
 for(const r of blocked)score+=Math.max(0,Math.min(r.bottom+4,top+49)-Math.max(r.top-4,top));
 if(score<best){dest=top;best=score}
 }
 if(best<Infinity)scout.style.translate='0 '+Math.round(dest-start)+'px'
}
const legs=[...pilot.querySelectorAll('.limb')];
let pace=1, stride=0,prevY=0,prevX=0,until=0,gaitFrame=0,clock=0;
function walkPico(x,y,r){
 const dist=Math.hypot(x-prevX,y-prevY);
 if(Math.abs(y-prevY)>1)pace=y>prevY?1:-1;prevX=x;prevY=y;
 if(dist>.2||r<.98)until=performance.now()+380;
 if(!gaitFrame)step(performance.now())
}
function step(t){
 gaitFrame=0;
 const moving=!quiet&&t<until&&!document.hidden&&!box.open;
 if(moving)stride+=Math.min(40,t-clock)*(docked?.019:.009)*pace;
 const bounce=moving?Math.abs(Math.sin(stride))*2.6:0;
 pilot.querySelector('.shell').setAttribute('transform','translate(0 '+(-bounce)+') rotate('+(moving?Math.sin(stride)*2:0)+' 50 42)');
 clock=t;
 legs.forEach((leg,i)=>{
 const side=i<2?-1:1, outer=i===0||i===3;
 const a=stride+(i%2)*Math.PI;
 const cycle=((a/(2*Math.PI))%1+1)%1;
 const dx=moving?(cycle<.58?8-16*cycle/.58:-8+16*(cycle-.58)/.42):0;
 const lift=moving&&cycle>.58?Math.sin((cycle-.58)/.42*Math.PI)*14:0;
 const foot=50+side*(outer?37:14)+dx,fy=83-lift;
 const knee=50+side*(outer?41:19)+dx*.50,ky=(outer?51:62)-lift*.71;
 leg.children[0].setAttribute('d','M'+(50+side*12)+' 52L'+knee+' '+ky+'L'+foot+' '+fy);
 leg.children[1].setAttribute('cx',knee);leg.children[1].setAttribute('cy',ky);
 leg.children[2].setAttribute('d','M'+(foot-3)+' '+fy+'h6')
 });
 if(moving)gaitFrame=requestAnimationFrame(step);
}

function place(){
 frame=0;
 scout.style.translate="none";clearTimeout(settleTimer);if(docked)settleTimer=setTimeout(settle,320);
 const rect=track.getBoundingClientRect(),w=document.documentElement.clientWidth,h=window.innerHeight, y=window.scrollY;
 const tiny=w<540, size=tiny?46:51;
 const startY=flight?rect.top+rect.height/2-28:rect.bottom-51;
 const far=clamp((190-startY)/117,0,1);
 const ratio=quiet?(far>.75?1:0):far*far*(3-2*far);
 const switchSide=ratio>.94;
 const baseX=rect.left+rect.width/2-30;
 const phase=y/(flight?113:110);
 const edge=w-size-10-(60-size)/2;
 const bottom=h-(tiny?110:96);
 const lane=quiet?bottom:flight?bottom-(1-Math.cos(phase))*(tiny?42:73):bottom-(1-Math.cos(phase))*(tiny?76:105);
 const x=baseX*(1-ratio)+(edge-(quiet?0:(flight?9:2)*(1+Math.sin(phase))))*ratio;
 const posY=clamp(startY*(1-ratio)+lane*ratio,56,h-68);
 const tilt=quiet?0:(flight?Math.cos(phase)*9:0)*ratio;
 scout.style.transform='translate3d('+x+'px,'+posY+'px,0) scale('+(1-ratio*(1-size/60))+')';
 pilot.style.transform='rotate('+tilt+'deg)';
 const editing=(!docked&&startY>h-54)||box.open||document.activeElement?.matches('input,textarea,select');
 scout.style.visibility=editing||document.querySelector('header button[aria-expanded=true]')?'hidden':'visible';
 if(docked!==switchSide){if(switchSide)settleTimer=setTimeout(settle,340);docked=switchSide;scout.classList.toggle('docked',docked);scout.classList.remove('talk')}
 if(!docked&& !quiet&&startY<h){
 const t=performance.now()/1000,walk=loading?Math.min(1,t/1.5)*2-1:Math.sin(t*1.45);
 pilot.style.transform='translate('+((flight?5:Math.max(5,(rect.width-48)/2))*walk)+'px,'+(flight?Math.cos(t*2)*4:0)+'px)';
 }
 if(docked&&!quiet&&!greeting){greeting=true;say(flight?'Un projet en tête ?':'Salut ! Ça va aujourd’hui ?')}
 if(!docked&&!quiet&&!box.open&&!document.hidden&&startY<h)frame=requestAnimationFrame(place);
 if(!flight){
 scout.classList.toggle('stepping',ratio>.015);
 const now=performance.now()/1000;
 const footX=x+(!quiet&&!docked?Math.max(5,(rect.width-48)/2)*Math.sin(now*1.45):0);
 walkPico(footX,posY,ratio);
 }
 if(initial){initial=false;requestAnimationFrame(()=>scout.classList.add('smooth'))}
}
function queue(){if(!frame)frame=requestAnimationFrame(place)}
function preference(){
 scout.classList.toggle('quiet',quiet);pause.setAttribute('aria-pressed',String(quiet));rest.textContent=quiet?'Relancer le robot':'Mettre le robot en pause';pause.setAttribute('aria-label',rest.textContent);scout.classList.remove('talk');queue()
}
pause.onclick=rest.onclick=()=>{quiet=!quiet;try{localStorage.setItem(key,quiet?'1':'0')}catch{}preference()};
reduced.onchange=e=>{quiet=e.matches;preference()};
pilot.onclick=wire.querySelector('.hello').onclick=()=>{scout.classList.remove('talk');box.showModal();queue();feedEnd()};
id('shutbot').onclick=()=>box.close();
const input=id('question'),prompts=box.querySelector('.prompts'),plans=[...document.querySelectorAll('#offres details')],projects=[...document.querySelectorAll('article[data-cat]')];
let topic=null;
const clean=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function feedEnd(){feedback.scrollTop=feedback.scrollHeight}
function bubble(text,user=false,links=[]){
 const node=document.createElement('div');node.className=user?'mine':'reply';node.textContent=text;
 for(const [label,href] of links){
 const a=document.createElement('a');a.textContent=label;a.href=href;
 if(href.startsWith('https:')){a.target='_blank';a.rel='noopener'}
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('width','16');svg.setAttribute('height','16');
 svg.innerHTML='<path d="M3 12h17m-6-6 6 6-6 6" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 a.append(svg);node.append(a)
 }
 feedback.append(node);feedEnd();return node
}
function suggest(...labels){
 prompts.replaceChildren();
 labels.forEach(label=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>ask(label);prompts.append(b)});
 feedEnd()
}
function home(){
 feedback.replaceChildren();topic=null;input.value='';
 bubble(flight?'Bonjour, je suis Nova. Quelle tâche répétez-vous chaque jour ? Je peux vous montrer comment un agent IA pourrait vous aider.':'Salut, moi c’est Pico ! Je peux vous montrer le travail de Bathez. Quel projet vous intéresse ?');
 bubble('Je réponds à partir des informations de ce site.').className='notice';
 if(flight)suggest('Agent IA','Chatbot WhatsApp','Tarifs');else suggest('Qui est Bathez ?','Hôtellerie','Projets IA')
}
const contact=()=>{bubble(flight?'Expliquez votre besoin à Novenetech sur WhatsApp. Vous pourrez relire votre message avant de l’envoyer.':'Vous pouvez écrire directement à Bathez. Votre conversation ici ne lui est pas transmise.',flight?[['Ouvrir WhatsApp','https://wa.me/2290152527913'],['Voir le formulaire de démo','#demande-rapide']]:[['Contacter Bathez','#contact']]);suggest('Autre question')};
function offer(i,detail=false){
 topic=i;
 const plan=plans[i],title=plan.querySelector('summary').firstChild.textContent.trim(),price=plan.querySelector('summary span').textContent;
 const list=[...plan.querySelectorAll('li')].map(el=>el.textContent);
 const duration=list.find(v=>/jours|semaines/.test(v));
 const info=detail?list.join('\n'):(list[0]+'. '+(duration||'Le calendrier se décide avec l’équipe.'));
 bubble(title+'\n'+price+'\n\n'+info,false,[['Voir cette offre','#offres']]);
 suggest('Et le délai ?','Que comprend ce prix ?','Demander un devis')
}
function project(key){
 const card=id(key);topic=key;
 if(!card)return;
 const title=card.querySelector('h3').textContent,txt=card.querySelector('h3 + p')?.textContent||card.querySelector('details p')?.textContent||'Découvrez cette réalisation.';
 bubble(title+'\n'+txt,false,[['Découvrir le projet','#'+key]]);
 suggest('En savoir plus','Autres projets','Contacter Bathez')
}
function ask(val){
 if(!val.trim())return;input.value='';bubble(val.trim(),true);
 const q=clean(val);
 if(/contacter|joindre|telephone|appeler|ecrire a|parler a|rendez vous|demander un devis|obtenir un devis|^contact$/.test(q))return contact();
 if(!flight&&/projets? ia|realisations? ia/.test(q)){
 bubble('Je peux vous montrer le prototype de suivi commercial ou le concept d’assistant pour le service client.',false,[['Voir l’agent commercial','#acquisition'],['Voir le concept MTN','#mtn']]);return suggest('Automatiser les devis','Contacter Bathez')
 }
 if(/chatbot|agent(s)? (ia|intelligent)|automatis|repetitiv|intelligence artificielle|\bia\b|robot|traiter les devis/.test(q)||topic==='agent'&&/prix|cout|combien|delai|tarif|quand|budget/.test(q)){
  topic='agent';
  const quote=/prix|cout|combien|delai|tarif|quand|budget/.test(q);
  const explanation=quote?'Le prix et le délai dépendent des tâches, du nombre de demandes et des outils à connecter. Les projets IA sont chiffrés sur devis.':/devis|whatsapp/.test(q)?'Un agent peut lire une demande, signaler les détails manquants et préparer une réponse. Votre équipe vérifie le prix et valide le message. Une connexion à WhatsApp est à prévoir selon votre compte.':'Un chatbot répond aux questions fréquentes. Un agent IA peut aussi classer les demandes, préparer un devis et programmer un rappel. Vous choisissez ce qui nécessite votre accord.';
  bubble(explanation,false,flight?[['Tester mon message','#laboratoire'],['Étudier mon projet IA','#demande-rapide']]:[['Voir la simulation','#atelier'],['Explorer les services IA','https://novenetech.pages.dev/#laboratoire']]);
  return suggest('Quel budget pour un agent IA ?', 'Automatiser les devis',flight?'Demander un devis':'Contacter Bathez')
 }
 if(/whatsapp|^devis$/.test(q))return contact();
 if(/merci|au revoir/.test(q))return bubble('Avec plaisir ! Je reste ici si vous avez une autre question.');
 if(/^(salut|hello|bonjour|bonsoir|coucou|ca va|comment vas tu|comment ca va)$/.test(q))return bubble('Bonjour ! Ça va bien, merci. '+(flight?'Quel service recherchez-vous ?':'Qu’aimeriez-vous savoir sur Bathez ?'));
 if(/autre question|recommencer/.test(q)){topic=null;bubble('Je vous écoute.');return suggest(...(flight?['Prix d’un site','Un logiciel']:['Hôtellerie','Projets IA']))}
 if(/rivage|caisse/.test(q))return bubble('Rivage permet de comparer la somme comptée par l’équipe avec le montant attendu, même à distance. Essayez avec un autre montant.',false,[['Tester la caisse','#rivage']]);
 if(/formation|academy|masterclass|\bcours\b/.test(q))return bubble(flight?'Novenetech propose des ateliers pratiques adaptés au travail de votre équipe. Le tarif dépend du programme.':'Bathez a préparé une masterclass sur le premier client digital et un guide pour créer une vidéo avec l’IA.',false,[['Découvrir Academy',flight?'#masterclass':'#academy']]);
 if(flight){
 const index=[/deleguer|communication complete|cellule digitale/,/reseau|instagram|facebook|tiktok|publication|contenu/,/logiciel|application|sur mesure/,/relanc|automat|prospect|crm/,/refaire|refonte|vitrine|plusieurs pages|croissance/,/\bsite\b|page de vente|page web|presence essentielle/].findIndex(r=>r.test(q));
 if(index>=0&&!/boutique|commerce|reservation|hotel|lodge/.test(q))return offer(5-index);
 if(/boutique|commerce|reservation|hotel|lodge/.test(q))return bubble('Le prix dépend des fonctions souhaitées, notamment du paiement et des réservations. Une page de présentation seule démarre à 150 000 FCFA. Pour un tarif adapté, décrivez votre projet à l’équipe.',false,[['Écrire à Novenetech','https://wa.me/2290152527913']]);
 if(typeof topic==='number'&&/delai|temps|combien de jour|quand|duree|livr/.test(q)){
 const duration=[...plans[topic].querySelectorAll('li')].find(li=>/jours|semaines/.test(li.textContent));
 return bubble(duration?duration.textContent+'. Ce délai reste à confirmer pour votre projet.':'Le calendrier de cette offre est défini avec l’équipe. Aucun délai fixe n’est indiqué.')
 }
 if(typeof topic==='number'&&/compren|compri|inclu|detail|plus|prix|coute|tarif/.test(q))return offer(topic,true);
 if(/prix|tarif|budget|combien|service|propose|offre|delai/.test(q)){
 bubble('Quel service voulez-vous comparer ? Les prix dépendent de ce que vous souhaitez réaliser.',false,[['Tous les tarifs','#offres']]);return suggest('Site vitrine','Relances','Logiciel','Réseaux sociaux','Page de vente','Déléguer')
 }
 if(/novenetech|qui es|qui etes|fondateur|bathez/.test(q))return bubble('Novenetech est une agence fondée par Bathez Bankole à Cotonou. Elle conçoit des agents IA et des chatbots pour automatiser le suivi des demandes, des devis et des relances.',false,[['Découvrir l’équipe','#equipe']])
 }else{
 if(/bathez bankole|qui es tu|qui est bathez|parcours|biographie|qui est le fondateur|que fait bathez|profil|cv/.test(q))return bubble('Bathez Bankole est le fondateur de Novenetech à Cotonou. Il conçoit des agents IA et des chatbots et partage ses expériences en vidéo.',false,[['Lire son parcours','#about']]);
 if(/prix|tarif|combien|budget/.test(q))return bubble('Nova, sur le site de Novenetech, vous explique les prix selon le projet.',false,[['Comparer les tarifs','https://novenetech.pages.dev/#offres']]);
 if(/en savoir plus|plus de detail|qu a fait|quel travail|son role/.test(q)&&topic&&id(topic))return bubble(id(topic).querySelector('details p')?.textContent||'Voici la fiche du projet.',false,[['Ouvrir la fiche','#'+topic]]);
 if(/hotel|hebergement|tourisme|sejour/.test(q)&&!/laguna|helene/.test(q)){bubble('À Ouidah, Laguna Lodge accueille un groupe dans une maison entière. Au Village d’Hélène, le visiteur choisit son hébergement. Quel site voulez-vous voir ?');return suggest('Laguna Lodge','Village d’Hélène')}
 if(/dagbet/.test(q))return project('dagbetche');
 const found=projects.find(a=>q.includes(clean(a.querySelector('h3').textContent))||q.split(' ').includes(a.id));
 if(found)return project(found.id);
 if(/helene|lac toho/.test(q))return project('village');
 if(/intelligence artificielle|\bia\b|agent|relanc/.test(q)){bubble('Bathez a préparé trois exemples pour montrer comment un assistant peut rédiger une réponse à un client.',false,[['Essayer la démo','#atelier']]);return suggest('MTN','Acquisition','Academy')}
 if(/projet|site|application|video|realisation|portfolio|web/.test(q)){
 const cat=/application/.test(q)?'Applications':/video/.test(q)?'Contenus':/site|web/.test(q)?'Web':'';
 const picks=projects.filter(a=>!cat||a.dataset.cat===cat);
 bubble('Voici quelques exemples. Lequel voulez-vous explorer ?',false,[['Voir les projets','#portfolio']]);return suggest(...picks.slice(0,3).map(a=>a.querySelector('h3').textContent))
 }
 }
 bubble('Je n’ai pas trouvé de réponse précise sur ce site. '+(flight?'Quel service vous intéresse ?':'Essayez le nom d’un projet ou demandez-moi le parcours de Bathez.'));
 suggest(...(flight?['Tous les tarifs','Demander un devis']:['Ses projets','Son parcours']))
}
id('chatwrite').onsubmit=e=>{e.preventDefault();ask(input.value);feedEnd()};
id('clearbot').onclick=home;
box.addEventListener('click',e=>{
 const link=e.target.closest('a');if(!link||!link.getAttribute('href').startsWith('#'))return;
 const dest=id(link.hash.slice(1));if(!dest)return;e.preventDefault();box.close();
 if(!flight&&(dest.matches('article')||dest.id==='portfolio'))document.querySelector('.filters button').click();
 if(flight&&dest.id==='offres'&&typeof topic==='number'){plans[topic].open=true;plans[topic].scrollIntoView({block:'center'});return}
 if(flight&&topic==='agent'&&dest.id==='demande-rapide')id('aiStart').click();
 dest.scrollIntoView({behavior:quiet?'instant':'smooth',block:'start'})
});
box.onclose=queue;home();
window.addEventListener('scroll',()=>{queue();clearTimeout(timer);timer=setTimeout(()=>{
 if(!docked||quiet||box.open)return;
 const i=targets.findIndex(el=>el&&el.getBoundingClientRect().top<innerHeight*.65&&el.getBoundingClientRect().bottom>innerHeight*.35);
 if(i<0||last===i)return;
 last=i;
 if(!scout.classList.contains('talk')&&!initial&& !document.activeElement?.matches('input,textarea,select')){
 const tips=flight?['Je peux estimer le prix.','Essayez un autre montant.','On compare les offres ?','Besoin d’un devis ?','Envie de vous former ?']:['Choisissez un message.','Je peux trier les projets.','Une idée à réaliser ?','On en parle ?'];
 if(!scout.dataset['tip'+i]){scout.dataset['tip'+i]='1';say(tips[i])}
 }
 },650)},{passive:true});
for(const ev of ['resize','pageshow','focusin','focusout','visibilitychange'])window.addEventListener(ev,queue);
window.addEventListener('load',()=>{loading=false;queue()});
document.addEventListener('click',e=>{
 queue();if(quiet||box.open)return;
 if(e.target.closest('.picks,.choices,.filters,#next,#back,#recount,summary')){
 pilot.querySelector('svg').animate([{transform:'translateY(0)'},{transform:flight?'translateX(-11px) rotate(-14deg)':'translateY(-11px) rotate(12deg)'},{transform:'none'}],{duration:500});
 }
});
new ResizeObserver(queue).observe(wire);
preference()
})();
