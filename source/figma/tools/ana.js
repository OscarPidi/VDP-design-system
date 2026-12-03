const fs=require('fs');const m=JSON.parse(fs.readFileSync('doc.json'));
const N=m.nodeChanges;const id=g=>g?g.sessionID+':'+g.localID:null;
const by={};N.forEach(n=>{n.id=id(n.guid);n.pid=id(n.parentIndex&&n.parentIndex.guid);by[n.id]=n;n.kids=[]});
N.forEach(n=>{if(by[n.pid])by[n.pid].kids.push(n)});
N.forEach(n=>n.kids.sort((a,b)=>(a.parentIndex.position<b.parentIndex.position?-1:1)));
globalThis.M={m,N,by};
module.exports=M;
