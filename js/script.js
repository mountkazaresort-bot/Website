'use strict';
(() => {
 const config = window.MOUNT_KAZA_CONFIG || {};
 const menu = document.querySelector('.mobile-menu');
 const nav = document.querySelector('.menu-panel');
 const setMenu = open => {
   nav.classList.toggle('open', open);
   menu.setAttribute('aria-expanded', String(open));
   menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
 };
 setMenu(false);
 menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
 nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
 document.addEventListener('keydown', e => {
   if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
 });
 window.matchMedia('(max-width:850px)').addEventListener('change', e => {if (!e.matches) setMenu(false);});
 const digits = String(config.whatsapp || '').replace(/\D/g, '');
 const phone = String(config.phone || '').replace(/[\s()\-]/g, '');
 const email = String(config.email || '').trim();
 let listing = '';
 try {const u = new URL(config.airbnb); if(u.protocol === 'https:' && /(^|\.)airbnb\.[a-z.]+$/i.test(u.hostname)) listing=u.href;} catch {}
 const links = {
   whatsapp: /^\d{7,15}$/.test(digits) ? `https://wa.me/${digits}?text=${encodeURIComponent(config.whatsappMessage || 'Hello Mount Kaza!')}` : '',
   airbnb: listing,
   phone: /^\+?\d{7,15}$/.test(phone) ? `tel:${phone}` : '',
   email: /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? `mailto:${email}?subject=${encodeURIComponent('Mount Kaza stay enquiry')}` : ''
 };
 const names={whatsapp:'WhatsApp',airbnb:'Airbnb',phone:'Phone',email:'Email'};
 const notice=document.getElementById('notice');
 document.querySelectorAll('[data-contact]').forEach(a => {
   const type=a.dataset.contact, url=links[type];
   if(url){ a.href=url; if(type==='whatsapp'||type==='airbnb'){a.target='_blank';a.rel='noopener noreferrer';} }
   else a.addEventListener('click',e=>{e.preventDefault();document.getElementById('notice-title').textContent=names[type];notice.showModal();});
 });
 document.querySelector('[data-close-notice]').addEventListener('click',()=>notice.close());
 const dialog=document.getElementById('lightbox');
 const image=document.getElementById('lightbox-image');
 const caption=document.getElementById('photo-caption');
 const count=document.getElementById('photo-count');
 const triggers=[...document.querySelectorAll('[data-photo]')];
 const photos=[...new Map(triggers.map(b=>[b.dataset.photo,{src:b.dataset.photo,alt:b.querySelector('img').alt}])).values()];
 let current=0, previousFocus=null, startX=0,startY=0;
 function show(index){current=(index+photos.length)%photos.length;const p=photos[current];image.src=p.src;image.alt=p.alt;caption.textContent=p.alt;count.textContent=`${current+1} / ${photos.length}`;}
 triggers.forEach(b=>b.addEventListener('click',()=>{previousFocus=b;show(photos.findIndex(p=>p.src===b.dataset.photo));dialog.showModal();document.body.classList.add('modal-open');dialog.querySelector('[data-gallery="close"]').focus();}));
 dialog.querySelector('[data-gallery="prev"]').addEventListener('click',()=>show(current-1));
 dialog.querySelector('[data-gallery="next"]').addEventListener('click',()=>show(current+1));
 dialog.querySelector('[data-gallery="close"]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');previousFocus?.focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}});
 image.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;},{passive:true});
 image.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(current+(dx<0?1:-1));},{passive:true});
 // Reveal only below the fold; the first screen never waits for JS or animation.
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target);}}),{threshold:.08});
   document.querySelectorAll('.story .wrap,.section-head,.stay-card,.gallery-grid figure,.contact .wrap').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+80){el.classList.add('reveal-ready');observer.observe(el);}});
 }
})();
