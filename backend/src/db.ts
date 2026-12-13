
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as authSchema from "./schema/auth.js";
import * as nijisSchema from "./schema/nijis.js";
import * as contentSchema from "./schema/content.js";
import * as nijiItemsSchema from "./schema/niji-items.js";
import * as nijiTermsSchema from "./schema/niji-terms.js";
import * as nijiNotesSchema from "./schema/niji-notes.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (err) => {
  console.error("Unexpected database error", err);
});

export const db = drizzle({
  client: pool,
  schema: {
    ...authSchema,
    ...nijisSchema,
    ...contentSchema,
    ...nijiItemsSchema,
    ...nijiTermsSchema,
    ...nijiNotesSchema,
  },
});
