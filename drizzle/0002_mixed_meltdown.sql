PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_tag` (
	`id` text PRIMARY KEY NOT NULL,
	`label` text NOT NULL,
	CONSTRAINT "tag_id_enum_check" CHECK("__new_tag"."id" in ('misc','osint','web','crypto','forensics','stego','reverse-engineering','pwn'))
);
--> statement-breakpoint
INSERT INTO `__new_tag`("id", "label") SELECT "id", "label" FROM `tag`;--> statement-breakpoint
DROP TABLE `tag`;--> statement-breakpoint
ALTER TABLE `__new_tag` RENAME TO `tag`;--> statement-breakpoint
PRAGMA foreign_keys=ON;