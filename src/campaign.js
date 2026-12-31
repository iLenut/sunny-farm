import {levels,missionOrder} from './levels.js';
export const upgrades=[
{key:'warehouse',name:'Warehouse',image:'buildings/warehouse',description:'Storage: 48 → 64 → 80 space',costs:[2,4],values:['48','64','80']},
{key:'truck',name:'Market truck',image:'buildings/truck',description:'Capacity: 24 → 32 → 40 space; faster trips',costs:[2,4],values:['24','32','40']},
{key:'well',name:'Water supply',image:'buildings/well',description:'Water: 5 → 7 → 9; faster refill',costs:[2,3],values:['5','7','9']},
{key:'bakery',name:'Bakery',image:'buildings/bakery',description:'Production time reduced by 20% / 40%',costs:[2,3],unlock:1,values:['100%','80%','60%']},
{key:'dairy',name:'Dairy',image:'buildings/dairy',description:'Production time reduced by 20% / 40%',costs:[2,3],unlock:2,values:['100%','80%','60%']},
{key:'weaver',name:'Weaver',image:'buildings/weaver',description:'Production time reduced by 20% / 40%',costs:[2,3],unlock:4,values:['100%','80%','60%']},
{key:'cage',name:'Capture cage',image:'upgrades/cage',description:'Capture foxes in 4 → 3 → 2 clicks',costs:[2,4],unlock:6,values:['4','3','2']}
];
export function normalizeSave(medals={},purchases={}){const best={},owned={};for(let i=0;i<levels.length;i++){const n=medals?.[i];if(Number.isInteger(n)&&n>=1&&n<=3)best[i]=n}let balance=Object.values(best).reduce((a,b)=>a+b,0);for(const u of upgrades){let requested=purchases?.[u.key];let count=0;if(Number.isInteger(requested))while(count<Math.min(2,requested)&&balance>=u.costs[count])balance-=u.costs[count++];owned[u.key]=count}return {best,owned,balance}}
export function buyUpgrade(save,key){const u=upgrades.find(a=>a.key===key);if(!u||unlockedLevel(save)<(u.unlock||0))return false;const n=save.owned[key]||0;if(n>=2||save.balance<u.costs[n])return false;save.balance-=u.costs[n];save.owned[key]=n+1;return true}
export function earnMedal(save,index,stars){if(!Number.isInteger(index)||index<0||index>=levels.length||!Number.isInteger(stars)||stars<1||stars>3)return 0;let delta=Math.max(0,stars-(save.best[index]||0));if(delta){save.best[index]=stars;save.balance+=delta}return delta}
export function missionUnlocked(save,i){if(save.best[i])return true;if(i<24)return i===0||!!save.best[i-1];const p=missionOrder.indexOf(i);return p===0||!!save.best[missionOrder[p-1]]}
export function unlockedLevel(save){return missionOrder.find(i=>!save.best[i])??missionOrder.at(-1)}
