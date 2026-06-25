import http from "node:http";
import { createPaymentClient } from "./payments.js";

const payments = createPaymentClient();

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/checkout") {
    try {
      const charge = await payments.charge({ amount: 4200, currency: "usd", source: "tok_demo" });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, charge }));
    } catch (err) {
      res.writeHead(500, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: String(err.message || err) }));
    }
    return;
  }
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ ok: false, error: "not found" }));
});

server.listen(3000, () => console.log("demo-shop listening on http://localhost:3000"));
