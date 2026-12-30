const box=document.querySelector('#events'),result=document.querySelector('#result'),search=document.querySelector('#search');let filter='all';
function render(){const q=search.value.trim().toLowerCase();const items=window.ARCHIVE_EVENTS.filter(e=>(filter==='all'||e.cat===filter)&&(!q||`${e.date} ${e.title} ${e.body}`.toLowerCase().includes(q)));result.textContent=`${items.length} moment${items.length===1?'':'s'} shown`;box.innerHTML=items.map(e=>`<article class="event"><time>${e.date}</time><div><span class="tag">${e.cat}</span><h3>${e.title}</h3><p>${e.body}</p></div></article>`).join('')||'<p class="empty">No moment matches. Try another word.</p>'}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;render()});search.oninput=render;render();

const counters=document.querySelectorAll('[data-count]');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function animateCount(el){const target=Number(el.dataset.count);if(reduceMotion){el.textContent=target.toLocaleString('en-US');return}const duration=1400,start=performance.now();function frame(now){const progress=Math.min((now-start)/duration,1),eased=1-Math.pow(1-progress,3);el.textContent=Math.round(target*eased).toLocaleString('en-US');if(progress<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
const counterObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){animateCount(entry.target);counterObserver.unobserve(entry.target)}})},{threshold:.45});
counters.forEach(el=>counterObserver.observe(el));
