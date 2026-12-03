const {m,N,by}=require('./ana.js');const fs=require('fs');
const blob=i=>Buffer.from(m.blobs[i].bytes,'base64');
function path(b){let i=0,s='';const f=()=>{const v=b.readFloatLE(i);i+=4;return +v.toFixed(3)};
 while(i<b.length){const c=b[i++];if(c===0)s+='Z';else if(c===1)s+='M'+f()+' '+f();else if(c===2)s+='L'+f()+' '+f();else if(c===3)s+='Q'+[f(),f(),f(),f()].join(' ');else if(c===4)s+='C'+[f(),f(),f(),f(),f(),f()].join(' ');else throw new Error('cmd '+c)}return s}
function collect(n,mx,out){const t=n.transform;const M=[mx[0]*t.m00+mx[1]*t.m10,mx[0]*t.m01+mx[1]*t.m11,mx[0]*t.m02+mx[1]*t.m12+mx[2],mx[3]*t.m00+mx[4]*t.m10,mx[3]*t.m01+mx[4]*t.m11,mx[3]*t.m02+mx[4]*t.m12+mx[5]];
 const geo=(n.strokePaints&&n.strokePaints.some(p=>p.visible!==false)?n.strokeGeometry:null)||[];const fg=(n.fillPaints&&n.fillPaints.some(p=>p.visible!==false)?n.fillGeometry:null)||[];
 if(n.type!=='SYMBOL')[...geo,...fg].forEach(g=>out.push({d:path(blob(g.commandsBlob)),m:M,rule:g.windingRule}));
 n.kids.forEach(k=>{if(k.visible!==false)collect(k,M,out)})}
const names=process.argv.slice(2);let ok=0;
for(const nm of names){const s=N.find(n=>n.type==='SYMBOL'&&n.name==='lucide/'+nm);if(!s){console.log('missing',nm);continue}
 const out=[];collect(s,[1,0,-s.transform.m02,0,1,-s.transform.m12],out);
 // root: use identity for symbol itself
 const ps=out.map(o=>`<path transform="matrix(${[o.m[0],o.m[3],o.m[1],o.m[4],o.m[2],o.m[5]].map(x=>+x.toFixed(3)).join(' ')})" fill-rule="${o.rule==='ODD'?'evenodd':'nonzero'}" d="${o.d}"/>`).join('');
 fs.writeFileSync('out/icons/'+nm+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 ${s.size.x} ${s.size.y}" fill="currentColor">${ps}</svg>\n`);ok++}
console.log('wrote',ok);
