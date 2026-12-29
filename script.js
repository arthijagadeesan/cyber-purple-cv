/* ===== Clean shared URLs ===== */
(()=>{const url=new URL(window.location.href);const keys=[...url.searchParams.keys()].filter(key=>/^utm_/i.test(key));if(keys.length){for(const key of keys)url.searchParams.delete(key);window.history.replaceState(window.history.state,"",url.pathname+url.search+url.hash)}})();

/* ===== Theme, navigation, filters, project dialogs, sharing, print and hero network ===== */

/* Theme preferences */
const root=document.documentElement,theme=document.getElementById('theme');
function applyTheme(mode){root.dataset.theme=mode;theme.setAttribute('aria-label',mode==='dark'?'Switch to light theme':'Switch to dark theme');theme.firstElementChild.textContent=mode==='dark'?'☀':'☾';}
try{applyTheme(localStorage.getItem('arthi-cyber-purple-theme-v1')||'dark')}catch{applyTheme('dark')}
theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('arthi-cyber-purple-theme-v1',next)}catch{}});

/* Responsive navigation */
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='×'}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* Skill category filtering */
const filterButtons=[...document.querySelectorAll('[data-filter]')],skillCards=[...document.querySelectorAll('.skill-card')];filterButtons.forEach(btn=>btn.addEventListener('click',()=>{filterButtons.forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn))});let n=0;skillCards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter;if(!card.hidden)n++});document.getElementById('filter-status').textContent=`Showing ${n} skill ${n===1?'category':'categories'}.`}));

/* Project case-study data */
const cases={api:{type:'Technical assessment',title:'Store Directory API',intro:'A .NET backend project built around a layered, maintainable application architecture. The project demonstrates core API and data-access concepts rather than production employer code.',points:['Designed endpoints for authentication and store browsing, with JWT-based access control.','Implemented search, sorting and pagination using EF Core and LINQ.','Supported user-specific favourites and persisted application data in SQLite.','Used dependency injection, service abstractions, DTOs, and Swagger/OpenAPI to structure and test the application.'],tags:['C#','.NET 10','ASP.NET Core','EF Core','SQLite','JWT','Clean Architecture','Swagger']},insurance:{type:'Enterprise experience · EY',title:'Insurance Digital Portal',intro:'Enterprise insurance software and digital engagement application development with Guidewire PolicyCenter and the Guidewire Digital ecosystem.',points:['Contributed to user-facing interfaces using React, JavaScript, HTML, CSS and Bootstrap.','Worked with Jutro, Edge, Customer Engage and Producer Engage.','Developed PCF screens, business rules, workflows and application configurations.','Integrated Guidewire applications with external systems using REST APIs.','Investigated production issues, optimised performance and supported UAT and production deployments.','Collaborated with business analysts, developers, testers and stakeholders using Scrum and CI/CD practices.'],tags:['Guidewire PolicyCenter v10','Guidewire Digital','React','JavaScript','HTML / CSS','Gosu','PCF','REST APIs','CI/CD','Agile']},teaching:{type:'Academic experience · BNU',title:'Practical Web Development',intro:'Delivered practical web development and software engineering learning sessions for computing students, connecting classroom concepts to hands-on coding.',points:['Covered frontend fundamentals and backend development with ASP.NET Core.','Explained database integration with Entity Framework Core, migrations and CRUD operations.','Introduced authentication, authorisation and key web application security concepts.','Designed learning presentations and hands-on labs, covering Git, UML and ER modelling.','Supervised coursework, assessed assignments against marking criteria and delivered constructive feedback.','Supported students through one-to-one guidance and debugging, and collaborated with academic staff to maintain module quality.'],tags:['ASP.NET Core','C#','HTML / CSS','JavaScript','EF Core','SQL','Git','UML / ER modelling','Teaching']}};

/* Accessible case-study dialog */
const dialog=document.getElementById('case-dialog');let opener=null;document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const c=cases[button.dataset.project];if(!c)return;opener=button;document.getElementById('case-type').textContent=c.type;document.getElementById('case-title').textContent=c.title;document.getElementById('case-intro').textContent=c.intro;const points=document.getElementById('case-points'),tags=document.getElementById('case-tags');points.replaceChildren(...c.points.map(p=>Object.assign(document.createElement('li'),{textContent:p})));tags.replaceChildren(...c.tags.map(t=>Object.assign(document.createElement('span'),{textContent:t})));dialog.showModal();}));document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});dialog.addEventListener('close',()=>opener?.focus());

