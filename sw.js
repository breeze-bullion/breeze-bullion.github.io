self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}))}});
self.addEventListener('push',e=>{
let d={title:'Breeze Bullion',body:'',url:'/'};
try{d={...d,...e.data.json()}}catch{if(e.data)d.body=e.data.text()}
e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'/IMG-20261220-WA4430.jpg',data:{url:d.url}}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data?.url||'/'))});
