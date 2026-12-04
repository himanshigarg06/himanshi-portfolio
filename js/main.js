const P=[
{n:'AI Archaeologist',t:'Flagship · Ongoing',d:'Analyzes GitHub repositories to reconstruct development history and spot signs of declining maintenance or abandonment.',f:['GitHub REST API integration with pagination and rate-limit handling','Repository metadata, language statistics and commit history collection','Commit enrichment, duplicate prevention and Pytest tests','Contributor and issue collection in progress; AI insights planned'],s:['Python','Flask','SQLAlchemy','SQLite','GitHub API','Pytest'],g:'https://github.com/himanshigarg06/ai-archaeologist',c:'#ai-archaeologist'},
{n:'Energy Optimization AI',t:'Live demo',d:'An AI-based system that analyzes state-wise energy demand and supply, recommends renewable adoption and optimizes redistribution to reduce coal dependency.',f:['Pipeline: data cleaning, feature engineering, ML model, recommendations, optimization','Redistribution plan between surplus and deficit states (the repository reports 1134 MW in total)','Stated assumptions: renewable potential distributed equally, surplus set to 10% of capacity'],s:['Python','Pandas','NumPy','Scikit-learn','Streamlit'],g:'https://github.com/himanshigarg06/energy-optimization-ai',l:'https://energy-optimization-ai-nyvbwvggjoszavhysm38uv.streamlit.app/',c:'#energy-optimization-ai'},
{n:'BudgetWise – Event Budget Planner',t:'C++ · Algorithm project',d:'Plans event spending by selecting vendors within a user-defined budget. It uses 0/1 knapsack dynamic programming and compares the result with a greedy baseline.',f:['Loads vendor data and accepts a user-defined budget','Selects vendors using a 0/1 knapsack dynamic programming solution','Compares the selection with a greedy value-to-cost approach','Produces an itemized event budget report'],s:['C++','STL','Dynamic Programming','Greedy Algorithm'],g:'https://github.com/himanshigarg06/event-budget-planner--knapsack-',c:'#budgetwise'},
{n:'Adaptive Resource Allocation',t:'Systems simulation',d:'Simulates adaptive CPU scheduling and memory allocation for processes in a multiprogramming system.',f:['Dynamic Round Robin CPU scheduling','CPU-bound and I/O-bound process classification','Ageing to help prevent starvation','Working Set Model and Page Fault Frequency based memory allocation','Terminal simulation logs with a frontend visualization'],s:['C++','HTML','CSS'],g:'https://github.com/himanshigarg06/adaptive-resource-allocation',c:'#adaptive-resource-allocation'},
{n:'Smart Faculty Attendance System',t:'In development',d:'A faculty attendance platform being built around geo-verified attendance and facial verification.',f:['Geo-verified attendance','Facial verification'],s:[],c:'#smart-faculty-attendance'}];
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('project-count').textContent=P.length;
document.getElementById('rail').innerHTML=P.map(p=>`<article class="card proj">${p.t?`<span class="tag">${e(p.t)}</span>`:''}<h3>${e(p.n)}</h3><p class="mut">${e(p.d)}</p><ul>${p.f.map(x=>`<li>${e(x)}</li>`).join('')}</ul>${p.s.length?`<div class="chips">${p.s.map(x=>`<span class="chip">${e(x)}</span>`).join('')}</div>`:''}<div class="links">${p.c?`<a href="${e(p.c)}">Case study</a>`:''}${p.l?`<a href="${e(p.l)}" target="_blank" rel="noopener noreferrer">Live demo</a>`:''}${p.g?`<a href="${e(p.g)}" target="_blank" rel="noopener noreferrer">GitHub</a>`:''}</div></article>`).join('');
function renderProjectCase(p){document.getElementById('project-case').innerHTML=`<a href="#projects" class="mut">← All projects</a>${p.t?`<p><span class="tag">${e(p.t)}</span></p>`:''}<h1 style="margin:18px 0 12px;font-size:clamp(2rem,6vw,3.2rem)">${e(p.n)}</h1><p class="mut">${e(p.d)}</p>${p.f.length?`<h3>Available details</h3><ul class="mut">${p.f.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}${p.s.length?`<h3>Technologies and concepts</h3><div class="chips">${p.s.map(x=>`<span class="chip">${e(x)}</span>`).join('')}</div>`:''}${p.l||p.g?`<div class="btns">${p.l?`<a class="btn p" href="${e(p.l)}" target="_blank" rel="noopener noreferrer">Live demo</a>`:''}${p.g?`<a class="btn p" href="${e(p.g)}" target="_blank" rel="noopener noreferrer">View repository</a>`:''}</div>`:''}`;}
// theme
const R=document.documentElement;
try{const t=localStorage.getItem('t');if(t)R.dataset.theme=t}catch(_){}
document.getElementById('theme').onclick=()=>{const dark=R.dataset.theme?R.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;R.dataset.theme=dark?'light':'dark';try{localStorage.setItem('t',R.dataset.theme)}catch(_){}};
// menu
const m=document.getElementById('menu'),L=document.getElementById('links');
m.onclick=()=>{const o=L.classList.toggle('open');m.setAttribute('aria-expanded',o)};
L.onclick=()=>{L.classList.remove('open');m.setAttribute('aria-expanded',false)};
// routing via hash
function route(){const h=location.hash.slice(1);const home=['','home','about','skills','projects','education','certifications','achievements','learning','contact'];
const project=P.find(p=>p.c==='#'+h);
const v=h==='ai-archaeologist'?'case':project?'project':home.includes(h)?'home':'404';
document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
document.title=v==='case'?'AI Archaeologist | Himanshi':v==='project'?`${project.n} | Himanshi`:v==='404'?'Not found | Himanshi':'Himanshi | Software Developer & AI/ML Enthusiast';
if(v==='project')renderProjectCase(project);
if(v!=='home')scrollTo(0,0);else if(h==='home')scrollTo({top:0});else if(h&&document.getElementById(h))document.getElementById(h).scrollIntoView();}
addEventListener('hashchange',route);route();
// rotating descriptors
const D=['Computer Science Engineer','Software Developer','AI/ML Enthusiast'],rot=document.getElementById('rot');let i=0;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{rot.style.transform='translateY(-100%)';setTimeout(()=>{i=(i+1)%D.length;rot.style.transition='none';rot.style.transform='translateY(100%)';rot.textContent=D[i];rot.offsetHeight;rot.style.transition='';rot.style.transform='none'},500)},2600);
// cursor
const cur=document.getElementById('cur');
addEventListener('pointermove',ev=>{cur.style.left=ev.clientX+'px';cur.style.top=ev.clientY+'px'});
document.addEventListener('pointerover',ev=>{const a=ev.target.closest('a,button,.chip');cur.style.width=cur.style.height=a?'30px':'14px'});
// particles
(function(){const c=document.getElementById('bg'),x=c.getContext('2d');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let w,h,pts=[];
function size(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;pts=Array.from({length:Math.min(60,w/18|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))}
size();addEventListener('resize',size);
(function f(){x.clearRect(0,0,w,h);const col=getComputedStyle(R).getPropertyValue('--acc').trim()||'#9b85ff';x.fillStyle=col;x.strokeStyle=col;
pts.forEach((p,k)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.globalAlpha=.5;x.beginPath();x.arc(p.x,p.y,1.4,0,6.3);x.fill();
for(let j=k+1;j<pts.length;j++){const d=Math.hypot(p.x-pts[j].x,p.y-pts[j].y);if(d<110){x.globalAlpha=.12*(1-d/110);x.beginPath();x.moveTo(p.x,p.y);x.lineTo(pts[j].x,pts[j].y);x.stroke()}}});
requestAnimationFrame(f)})()})();

// copy email
const cp=document.getElementById('copy');
cp.onclick=async()=>{try{await navigator.clipboard.writeText('himanshigarg10377@gmail.com');cp.textContent='Copied'}catch(_){cp.textContent='himanshigarg10377@gmail.com'}setTimeout(()=>cp.textContent='Copy email',2000)};
// progress bar, back to top, active nav
const pr=document.getElementById('prog'),tp=document.getElementById('top');
const secs=[...document.querySelectorAll('#links a')].map(a=>[a,document.querySelector(a.getAttribute('href'))]);
function onScroll(){const d=document.documentElement,max=d.scrollHeight-innerHeight;pr.style.transform='scaleX('+(max>0?scrollY/max:0)+')';tp.classList.toggle('show',scrollY>600);
let cur=null;secs.forEach(([a,s])=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=a});secs.forEach(([a])=>a.classList.toggle('act',a===cur))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
tp.onclick=()=>scrollTo({top:0});
