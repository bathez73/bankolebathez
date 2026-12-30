function activity(event){
 if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl||!['bankolebathez.vercel.app','novenetech.pages.dev'].includes(location.hostname))return;
 const site=location.hostname==='novenetech.pages.dev'?'agence':'portfolio';
 fetch('https://bankolebathez.vercel.app/api/activite/'+site+'/'+event,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
}
activity('page');
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button');if(!el)return;
 if(el.hostname==='wa.me')activity('whatsapp');
 else if(el.id==='labRun'||['#laboratoire','#atelier'].includes(el.hash))activity('demo');
 else if(el.id==='pilot')activity('assistant');
 else if(el.protocol==='mailto:')activity('email');
},true);