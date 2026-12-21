ALTER TABLE `automation_jobs` MODIFY COLUMN `jobType` enum('daily_refresh','scrape_source','process_images','generate_content','publish_changes') NOT NULL DEFAULT 'generate_content';--> statement-breakpoint
ALTER TABLE `automation_jobs` ADD `actor` varchar(50) DEFAULT 'system' NOT NULL;--> statement-breakpoint
ALTER TABLE `automation_jobs` ADD `actionType` varchar(100) DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `automation_jobs` ADD `details` json;