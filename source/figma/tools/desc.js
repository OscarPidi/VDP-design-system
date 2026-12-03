const {N,by}=require('./ana.js');const {V}=require('./vars.js');
const vById={},vByKey={};V.forEach(v=>{vById[v.id]=v;if(v.key)vByKey[v.key]=v});
const hex=c=>{const h=x=>Math.round(x*255).toString(16).padStart(2,'0');return '#'+h(c.r)+h(c.g)+h(c.b)+(c.a<0.999?h(c.a):'')};
const vname=a=>{if(!a)return null;const t=a.guid?vById[a.guid.sessionID+':'+a.guid.localID]:vByKey[a.assetRef&&a.assetRef.key];return t?(t.set?t.set.name+'/':'')+t.name:'?'};
const paint=p=>{if(!p||p.visible===false)return null;let s=p.type==='SOLID'?hex({...p.color,a:(p.color.a??1)*(p.opacity??1)}):p.type;const al=p.colorVar&&p.colorVar.value&&p.colorVar.value.alias;if(al)s+='{'+vname(al)+'}';return s};
function bound(n){const o={};const m=n.variableConsumptionMap&&n.variableConsumptionMap.entries;if(m)m.forEach(e=>{const a=e.variableData&&e.variableData.value&&e.variableData.value.alias;o[e.variableField||e.variableNodeField]=vname(a)});return o}
function d(n,depth=0,max=3){const r=[];const ind='  '.repeat(depth);
 let s=ind+n.type+' '+JSON.stringify(n.name)+' '+Math.round(n.size.x)+'x'+Math.round(n.size.y);
 if(n.stackMode)s+=' stack='+n.stackMode+' gap='+(n.stackSpacing||0)+' pad='+[n.stackVerticalPadding??n.stackPaddingTop,n.stackPaddingRight??n.stackHorizontalPadding,n.stackPaddingBottom,n.stackHorizontalPadding].join('/');
 if(n.cornerRadius)s+=' r='+n.cornerRadius;
 const f=(n.fillPaints||[]).map(paint).filter(Boolean);if(f.length)s+=' fill='+f.join(',');
 const st=(n.strokePaints||[]).map(paint).filter(Boolean);if(st.length)s+=' stroke='+st.join(',')+'@'+n.strokeWeight;
 if(n.effects&&n.effects.length)s+=' fx='+n.effects.filter(e=>e.visible!==false).map(e=>e.type+'('+e.offset.x+','+e.offset.y+' '+e.radius+' '+e.spread+' '+hex(e.color)+')').join(',');
 if(n.opacity!==undefined&&n.opacity<1)s+=' op='+n.opacity;
 if(n.type==='TEXT')s+=' "'+n.textData.characters.slice(0,40)+'" '+(n.fontName&&n.fontName.family+' '+n.fontName.style)+' '+n.fontSize+'/'+(n.lineHeight&&n.lineHeight.value+n.lineHeight.units[0]);
 const b=bound(n);if(Object.keys(b).length)s+=' vars='+JSON.stringify(b);
 if(n.visible===false)s+=' HIDDEN';
 r.push(s);if(depth<max&&n.type!=='INSTANCE')n.kids.forEach(k=>r.push(d(k,depth+1,max)));
 if(n.type==='INSTANCE'&&n.symbolData&&n.symbolData.symbolID){const sid=n.symbolData.symbolID;const t=by[sid.sessionID+':'+sid.localID];if(t)r[0]+=' -> '+t.name}
 return r.join('\n')}
module.exports={d,by,N};
if(require.main===module){for(const id of process.argv.slice(3)){const n=by[id];const pick=process.argv[2];
 if(n.isStateGroup){const ks=n.kids.filter(k=>!pick||pick==='*'||new RegExp(pick).test(k.name));ks.forEach(k=>console.log(d(k,0,4)))}else console.log(d(n,0,5))}}
