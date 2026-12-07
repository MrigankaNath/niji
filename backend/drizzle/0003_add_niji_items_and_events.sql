CREATE TYPE "public"."item_state" AS ENUM('unread', 'exploring', 'read_later', 'read');--> statement-breakpoint
CREATE TABLE "niji_item_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"niji_item_id" uuid NOT NULL,
	"from_state" "item_state",
	"to_state" "item_state" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "niji_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"niji_id" uuid NOT NULL,
	"content_item_id" uuid NOT NULL,
	"state" "item_state" DEFAULT 'unread' NOT NULL,
	"state_updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"is_hidden" boolean DEFAULT false NOT NULL,
	"relevance_score" real,
	"added_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "niji_items_niji_content_unique" UNIQUE("niji_id","content_item_id")
);
--> statement-breakpoint
ALTER TABLE "niji_item_events" ADD CONSTRAINT "niji_item_events_niji_item_id_niji_items_id_fk" FOREIGN KEY ("niji_item_id") REFERENCES "public"."niji_items"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "niji_items" ADD CONSTRAINT "niji_items_niji_id_nijis_id_fk" FOREIGN KEY ("niji_id") REFERENCES "public"."nijis"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "niji_items" ADD CONSTRAINT "niji_items_content_item_id_content_items_id_fk" FOREIGN KEY ("content_item_id") REFERENCES "public"."content_items"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "niji_item_events_item_created_idx" ON "niji_item_events" USING btree ("niji_item_id","created_at");--> statement-breakpoint
CREATE INDEX "niji_items_niji_state_idx" ON "niji_items" USING btree ("niji_id","state");