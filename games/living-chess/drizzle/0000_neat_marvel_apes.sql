CREATE TABLE `chess_rooms` (
	`id` text PRIMARY KEY NOT NULL,
	`white` text NOT NULL,
	`black` text,
	`theme` text NOT NULL,
	`moves` text NOT NULL,
	`result` text NOT NULL,
	`rev` integer NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `expires_idx` ON `chess_rooms` (`expires`);