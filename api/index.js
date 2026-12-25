import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let items = [
  { id: 1, title: "วาดภาพส่งครูศิลปะ", done: false },
  { id: 2, title: "อ่านบทความประวัติศาสตร์", done: false },
  { id: 3, title: "อัดคลิปอ่านภาษาอังกฤษ", done: false }
];
let nextId = 4;

app.get("/api/items", (req, res) => res.json(items));

app.post("/api/items", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (title === "") return res.status(400).json({ error: "กรุณากรอกชื่อการบ้าน" });

  const item = { id: nextId++, title, done: false };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
  const item = items.find((entry) => entry.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "ไม่พบรายการ" });

  if (req.body?.title !== undefined) {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    if (title === "") return res.status(400).json({ error: "กรุณากรอกชื่อการบ้าน" });
    item.title = title;
  }
  if (typeof req.body?.done === "boolean") item.done = req.body.done;

  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const index = items.findIndex((entry) => entry.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "ไม่พบรายการ" });

  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
