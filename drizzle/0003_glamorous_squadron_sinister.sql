PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_problem` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`flag` text NOT NULL,
	`points` integer NOT NULL,
	`writeup_url` text,
	`author_id` integer NOT NULL,
	`tag_id` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	FOREIGN KEY (`author_id`) REFERENCES `author`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`tag_id`) REFERENCES `tag`(`id`) ON UPDATE no action ON DELETE restrict
);
--> statement-breakpoint
INSERT INTO `__new_problem`("id", "title", "content", "flag", "points", "writeup_url", "author_id", "tag_id", "created_at", "updated_at") SELECT "id", "title", "content", "flag", "points", "writeup_url", "author_id", "tag_id", "created_at", "updated_at" FROM `problem`;--> statement-breakpoint
DROP TABLE `problem`;--> statement-breakpoint
ALTER TABLE `__new_problem` RENAME TO `problem`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `idx_problems_tag` ON `problem` (`tag_id`);--> statement-breakpoint
CREATE INDEX `idx_problems_author` ON `problem` (`author_id`);