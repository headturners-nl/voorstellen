{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hdr=$('#hdr');
const onS=()=>hdr.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
setTimeout(()=>$$('.hin').forEach(e=>e.classList.add('go')),120);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
$$('.rv,.brk,.cd').forEach(el=>io.observe(el));

// waves
function mk(svg,n,col){let h='';for(let i=0;i<n;i++)h+=`<path stroke="${i%3==0?'#419eb3':col}" stroke-width="${i%3==0?1.6:1}" opacity="${.25+.6*(i/n)}"/>`;svg.innerHTML=h;return[...svg.children]}
const W=$$('svg.waves').map(s=>({s,p:mk(s,s.dataset.n||8,s.dataset.c||'#9a9a9a'),v:false}));
const wio=new IntersectionObserver(es=>es.forEach(e=>{const w=W.find(x=>x.s===e.target);if(w)w.v=e.isIntersecting}));
W.forEach(w=>wio.observe(w.s));
function draw(ps,t,amp){ps.forEach((p,i)=>{const y=380+i*40,ph=t*.0004+i*.5;let d=`M-20 ${y}`;for(let x=0;x<=1460;x+=60)d+=` L${x} ${(y+Math.sin(x*.004+ph)*amp*(1+i*.12)+Math.cos(x*.0021-ph*1.3)*amp*.6).toFixed(1)}`;p.setAttribute('d',d)})}
W.forEach(w=>draw(w.p,0,45));
(function loop(t){W.forEach(w=>{if(w.v)draw(w.p,t,45)});requestAnimationFrame(loop)})(0);

// bon prints on load
const paper=$('#paper');
if(paper){
 const rows=$$('#paper .r'),stamp=$('#stamp');
 setTimeout(()=>{paper.classList.add('print');
  rows.forEach((r,i)=>setTimeout(()=>r.classList.add('on'),700+i*230));
  setTimeout(()=>stamp.classList.add('on'),700+rows.length*230+400)},500);
}

// werkwijze player
$$('.player').forEach(pl=>{
 const li=[...pl.querySelectorAll('.st li')],sn=[...pl.querySelectorAll('.sn')],stl=pl.querySelector('.st');
 let i=0,tm=null,run=false;const D=3200;
 const show=k=>{i=k;li.forEach((l,j)=>l.classList.toggle('on',j==k));sn.forEach((s,j)=>s.classList.toggle('on',j==k));};
 const next=()=>{show((i+1)%li.length);tm=setTimeout(next,D)};
 const start=()=>{if(run)return;run=true;stl.classList.remove('paused');show(i);clearTimeout(tm);tm=setTimeout(next,D)};
 const stop=()=>{run=false;clearTimeout(tm);stl.classList.add('paused')};
 li.forEach((l,j)=>l.querySelector('button').addEventListener('click',()=>{clearTimeout(tm);run=true;stl.classList.remove('paused');li.forEach(x=>x.classList.remove('on'));void l.offsetWidth;show(j);tm=setTimeout(next,D)}));
 show(0);stop();
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop()),{threshold:.35}).observe(pl);
});

// card arrows
$$('[data-cards]').forEach(w=>{const c=w.querySelector('.cards');w.querySelectorAll('.arr button').forEach(b=>b.addEventListener('click',()=>c.scrollBy({left:(b.dataset.d|0)*c.clientWidth*.82,behavior:'smooth'})))});

// faq
$$('.qa button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('open');q.parentElement.querySelectorAll('.qa').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded',false)});if(o){q.classList.add('open');b.setAttribute('aria-expanded',true)}}));

// magnetic buttons
if(matchMedia('(hover:hover)').matches)$$('.b1').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});

// nav
const nav=$('#nav'),bg=$('#burger');
bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
const htx=$('#htx');if(htx)htx.addEventListener('click',()=>$('#ht').remove());
$$('.yr').forEach(e=>e.textContent=new Date().getFullYear());

// form
const f=$('#form');
if(f)f.addEventListener('submit',ev=>{ev.preventDefault();
 const v=id=>document.getElementById(id).value.trim(),ok=$('#ok');ok.style.display='block';
 if(!v('f-n')||!v('f-e').includes('@')){ok.textContent='Vul uw naam en een geldig e-mailadres in.';return}
 ok.textContent='Dank u wel. In de live website komt uw bericht direct binnen bij info@aymfinance.nl.';
 const body=`Naam: ${v('f-n')}\nTelefoon: ${v('f-t')}\nE-mail: ${v('f-e')}\nOnderwerp: ${v('f-s')}\n\n${v('f-m')}`;
 try{location.href='mailto:info@aymfinance.nl?subject='+encodeURIComponent('Kennismaking: '+v('f-s'))+'&body='+encodeURIComponent(body)}catch(e){}
});
const sel=$('#f-s'),q=new URLSearchParams(location.search).get('dienst');if(sel&&q)[...sel.options].forEach(o=>{if(o.value==q)o.selected=true});
}
