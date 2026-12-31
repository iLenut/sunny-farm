// Short, synthesized game cues; no downloaded audio or autoplay.
export class Effects {
constructor(){this.particles=[];this.audio=null;this.muted=false;this.pending=null;this.queue=[];this.onAudioState=()=>{};this.error=null}
get audioState(){return this.muted?'off':this.error?'unavailable':this.audio?.state==='running'?'on':'locked'}
unlock(){if(this.muted)return Promise.resolve(false);try{
 if(!this.audio){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Web Audio unavailable');this.audio=new Audio();this.audio.onstatechange=()=>this.onAudioState(this.audioState)}
 if(this.audio.state==='running'){this.error=null;this.flush();this.onAudioState(this.audioState);return Promise.resolve(true)}
 if(this.pending)return this.pending;
 this.pending=Promise.resolve(this.audio.resume()).then(()=>{this.error=null;this.flush();return this.audio.state==='running'},()=>{this.error='Audio could not start';return false}).finally(()=>{this.pending=null;this.onAudioState(this.audioState)});
 return this.pending;
 }catch(e){this.error=String(e);this.onAudioState(this.audioState);return Promise.resolve(false)}}
flush(){if(this.muted){this.queue=[];return}if(this.audio?.state!=='running')return;for(const type of this.queue.splice(0))this.tone(type)}
setMuted(value){this.muted=value;if(value)this.queue=[];this.onAudioState(this.audioState)}

tone(type){if(this.muted)return;if(!this.audio||this.audio.state!=='running'){if(this.pending||!this.audio){if(this.queue.length<5)this.queue.push(type)}return;}const cues={collect:[['sine',740,1180,.09],['triangle',990,1480,.13]],plant:[['triangle',250,110,.12]],produce:[['sine',480,680,.1]],sale:[['triangle',880,1320,.12],['sine',1175,1760,.13],['triangle',1568,2090,.22]],danger:[['sawtooth',180,110,.20],['triangle',220,140,.20]],hit:[['triangle',180,70,.10]],ready:[['sine',660,990,.12],['triangle',880,1320,.17]],build:[['triangle',150,70,.08],['triangle',200,90,.09],['sine',550,880,.16]],buy:[['triangle',620,930,.15]],water:[['sine',320,840,.20],['sine',540,240,.12]],depart:[['triangle',110,180,.32]],machine:[['triangle',130,210,.16]],click:[['triangle',520,280,.065]],welcome:[['triangle',523,659,.13],['sine',659,784,.16],['triangle',784,1047,.23]]};const seq=cues[type];if(!seq)return;for(let [i,[wave,hz,end,dur]] of seq.entries()){let t=this.audio.currentTime+i*.085,o=this.audio.createOscillator(),g=this.audio.createGain();o.type=wave;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(type==='danger'?.075:.16,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(this.audio.destination);o.start(t);o.stop(t+dur+.02);o.onended=()=>{o.disconnect();g.disconnect()}}}
consume(events){for(let e of events){this.tone(e.type);if(e.type==='collect'||e.type==='sale'||e.type==='plant'||e.type==='hit'||e.type==='produce'){this.particles.push({x:e.x,y:e.y,type:e.type,k:e.k,value:e.value,age:0})}}if(this.particles.length>80)this.particles.splice(0,this.particles.length-80)}
tick(dt){for(let p of this.particles)p.age+=dt;this.particles=this.particles.filter(p=>p.age<1)}
draw(c){for(let p of this.particles){let a=p.age;c.save();c.globalAlpha=1-a;c.translate(p.x,p.y-25-a*40);c.font='bold 20px system-ui';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#55351c';c.fillStyle=p.type==='sale'?'#ffda5c':'#fff7c0';let text=p.type==='sale'?'+'+p.value+' coins':p.type==='collect'?'+1':p.type==='hit'?'✦':p.type==='plant'?'✧':'✦';c.strokeText(text,0,0);c.fillText(text,0,0);c.restore()}}
}
