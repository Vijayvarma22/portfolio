(()=>{
const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function skip(){document.body.classList.add('ready')}
if(reduced||location.hash||scrollY)skip();
for(const event of ['wheel','touchstart','keydown','pointerdown','scroll'])window.addEventListener(event,skip,{once:true,passive:true});
setTimeout(skip,4100);
const chapters=[one('.hero'),...all('section')];
chapters.forEach((el,i)=>{
 const a=document.createElement('a');
 a.href='#'+(i?el.id:'top');a.textContent='0'+(i+1);
 a.title=i?el.querySelector('.label').textContent:'Home';
 a.setAttribute('aria-label',a.title);one('aside').append(a)
});
const nav=all('aside a,nav a'),processEl=one('#process'),story=one('.story'),track=one('.track'),steps=all('.track div'),stage=one('.stage'),bar=one('#progress'),web=one('.web');
const clamp=n=>Math.max(0,Math.min(1,n));
function update(){
 let max=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform='scaleX('+clamp(scrollY/Math.max(1,max))+')';
 let active=chapters.filter(el=>el.getBoundingClientRect().top<=innerHeight*.42).pop();
 let id=max-scrollY<4?'contact':active?.id||'top';
 nav.forEach(a=>a.classList.toggle('current',a.hash==='#'+id));
 let p=reduced?1:clamp(-processEl.getBoundingClientRect().top/Math.max(1,processEl.offsetHeight-stage.offsetHeight));
 let pct=clamp((p-.25)/.65);
 if(!reduced){
 story.style.opacity=clamp((.55-processEl.getBoundingClientRect().top/stage.offsetHeight)*2);
 story.style.transform='translateY('+(1-clamp(p*4))*48+'px)';
 web.style.transform='scale('+(1+p*.11)+') translateY('+(-3*p)+'%)'
 }
 track.style.setProperty('--pct',pct*100+'%');
 steps.forEach((el,i)=>el.classList.toggle('lit',pct>=i/3))
}
update();
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
if(window.ResizeObserver)new ResizeObserver(update).observe(document.body);
if(!reduced && window.IntersectionObserver){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){
 target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:690,easing:'cubic-bezier(.2,.75,.25,1)'});
 observer.unobserve(target)}
 }),{rootMargin:'0px 0px -4% 0px'});
 all('section h2,article,details,form').forEach(el=>observer.observe(el));
 all('article').forEach(el=>el.onpointermove=e=>{
 const r=el.getBoundingClientRect();
 el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')
 })
}
one('form').onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 location.href='mailto:rr2963633@gmail.com?subject='+encodeURIComponent('Portfolio inquiry from '+data.get('sender'))+'&body='+encodeURIComponent(data.get('note')+'\n\n'+data.get('sender')+'\n'+data.get('reply'))
}
})();
