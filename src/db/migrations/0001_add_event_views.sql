-- Create event_views table for tracking event views
CREATE TABLE `event_views` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`event_id` integer NOT NULL,
	`view_date` text NOT NULL,
	`views` integer DEFAULT 1 NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `event_view_date_idx` ON `event_views` (`event_id`,`view_date`);--> statement-breakpoint
CREATE UNIQUE INDEX `uniq_event_date` ON `event_views` (`event_id`,`view_date`);
