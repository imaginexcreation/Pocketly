(function(){
 var LIST="UU1USCU8YyGKXcuIe-jC5n9w";
 var main=document.getElementById("main-vid"),now=document.getElementById("now"),grid=document.getElementById("vgrid"),sec=document.getElementById("latest");
 var vids=[],cur="";
 function isBn(){return document.documentElement.lang==="bn"}
 function embed(src){main.innerHTML='<iframe src="'+src+'" title="BanglaToon Network" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'}
 function fmt(s){var d=new Date(s);return isNaN(d)?"":d.toLocaleDateString(isBn()?"bn-BD":"en-US",{year:"numeric",month:"short",day:"numeric"})}
 function mark(){[].forEach.call(grid.children,function(c,k){c.classList.toggle("on",vids[k].id===cur)})}
 function play(i,auto){var v=vids[i];cur=v.id;embed("https://www.youtube-nocookie.com/embed/"+v.id+(auto?"?autoplay=1":""));now.textContent=v.title;mark()}
 function render(){
  grid.innerHTML="";
  vids.forEach(function(v,i){
   var b=document.createElement("button");b.type="button";b.className="vc";b.setAttribute("aria-label",v.title);
   var th=document.createElement("div");th.className="th";
   var im=document.createElement("img");im.loading="lazy";im.alt="";im.src="https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg";th.appendChild(im);
   var pl=document.createElement("span");pl.className="pl";th.appendChild(pl);
   var m=document.createElement("div");m.className="meta";
   var t=document.createElement("div");t.className="t";t.textContent=v.title;
   var d=document.createElement("div");d.className="d";d.textContent=fmt(v.published);
   m.appendChild(t);m.appendChild(d);b.appendChild(th);b.appendChild(m);
   b.onclick=function(){play(i,true);main.scrollIntoView({behavior:"smooth",block:"center"})};
   grid.appendChild(b);
  });
  mark();
 }
 function fallback(){embed("https://www.youtube-nocookie.com/embed/videoseries?list="+LIST);sec.hidden=true}
 fetch("videos.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  vids=(j.videos||[]).filter(function(v){return v&&/^[\w-]{11}$/.test(v.id)&&v.title}).slice(0,12);
  if(!vids.length)throw 0;
  render();play(0,false);
 }).catch(fallback);
 ["bn","en"].forEach(function(id){document.getElementById(id).addEventListener("click",function(){if(vids.length)render()})});
})();
