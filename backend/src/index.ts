
import express, { type Request, type Response } from "express";
import cors from "cors";
import { pool } from "./db.js";
import { nijisRouter } from "./routes/nijis.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/nijis", nijisRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/health/db", async (req: Request, res: Response) => {
  const result = await pool.query("select now() as time");
  res.json({ status: "ok", time: result.rows[0].time });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
