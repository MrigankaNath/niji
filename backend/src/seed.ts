
import { db, pool } from "./db.js";
import { user } from "./schema/auth.js";

const inserted = await db
  .insert(user)
  .values({
    id: "dev-user",
    name: "Dev User",
    email: "dev@niji.local",
  })
  .onConflictDoNothing()
  .returning({ id: user.id });

console.log(
  inserted.length > 0 ? `Seeded user: ${inserted[0].id}` : "Dev user already exists",
);

await pool.end();
