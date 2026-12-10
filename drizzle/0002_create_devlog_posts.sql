CREATE TABLE "devlog_posts" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "devlog_posts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"number" integer NOT NULL,
	"slug" varchar(120) NOT NULL,
	"title" varchar(160) NOT NULL,
	"published_on" date NOT NULL,
	"excerpt" text NOT NULL,
	"tags" text[] DEFAULT '{}' NOT NULL,
	"cover_image_url" text,
	"reading_minutes" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "devlog_posts_number_unique" UNIQUE("number"),
	CONSTRAINT "devlog_posts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "devlog_posts_published_on_number_index" ON "devlog_posts" USING btree ("published_on" DESC NULLS LAST,"number" DESC NULLS LAST);