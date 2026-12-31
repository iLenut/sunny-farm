// Actual repository recordings. Missing categories remain silent.
export const clips={
  "ambient": [
    "ambient1.mp3",
    "ambient2.mp3"
  ],
  "bear": [
    "bear1.mp3",
    "bear2.mp3"
  ],
  "build": [
    "build1.mp3",
    "build2.mp3"
  ],
  "cage": [
    "cage1.mp3"
  ],
  "click": [
    "click1.mp3",
    "click2.mp3"
  ],
  "coin": [
    "coin1.mp3",
    "coin2.mp3",
    "coin3.mp3"
  ],
  "cow": [
    "cow1.mp3",
    "cow2.mp3",
    "cow3.mp3"
  ],
  "dog": [
    "dog1.mp3",
    "dog2.mp3"
  ],
  "fox": [
    "fox1.mp3"
  ],
  "hen": [
    "hen1.mp3",
    "hen2.mp3",
    "hen3.mp3"
  ],
  "music": [
    "music1.mp3",
    "music2.mp3",
    "music3.mp3"
  ],
  "pickup": [
    "pickup1.mp3",
    "pickup2.mp3",
    "pickup3.mp3"
  ],
  "sheep": [
    "sheep1.mp3",
    "sheep2.mp3",
    "sheep3.mp3"
  ],
  "helicopter": ["helicopter.mp3"],
  "truck": [
    "truck1.mp3",
    "truck2.mp3"
  ],
  "water": [
    "water1.mp3",
    "water2.mp3"
  ],
  "win": [
    "win1.mp3",
    "win2.mp3"
  ]
};
const volumes={hen:.24,cow:.26,sheep:.24,fox:.25,bear:.25,dog:.25,click:.20,pickup:.36,coin:.36,build:.32,cage:.25,water:.26,truck:.30,helicopter:.30,win:.42,ready:.25,danger:.35,eat:.19,step:.15};
const cooldown={hen:2.5,cow:4,sheep:4,fox:5,click:.075,pickup:.08,coin:.4,water:.5,build:.5,cage:.14,truck:2,helicopter:1,win:3,step:1.2,eat:2};
export function eventSound(type,k){
 switch(type){
 case 'collect':return 'pickup';case 'sale':return 'coin';case 'buy':return k&&clips[k]?k:'coin';
 case 'produce':return {egg:'hen',milk:'cow',wool:'sheep'}[k]||'pickup';
 case 'plant':case 'water':return 'water';case 'depart':return 'truck';case 'helicopter':return 'helicopter';case 'hit':return 'cage';
 case 'danger':return clips.danger?'danger':'fox';case 'build':return 'build';case 'ready':return 'pickup';
 case 'run':return 'step';case 'eat':return 'eat';case 'win':return 'win';case 'click':return 'click';default:return null;
 }}
