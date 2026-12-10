ALTER TABLE "leaderboard" ALTER COLUMN "name" SET DATA TYPE varchar(12);--> statement-breakpoint
ALTER TABLE "leaderboard" ADD COLUMN "ip_hash" char(64) NOT NULL;--> statement-breakpoint
CREATE INDEX "leaderboard_ip_hash_created_at_index" ON "leaderboard" USING btree ("ip_hash","created_at");--> statement-breakpoint
CREATE INDEX "leaderboard_score_id_index" ON "leaderboard" USING btree ("score" DESC NULLS LAST,"id");