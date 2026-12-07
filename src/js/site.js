/* site.js: navbar menu button, active-section highlight, contact form (opens the visitor's email app) */
(function(){var f=document.getElementById('ctForm'),m=document.getElementById('ctMsg');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),n=(d.get('name')||'').trim(),em=(d.get('email')||'').trim();
if(!n||!/^\S+@\S+\.\S+$/.test(em)){m.textContent='Please add your name and a valid email.';return;}
var s='Consultation request: '+d.get('topic'),b='Name: '+n+'\nEmail: '+em+'\nInterested in: '+d.get('topic')+'\n\n'+(d.get('msg')||'');
m.textContent='Opening your email app to send this request...';
location.href='mailto:appointments@institute.example?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);});})();
(function(){var mb=document.getElementById('menuBtn'),nv=document.getElementById('mainNav');function cl(){nv.classList.remove('open');mb.setAttribute('aria-expanded','false');}mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});nv.addEventListener('click',function(e){if(e.target.tagName==='A')cl();});window.addEventListener('resize',cl);
var links=[].slice.call(document.querySelectorAll('nav a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
function upd(){var mid=window.innerHeight*0.5,cur=-1;secs.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)cur=i;});links.forEach(function(a,i){a.classList.toggle('on',i===cur);if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();})();
