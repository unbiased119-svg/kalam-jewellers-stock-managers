import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const dataDir=path.join(__dirname,'data');
const dataFile=path.join(dataDir,'kalam-stock.json');
fs.mkdirSync(dataDir,{recursive:true});
if(!fs.existsSync(dataFile))fs.writeFileSync(dataFile,JSON.stringify({products:[]},null,2));
const server=http.createServer((req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Access-Control-Allow-Methods','GET,PUT,OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
  if(req.url==='/api/health'&&req.method==='GET'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true}));}
  if(req.url==='/api/stock'&&req.method==='GET'){try{const data=fs.readFileSync(dataFile,'utf8');res.writeHead(200,{'Content-Type':'application/json'});return res.end(data);}catch{res.writeHead(500);return res.end('Unable to read local stock data.');}}
  if(req.url==='/api/stock'&&req.method==='PUT'){
    let body='';req.on('data',chunk=>{body+=chunk;if(body.length>80*1024*1024){res.writeHead(413);res.end('Stock data is too large.');req.destroy();}});
    req.on('end',()=>{try{const data=JSON.parse(body);if(!data||!Array.isArray(data.products))throw new Error('Invalid stock data');const codes=new Set();for(const p of data.products){const code=String(p.code||'').trim().toLowerCase();if(!code||codes.has(code)||!String(p.name||'').trim()||!Number.isFinite(Number(p.weight))||Number(p.weight)<0)throw new Error('Invalid or duplicate product data');codes.add(code);}const tmp=dataFile+'.tmp';fs.writeFileSync(tmp,JSON.stringify(data,null,2));fs.renameSync(tmp,dataFile);res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,count:data.products.length}));}catch(e){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message||'Invalid data'}));}});return;
  }
  res.writeHead(404);res.end('Not found');
});
const port=Number(process.env.API_PORT||3001);server.listen(port,'0.0.0.0',()=>console.log(`KALAM local stock API running on port ${port}`));
