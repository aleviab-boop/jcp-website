CREATE TABLE `newsletter_scheduled_sends` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignId` int NOT NULL,
	`scheduledFor` timestamp NOT NULL,
	`status` enum('pending','fired','cancelled') NOT NULL DEFAULT 'pending',
	`firedAt` timestamp,
	`cancelledAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `newsletter_scheduled_sends_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `newsletter_send_log` ADD `trackingToken` varchar(128);--> statement-breakpoint
ALTER TABLE `newsletter_send_log` ADD `openCount` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `newsletter_send_log` ADD `firstOpenedAt` timestamp;--> statement-breakpoint
ALTER TABLE `newsletter_send_log` ADD `lastOpenedAt` timestamp;