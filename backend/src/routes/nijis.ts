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
