const http = require("http");
http.createServer((req, res) => {
  if (req.url.startsWith("/.well-known") || req.url.startsWith("/register")) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end('{"error":"not_found"}');
  }
  const p = http.request({
    hostname: "179.237.102.20",
    port: 28048,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: "179.237.102.20:28048",
      authorization: "Bearer UaP455yY_zfXAE8Vjndp27HwtlNevheR6hfxCkdSk9f-Fcf02wuexfbeSFspLpzr"
    }
  }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  p.on("error", (e) => { res.writeHead(502); res.end(e.message); });
  req.pipe(p);
}).listen(process.env.PORT || 3000);
