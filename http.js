const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const log = `${Date.now()} Req recieved\n`;
  fs.appendFile("log.txt", log, (err, data) => console.log(data))
  switch (req.url) {
    case "/":
      res.writeHead(200, { "content-type": "text/plain" });
      res.write("Home Page");
      res.end();
      break;
    case "/login":
      res.writeHead(200, { "content-type": "text/html" });
      res.write("<h1>Login</h1>");
  }
});

server.listen(5000, () => console.log("Server is running!"));
