const R=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setLang(l){R.lang=l;R.dir=l==='ar'?'rtl':'ltr';document.title=l==='ar'?'زهرة الخضري، أكاونت مانجر':'Zahra Alkhodari, Account Manager';try{localStorage.setItem('lang',l)}catch(e){}}
if(R.lang==='ar')setLang('ar');$('#lang').onclick=()=>setLang(R.lang==='ar'?'en':'ar');
// work: one client at a time
const S=$$('.slide');let cur=0;
function go(n){S[cur].classList.remove('on');S[cur].hidden=true;cur=(n+S.length)%S.length;const s=S[cur];s.hidden=false;s.classList.add('on','seen');$('#pos').textContent=`${cur+1} / ${S.length}`}
$('#next').onclick=()=>go(cur+1);$('#prev').onclick=()=>go(cur-1);
let x0=null;$('#work').addEventListener('touchstart',e=>x0=[e.touches[0].clientX,e.touches[0].clientY],{passive:true});$('#work').addEventListener('touchend',e=>{if(!x0)return;const dx=e.changedTouches[0].clientX-x0[0],dy=e.changedTouches[0].clientY-x0[1];if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))go(cur+(dx<0?1:-1));x0=null});
$$('.more').forEach(b=>b.onclick=()=>{const p=document.getElementById(b.getAttribute('aria-controls')),o=p.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const jump=()=>{const i=S.findIndex(s=>'#'+s.id===location.hash);if(i>=0){go(i);$('#work').scrollIntoView()}};addEventListener('hashchange',jump);jump();
// reveal on scroll
$$('.top h2,.also,.serv h2,.serv li,.about>div,.w1,.w2').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.matches('.garden')?'grow':e.target.matches('.slide')?'seen':'vis');io.unobserve(e.target)}}),{threshold:.2});$$('.rv,.slide').forEach(e=>io.observe(e));
// the flower walks the dashed path, and flowers turn with the scroll
const tr=$('#tr'),rv=$('#rv'),mv=$('#mv'),len=tr.getTotalLength(),wk=$('.walk'),sp=$$('.spin');
function tick(){const r=wk.getBoundingClientRect(),v=innerHeight,p=still?1:Math.min(1,Math.max(0,(v*.8-r.top)/(r.height*.75+v*.15))),q=tr.getPointAtLength(len*Math.min(p,.985));rv.style.strokeDashoffset=1-p;mv.setAttribute('transform',`translate(${q.x-46} ${q.y-46}) rotate(${p*720} 46 46)`);if(!still)sp.forEach((e,i)=>e.style.transform=`rotate(${scrollY*(i%2?-.07:.07)}deg)`)}
// every plant in the last section grows with the scroll
const ft=$('footer'),cl=x=>Math.min(1,Math.max(0,x)),PL=$$('.pl').map(e=>{const s=e.querySelector('.stem');return{e,d:+e.dataset.d,s,len:s&&s.getTotalLength(),b:e.querySelector('.bloom'),lf:[...e.querySelectorAll('.lf')].map(l=>({l,at:+l.dataset.at,t:l.getAttribute('transform')}))}});
let gGoal=0,gCur=0,gLast=0,gRun=0;
function growTick(){const r=ft.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight*.5);gGoal=still?1:cl((innerHeight*.5-r.top)/span*1.05);if(still)gCur=1;if(!gRun){gRun=1;gLast=performance.now();requestAnimationFrame(grow)}}
// follows the scroll, but never faster than a full bloom in 2.4s, so the growth is always seen
function grow(t){const dt=Math.min(50,Math.max(0,t-gLast));gLast=t;const v=dt/(gGoal>gCur?2400:900);gCur=Math.abs(gGoal-gCur)<=v?gGoal:gCur+Math.sign(gGoal-gCur)*v;draw(gCur);if(gCur!==gGoal)requestAnimationFrame(grow);else gRun=0}
function draw(all){PL.forEach(({e,d,s,len,b,lf})=>{const p=cl((all-d)/(.7+(d?0:.28)));e.style.visibility=p?'visible':'hidden';
  if(!s){const k=1-(1-p)**2;e.style.transform=`scale(${k}) rotate(${(1-p)*(d>.15?-70:12)}deg)`;return}
  const q=s.getPointAtLength(len*p);s.style.strokeDashoffset=1-p;b.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${p<.03?0:.1+.9*p*p}) rotate(${(1-p)*-160})`);
  lf.forEach(({l,at,t})=>l.setAttribute('transform',`${t} scale(${cl((p-at)/.3)})`))})}
let w=false;addEventListener('scroll',()=>{if(!w){w=true;requestAnimationFrame(()=>{tick();growTick();w=false})}},{passive:true});addEventListener('resize',()=>{tick();growTick()});tick();growTick();
// hero layers follow the pointer
const ha=$('.ha');if(!still&&matchMedia('(hover:hover)').matches)$('.hero').addEventListener('pointermove',e=>{const a=(e.clientX/innerWidth-.5),b=(e.clientY/innerHeight-.5);[...ha.children].forEach((c,i)=>{const k=[6,10,10,16,4,26,22,18][i]||8;c.style.translate=`${-a*k}px ${-b*k}px`;c.style.transition='translate .5s ease-out'})});

if(new URLSearchParams(location.search).get('dots')==='0')document.body.classList.add('nodots');
const scr=()=>document.body.classList.toggle('scr',scrollY>12);addEventListener('scroll',scr,{passive:true});scr();
