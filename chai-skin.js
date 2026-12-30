(function(){
var css=`
:root{--glint:#ff7d0c!important;--hl:#ff9a4d!important;--glow:rgba(255,125,12,.16)!important;--bg:#0b0b0c}
[data-theme=light]{--bg:#f2efe7;--solid:#fffdf8;--fill:rgba(255,255,255,.6);--hl:#c2570c!important}
.backdrop:after{background-image:linear-gradient(var(--hair) 1px,transparent 1px),linear-gradient(90deg,var(--hair) 1px,transparent 1px);background-size:44px 44px;filter:none!important}
.card-chai{border-radius:14px;backdrop-filter:blur(4px)}
.btn-solid,.ibtn,.mtabs button{border-radius:0 10px 0 10px}
.btn-outline{border-radius:10px 0 10px 0}
.btn-solid:hover{background:#ff7d0c;color:#0b0b0c}
header.nav{top:10px;border:0;background:none!important;backdrop-filter:none!important}
header.nav .wrap{background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(12px);border:1px solid var(--hair);border-radius:0 16px 0 16px;width:calc(100% - 20px)}
h1,h2,.stats b{font-family:var(--mont)}
.cohort{display:none!important}
.lb{position:relative;height:540px;touch-action:pan-y}
.lb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.lb line{stroke:#ff7d0c;stroke-width:16}
.lbc{position:absolute;left:50%;top:150px;width:230px;height:330px;margin-left:-115px;transform-origin:50% 0;cursor:grab;touch-action:none;perspective:900px;border:0;padding:0;background:none;color:#f5f5f5;font:inherit}
.lbi{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .7s}
.flip .lbi{transform:rotateY(180deg)}
.lbf{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:0 24px 0 24px;border:1px solid #ffffff30;background:radial-gradient(120% 70% at 50% 0,#4a2508,#111 65%);padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;box-shadow:0 24px 40px -20px #000}
.lbf+.lbf{transform:rotateY(180deg)}
.lbf b{font:400 40px/1 var(--anton);text-transform:uppercase}
.lbf small{font:600 11px/1.7 var(--mont);letter-spacing:.14em;text-transform:uppercase;color:#cfcfcf}
.lbf svg{position:static;width:130px;height:80px;fill:#ff7d0c}`;
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

var T='Full stack AI developer';
document.title='Siddharth — '+T;
var sb=document.querySelector('#intro .sb');if(sb)sb.textContent=T;
var fp=document.querySelector('.fgrid p');if(fp)fp.textContent=T+'. Spring Boot, React, and AI that stays on the user’s own machine.';
var badge=document.querySelector('.hero .badge');if(badge)badge.insertAdjacentText('beforeend',' · '+T);

var host=document.querySelector('#contact .id');if(!host)return;
var box=document.createElement('div');box.className='lb';
box.innerHTML='<svg aria-hidden="true"><line/></svg><button type="button" class="lbc" aria-label="ID badge. Drag to swing, click to flip."><span class="lbi"><span class="lbf"><small>ID badge · No. 01</small><svg viewBox="-150 -110 300 170"><use href="#e-sc"/></svg><span><b>Siddharth</b><br><small>'+T+'</small></span><small>Flip ↻</small></span><span class="lbf"><small>Developer ID</small><small>Raj Kumar Goel Institute of Technology<br><br>B.Tech CSE · 2028</small><small>Java · Spring Boot<br>React · Next.js<br>Ollama RAG</small><small>github.com/<br>LOKESH-sys365</small></span></span></button>';
host.appendChild(box);
var card=box.querySelector('.lbc'),line=box.querySelector('line');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var x=calm?0:90,y=0,vx=0,vy=0,drag=null,moved=0;
function draw(){
 var mid=box.clientWidth/2,a=-x/8;
 card.style.transform='translate('+x+'px,'+y+'px) rotate('+a+'deg)';
 line.setAttribute('x1',mid);line.setAttribute('y1',0);
 line.setAttribute('x2',mid+x);line.setAttribute('y2',154+y);
}
function loop(){
 if(!drag&&!calm){vx=(vx-x*.02)*.95;vy=(vy-y*.08)*.85;x+=vx;y+=vy}
 draw();requestAnimationFrame(loop);
}
card.addEventListener('pointerdown',function(e){card.setPointerCapture(e.pointerId);drag={x:e.clientX-x,y:e.clientY-y,sx:e.clientX,sy:e.clientY};moved=0});
card.addEventListener('pointermove',function(e){
 if(!drag)return;
 moved=Math.max(moved,Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy));
 x=Math.max(-150,Math.min(150,e.clientX-drag.x));y=Math.max(-60,Math.min(130,e.clientY-drag.y));
});
function drop(){drag=null;vx=vy=0;if(calm){x=y=0}}
card.addEventListener('pointerup',drop);card.addEventListener('pointercancel',drop);
card.addEventListener('click',function(){if(moved<6)card.classList.toggle('flip');moved=0});
loop();
})();
