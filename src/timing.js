// Medal targets use active simulation seconds, never a hard deadline.
export function medalTargets(spec){return {gold:spec.time,silver:Math.round(spec.time*1.5)}}
export function medalFor(spec,time){const t=medalTargets(spec);return time<=t.gold?3:time<=t.silver?2:1}
export function formatTime(seconds){const s=Math.max(0,Math.floor(seconds));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
