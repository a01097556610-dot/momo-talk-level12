// Starter lesson service. Use this file as MOMO_LIVE_SOURCE in the shared build.
import { createServer as httpServer } from 'node:http';
import { handleRequest } from './starter-quiz/lesson.mjs';

// The shared builder registers the anatomy API for other services.
// Preserve the existing API surface on the starter host.
function createServer(handler) {
  return httpServer((req, res) => {
    if (req.url.split('?')[0] === '/api/anatomy-token') {
      res.writeHead(404, {'Content-Type':'application/json', 'Cache-Control':'no-store'});
      return res.end(JSON.stringify({error:'Not found'}));
    }
    return handler(req, res);
  });
}

const app = createServer(async (req,res)=>{
  return handleRequest(req,res);
});
app.listen(Number(process.env.PORT || 3000), '0.0.0.0');
