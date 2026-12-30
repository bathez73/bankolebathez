(()=>{
const by=id=>document.getElementById(id),base='https://sqdfjhuetvfdowxuqqjd.supabase.co',apikey='sb_publishable_F_i91JbR7cMtu6hn8mncbg_qTa2Wysp';
let token='',expiry,sequence=0;
function reset(){sequence++;clearTimeout(expiry);token='';by('board').hidden=by('out').hidden=true;by('login').hidden=false;by('stats').replaceChildren();by('threads').replaceChildren();by('login').reset();by('msg').textContent=''}
async function post(path,data){const r=await fetch(base+path,{method:'POST',headers:{apikey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error();return r.json()}
function append(parent,tag,text,cl=''){const e=document.createElement(tag);e.className=cl;e.textContent=text;parent.append(e);return e}
function group(title,items,labels){let block=append(by('stats'),'article','');append(block,'h2',title);let grid=append(block,'div','','grid');for(let [key,name] of Object.entries(labels)){let cell=append(grid,'div','','kpi');append(cell,'small',name);append(cell,'b',String(items[key]||0))}}
async function refresh(){
 const id=++sequence;by('msg').textContent='Chargement…';
 try{
 let d=await post('/rest/v1/rpc/nova_pilotage_v1',{jours:+by('days').value});if(id!==sequence)return;
 by('when').textContent=d.debut+' au '+d.fin+' · Heure du Bénin';
 by('stats').replaceChildren();by('threads').replaceChildren();
 for(const site of ['agence','portfolio']){
 let sum={};for(const a of d.web.filter(x=>x.site===site))sum[a.action]=(sum[a.action]||0)+a.total;
 group(site==='agence'?'Novenetech · Nova':'Portfolio · Pico',sum,{page:'Pages vues',demo:'Actions démo',assistant:'Chat ouvert',whatsapp:'Clics WhatsApp',email:'Clics e-mail',...(site==='agence'?{devis:'Devis express',brief:'Briefs détaillés'}:{})})}
 group('Prospects distincts par étape du CRM',d.crm,{contacted:'Contactés',replied:'Réponses',meeting_booked:'Rendez-vous',proposal_sent:'Propositions',won:'Gagnés'});
 if(!d.threads.length)append(by('threads'),'p','Aucun échange enregistré sur la période.');
 for(const t of d.threads){let row=append(by('threads'),'div','','item');append(row,'strong',t.priorite+' · '+t.date_message);append(row,'div',t.sujet)}
 by('msg').textContent='';by('login').hidden=true;by('board').hidden=by('out').hidden=false;
 }catch{if(id===sequence){reset();by('msg').textContent='Accès refusé ou données indisponibles. Vérifiez le compte administrateur.'}}}
by('login').onsubmit=async e=>{e.preventDefault();by('go').disabled=true;
 try{const a=await post('/auth/v1/token?grant_type=password',{email:by('email').value.trim(),password:by('secret').value});by('secret').value='';if(!a.access_token)throw Error();token=a.access_token;expiry=setTimeout(reset,Math.min(1800,a.expires_in||1800)*1000);await refresh()}
 catch{reset();by('msg').textContent='Connexion impossible. Utilisez votre compte Acquisition.'}finally{by('go').disabled=false}};
by('refresh').onclick=by('days').onchange=refresh;by('out').onclick=reset;window.addEventListener('pagehide',reset);
})();
