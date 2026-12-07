import {
  pgTable,
  pgEnum,
  uuid,
  boolean,
  real,
  timestamp,
  unique,
  index,
} from "drizzle-orm/pg-core";
import { nijis } from "./nijis.js";
import { contentItems } from "./content.js";

export const itemState = pgEnum("item_state", [
  "unread",
  "exploring",
  "read_later",
  "read",
]);

export const nijiItems = pgTable(
  "niji_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nijiId: uuid("niji_id")
      .notNull()
      .references(() => nijis.id, { onDelete: "cascade" }),
    contentItemId: uuid("content_item_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "restrict" }),
    state: itemState("state").notNull().default("unread"),
    stateUpdatedAt: timestamp("state_updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    isHidden: boolean("is_hidden").notNull().default(false),
    relevanceScore: real("relevance_score"),
    addedAt: timestamp("added_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    unique("niji_items_niji_content_unique").on(
      table.nijiId,
      table.contentItemId,
    ),
    index("niji_items_niji_state_idx").on(table.nijiId, table.state),
  ],
);

export const nijiItemEvents = pgTable(
  "niji_item_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nijiItemId: uuid("niji_item_id")
      .notNull()
      .references(() => nijiItems.id, { onDelete: "cascade" }),
    fromState: itemState("from_state"),
    toState: itemState("to_state").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("niji_item_events_item_created_idx").on(
      table.nijiItemId,
      table.createdAt,
    ),
  ],
);
