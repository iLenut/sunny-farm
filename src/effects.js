// Short, synthesized game cues; no downloaded audio or autoplay.
export class Effects {
constructor(){this.particles=[];this.audio=null;this.muted=false}
unlock(){if(this.muted)return;try{this.audio ||= new (window.AudioContext||window.webkitAudioContext)();if(this.audio.state==='suspended')this.audio.resume().catch(()=>{})}catch{}}
tone(type){if(this.muted||!this.audio||this.audio.state!=='running')return;const notes={collect:[660,880],plant:[280],produce:[520],sale:[440,660,880],danger:[170,130],hit:[220],ready:[740,980],build:[330,495],buy:[440],water:[320],depart:[190],machine:[300]};let seq=notes[type];if(!seq)return;for(let [i,hz] of seq.entries()){let t=this.audio.currentTime+i*.07,o=this.audio.createOscillator(),g=this.audio.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(g);g.connect(this.audio.destination);o.start(t);o.stop(t+.12)}}
consume(events){for(let e of events){this.tone(e.type);if(e.type==='collect'||e.type==='sale'||e.type==='plant'||e.type==='hit'||e.type==='produce'){this.particles.push({x:e.x,y:e.y,type:e.type,k:e.k,value:e.value,age:0})}}if(this.particles.length>80)this.particles.splice(0,this.particles.length-80)}
tick(dt){for(let p of this.particles)p.age+=dt;this.particles=this.particles.filter(p=>p.age<1)}
draw(c){for(let p of this.particles){let a=p.age;c.save();c.globalAlpha=1-a;c.translate(p.x,p.y-25-a*40);c.font='bold 20px system-ui';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#55351c';c.fillStyle=p.type==='sale'?'#ffda5c':'#fff7c0';let text=p.type==='sale'?'+'+p.value+' coins':p.type==='collect'?'+1':p.type==='hit'?'✦':p.type==='plant'?'✧':'✦';c.strokeText(text,0,0);c.fillText(text,0,0);c.restore()}}
}