/* Copy link and feedback */
const toast=document.getElementById('toast');let toastTimer;function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}document.getElementById('share').addEventListener('click',async()=>{const url=location.origin+location.pathname;try{await navigator.clipboard.writeText(url);notify('CV link copied')}catch{const temp=document.createElement('textarea');temp.value=url;temp.style.position='fixed';temp.style.opacity='0';document.body.append(temp);temp.select();const ok=document.execCommand('copy');temp.remove();if(ok)notify('CV link copied');else window.prompt('Copy your CV link:',url)}});

/* Print / save as PDF */
let printDetails=[];function preparePrint(){printDetails=[...document.querySelectorAll('details')].map(el=>[el,el.open]);printDetails.forEach(([el])=>el.open=true)}function resetPrint(){printDetails.forEach(([el,open])=>el.open=open);printDetails=[]}window.addEventListener('beforeprint',preparePrint);window.addEventListener('afterprint',resetPrint);document.getElementById('print').addEventListener('click',()=>window.print());

/* Active section navigation */
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));}}},{rootMargin:'-18% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(el=>observer.observe(el));}

// Motion controls and animated network: no external libraries, no tracking.
(() => {
  const canvas=document.getElementById('network-canvas'),ctx=canvas?.getContext('2d'),hero=document.querySelector('.hero'),card=document.querySelector('.hero-profile'),motion=document.getElementById('motion-toggle'),motionIcon=document.getElementById('motion-icon');
  if(!canvas||!ctx||!hero||!motion)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(pointer: fine)');
  let userPause=false;
  try{userPause=localStorage.getItem('arthi-cyber-purple-motion-v1')==='paused'}catch{}
  let width=1,height=1,points=[],raf=0,onscreen=true,last=0,elapsed=0;
  const pointer={x:0,y:0,active:false};
  const paused=()=>userPause||reduce.matches;
  const color=()=>getComputedStyle(root).getPropertyValue('--network-rgb').trim()||'199,147,255';
  let rgb=color();
  function resize(){
    const r=hero.getBoundingClientRect();width=r.width;height=r.height;
    const dpr=Math.min(window.devicePixelRatio||1,1.75);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.max(24,Math.min(76,Math.round(width*height/13500)));
    points=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.27,vy:(Math.random()-.5)*.24,r:i%7===0?2.1:1.05,phase:Math.random()*Math.PI*2}));
    draw(0);
  }
  function draw(dt){
    ctx.clearRect(0,0,width,height);
    elapsed+=dt;
    const radius=width<650?105:145;
    for(const p of points){
      if(!paused()){
        p.x+=p.vx*dt/16.67;p.y+=p.vy*dt/16.67;
        if(p.x<-8)p.x=width+8;if(p.x>width+8)p.x=-8;
        if(p.y<-8)p.y=height+8;if(p.y>height+8)p.y=-8;
      }
    }
    for(let i=0;i<points.length;i++){
      const a=points[i];
      for(let j=i+1;j<points.length;j++){
        const b=points[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
        if(d<radius){
          const alpha=(1-d/radius)*(.15+.28*(a.x/width));
          ctx.strokeStyle='rgba('+rgb+','+alpha+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
          if((i+j)%19===0&&d>35){const t=(elapsed*.0003+(i*.09+j*.02))%1;ctx.fillStyle='rgba('+rgb+',.79)';ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,1.8,0,Math.PI*2);ctx.fill()}
        }
      }
      if(pointer.active&&!paused()){
        const dist=Math.hypot(a.x-pointer.x,a.y-pointer.y);if(dist<170){ctx.strokeStyle='rgba('+rgb+','+((1-dist/170)*.34)+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}
      }
      const pulse=.38+.28*(.5+.5*Math.sin(elapsed*.0017+a.phase)),opacity=pulse*(.45+.55*a.x/width);
      ctx.fillStyle='rgba('+rgb+','+opacity+')';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill();
    }
  }
  function tick(now){raf=0;if(paused()||!onscreen||document.hidden)return;const dt=last?Math.min(34,now-last):16.67;last=now;draw(dt);raf=requestAnimationFrame(tick)}
  function sync(){const off=paused();root.dataset.motion=off?'paused':'active';motion.setAttribute('aria-pressed',String(off));motion.setAttribute('aria-label',off?'Resume animations':'Pause animations');motion.title=off?'Resume animations':'Pause animations';motionIcon.textContent=off?'▶':'Ⅱ';if(reduce.matches){motion.setAttribute('aria-label','Animations paused by system preference');motion.title='Animations paused by system preference';motion.disabled=true}else motion.disabled=false;if(raf){cancelAnimationFrame(raf);raf=0}last=0;if(off){pointer.active=false;card?.style.removeProperty('--tilt-x');card?.style.removeProperty('--tilt-y');draw(0)}else if(onscreen&&!document.hidden)raf=requestAnimationFrame(tick)}
  motion.addEventListener('click',()=>{userPause=!userPause;try{localStorage.setItem('arthi-cyber-purple-motion-v1',userPause?'paused':'active')}catch{}sync()});
  reduce.addEventListener?.('change',sync);
  new ResizeObserver(resize).observe(hero);
  new MutationObserver(()=>{rgb=color();draw(0)}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{onscreen=entries[0].isIntersecting;sync()},{threshold:0}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  hero.addEventListener('pointermove',e=>{if(!fine.matches||paused())return;const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true;const tiltX=(pointer.y/height-.5)*-5,tiltY=(pointer.x/width-.5)*7;card?.style.setProperty('--tilt-x',tiltX+'deg');card?.style.setProperty('--tilt-y',tiltY+'deg')});
  hero.addEventListener('pointerleave',()=>{pointer.active=false;card?.style.removeProperty('--tilt-x');card?.style.removeProperty('--tilt-y')});
  const targets=[...document.querySelectorAll('.section-heading,.experience-card,.skill-card,.project-card,.qual-column,.contact')];targets.forEach((el,i)=>{el.classList.add('reveal-motion');el.style.setProperty('--stagger',(i%3)*75+'ms')});
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target)}}),{threshold:.10});targets.forEach(el=>observer.observe(el))}
  resize();sync();
})();

