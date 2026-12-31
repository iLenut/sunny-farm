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

// Native CSS cursors are composited by the browser, not the game frame loop.
const cursorImage=(body,x,y)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">'+body+'</svg>')+'") '+x+' '+y+', auto';
const pointerCursor=cursorImage('<path d="M3 2L6 27L13 19L19 29L24 26L18 16L29 15Z" fill="#ffe2a0" stroke="#674224" stroke-width="2.5" stroke-linejoin="round"/><path d="M5 5L8 22L13 16" fill="none" stroke="#fff3c8" stroke-width="1.2"/>',3,2);
const dropletCursor=color=>cursorImage('<path d="M16 29C12 23 5 17 5 11A11 10 0 0 1 27 11C27 17 20 23 16 29Z" fill="'+color+'" stroke="#59452d" stroke-width="2.5"/><ellipse cx="11" cy="10" rx="2.5" ry="4" fill="#e7ffff"/>',16,29);
const wetCursor=dropletCursor('#74d4f0'),dryCursor=dropletCursor('#b8b2a1');
export function nativeGameCursor(target,waterAvailable=true){return !target?'default':target.kind==='ground'?(waterAvailable?wetCursor:dryCursor):pointerCursor}
