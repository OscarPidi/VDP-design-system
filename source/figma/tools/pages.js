const {N,by}=require('./ana.js');const fs=require('fs');
const doc=N.find(n=>n.type==='DOCUMENT');
const comps=require('./comps.json');
let start=false;const out=[];
for(const p of doc.kids){const nm=p.name.trim();if(nm==='------'){start=true;continue}if(nm==='---')break;if(!start)continue;
 const main=p.kids.find(k=>k.type==='FRAME');if(!main){out.push({page:nm,id:p.id});continue}
 const texts=[];(function w(n,d){if(n.type==='TEXT'){texts.push({name:n.name,t:n.textData.characters,id:n.id});return}if(n.type==='INSTANCE')return;n.kids.forEach(k=>w(k,d+1))})(main,0);
 const title=main.kids.find(k=>k.name==='Title');let desc='';
 if(title){const tt=[];(function w(n){if(n.type==='TEXT')tt.push(n.textData.characters);n.kids.forEach(w)})(title);desc=tt[1]||''}
 // sections: sequence of top-level children
 const secs=[];let cur=null;let mode='';
 for(const k of main.kids){if(k.name==='Title')continue;
   const tt=[];(function w(n){if(n.type==='TEXT')tt.push(n.textData.characters);if(n.type!=='INSTANCE')n.kids.forEach(w)})(k);
   if(k.name==='Component elements'){secs.push({kind:'elements',items:tt.filter(x=>x!=='Components'),id:k.id});continue}
   if(/Component preview/.test(k.name)){if(cur)cur.preview=k.id;else secs.push({kind:'preview',id:k.id});continue}
   if(tt.length){cur={kind:'example',heading:tt[0],desc:tt.slice(1).join(' '),id:k.id};if(tt[0]==='Examples'){cur.heading=tt[1]||'Examples';cur.desc=tt.slice(2).join(' ')}secs.push(cur)}
 }
 const sets=comps.sets.filter(s=>s.page===nm);const singles=comps.single.filter(s=>s.page===nm).map(s=>({id:s.id,name:s.name,props:s.props}));
 out.push({page:nm,id:p.id,title:title?(texts[0]||{}).t:nm,desc,secs,sets,singles});
}
fs.writeFileSync('pages.json',JSON.stringify(out,null,1));
out.forEach(o=>console.log(o.page,'|',o.desc,'|',(o.secs||[]).filter(s=>s.kind==='example').map(s=>s.heading).join(', ')));
