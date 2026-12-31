// Keep the cursor hotspot at the actual pointer; animation never changes hit testing.
export function cursorPose(target,point,held,now){
 if(!target||!point)return null;
 const plant=target.kind==='ground';
 return {x:point.x,y:point.y,plant,scale:held?.88:1,phase:now/1000,held};
}
export function drawGameCursor(c,p,waterAvailable=true){
 if(!p)return;
 c.save();c.translate(p.x,p.y);c.scale(p.scale,p.scale);
 c.lineJoin='round';c.lineCap='round';
 if(p.plant){
 // A small illustrated water droplet, with its tip on the planting hotspot.
 const bob=Math.sin(p.phase*5)*1.5;
 c.strokeStyle='#59452d';c.lineWidth=3;c.fillStyle=waterAvailable?'#74d4f0':'#b8b2a1';
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-5,-6,-10,-10,-10,-17+bob);c.bezierCurveTo(-10,-29,10,-29,10,-17+bob);c.bezierCurveTo(10,-10,5,-6,0,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#fff0cd';c.lineWidth=1.2;c.stroke();
 c.fillStyle='#e7ffff';c.beginPath();c.ellipse(-4,-19+bob,2.4,4,-.3,0,Math.PI*2);c.fill();
 if(p.held&&waterAvailable){for(let j=0;j<3;j++){const v=(p.phase*3+j/3)%1;c.globalAlpha=1-v;c.fillStyle='#9ce7f8';c.beginPath();c.arc((j-1)*12*v,4+v*9,2*(1-v)+.5,0,Math.PI*2);c.fill()}}
 }else{
 // A compact gold pointer with a dark keyline for contrast on every sprite.
 c.fillStyle='#ffe2a0';c.strokeStyle='#674224';c.lineWidth=3.5;
 c.beginPath();c.moveTo(0,0);c.lineTo(3,26);c.lineTo(10,18);c.lineTo(16,28);c.lineTo(21,25);c.lineTo(15,15);c.lineTo(25,14);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#fff3c8';c.lineWidth=1.1;c.stroke();
 c.globalAlpha=.45+.45*Math.sin(p.phase*4)**2;c.fillStyle='#fff6d0';const x=21,y=3,r=3.5;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+1,y-1);c.lineTo(x+r,y);c.lineTo(x+1,y+1);c.lineTo(x,y+r);c.lineTo(x-1,y+1);c.lineTo(x-r,y);c.lineTo(x-1,y-1);c.closePath();c.fill();
 }
 c.restore();
}
