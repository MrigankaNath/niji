import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  unique,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { nijis } from "./nijis.js";

export const termKind = pgEnum("term_kind", ["include", "exclude"]);

export const nijiTerms = pgTable(
  "niji_terms",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nijiId: uuid("niji_id")
      .notNull()
      .references(() => nijis.id, { onDelete: "cascade" }),
    term: text("term").notNull(),
    kind: termKind("kind").notNull(),
    weight: integer("weight").notNull().default(1),
  },
  (table) => [
    unique("niji_terms_niji_term_kind_unique").on(
      table.nijiId,
      table.term,
      table.kind,
    ),
    check("niji_terms_weight_positive", sql`${table.weight} > 0`),
  ],
);
