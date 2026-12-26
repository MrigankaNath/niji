import { Router } from "express";
import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "../db.js";
import { nijis } from "../schema/nijis.js";

const DEV_USER_ID = "dev-user";

export const nijisRouter = Router();

nijisRouter.get("/", async (_req, res) => {
  const rows = await db
    .select()
    .from(nijis)
    .where(and(eq(nijis.userId, DEV_USER_ID), isNull(nijis.archivedAt)))
    .orderBy(desc(nijis.createdAt));

  res.json(rows);
});

nijisRouter.post("/", async (req, res) => {
  const { title, description } = req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "title is required" });
    return;
  }

  const [created] = await db
    .insert(nijis)
    .values({
      userId: DEV_USER_ID,
      title: title.trim(),
      description: typeof description === "string" ? description.trim() : "",
    })
    .returning();

  res.status(201).json(created);
});
