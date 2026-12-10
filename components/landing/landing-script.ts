import { PRESETS, PROFILES } from "@/components/landing/data"

// Interactividad de la landing en JS plano, inyectado como <script> inline al final de la
// página. Sustituye a los componentes de cliente de React: así Next no genera chunks de
// JS propios de la página y Pingdom/YSlow no penaliza peticiones extra.
// Las clases de Tailwind que se añaden/quitan aquí aparecen literales en este archivo
// para que Tailwind las detecte y las incluya en el CSS.

// Menú móvil (<details>): se cierra al elegir un enlace, con Escape o al tocar fuera.
const MENU = `
var menu=document.querySelector("[data-menu]");
if(menu){
  var closeMenu=function(){if(menu.open){menu.open=false;menu.querySelector("summary").focus()}};
  menu.addEventListener("click",function(e){if(e.target.closest("a"))menu.open=false});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});
  document.addEventListener("click",function(e){if(menu.open&&!menu.contains(e.target))menu.open=false});
}
`

const AUDITION = `
var P=${JSON.stringify(PROFILES)};
var card=document.querySelector("[data-audition]");
if(card){
  var q=function(n){return card.querySelector("[data-"+n+"]")};
  var el={face:q("face"),count:q("count"),slider:q("slider"),play:q("act=play"),iPlay:q("i-play"),iPause:q("i-pause"),
    bar:q("bar"),cur:q("cur"),dur:q("dur"),mute:q("act=mute"),iVol:q("i-vol"),iMuted:q("i-muted"),demos:q("demos"),
    alias:q("alias"),instr:q("instr"),km:q("km"),demoName:q("demo-name"),badges:q("badges"),match:q("match"),matchText:q("match-text")};
  var wave=el.slider.firstElementChild;
  var badgeClass=el.badges.firstElementChild.className;
  var LEAVE={left:["-translate-x-8","-rotate-3","opacity-0"],right:["translate-x-8","rotate-3","opacity-0"]};
  var st={index:0,demo:0,playing:false,muted:false,time:18,timer:0,busy:false};
  var cur=function(){return P[st.index%P.length]};
  var render=function(){
    var p=cur(),ratio=st.time/p.duration;
    el.count.textContent=(st.index%P.length+1)+"/"+P.length;
    paintWave(wave,st.index*3+st.demo+1,ratio);
    wave.classList.toggle("wave-playing",st.playing&&!st.muted);
    el.slider.setAttribute("aria-valuemax",p.duration);
    el.slider.setAttribute("aria-valuenow",Math.round(st.time));
    el.slider.setAttribute("aria-valuetext",fmt(st.time)+" de "+fmt(p.duration));
    el.iPlay.hidden=st.playing;el.iPause.hidden=!st.playing;
    el.play.setAttribute("aria-label",st.playing?"Pausar demo":"Reproducir demo");
    el.bar.style.width=ratio*100+"%";
    el.cur.textContent=fmt(st.time);el.dur.textContent=fmt(p.duration);
    el.iVol.hidden=st.muted;el.iMuted.hidden=!st.muted;
    el.mute.setAttribute("aria-label",st.muted?"Activar sonido":"Silenciar");
    el.demos.hidden=!p.demos[1];
    el.demos.querySelectorAll("button").forEach(function(b,d){
      var on=st.demo===d;
      b.classList.toggle("bg-primary",on);b.classList.toggle("text-primary-foreground",on);
      b.classList.toggle("text-muted-foreground",!on);b.classList.toggle("hover:text-foreground",!on);
    });
    el.alias.textContent=p.alias;el.instr.textContent=p.instrument;el.km.textContent=p.km+" km";
    el.demoName.textContent="\\u201C"+(p.demos[st.demo]||p.demos[0])+"\\u201D";
    el.badges.replaceChildren.apply(el.badges,p.badges.map(function(b){
      var s=document.createElement("span");s.className=badgeClass;s.textContent=b;return s;
    }));
  };
  var setPlaying=function(v){
    st.playing=v;clearInterval(st.timer);
    if(v)st.timer=setInterval(function(){
      var d=cur().duration;st.time=st.time+0.25>=d?0:st.time+0.25;render();
    },250);
    render();
  };
  var reset=function(){st.index++;st.demo=0;st.time=0};
  var next=function(dir){
    if(st.busy)return;
    setPlaying(false);
    var p=cur();
    if(dir==="right"&&p.likesYou){
      el.matchText.textContent="Fotos reveladas por primera vez \\u00B7 "+p.alias+" \\u00B7 "+p.instrument;
      el.match.hidden=false;return;
    }
    st.busy=true;
    el.face.classList.add.apply(el.face.classList,LEAVE[dir]);
    setTimeout(function(){
      reset();
      el.face.classList.remove.apply(el.face.classList,LEAVE.left.concat(LEAVE.right));
      st.busy=false;render();
    },260);
  };
  card.addEventListener("click",function(e){
    var t=e.target.closest("[data-act]");
    if(!t)return;
    var a=t.getAttribute("data-act");
    if(a==="play")setPlaying(!st.playing);
    else if(a==="mute"){st.muted=!st.muted;render()}
    else if(a==="demo"){st.demo=+t.getAttribute("data-demo");st.time=0;render()}
    else if(a==="left"||a==="right")next(a);
    else if(a==="close"){el.match.hidden=true;reset();render()}
  });
  el.slider.addEventListener("click",function(e){
    var r=el.slider.getBoundingClientRect();
    st.time=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*cur().duration;render();
  });
  el.slider.addEventListener("keydown",function(e){
    var d=cur().duration;
    if(e.key==="ArrowRight")st.time=Math.min(d,st.time+5);
    else if(e.key==="ArrowLeft")st.time=Math.max(0,st.time-5);
    else return;
    render();
  });
}
`

