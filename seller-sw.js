/* seller.html के साथ उसी folder में रखें: app बंद होने पर भी नया ऑर्डर दिखाता है */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("push",function(e){var d={};try{d=e.data.json().data||{}}catch(x){}
e.waitUntil(self.registration.showNotification(d.title||"नया ऑर्डर",{body:d.body||"ऑर्डर पैक कीजिए",tag:d.tag||"order",renotify:true,requireInteraction:true,vibrate:[600,200,600,200,600]}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.openWindow("seller.html"))});
