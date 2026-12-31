export function patchChildren(target,source){
 const old=[...target.childNodes],next=[...source.childNodes];
 for(let i=0;i<next.length;i++){
 const a=old[i],b=next[i];
 if(!a){target.append(b.cloneNode(true));continue}
 if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b.cloneNode(true));continue}
 if(a.nodeType===3){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;continue}
 if(a.nodeType!==1)continue;
 for(const attr of [...a.attributes])if(!b.hasAttribute(attr.name))a.removeAttribute(attr.name);
 for(const attr of [...b.attributes])if(a.getAttribute(attr.name)!==attr.value)a.setAttribute(attr.name,attr.value);
 patchChildren(a,b);
 }
 for(let i=next.length;i<old.length;i++)old[i].remove();
}
