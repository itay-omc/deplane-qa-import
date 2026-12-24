// QA sample for the dashboard's Import from another platform. It runs the
// same on Heroku and on Deplane. The page shows one plain config var and
// whether a database and a Redis are attached: names only, never a value of
// DATABASE_URL or REDIS_URL.
const http = require("http");

const port = Number(process.env.PORT || 8080);

http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("ok\n");
    return;
  }
  res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
  res.end("qa import sample\n" +
    "greeting: " + (process.env.QA_GREETING || "none") + "\n" +
    "database: " + (process.env.DATABASE_URL ? "attached" : "missing") + "\n" +
    "redis: " + (process.env.REDIS_URL ? "attached" : "missing") + "\n");
}).listen(port, () => console.log("listening on " + port));
