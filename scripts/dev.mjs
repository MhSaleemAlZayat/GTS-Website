import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const PORT = Number(process.env.PORT || 3000);
const PREMIUM_PORT = 3001;
const LUXURY_PORT = 3002;

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

function startNextApp(folderName, port, basePath) {
  const cwd = path.join(ROOT, folderName);
  const child = spawn(npmCmd, ["run", "dev", "--", "-p", String(port)], {
    cwd,
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
    stdio: "inherit",
    shell: isWin,
  });

  child.on("exit", (code) => {
    if (code !== null && code !== 0) {
      console.error(`[${folderName}] exited with code ${code}`);
    }
  });

  return child;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
};

function proxyHttp(req, res, targetPort) {
  const proxyReq = http.request(
    {
      hostname: "127.0.0.1",
      port: targetPort,
      path: req.url,
      method: req.method,
      headers: {
        ...req.headers,
        host: `127.0.0.1:${targetPort}`,
      },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
      proxyRes.pipe(res);
    }
  );

  proxyReq.on("error", () => {
    res.writeHead(503, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!DOCTYPE html>
<html><head><meta http-equiv="refresh" content="2"><title>Starting...</title></head>
<body style="font-family:system-ui,sans-serif;padding:3rem;background:#F7F5F0;color:#25272A;text-align:center;">
  <h2>Starting Next.js project on port ${targetPort}...</h2>
  <p>This page will refresh automatically in 2 seconds.</p>
</body></html>`);
  });

  req.pipe(proxyReq);
}

function proxyUpgrade(req, socket, head, targetPort) {
  const upstream = net.connect(targetPort, "127.0.0.1", () => {
    const rawHeaders = Object.entries(req.headers)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
      .join("\r\n");
    upstream.write(`${req.method} ${req.url} HTTP/${req.httpVersion}\r\n${rawHeaders}\r\n\r\n`);
    if (head && head.length > 0) upstream.write(head);
    upstream.pipe(socket);
    socket.pipe(upstream);
  });

  upstream.on("error", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
}

function tryServePublicImage(urlPath, res) {
  const match = urlPath.match(/^\/(Premium-Architectural|Luxury-Editorial)\/images\/([^/?#]+)$/);
  if (!match) return false;
  const [, project, file] = match;
  const safeName = path.basename(file);
  const imgPath = path.join(ROOT, project, "public", "images", safeName);
  if (!fs.existsSync(imgPath)) return false;

  const ext = path.extname(safeName).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(imgPath).pipe(res);
  return true;
}

console.log("\nStarting GTS Website Showcase...\n");
const premiumProc = startNextApp("Premium-Architectural", PREMIUM_PORT, "/Premium-Architectural");
const luxuryProc = startNextApp("Luxury-Editorial", LUXURY_PORT, "/Luxury-Editorial");

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/" || urlPath === "/index.html") {
    const html = fs.readFileSync(path.join(ROOT, "index.html"));
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
    return;
  }

  // Serve preview images immediately even while Next.js dev servers warm up
  if (tryServePublicImage(urlPath, res)) {
    return;
  }

  if (urlPath.startsWith("/Premium-Architectural")) {
    proxyHttp(req, res, PREMIUM_PORT);
    return;
  }

  if (urlPath.startsWith("/Luxury-Editorial")) {
    proxyHttp(req, res, LUXURY_PORT);
    return;
  }

  res.writeHead(302, { Location: "/" });
  res.end();
});

server.on("upgrade", (req, socket, head) => {
  const urlPath = (req.url || "/").split("?")[0];
  if (urlPath.startsWith("/Premium-Architectural")) {
    proxyUpgrade(req, socket, head, PREMIUM_PORT);
  } else if (urlPath.startsWith("/Luxury-Editorial")) {
    proxyUpgrade(req, socket, head, LUXURY_PORT);
  } else {
    socket.destroy();
  }
});

server.listen(PORT, () => {
  console.log(`\n  GTS Landing Page:       http://localhost:${PORT}/`);
  console.log(`  Premium-Architectural:  http://localhost:${PORT}/Premium-Architectural/en/`);
  console.log(`  Luxury-Editorial:       http://localhost:${PORT}/Luxury-Editorial/en/\n`);
});

function shutdown() {
  server.close();
  premiumProc.kill();
  luxuryProc.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
