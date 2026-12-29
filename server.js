const http=require('http'),fs=require('fs'),path=require('path');
const roots=['public','public2'].map(x=>path.resolve(__dirname,x));
const mime={'.html':'text/html; charset=utf-8','.png':'image/png','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
http.createServer(async(req,res)=>{let url;try{url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);return res.end()};
for(const root of roots){const p=path.resolve(root,'.'+(url==='/'?'/index.html':url));if(!p.startsWith(root+path.sep)){res.writeHead(403);return res.end()};let s;try{s=await fs.promises.stat(p)}catch{continue}if(!s.isFile())continue;res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Content-Length':s.size,'Cache-Control':'no-cache'});if(req.method==='HEAD')return res.end();return fs.createReadStream(p).pipe(res)}res.writeHead(404);res.end('Not found')}).listen(process.env.PORT||3000,'0.0.0.0');