export class AudioBank{
 constructor({makeAudio=()=>new (window.AudioContext||window.webkitAudioContext)(),fetchClip=async file=>{const r=await fetch(new URL('../assets/audio/sfx/'+file,import.meta.url));if(!r.ok)throw Error('Audio HTTP '+r.status);return r.arrayBuffer()},random=Math.random}={}){
 this.makeAudio=makeAudio;this.fetchClip=fetchClip;this.random=random;this.context=null;this.muted=false;this.pending=null;this.error=null;this.buffers=new Map();this.last=new Map();this.times=new Map();this.active=new Set();this.loops=new Map();this.loadingLoops=new Map();this.generation=0;this.scene='menu';this.onState=()=>{};this.prewarmed=false;this.master=null;
 }
 get state(){return this.muted?'off':this.error?'unavailable':this.context?.state==='running'?'on':'locked'}
 async unlock(){if(this.muted)return false;try{
 if(!this.context||this.context.state==='closed'){this.pending=null;this.buffers.clear();this.prewarmed=false;this.context=this.makeAudio();this.master=this.context.createGain();this.master.gain.value=this.muted?0:.85;this.master.connect(this.context.destination);this.context.onstatechange=()=>{this.onState(this.state);if(this.state==='on')this.syncLoops()}}
 if(this.context.state!=='running'){const attempt=Promise.resolve(this.context.resume());this.pending=attempt;try{await Promise.race([attempt,new Promise(resolve=>setTimeout(resolve,1500))])}finally{if(this.pending===attempt)this.pending=null}}
 this.error=null;this.onState(this.state);if(this.state!=='on')return false;
 if(!this.prewarmed){this.prewarmed=true;for(const group of ['click','pickup','coin','water','hen'])this.load(clips[group][0])}
 this.syncLoops();return true;
 }catch(e){this.error=String(e);this.onState(this.state);return false}}
 load(file){if(!this.buffers.has(file)){const pending=Promise.resolve().then(()=>this.fetchClip(file)).then(bytes=>this.context.decodeAudioData(bytes)).catch(()=>{if(this.buffers.get(file)===pending)this.buffers.delete(file);return null});this.buffers.set(file,pending)}return this.buffers.get(file)}
 async loadGroup(group){const first=this.choose(group);if(!first)return null;for(const file of [first,...clips[group].filter(f=>f!==first)]){const buffer=await this.load(file);if(buffer)return buffer}return null}
 choose(group){const files=clips[group]||[],previous=this.last.get(group);const choices=files.length>1?files.filter(f=>f!==previous):files;if(!choices.length)return null;const file=choices[Math.floor(this.random()*choices.length)];this.last.set(group,file);return file}
 setMuted(value){this.muted=value;if(value){this.generation++;this.stopAll()}if(this.master)this.master.gain.value=value?0:.85;this.onState(this.state);if(!value)this.syncLoops()}
 setScene(scene){if(this.scene===scene)return;this.scene=scene;this.generation++;for(const entry of this.active)this.stop(entry);this.active.clear();this.stopLoops();this.syncLoops()}
 stop(entry){try{entry.source.stop()}catch{}}
 stopLoops(){for(const entry of this.loops.values())this.stop(entry);this.loops.clear();this.loadingLoops.clear()}
 stopAll(){this.stopLoops();for(const entry of this.active)this.stop(entry);this.active.clear();this.times.clear()}
 async play(group){if(!group||this.muted||!clips[group])return false;if(this.state!=='on'&&(!this.pending||!await this.unlock()))return false;const now=this.context.currentTime,previous=this.times.get(group)??-Infinity;if(now-previous<(cooldown[group]||.3)||this.active.size>=8)return false;this.times.set(group,now);const gen=this.generation,buffer=await this.loadGroup(group);if(!buffer||this.state!=='on'||gen!==this.generation||this.context.currentTime-now>3||this.active.size>=8)return false;
 const source=this.context.createBufferSource(),gain=this.context.createGain();source.buffer=buffer;source.playbackRate.value=.96+this.random()*.08;gain.gain.value=volumes[group]||.25;source.connect(gain);gain.connect(this.master);const entry={source,gain};this.active.add(entry);source.onended=()=>{this.active.delete(entry);source.disconnect();gain.disconnect()};source.start();source.stop(this.context.currentTime+Math.min(buffer.duration/source.playbackRate.value,group==='win'?8:group==='helicopter'?6:group==='truck'?4:2.5));return true}
 syncLoops(){if(this.state!=='on'||this.scene==='hidden')return;this.startLoop('music',this.scene==='play'?.085:.065);if(this.scene==='play')this.startLoop('ambient',.13)}
 async startLoop(group,volume){if(this.loops.has(group)||this.loadingLoops.has(group)||!clips[group])return;const gen=this.generation,token={};this.loadingLoops.set(group,token);const buffer=await this.loadGroup(group);if(this.loadingLoops.get(group)!==token)return;this.loadingLoops.delete(group);if(!buffer){if(gen===this.generation&&this.state==='on')setTimeout(()=>{if(gen===this.generation)this.syncLoops()},3000);return}if(this.state!=='on'||gen!==this.generation)return;const source=this.context.createBufferSource(),gain=this.context.createGain();source.buffer=buffer;source.loop=group==='ambient';gain.gain.value=volume;source.connect(gain);gain.connect(this.master);const entry={source,gain};this.loops.set(group,entry);source.onended=()=>{source.disconnect();gain.disconnect();if(this.loops.get(group)!==entry)return;this.loops.delete(group);if(gen===this.generation)this.syncLoops()};source.start()}
}
