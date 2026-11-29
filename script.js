var lang="bn",inc=12500,exp=8200,due=4300;
function $(i){return document.getElementById(i)}
function f(n){return"৳ "+n.toLocaleString(lang==="bn"?"bn-BD":"en-US")}
function draw(){
 if(!$("inc"))return;
 $("inc").textContent=f(inc);
 $("exp").textContent=f(exp);
 $("pro").textContent=f(inc-exp);
 $("due").textContent=f(due);
}
function setLang(l){
 lang=l;document.documentElement.lang=l;
 document.querySelectorAll("[data-bn]").forEach(function(e){
  if(!e.dataset.en)e.dataset.en=e.textContent;
  e.textContent=l==="bn"?e.dataset.bn:e.dataset.en;
 });
 $("bn").setAttribute("aria-pressed",l==="bn");
 $("en").setAttribute("aria-pressed",l==="en");
 try{localStorage.setItem("lang",l)}catch(e){}
 draw();
}
$("bn").onclick=function(){setLang("bn")};
$("en").onclick=function(){setLang("en")};
if($("rec")){
 $("rec").onclick=function(){inc+=1000;due=Math.max(0,due-1000);draw()};
 $("pay").onclick=function(){exp+=400;draw()};
}
$("y").textContent=new Date().getFullYear();

/* YouTube: data-yt = 11-character video id, data-yt-list = playlist id (uploads playlist starts with UU) */
document.querySelectorAll("[data-yt],[data-yt-list]").forEach(function(el){
 var id=el.getAttribute("data-yt")||"",li=el.getAttribute("data-yt-list")||"",src="";
 if(/^[\w-]{11}$/.test(id))src="https://www.youtube-nocookie.com/embed/"+id;
 else if(/^[\w-]{10,40}$/.test(li))src="https://www.youtube-nocookie.com/embed/videoseries?list="+li;
 if(src)el.innerHTML='<iframe src="'+src+'" title="BanglaToon Network" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
});
/* channel button: hidden until a youtube.com link is set in its href */
var ch=$("chan");
if(ch&&!/^https:\/\/(www\.|m\.)?youtube\.com\//.test(ch.getAttribute("href")||""))ch.hidden=true;

var s="bn";try{s=localStorage.getItem("lang")||"bn"}catch(e){}
setLang(s);

if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 function tilt(el,t,k){
  el.addEventListener("pointermove",function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.setProperty("--ry",x*k+"deg");t.style.setProperty("--rx",-y*k+"deg")});
  el.addEventListener("pointerleave",function(){t.style.removeProperty("--ry");t.style.removeProperty("--rx")});
 }
 document.querySelectorAll(".scr,.vis,.scene,.receipt,.both li,.cat,.mem").forEach(function(el){tilt(el,el,14)});
 var st=document.querySelector(".stage"),rg=document.querySelector(".rig");if(st&&rg){tilt(st,rg,22)}
}
