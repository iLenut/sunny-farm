// Cache the expanded alpha silhouette of each rendered sprite.
export function outlineMask(image,w,h,thickness,color,makeCanvas){
 const pad=thickness+1,cv=makeCanvas(Math.ceil(w)+pad*2,Math.ceil(h)+pad*2),c=cv.getContext('2d');
 for(let dy=-thickness;dy<=thickness;dy++)for(let dx=-thickness;dx<=thickness;dx++){
 if(dx*dx+dy*dy<=thickness*thickness)c.drawImage(image,pad+dx,pad+dy,w,h);
 }
 c.globalCompositeOperation='source-in';c.fillStyle=color;c.fillRect(0,0,cv.width,cv.height);
 c.globalCompositeOperation='destination-out';c.drawImage(image,pad,pad,w,h);c.globalCompositeOperation='source-over';
 return {canvas:cv,pad};
}
export function sameTarget(a,b){if(!a||!b||a.kind!==b.kind)return false;if(a.entity||b.entity)return a.entity===b.entity;if(a.kind==='machine'||a.kind==='output')return a.key===b.key;return a.kind!=='ground'}
