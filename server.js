const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

  let filePath = "";

  if (req.url === "/" || req.url === "/index.html") {
    filePath = path.join(__dirname, "public", "index.html");
  } 
  else if (req.url === "/about" || req.url === "/about.html") {
    filePath = path.join(__dirname, "public", "about.html");
  } 
  else if (req.url === "/contact" || req.url === "/contact.html") {
    filePath = path.join(__dirname, "public", "contact.html");
  }
  else if (req.url.endsWith(".css")) {
    filePath = path.join(__dirname, "public", req.url);
  }
  else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Page Not Found</h1>");
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end("Server Error");
    } else {
      let ext = path.extname(filePath);
      let type = "text/html";

      if (ext === ".css") type = "text/css";

      res.writeHead(200, { "Content-Type": type });
      res.end(content);
    }
  });
});

server.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
