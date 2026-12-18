import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { route } from "./api/v1/router.mjs";
export function server() {
  return createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader(
      "Access-Control-Allow-Origin",
      process.env.WEB_ORIGIN || "http://localhost:3000",
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Authorization, Content-Type",
    );
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
    res.on("finish", () =>
      console.log(
        JSON.stringify({
          time: new Date(),
          method: req.method,
          status: res.statusCode,
        }),
      ),
    );
    try {
      if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
      }
      if (req.url === "/openapi.json")
        return res.end(
          readFileSync(new URL("../openapi.json", import.meta.url)),
        );
      if (req.url === "/health") return res.end('{"ok":true}');
      res.end(JSON.stringify(await route(req)));
    } catch (error) {
      res.statusCode = error.status || 500;
      res.end(
        JSON.stringify({
          error: error.status ? error.message : "Request failed",
        }),
      );
    }
  });
}
