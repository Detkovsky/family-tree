// Сборка на Vercel: расшифровывает site.bin в public/ ключом SITE_KEY
import{mkdirSync,writeFileSync}from'node:fs';import{createDecipheriv,createHash}from'node:crypto';import{gunzipSync}from'node:zlib';import{dirname}from'node:path';
const r=await fetch(process.env.BUNDLE_URL||process.argv[2]);if(!r.ok)throw new Error('bundle '+r.status);const b=Buffer.from(await r.arrayBuffer());
if(createHash('sha256').update(b).digest('hex')!==process.argv[3])throw new Error('hash');
const d=createDecipheriv('aes-256-gcm',Buffer.from(process.env.SITE_KEY,'hex'),b.subarray(0,12));d.setAuthTag(b.subarray(12,28));
const o=JSON.parse(gunzipSync(Buffer.concat([d.update(b.subarray(28)),d.final()])));for(const[p,v]of Object.entries(o)){if(!/^public\/[\w./-]+$/.test(p)||p.includes('..'))throw new Error(p);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,Buffer.from(v,'base64'))}console.log('ok',Object.keys(o).length);
