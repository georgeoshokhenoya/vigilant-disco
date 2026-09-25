// ---------- custom pen cursor ----------
const cursor = document.getElementById('pen-cursor');
let mx=0,my=0,cx=0,cy=0;
window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; });
function loop(){
  cx += (mx-cx)*0.35; cy += (my-cy)*0.35;
  cursor.style.transform = `translate(${cx-4}px, ${cy-30}px)`;
  requestAnimationFrame(loop);
}
loop();
window.addEventListener('mousedown', ()=>cursor.classList.add('click'));
window.addEventListener('mouseup', ()=>cursor.classList.remove('click'));

// ---------- spotlight follows pointer within each image box ----------
document.querySelectorAll('.img-box').forEach(box=>{
  box.addEventListener('mousemove', e=>{
    const r = box.getBoundingClientRect();
    const x = ((e.clientX - r.left)/r.width*100).toFixed(1);
    const y = ((e.clientY - r.top)/r.height*100).toFixed(1);
    box.style.setProperty('--mx', x+'%');
    box.style.setProperty('--my', y+'%');
  });
});

// ---------- tritone / quadtone switch ----------
const toneButtons = document.querySelectorAll('.tone-switch button');
const toneGroups = document.querySelectorAll('.tone-tritone, .tone-quadtone, .hero-visual');
toneButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    toneButtons.forEach(b=>b.classList.remove('on'));
    btn.classList.add('on');
    const tone = btn.dataset.tone;
    document.querySelectorAll('[class*="tone-"]').forEach(el=>{
      el.classList.remove('tone-tritone','tone-quadtone');
      el.classList.add('tone-'+tone);
    });
  });
});

// ---------- tech grid animation behind hero ----------
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let w,h,points=[];
function resize(){
  const rect = canvas.parentElement.getBoundingClientRect();
  w = canvas.width = rect.width;
  h = canvas.height = rect.height;
}
function initPoints(){
  points = [];
  const count = Math.min(46, Math.floor((w*h)/22000));
  for(let i=0;i<count;i++){
    points.push({
      x: Math.random()*w, y: Math.random()*h,
      vx: (Math.random()-0.5)*0.35, vy: (Math.random()-0.5)*0.35
    });
  }
}
function tick(){
  ctx.clearRect(0,0,w,h);
  points.forEach(p=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x<0||p.x>w) p.vx*=-1;
    if(p.y<0||p.y>h) p.vy*=-1;
  });
  for(let i=0;i<points.length;i++){
    for(let j=i+1;j<points.length;j++){
      const dx=points[i].x-points[j].x, dy=points[i].y-points[j].y;
      const dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<120){
        ctx.strokeStyle = `rgba(200,16,46,${0.16*(1-dist/120)})`;
        ctx.lineWidth=1;
        ctx.beginPath();
        ctx.moveTo(points[i].x,points[i].y);
        ctx.lineTo(points[j].x,points[j].y);
        ctx.stroke();
      }
    }
    ctx.fillStyle='rgba(26,20,20,0.35)';
    ctx.beginPath();
    ctx.arc(points[i].x,points[i].y,1.6,0,Math.PI*2);
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
function setup(){ resize(); initPoints(); }
window.addEventListener('resize', setup);
setup();
tick();
