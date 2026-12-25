var mb=document.querySelector('.mb');mb.onclick=function(){var o=document.querySelector('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.querySelectorAll('nav a').forEach(function(a){a.onclick=function(){document.querySelector('nav').classList.remove('open');mb.setAttribute('aria-expanded','false')}});
var h=document.querySelector('header');addEventListener('scroll',function(){h.classList.toggle('sh',scrollY>10)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('section:not(.hero) h2, .stats>div, .post, .strip>div, .steps>div, .two>a, .card, .faq details, .ig, .facts, .lead').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
var sb=document.querySelector('.share');if(sb)sb.onclick=function(){var d={title:document.title,url:location.href};if(navigator.share)navigator.share(d);else location.href='https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href)};

(function(){var ph=document.querySelector('.pagehead');if(!ph||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');ph.prepend(cv);var c=cv.getContext('2d'),W,H,P=[],n=innerWidth<700?40:80;
function rs(){W=cv.width=ph.offsetWidth*devicePixelRatio;H=cv.height=ph.offsetHeight*devicePixelRatio}rs();addEventListener('resize',rs);
for(var i=0;i<n;i++)P.push({x:Math.random(),y:Math.random(),v:.0008+Math.random()*.0018,r:Math.random()*6.3,s:.5+Math.random(),g:Math.random()<.4});
(function f(){c.clearRect(0,0,W,H);var d=devicePixelRatio;P.forEach(function(p){p.y+=p.v;p.r+=.01;if(p.y>1.05){p.y=-.05;p.x=Math.random()}c.save();c.translate(p.x*W,p.y*H);c.rotate(p.r);c.scale(p.s*d,p.s*d);c.beginPath();c.ellipse(0,0,3,8.5,0,0,7);c.fillStyle=p.g?'rgba(224,172,69,.6)':'rgba(251,243,226,.35)';c.fill();c.restore()});requestAnimationFrame(f)})();})();
