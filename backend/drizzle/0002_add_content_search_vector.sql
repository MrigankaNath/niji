ALTER TABLE "content_items"
  ADD COLUMN "search_vector" tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce("title", '')), 'A') ||
    setweight(to_tsvector('english', coalesce("summary", '')), 'B')
  ) STORED;
--> statement-breakpoint
CREATE INDEX "content_items_search_idx"
  ON "content_items" USING gin ("search_vector");
