// No external script or personal data. Forward intent only to a configured, consented analytics layer.
document.addEventListener("click", event => {
 const link = event.target.closest("a[href]");
 if (!link) return;
 const u=new URL(link.href,location.href);
 const action=u.protocol==="tel:"?"call_click":u.hostname==="wa.me"?"whatsapp_click":u.hostname==="maps.google.com"?"directions_click":u.hostname==="allegro.pl"?"offer_click":u.hash==="#visit"?"visit_form_open":null;
 if(action) (window.dataLayer ||= []).push({event:action,service_page:location.pathname});
},true);
document.addEventListener("submit",event=>{
 if(event.target.id==="requestVisit") (window.dataLayer ||= []).push({event:"visit_request_whatsapp",service_page:location.pathname});
},true);