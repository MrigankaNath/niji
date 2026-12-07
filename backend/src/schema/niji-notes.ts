import { pgTable, uuid, text, timestamp, index } from "drizzle-orm/pg-core";
import { nijiItems } from "./niji-items.js";

export const nijiItemNotes = pgTable(
  "niji_item_notes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nijiItemId: uuid("niji_item_id")
      .notNull()
      .references(() => nijiItems.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("niji_item_notes_item_idx").on(table.nijiItemId)],
);
