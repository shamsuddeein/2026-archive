(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* reveal on scroll, staggered within view */
var revealIO=new IntersectionObserver(function(es){
  es.forEach(function(e,i){
    if(e.isIntersecting){e.target.style.transitionDelay=(Math.min(i,4)*70)+"ms";e.target.classList.add("in");revealIO.unobserve(e.target);}
  });
},{threshold:.14,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".reveal").forEach(function(el){revealIO.observe(el);});

/* animated counters + bars */
function animateCount(el){
  var target=+el.dataset.count;
  if(reduced||target===0){el.textContent=target.toLocaleString("en-NG");return;}
  var start=null,dur=1700;
  function step(t){
    if(!start)start=t;
    var p=Math.min((t-start)/dur,1),e=1-Math.pow(1-p,4);
    el.textContent=Math.round(target*e).toLocaleString("en-NG");
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var countIO=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(!e.isIntersecting)return;
    animateCount(e.target);countIO.unobserve(e.target);
    var stat=e.target.closest(".stat");
    if(stat){var bar=stat.querySelector("[data-bar]");if(bar)bar.style.width=bar.dataset.bar+"%";}
  });
},{threshold:.45});
document.querySelectorAll("[data-count]").forEach(function(el){countIO.observe(el);});

/* sticky chapters: active state + caption + frame scale */
var caption=document.getElementById("stickyCaption"),frame=document.getElementById("browserFrame");
var chapters=document.querySelectorAll(".chapter");
var chapterIO=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(!e.isIntersecting)return;
    chapters.forEach(function(c){c.classList.remove("active");});
    e.target.classList.add("active");
    if(caption&&e.target.dataset.caption){
      caption.style.opacity=0;
      setTimeout(function(){caption.textContent=e.target.dataset.caption;caption.style.opacity=1;},180);
    }
  });
},{rootMargin:"-42% 0px -42% 0px"});
chapters.forEach(function(c){chapterIO.observe(c);});

/* timeline render + filter/search */
var box=document.getElementById("events"),result=document.getElementById("result"),search=document.getElementById("search"),filter="all";
var eventIO=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");eventIO.unobserve(e.target);}});
},{threshold:.18});
function render(){
  var q=search.value.trim().toLowerCase();
  var items=window.ARCHIVE_EVENTS.filter(function(e){
    return (filter==="all"||e.cat===filter)&&(!q||(e.date+" "+e.title+" "+e.body).toLowerCase().indexOf(q)>-1);
  });
  result.textContent=items.length+" moment"+(items.length===1?"":"s")+" shown";
  box.innerHTML=items.length?items.map(function(e){
    return '<article class="event"><span class="cat">'+e.cat+'</span><time>'+e.date+'</time><h3>'+e.title+'</h3><p>'+e.body+'</p></article>';
  }).join(""):'<p class="empty">No moment matches. Try another word.</p>';
  box.querySelectorAll(".event").forEach(function(el){eventIO.observe(el);});
}
document.querySelectorAll("[data-filter]").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll("[data-filter]").forEach(function(x){x.classList.remove("active");});
    b.classList.add("active");filter=b.dataset.filter;render();
  });
});
search.addEventListener("input",render);
render();

/* scroll: progress bar, timeline rail fill, hero + browser parallax */
var bar=document.getElementById("progressBar"),rail=document.getElementById("railFill"),
    railWrap=document.querySelector(".rail-wrap"),heroYear=document.querySelector(".hero-year"),
    portrait=document.querySelector(".hero-portrait img"),ticking=false;
function onScroll(){
  var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
  if(bar)bar.style.width=(h>0?(y/h)*100:0)+"%";
  if(rail&&railWrap){
    var r=railWrap.getBoundingClientRect(),total=r.height-innerHeight*.55;
    var p=Math.min(Math.max((innerHeight*.55-r.top)/Math.max(total,1),0),1);
    rail.style.height=(p*100)+"%";
  }
  if(!reduced){
    if(heroYear&&y<innerHeight*1.4)heroYear.style.transform="translateY("+(y*.16)+"px)";
    if(portrait&&y<innerHeight*1.8)portrait.style.transform="translateY("+(y*-.035)+"px) scale(1.06)";
    if(frame){
      var fr=frame.getBoundingClientRect();
      var c=(fr.top+fr.height/2-innerHeight/2)/innerHeight;
      frame.style.transform="perspective(1400px) rotateX("+(c*-3.2)+"deg) scale("+(1-Math.min(Math.abs(c)*.03,.03))+")";
    }
  }
  ticking=false;
}
window.addEventListener("scroll",function(){
  if(!ticking){ticking=true;requestAnimationFrame(onScroll);}
},{passive:true});
onScroll();
})();
