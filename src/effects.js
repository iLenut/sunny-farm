import {AudioBank,eventSound} from './audio.js';
export class Effects {
 constructor(bank=new AudioBank()){this.particles=[];this.bank=bank;this.onAudioState=()=>{};this.bank.onState=s=>this.onAudioState(s);this.nextAnimal=0}
 get muted(){return this.bank.muted}set muted(v){this.bank.setMuted(v)}
 get audioState(){return this.bank.state}
 unlock(){return this.bank.unlock()}
 setMuted(v){this.bank.setMuted(v)}
 setScene(scene){this.bank.setScene(scene)}
 tone(type,k){return this.bank.play(eventSound(type,k))}
 consume(events){for(const e of events){this.tone(e.type,e.k);if(['collect','sale','plant','hit','produce'].includes(e.type))this.particles.push({x:e.x,y:e.y,type:e.type,k:e.k,value:e.value,age:0})}if(this.particles.length>80)this.particles.splice(0,this.particles.length-80)}
 farmSounds(f){if(f.elapsed<this.nextAnimal)return;this.nextAnimal=f.elapsed+7+Math.random()*7;const animals=f.animals;if(animals.length){const a=animals[Math.floor(Math.random()*animals.length)];this.bank.play(a.k)}}
 resetFarm(){this.nextAnimal=0;this.particles=[]}
tick(dt){for(let p of this.particles)p.age+=dt;this.particles=this.particles.filter(p=>p.age<1)}
draw(c){for(let p of this.particles){let a=p.age;c.save();c.globalAlpha=1-a;c.translate(p.x,p.y-25-a*40);c.font='bold 20px system-ui';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#55351c';c.fillStyle=p.type==='sale'?'#ffda5c':'#fff7c0';let text=p.type==='sale'?'+'+p.value+' coins':p.type==='collect'?'+1':p.type==='hit'?'✦':p.type==='plant'?'✧':'✦';c.strokeText(text,0,0);c.fillText(text,0,0);c.restore()}}
}
