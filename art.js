// The room is painted once at twice the logical resolution.
const backdrop=document.createElement('canvas');
backdrop.width=canvas.width;
backdrop.height=canvas.height;
let brush=backdrop.getContext('2d');
brush.scale(2,2);
function gradient(x1,y1,x2,y2,...colors){
 const fill=brush.createLinearGradient(x1,y1,x2,y2);
 colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
 return fill;
}
function paint(path,fill,line,width=1){
 const p=typeof path==='string'?new Path2D(path):path;
 if(fill){brush.fillStyle=fill;brush.fill(p)}
 if(line){brush.strokeStyle=line;brush.lineWidth=width;brush.stroke(p)}
}
function rect(x,y,w,h,r,fill,line,width){
 const p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,fill,line,width)
}
function oval(x,y,w,h,fill,line,width){
 const p=new Path2D();p.ellipse(x,y,w,h,0,0,Math.PI*2);paint(p,fill,line,width)
}
function local(x,y,scale,angle,draw){
 brush.save();brush.translate(x,y);brush.rotate(angle);brush.scale(scale,scale);draw();brush.restore()
}
function plant(x,y,size){
 local(x,y,size,0,()=>{
  for(let i=-3;i<=3;i++)local(0,-24,1,i*.32,()=>{
   const length=48-Math.abs(i)*6;
   oval(0,-length,10,26,gradient(-10,0,10,0,'#2e655b','#689969','#bdd07d'));
   paint('M0 0 Q-3 -32 0 -58',null,'#446549',1.4)
  });
  paint('M-23 -30 H23 L17 0 H-17 Z',gradient(-23,0,23,0,'#a8513c','#f8ae75','#c86a4c'));
  rect(-25,-34,50,9,3,'#f6a273')
 })
}
function drawRoom(){
 rect(0,0,W,H,0,gradient(0,0,590,200,'#edbf91','#fff1cb','#d99877'));
 for(let i=0;i<660;i+=24)rect(i,0,2,205,0,'#fff6d424');
 rect(0,194,660,20,0,'#a5664e');rect(0,194,660,5,0,'#ffe1ba');
 rect(0,214,W,210,0,gradient(0,214,0,H,'#bb7251','#f5bf88','#d99263'));
 for(let j=0;j<6;j++){
  const y=214+j*32+j*j*2;
  rect(0,y,660,2,0,'#85443055');rect(0,y+2,660,1,0,'#fff5ce80');
  for(let i=0;i<4;i++)rect(i*210-(j%2)*100,y,1,33+j*4,0,'#85443044')
 }
 paint('M97 169 L308 169 591 421 254 421Z','#fff5b538');
 // Recessed window and distant landscape.
 rect(64,16,265,163,8,'#b67150');rect(69,19,256,156,5,'#fff3d8');
 rect(78,27,238,140,0,gradient(0,27,0,167,'#74c6db','#ffefbf'));
 oval(248,63,23,23,'#fff9d5');
 for(const [x,y] of [[130,65],[280,90],[196,46]]){
  oval(x,y,28,6,'#fffdf3bf');oval(x-7,y-5,12,8,'#fffdf3bf')
 }
 brush.save();brush.beginPath();brush.rect(78,27,238,140);brush.clip();
 for(let i=0;i<19;i++){
  const y=147+19*Math.sin(i*.6);
  oval(75+i*15,y,30,29,i%2?'#78ac85':'#90bf90')
 }
 for(let i=0;i<25;i++)oval(75+i*11,167+10*Math.sin(i),17,16,i%2?'#55886b':'#679d73');
 brush.restore();
 rect(192,23,9,148,0,'#fff8df');rect(75,93,244,7,0,'#fff8df');
 rect(55,171,285,10,4,'#985e49');rect(53,166,289,10,4,'#ffdeb0');
 for(const side of [1,-1]){
  brush.save();brush.translate(side===1?51:341,0);brush.scale(side,1);
  paint('M-9 0 H65 Q64 62 32 109 L46 184 Q25 195 -13 188 Q1 88 -9 0',gradient(-8,0,60,0,'#277370','#78bdb0','#48978c','#9ed5bf'));
  paint('M6 0 Q18 61 11 109 L8 184 M42 0 Q39 60 23 109 L32 181',null,'#21595240',4);
  rect(-3,105,40,9,4,'#f5bb60');brush.restore()
 }
 plant(127,166,.59);
 // Wall art, books, and a low cabinet.
 rect(391,25,78,84,3,'#92533d');rect(396,30,68,74,1,'#fff3d6');
 oval(433,59,17,17,'#f5a353');
 paint('M402 88 L421 61 442 88Z','#709887');paint('M418 88 L446 65 458 88Z','#44726a');
 oval(536,228,126,11,'#75422f42');
 for(const x of [458,607])rect(x,199,11,28,3,'#78452e');
 rect(445,144,184,72,6,'#a46142');rect(452,150,168,57,3,'#633f37');
 for(let i=0;i<7;i++){
  const h=33+(i*23)%17;
  rect(459+i*11,207-h,10,h,1,['#edaa5c','#9ec0ab','#bb6b5e','#ffdfa7'][i%4]);
  rect(460+i*11,211-h,8,2,0,'#fff2cf')
 }
 rect(544,161,68,46,5,'#d89665');rect(567,169,22,6,3,'#794639');
 rect(439,136,196,12,4,'#f1b479');plant(581,136,1.12);
 rect(474,126,55,10,2,'#7a9897');rect(480,117,53,9,2,'#fff0cd');
 oval(332,329,260,78,'#82453740');
 oval(330,324,259,76,gradient(0,248,0,400,'#ac514b','#dd7e68','#c76055'));
 for(let i=0;i<4;i++)oval(330,324,248-i*6,70-i*2,null,i===2?'#a64942':'#ffcb94',1.5);
 oval(330,324,217,58,'#ef9979');
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  local(330+200*Math.cos(a),324+49*Math.sin(a),1,0,()=>paint('M-8 0 L0 -4 8 0 0 4Z','#ffdeb1ac'))
 }
 for(let i=0;i<15;i++)oval(140+i*31%300,24+(i*47)%175,1.6,1.6,'#fff9d8ae')
}
drawRoom();
brush=ctx;
brush.lineCap='round';
function room(){ctx.drawImage(backdrop,0,0,W,H)}
function drawMeal(){
 local(104,292,1,0,()=>{
  oval(0,9,31,7,'#653d4566');
  rect(-24,-10,48,20,4,gradient(-24,0,24,0,'#5b8785','#a2e0ca','#487875'));
  oval(0,-10,24,7,'#905e47','#fff4d9',2);
  for(let i=0;i<14;i++)oval(-16+i*7%33,-11+Math.sin(i)*3,3,2,i%2?'#df955e':'#bb7545');
  paint('M-8 1 Q-3 -5 4 0 L10 -3 V5 L4 2 Q-3 7 -8 1','#fff8cf')
 })
}
function head(now,eating){
 const edge='#3b414f';
 for(const d of [-1,1]){
  brush.save();brush.scale(d,1);
  paint('M9 -22 Q25 -42 30 -40 Q35 -27 30 -6Z',gradient(12,-33,32,-10,'#aab4c0','#555e71'),edge,1.4);
  paint('M15 -21 L28 -36 Q30 -25 27 -13Z',gradient(20,-33,26,-15,'#b87583','#ffc4b6'));
  brush.restore()
 }
 paint('M-31 -7 C-29 -33 24 -34 31 -9 L34 4 30 3 32 9 Q26 20 10 23 Q-15 27 -29 12 L-34 6 -30 5 -34 0Z',gradient(-9,-26,6,23,'#aeb8c3','#788495','#566071'),edge,1.3);
 for(const d of [-1,1]){
  brush.save();brush.scale(d,1);
  paint('M4 -25 L6 -12 10 -24 M16 -21 L13 -13 21 -19 M30 0 L21 4 31 4','#4b536663');
  oval(11,10,13,9,'#c2c8cf');
  local(13,-3,1,0,()=>{
   if(eating||(now+900)%4200<155){
    paint('M-8 1 Q0 7 8 0',null,'#252434',2.3);return
   }
   oval(0,0,9,10,'#202734');
   oval(0,.6,7.8,8.6,gradient(0,-8,0,9,'#134337','#55b76a','#d8fa79'));
   oval(0,0,4.1,7.9,'#101c24');oval(-3,-4,2.5,2.5,'white');oval(3,3,1,1,'#fffccc')
  });
  for(let i=0;i<3;i++)paint('M12 '+(10+i*2)+' Q28 '+(6+i*4)+' 43 '+(6+i*6),null,'#fff9edca',.85);
  brush.restore()
 }
 oval(0,16,8,5,'#dae0e2');
 paint('M-5 7 Q0 5 5 7 Q0 15 -5 7','#e79192','#733f50');
 paint('M0 11 Q-1 16 -6 14 M0 11 Q2 16 6 14',null,'#543948',1.1)
}
function drawCat(now,moving,eating){
 const phase=now*.018;
 const bob=moving?2*Math.sin(phase*2):1.2*Math.sin(now*.004);
 const size=.95+(y-181)*.0015;

 brush.save();brush.translate(Math.max(91*size,Math.min(W-91*size,x)),y);brush.scale(facing*size,size);
 oval(-3,0,57,9,'#5e303839');
 const tail='M-32 -35 C-72 -40 -60 -92 '+(-75+Math.sin(now*.004)*13)+' -82';
 paint(tail,null,'#434a5a',13);paint(tail,null,'#84909f',10);
 function leg(px,side,far){
  const stride=phase+side+(far?Math.PI:0);
  const offset=moving?Math.sin(stride)*10:0;
  const lift=moving?Math.max(0,Math.cos(stride))*9:0;
  local(px,0,1,0,()=>{
   const path='M0 -31 Q-6 -18 '+offset+' '+(-6-lift);
   paint(path,null,far?'#50596b':'#808b9b',13);
   oval(offset+2,-4-lift,9,5,far?'#747e90':'#b3bdc7')
  })
 }
 leg(-32,0,true);leg(16,Math.PI,true);
 local(0,bob,1,0,()=>{
  paint('M-45 -29 C-48 -63 1 -47 16 -56 Q36 -66 35 -35 C33 -6 -43 -6 -45 -29',gradient(-12,-54,-7,-10,'#a4afbd','#727e91','#4b5366'),'#485265',1.3);
  oval(20,-34,14,21,'#adb7c2');
  for(let i=0;i<70;i++){
   const px=-34+(i*13)%53,py=-43+(i*7)%20;
   paint('M'+px+' '+py+' l-3 4',null,'#e5ebf222',.8)
  }
  for(let i=0;i<3;i++)paint('M'+(-32+i*12)+' -48 q4 8 1 16 l6 -16','#414d5e55')
 });
 leg(-27,0,false);leg(24,Math.PI,false);
 local(eating?40:28,eating?-26+Math.sin(now*.018)*3:-60+bob,1,eating?.29:0,()=>head(now,eating));
 brush.restore()
}
