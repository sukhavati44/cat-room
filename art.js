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

const outline='#343744';
function head(now,eating){
 const fur=gradient(-45,-80,32,89,'#b6bac4','#969ba8','#727888');
 paint('M-91 5 C-106 -22 -119 -93 -104 -91 Q-79 -90 -39 -55 Q-14 -65 24 -61 Q66 -120 80 -111 C94 -104 92 -52 83 -17 Q88 1 101 22 L94 25 Q54 84 6 87 Q-56 87 -98 50 L-91 48 -102 46 Q-95 36 -91 5Z',fur,outline,3.6);
 const inner=gradient(0,-100,0,-6,'#636a7a','#848998');
 paint('M-100 -85 Q-72 -78 -52 -43 L-70 -49 -59 -40 -73 -39 -65 -34 Q-77 -29 -84 -10 Q-103 -32 -100 -85',inner);
 paint('M40 -53 Q55 -94 77 -106 Q87 -80 77 -31 Q64 -50 49 -48 L57 -54 46 -52 52 -59Z',inner);
 paint('M-100 -85 Q-72 -79 -52 -43 M40 -53 Q55 -94 77 -106',null,outline,2.5);
 function eye(px,py,d){
  local(px,py,1,-.15,()=>{
   brush.scale(d,1);
   if(eating||(now+900)%4200<155){
    paint('M-22 3 Q-2 20 21 0',null,outline,4);return
   }
   paint('M-25 -7 C-9 -31 19 -25 23 15 Q-12 29 -25 -7Z',gradient(0,-20,0,19,'#183c33','#50986f','#b1f6b8'),'#283237',2.6);
   oval(0,-3,15,16,'#132a29');
   oval(6,-6,4.4,4.4,'#fff');oval(-7,6,1.9,1.9,'#efffee');
   paint('M-28 -7 Q-5 -34 15 -10',null,'#202630',4)
  })
 }
 eye(-36,18,1);eye(48,6,-1);
 paint('M2 35 Q12 31 23 32 Q25 35 14 45 Q7 44 2 35Z','#444e57','#222831',2.4);
 paint('M14 44 Q14 55 4 59 Q-6 63 -11 57 M14 44 Q18 56 28 56 Q34 56 37 50',null,'#222831',3.4);
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   const start=14+side*30;
   const top=40-side*5+j*5;
   paint('M'+start+' '+top+' q'+(side*28)+' '+(-8+j*6)+' '+(side*70)+' '+(-7+j*13),null,'#e8e9edaa',1.6)
  }
 }
}
function drawCat(now,moving,bend){
 const phase=now*.015;
 const size=.27+(y-181)*.00032;
 const gait=moving?1:0;
 const bob=moving?6*Math.sin(phase*2):3*Math.sin(now*.004);
 const cx=Math.max(100*size/.31,Math.min(W-100*size/.31,x));
 brush.save();brush.translate(cx,y);brush.scale(facing*size,size);brush.translate(-650,-690);
 oval(666,686,241,24,'#5e303828');
 const grey=gradient(500,344,530,646,'#a4aab5','#848a99','#686f7f');

 const wave=14*Math.sin(now*.004);
 const tail='M535 391 C486 430 497 553 402 562 Q337 572 334 '+(506+wave);
 paint(tail,null,outline,39);paint(tail,null,'#727989',32);
 paint('M526 390 C480 435 490 546 397 554 Q344 562 330 '+(505+wave),null,'#9399a7',9);
 function limb(px,py,angle,path,near,toes){
  local(px,py,1,angle,()=>{
   const shade=near
    ?gradient(500-px,344-py,530-px,646-py,'#a4aab5','#848a99','#686f7f')
    :gradient(0,0,0,175,'#414755','#626a79');
   paint(path,shade,outline,3.4);
   paint(toes,null,'#424854',2.5)
  })
 }
 const swing=.26*gait*Math.sin(phase);
 limb(659,474,-swing,'M-55 0 Q-38 56 -61 98 Q-70 116 -34 166 Q-19 195 19 189 Q37 185 21 168 L-6 160 Q-27 121 -10 103 Q44 50 30 6Z',false,'M9 173 Q19 176 16 186');
 const reach=bend*55;
 limb(824-68*bend,468,swing,`M-18 8 Q-8 64 26 77 Q85 94 68 ${129+reach} q-7 25 12 28 q28 9 22 -58 Q102 79 62 54 Q33 40 36 -12Z`,false,`M72 ${146+reach} q10 8 13 -13`);
 local(0,bob,1,0,()=>{
  const drop=95*bend;
  const chest=`Q733 ${366+drop*.55} 759 ${357+drop*.75}
   C810 ${335+drop} 881 ${340+drop} ${897+38*bend} ${410+drop}
   Q900 ${497+drop} 795 ${526+drop*.72}
   Q745 ${540+drop*.5} 678 ${516+drop*.18}`;
  paint(`M510 431 Q540 329 669 ${353+drop*.28} `+chest+' Q615 497 587 552 L504 548 Q518 501 510 431Z',grey,outline,3.5);
 });
 limb(564,450,swing,'M-39 -36 Q-55 -11 -54 49 Q-52 82 -85 110 Q-101 124 -95 215 Q-92 240 -47 233 Q-29 231 -44 213 L-58 204 Q-62 145 -32 133 Q41 102 51 56',true,'M-75 219 Q-69 223 -70 234 M-60 218 Q-54 223 -55 232');
 const elbow=43*bend;
 limb(773,475,-swing,`M-36 ${8+elbow} Q${-44-elbow} ${63+elbow} ${-33-elbow} ${75+elbow}
  Q${-15-elbow} ${128+elbow} 13 202 Q19 228 61 218 Q86 207 51 190
  Q${24-elbow} ${185-elbow} ${30-elbow} ${61+elbow} L46 ${6+elbow}`,true,'M35 202 Q41 210 38 219 M47 200 Q54 207 52 217');
 const nibble=Math.sin(now*.014)*bend**5;
 const headX=824+130*Math.sin(bend*1.57);
 const headY=322+bob+253*bend+7*nibble;
 local(headX,headY,1,.035*Math.sin(now*.003)+.23*bend+.03*nibble,()=>head(now,bend>.85));
 brush.restore()
}
