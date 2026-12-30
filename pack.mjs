// Упаковка: public/ → site.bin (AES-256-GCM). Ключ не хранится в репозитории.
import{readFileSync,writeFileSync,readdirSync,statSync,existsSync}from'node:fs';import{randomBytes,createCipheriv}from'node:crypto';import{gzipSync}from'node:zlib';
const k=existsSync('.site-key')?readFileSync('.site-key','utf8').trim():(()=>{const x=randomBytes(32).toString('hex');writeFileSync('.site-key',x,{mode:0o600});return x})();
const o={},w=d=>readdirSync(d).forEach(f=>{const p=d+'/'+f;statSync(p).isDirectory()?w(p):o[p]=readFileSync(p).toString('base64')});w('public');
const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',Buffer.from(k,'hex'),iv),e=Buffer.concat([c.update(gzipSync(JSON.stringify(o))),c.final()]);writeFileSync('site.bin',Buffer.concat([iv,c.getAuthTag(),e]));console.log(Object.keys(o).length,'files',e.length);
