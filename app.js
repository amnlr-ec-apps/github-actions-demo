const http = require("node:http");

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, {
      "Content-Type": "text/plain"
    });

    res.end("Hello from GitHub Actions!");
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;

  createServer().listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = { createServer };
