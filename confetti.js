const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let pieces=[];
for(let i=0;i<150;i++){
 pieces.push({
  x:Math.random()*canvas.width,
  y:Math.random()*canvas.height,
  r:Math.random()*6+2,
  color:`hsl(${Math.random()*360},100%,70%)`
 });
}

function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 pieces.forEach(p=>{
  ctx.fillStyle=p.color;
  ctx.fillRect(p.x,p.y,p.r,p.r);
  p.y+=2;
  if(p.y>canvas.height)p.y=0;
 });
}
setInterval(draw,20);
