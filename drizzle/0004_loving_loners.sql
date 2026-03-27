CREATE TABLE `newsletter_platform_highlights` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`subtitle` varchar(255),
	`description` text NOT NULL,
	`imageUrl` text,
	`ctaText` varchar(128) DEFAULT 'Learn More',
	`ctaUrl` varchar(2048),
	`featureKey` varchar(128) NOT NULL,
	`displayOrder` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`usedCount` int NOT NULL DEFAULT 0,
	`lastUsedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `newsletter_platform_highlights_id` PRIMARY KEY(`id`),
	CONSTRAINT `newsletter_platform_highlights_featureKey_unique` UNIQUE(`featureKey`)
);
