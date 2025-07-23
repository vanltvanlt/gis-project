const { createServer } = require("https");
const { parse } = require("url");
const next = require("next");
const fs = require("fs");

const port = 3000;
const hostname = "10.1.25.25";
const dev = true;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpsOptions = {
    key: fs.readFileSync("./10.1.25.25-key.pem"),
    cert: fs.readFileSync("./10.1.25.25.pem"),
  };

  createServer(httpsOptions, (req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, () => {
    console.log(`✅ HTTPS server chạy tại: https://${hostname}:${port}`);
  });
});
