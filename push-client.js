(async()=>{try{
if(!('serviceWorker'in navigator)||!('PushManager'in window))return;
const reg=await navigator.serviceWorker.ready;
let sub=await reg.pushManager.getSubscription();
if(!sub){
if(Notification.permission==='denied')return;
if(Notification.permission!=='granted'){
const ok=confirm('Gold rate maarumbol alert kittan Allow adikkuka');
if(!ok)return;
if(await Notification.requestPermission()!=='granted')return;
}
const {key}=await(await fetch('https://app.breezebullion.in/vapid-public')).json();
const pad='='.repeat((4-key.length%4)%4);
const raw=atob((key+pad).replace(/-/g,'+').replace(/_/g,'/'));
const appKey=Uint8Array.from(raw,c=>c.charCodeAt(0));
sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:appKey});
}
await fetch('https://app.breezebullion.in/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(sub)});
}catch(e){console.log('push',e)}})();
