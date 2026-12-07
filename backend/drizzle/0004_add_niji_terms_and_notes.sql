CREATE TYPE "public"."term_kind" AS ENUM('include', 'exclude');--> statement-breakpoint
CREATE TABLE "niji_item_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"niji_item_id" uuid NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "niji_terms" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"niji_id" uuid NOT NULL,
	"term" text NOT NULL,
	"kind" "term_kind" NOT NULL,
	"weight" integer DEFAULT 1 NOT NULL,
	CONSTRAINT "niji_terms_niji_term_kind_unique" UNIQUE("niji_id","term","kind"),
	CONSTRAINT "niji_terms_weight_positive" CHECK ("niji_terms"."weight" > 0)
);
--> statement-breakpoint
ALTER TABLE "niji_item_notes" ADD CONSTRAINT "niji_item_notes_niji_item_id_niji_items_id_fk" FOREIGN KEY ("niji_item_id") REFERENCES "public"."niji_items"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "niji_terms" ADD CONSTRAINT "niji_terms_niji_id_nijis_id_fk" FOREIGN KEY ("niji_id") REFERENCES "public"."nijis"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "niji_item_notes_item_idx" ON "niji_item_notes" USING btree ("niji_item_id");