/* ===== Lower-page and contact circuit animation ===== */
(() => {
  const root=document.documentElement, page=document.getElementById('lower-circuit-canvas'),
    panel=document.getElementById('contact-circuit-canvas'), hero=document.querySelector('.hero');
  if(!page||!panel||!hero)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const pointer={x:-1000,y:-1000};
  const palettes={dark:'199,147,255',light:'136,72,190'};
  let rgb=palettes[root.dataset.theme]||palettes.dark, scenes=[], frame=0, last=0, clock=0, lowerVisible=false, panelVisible=false;
  const paused=()=>reduce.matches||root.dataset.motion==='paused';
  const mix=(a,b,t)=>a+(b-a)*t;
  function build(canvas,isPanel){
    const r=canvas.getBoundingClientRect(), w=r.width,h=r.height,dpr=Math.min(devicePixelRatio||1,1.5);
    if(!w||!h)return null;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    const ctx=canvas.getContext('2d');if(!ctx)return null;ctx.setTransform(dpr,0,0,dpr,0,0);
    const traces=[], cols=isPanel?2:(w<680?2:Math.max(3,Math.floor(w/285))), rows=Math.max(2,Math.ceil(h/(isPanel?160:210)));
    const cw=w/cols, rh=h/rows;
    function add(points,i,strength){
      const lengths=points.slice(1).map((p,j)=>Math.hypot(p[0]-points[j][0],p[1]-points[j][1]));
      traces.push({points,lengths,total:lengths.reduce((a,b)=>a+b,0),phase:(i*.217)%1,speed:26+(i%4)*7,strength});
    }
    for(let row=0;row<rows;row++){
      for(let col=0;col<cols;col++){
        const i=row*cols+col, left=col*cw, top=row*rh, dir=(row+col)%2===0?1:-1;
        const edge=col===0||col===cols-1;
        const strength=isPanel?.58:edge?1:.46;
        const X=t=>left+(dir===1?t:1-t)*cw, Y=t=>top+t*rh;
        // Spaced parallel tracks with angled PCB junctions and terminal pads.
        add([[X(.03),Y(.08)],[X(.30),Y(.08)],[X(.48),Y(.32)],[X(.48),Y(.65)],[X(.70),Y(.88)],[X(.92),Y(.88)]],i*2,strength);
        add([[X(.09),Y(.24)],[X(.23),Y(.24)],[X(.38),Y(.43)],[X(.38),Y(.74)],[X(.51),Y(.9)]],i*2+1,strength*.72);
      }
    }
    return {canvas,ctx,w,h,traces,isPanel};
  }
  function locate(line,d){
    for(let j=0;j<line.lengths.length;j++){
      if(d<=line.lengths[j]||j===line.lengths.length-1){const f=Math.max(0,Math.min(1,d/line.lengths[j]));return [mix(line.points[j][0],line.points[j+1][0],f),mix(line.points[j][1],line.points[j+1][1],f)]}
      d-=line.lengths[j];
    }
    return line.points[0];
  }
  function draw(scene){
    const {ctx,w,h,traces,isPanel}=scene;ctx.clearRect(0,0,w,h);
    const c=isPanel?'218,180,255':rgb;
    for(const line of traces){
      const p=line.points,s=line.strength, a=p[0],b=p[p.length-1];
      ctx.strokeStyle='rgba('+c+','+(s*.22)+')';ctx.lineWidth=1.05;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...a);
      for(const pt of p.slice(1))ctx.lineTo(...pt);ctx.stroke();
      for(const pt of [a,b]){
        ctx.strokeStyle='rgba('+c+','+(s*.45)+')';ctx.lineWidth=1;ctx.beginPath();ctx.arc(pt[0],pt[1],2.7,0,Math.PI*2);ctx.stroke();
      }
      const d=(clock*line.speed+line.phase*line.total)%line.total;
      const head=locate(line,d),tail=locate(line,Math.max(0,d-25));
      const near=!isPanel&&!paused()&&Math.hypot(head[0]-pointer.x,head[1]-pointer.y)<115;
      const glow=ctx.createLinearGradient(tail[0],tail[1],head[0]+.001,head[1]+.001);
      glow.addColorStop(0,'rgba('+c+',0)');glow.addColorStop(1,'rgba('+c+','+(s*(near?.9:.72))+')');
      ctx.strokeStyle=glow;ctx.lineWidth=near?2.5:1.7;ctx.beginPath();ctx.moveTo(...tail);
      for(let k=1;k<=5;k++)ctx.lineTo(...locate(line,mix(Math.max(0,d-25),d,k/5)));ctx.stroke();
      ctx.fillStyle='rgba('+c+','+(s*(near?1:.84))+')';ctx.shadowColor='rgba('+c+',.65)';ctx.shadowBlur=near?12:6;ctx.beginPath();ctx.arc(head[0],head[1],near?2.4:1.8,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    }
  }
  function visible(){lowerVisible=hero.getBoundingClientRect().bottom<innerHeight;const r=panel.getBoundingClientRect();panelVisible=r.bottom>0&&r.top<innerHeight}
  function drawVisible(){for(const scene of scenes){if(scene.isPanel?panelVisible:lowerVisible)draw(scene)}}
  function tick(now){
    frame=0;if(paused()||document.hidden||!lowerVisible)return;
    clock+=last?Math.min(.06,(now-last)/1000):0;last=now;
    drawVisible();frame=requestAnimationFrame(tick);
  }
  function sync(){
    visible();
    if(frame){cancelAnimationFrame(frame);frame=0}
    last=0;drawVisible();
    if(!paused()&&!document.hidden&&lowerVisible)frame=requestAnimationFrame(tick);
  }
  function resize(){scenes=[build(page,false),build(panel,true)].filter(Boolean);sync()}
  let pending=false;window.addEventListener('scroll',()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;visible();if(frame===0||!lowerVisible)sync();else if(paused())drawVisible()})},{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener?.('change',sync);
  document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){pointer.x=e.clientX;pointer.y=e.clientY}},{passive:true});
  document.addEventListener('pointerleave',()=>{pointer.x=-1000;pointer.y=-1000});
  new MutationObserver(()=>{rgb=palettes[root.dataset.theme]||palettes.dark;sync()}).observe(root,{attributes:true,attributeFilter:['data-theme','data-motion']});
  new ResizeObserver(resize).observe(panel.parentElement);
  resize();
})();
