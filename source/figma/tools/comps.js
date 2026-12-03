const {N,by}=require('./ana.js');
const page=n=>{while(n&&n.type!=='CANVAS')n=by[n.pid];return n};
const sets=N.filter(n=>n.isStateGroup);
const out=[];
for(const s of sets){const vs=s.kids.filter(k=>k.type==='SYMBOL');const axes={};
 vs.forEach(v=>v.name.split(',').forEach(p=>{const [a,b]=p.split('=').map(x=>x&&x.trim());if(b===undefined)return;(axes[a]=axes[a]||new Set()).add(b)}));
 const pd=(s.componentPropDefs||[]).filter(p=>p.type!=='VARIANT').map(p=>({name:p.name.replace(/#.*$/,''),type:p.type,def:p.initialValue&&(p.initialValue.boolValue??p.initialValue.textValue?.characters)}));
 out.push({id:s.id,name:s.name,page:page(s).name.trim(),parent:by[s.pid].name,variants:vs.length,axes:Object.fromEntries(Object.entries(axes).map(([k,v])=>[k,[...v]])),props:pd,desc:s.symbolDescription||''})}
const single=N.filter(n=>n.type==='SYMBOL'&&!by[n.pid].isStateGroup).map(s=>({id:s.id,name:s.name,page:page(s)?.name.trim(),props:(s.componentPropDefs||[]).map(p=>p.name.replace(/#.*$/,'')+':'+p.type)}));
require('fs').writeFileSync('comps.json',JSON.stringify({sets:out,single},null,1));
const byPage={};out.forEach(o=>(byPage[o.page]=byPage[o.page]||[]).push(o));
const sp={};single.forEach(o=>sp[o.page]=(sp[o.page]||0)+1);
console.log('sets',out.length,'singles',single.length);
for(const p in byPage){if(/Icons/.test(p))continue;console.log('##',p,'| singles:',sp[p]||0);byPage[p].forEach(o=>console.log('  ',o.id,o.name,'v='+o.variants,JSON.stringify(o.axes).slice(0,250),o.props.map(p=>p.name+':'+p.type).join(',').slice(0,200)))}
console.log(sp);
