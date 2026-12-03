// Minimal kiwi decoder for a .fig canvas file. Usage: node decode.js <canvas.fig> <out.json>
const fs = require('fs'), zlib = require('zlib');
const d = fs.readFileSync(process.argv[2]);
let o = 12; const chunks = [];
while (o < d.length) { const n = d.readUInt32LE(o); chunks.push(d.subarray(o + 4, o + 4 + n)); o += 4 + n; }
const inflate = c => c[0] === 0x28 && c[1] === 0xb5 ? zlib.zstdDecompressSync(c) : zlib.inflateRawSync(c);

class BB {
  constructor(b) { this.b = b; this.i = 0; }
  byte() { return this.b[this.i++]; }
  vu() { let r = 0, s = 0, c; do { c = this.b[this.i++]; r |= (c & 127) << s; s += 7; } while (c & 128 && s < 35); return r >>> 0; }
  vi() { const v = this.vu(); return v & 1 ? ~(v >>> 1) : v >>> 1; }
  vu64() { let r = 0n, s = 0n, c; do { c = this.b[this.i++]; r |= BigInt(c & 127) << s; s += 7n; } while (c & 128 && s < 56n); if (c & 128) r |= BigInt(this.b[this.i++]) << s; return BigInt.asUintN(64, r); }
  vi64() { const v = this.vu64(); return Number(v & 1n ? ~(v >> 1n) : v >> 1n); }
  vf() {
    const f = this.b[this.i]; if (f === 0) { this.i++; return 0; }
    let bits = f | (this.b[this.i + 1] << 8) | (this.b[this.i + 2] << 16) | (this.b[this.i + 3] << 24); this.i += 4;
    bits = (bits << 23) | (bits >>> 9);
    const buf = Buffer.alloc(4); buf.writeInt32LE(bits | 0); return buf.readFloatLE(0);
  }
  str() { const s = this.i; while (this.b[this.i] !== 0) this.i++; const r = this.b.toString('utf8', s, this.i); this.i++; return r; }
  bytes() { const n = this.vu(); const r = this.b.subarray(this.i, this.i + n); this.i += n; return r; }
}

const sb = new BB(inflate(chunks[0]));
const defs = []; const nd = sb.vu();
const KIND = ['ENUM', 'STRUCT', 'MESSAGE'];
const BUILTIN = { '-1': 'bool', '-2': 'byte', '-3': 'int', '-4': 'uint', '-5': 'float', '-6': 'string', '-7': 'int64', '-8': 'uint64' };
for (let k = 0; k < nd; k++) {
  const name = sb.str(), kind = KIND[sb.byte()], nf = sb.vu(), fields = [];
  for (let j = 0; j < nf; j++) { const fname = sb.str(), t = sb.vi(), isArray = !!sb.byte(), value = sb.vu(); fields.push({ name: fname, t, isArray, value }); }
  defs.push({ name, kind, fields });
}
const byName = {}; defs.forEach(x => byName[x.name] = x);

function readType(bb, t, isArray) {
  if (isArray) {
    if (t === -2) return Buffer.from(bb.bytes()).toString('base64');
    const n = bb.vu(), a = new Array(n); for (let i = 0; i < n; i++) a[i] = readType(bb, t, false); return a;
  }
  switch (t) {
    case -1: return !!bb.byte(); case -2: return bb.byte(); case -3: return bb.vi(); case -4: return bb.vu();
    case -5: return bb.vf(); case -6: return bb.str(); case -7: return bb.vi64(); case -8: return bb.vu64().toString();
  }
  const def = defs[t];
  if (def.kind === 'ENUM') { const v = bb.vu(); const f = def.fields.find(f => f.value === v); return f ? f.name : v; }
  const out = {};
  if (def.kind === 'STRUCT') { for (const f of def.fields) out[f.name] = readType(bb, f.t, f.isArray); return out; }
  for (;;) {
    const v = bb.vu(); if (v === 0) return out;
    const f = def.fields.find(f => f.value === v); if (!f) throw new Error('bad field ' + v + ' in ' + def.name);
    out[f.name] = readType(bb, f.t, f.isArray);
  }
}
const mb = new BB(inflate(chunks[1]));
const msg = readType(mb, defs.indexOf(byName.Message), false);
fs.writeFileSync(process.argv[3], JSON.stringify(msg));

console.log('nodes', (msg.nodeChanges || []).length, 'blobs', (msg.blobs || []).length);