const COUNTDOWN = `
var PS=${JSON.stringify(PRESETS.map((p) => p.seconds))};
var cd=document.querySelector("[data-countdown]");
if(cd){
  var c=function(n){return cd.querySelector("[data-cd-"+n+"]")};
  var ce={bar:c("bar"),perm:c("perm"),exp:c("exp"),clock:c("clock"),time:c("time"),wait:c("wait"),thread:c("thread"),
    expired:c("expired"),reset:c("reset"),input:c("input"),respond:c("respond")};
  var replies=cd.querySelectorAll("[data-cd-reply]");
  var presets=cd.querySelectorAll("[data-preset]");
  var cs={preset:0,remaining:PS[0],state:"ticking",timer:0};
  var crender=function(){
    var s=cs.state,tick=s==="ticking",H=3600;
    var level=cs.remaining>12*H?"ok":cs.remaining>2*H?"warn":"alert";
    presets.forEach(function(b,i){
      var on=cs.preset===i&&tick;
      b.classList.toggle("border-primary",on);b.classList.toggle("bg-primary/10",on);b.classList.toggle("text-foreground",on);
      b.classList.toggle("text-muted-foreground",!on);b.classList.toggle("hover:text-foreground",!on);
    });
    var bc=ce.bar.classList;
    bc.toggle("bg-primary/10",s==="permanent");
    bc.toggle("bg-foreground",s==="expired");bc.toggle("text-background",s==="expired");
    bc.toggle("bg-primary/5",tick&&level==="ok");
    bc.toggle("bg-warn/10",tick&&level==="warn");
    bc.toggle("bg-alert/10",tick&&level==="alert");
    ce.perm.hidden=s!=="permanent";ce.exp.hidden=s!=="expired";
    ce.clock.hidden=!tick;ce.wait.hidden=!tick;
    var kc=ce.clock.classList;
    kc.toggle("text-primary",level==="ok");kc.toggle("text-warn",level==="warn");
    kc.toggle("text-alert",level==="alert");kc.toggle("animate-pulse",level==="alert");
    ce.time.textContent=hms(cs.remaining);
    ce.thread.classList.toggle("opacity-30",s==="expired");
    replies.forEach(function(r){r.hidden=s!=="permanent"});
    ce.expired.hidden=s!=="expired";
    ce.reset.hidden=s!=="expired";ce.input.hidden=s==="expired";ce.respond.hidden=s==="expired";
    ce.input.textContent=s==="permanent"?"Escribe un mensaje\\u2026":"Simula la respuesta del otro m\\u00FAsico \\u2192";
    ce.respond.disabled=s==="permanent";
  };
  var setState=function(s){
    cs.state=s;clearInterval(cs.timer);
    if(s==="ticking")cs.timer=setInterval(function(){
      if(cs.remaining<=1){cs.remaining=0;setState("expired");return}
      cs.remaining--;crender();
    },1000);
    crender();
  };
  var choose=function(i){cs.preset=i;cs.remaining=PS[i];setState("ticking")};
  presets.forEach(function(b,i){b.addEventListener("click",function(){choose(i)})});
  ce.reset.addEventListener("click",function(){choose(0)});
  ce.respond.addEventListener("click",function(){setState("permanent")});
  setState("ticking");
}
`

export const LANDING_SCRIPT = `(function(){
function fmt(s){var m=Math.floor(s/60),r=Math.floor(s%60);return m+":"+(r<10?"0":"")+r}
function hms(t){var s=Math.max(0,Math.floor(t)),p=function(n){return(n<10?"0":"")+n};return p(Math.floor(s/3600))+":"+p(Math.floor(s%3600/60))+":"+p(s%60)}
function paintWave(w,seed,progress){
  var bars=w.children,n=bars.length;
  for(var i=0;i<n;i++){
    var v=Math.abs(Math.sin(i*0.55+seed)*0.6+Math.sin(i*1.7+seed*2)*0.4);
    var on=i/n<=progress;
    bars[i].style.height=Math.round((0.18+v*0.82)*100)+"%";
    bars[i].classList.toggle("bg-primary",on);bars[i].classList.toggle("bg-primary/25",!on);
  }
}
${MENU}
${AUDITION}
${COUNTDOWN}
})();`

// Tema: oscuro por defecto (clase "dark" en <html>). Respeta la elección guardada y
// alterna claro/oscuro con la tecla "d", como hacía el ThemeProvider de next-themes.
export const THEME_SCRIPT = `(function(){
var d=document.documentElement;
var apply=function(t){d.classList.toggle("dark",t==="dark");d.style.colorScheme=t};
try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")apply(t)}catch(e){}
document.addEventListener("keydown",function(e){
  if(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.key.toLowerCase()!=="d")return;
  var x=e.target;
  if(x&&(x.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName)))return;
  var t=d.classList.contains("dark")?"light":"dark";
  apply(t);
  try{localStorage.setItem("theme",t)}catch(e){}
});
})();`
