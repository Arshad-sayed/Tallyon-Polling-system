ALTER TABLE "votes" ADD COLUMN "participant_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "votes" ADD CONSTRAINT "votes_participant_id_participants_id_fk" FOREIGN KEY ("participant_id") REFERENCES "public"."participants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "votes_poll_participant_unique" ON "votes" USING btree ("poll_id","participant_id");--> statement-breakpoint
ALTER TABLE "votes" DROP COLUMN "participant_name";