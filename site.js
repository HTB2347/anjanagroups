var mb=document.querySelector('.mb');mb.onclick=function(){var o=document.querySelector('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.querySelectorAll('nav a').forEach(function(a){a.onclick=function(){document.querySelector('nav').classList.remove('open');mb.setAttribute('aria-expanded','false')}});
var h=document.querySelector('header');addEventListener('scroll',function(){h.classList.toggle('sh',scrollY>10)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('section:not(.hero) h2, .stats>div, .post, .strip>div, .steps>div, .two>a, .card, .faq details, .ig, .facts, .lead').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
var sb=document.querySelector('.share');if(sb)sb.onclick=function(){var d={title:document.title,url:location.href};if(navigator.share)navigator.share(d);else location.href='https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href)};
