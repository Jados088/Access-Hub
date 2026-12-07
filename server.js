
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const PUBLIC_DIR = __dirname;

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".png": "image/png",
    ".jpg": "image/jpeg"
};

const server = http.createServer((req, res) => {
    let requestedPath = decodeURIComponent(req.url.split("?")[0]);

    if (requestedPath === "/") {
        requestedPath = "/index.html";
    }

    const filePath = path.join(PUBLIC_DIR, requestedPath);

    if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            return res.end("File not found");
        }

        const contentType =
            mimeTypes[path.extname(filePath)] || "application/octet-stream";

        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`AccessHub Node.js server running on port ${PORT}`);
});
