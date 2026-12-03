const {N,by}=require('./ana.js');
const sets=N.filter(n=>n.type==='VARIABLE_SET');const setByKey={};sets.forEach(s=>{if(s.key)setByKey[s.key]=s});
const V=N.filter(n=>n.type==='VARIABLE');const vByKey={},vById={};V.forEach(v=>{if(v.key)vByKey[v.key]=v;vById[v.id]=v});
const setOf=v=>{const r=v.variableSetID;if(r.guid)return by[r.guid.sessionID+':'+r.guid.localID];if(r.assetRef)return setByKey[r.assetRef.key]};
V.forEach(v=>{v.set=setOf(v)});
const hex=c=>{const h=x=>Math.round(x*255).toString(16).padStart(2,'0');return '#'+h(c.r)+h(c.g)+h(c.b)+(c.a<0.999?h(c.a):'')};
function aliasTarget(a){if(a.guid)return vById[a.guid.sessionID+':'+a.guid.localID];if(a.assetRef)return vByKey[a.assetRef.key]}
function val(v,modeIdx=0,depth=0){const es=v.variableDataValues.entries;const modes=(v.set&&v.set.variableSetModes)||[];
 let e=es[0];if(modes[modeIdx]){const mid=modes[modeIdx].id;e=es.find(x=>x.modeID.sessionID==mid.sessionID&&x.modeID.localID==mid.localID)||es[0]}
 const d=e.variableData;const x=d.value;if(!x)return null;
 if(x.alias){const t=aliasTarget(x.alias);if(!t)return {alias:'?'};const r=val(t,t.set===v.set?modeIdx:0,depth+1);return {alias:(t.set?t.set.name+'/':'')+t.name,value:r&&r.value!==undefined?r.value:r}}
 if(x.colorValue)return {value:hex(x.colorValue)};if(x.floatValue!==undefined)return {value:x.floatValue};if(x.textValue!==undefined)return {value:x.textValue};if(x.boolValue!==undefined)return {value:x.boolValue};return {value:JSON.stringify(x)}}
module.exports={sets,V,val};
