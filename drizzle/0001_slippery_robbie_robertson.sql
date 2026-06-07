CREATE TABLE `chart_data_cache` (
	`id` int AUTO_INCREMENT NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`timeframe` varchar(20) NOT NULL,
	`timestamp` int NOT NULL,
	`open` decimal(12,2) NOT NULL,
	`high` decimal(12,2) NOT NULL,
	`low` decimal(12,2) NOT NULL,
	`close` decimal(12,2) NOT NULL,
	`volume` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `chart_data_cache_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `market_data` (
	`id` int AUTO_INCREMENT NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`name` varchar(100) NOT NULL,
	`currentPrice` decimal(12,2) NOT NULL,
	`previousClose` decimal(12,2) NOT NULL,
	`dayHigh` decimal(12,2) NOT NULL,
	`dayLow` decimal(12,2) NOT NULL,
	`fiftyTwoWeekHigh` decimal(12,2) NOT NULL,
	`fiftyTwoWeekLow` decimal(12,2) NOT NULL,
	`volume` int NOT NULL,
	`marketCap` varchar(50),
	`pe` decimal(8,2),
	`pb` decimal(8,2),
	`dividend` decimal(8,2),
	`sector` varchar(100),
	`marketBreadth` json,
	`vix` decimal(8,2),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `market_data_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `news_alerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`category` enum('market_news','earnings','economic_event','rbi_event','fed_event','high_impact') NOT NULL,
	`symbol` varchar(50),
	`importance` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`source` varchar(100),
	`publishedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `news_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `options_data` (
	`id` int AUTO_INCREMENT NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`expiryDate` varchar(20) NOT NULL,
	`strikePrice` decimal(10,2) NOT NULL,
	`callOI` int NOT NULL,
	`putOI` int NOT NULL,
	`callVolume` int NOT NULL,
	`putVolume` int NOT NULL,
	`callIV` decimal(8,2) NOT NULL,
	`putIV` decimal(8,2) NOT NULL,
	`callPrice` decimal(10,2) NOT NULL,
	`putPrice` decimal(10,2) NOT NULL,
	`maxPain` decimal(10,2),
	`pcr` decimal(8,4),
	`gammaExposure` decimal(12,2),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `options_data_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `portfolio_summary` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalCapital` decimal(15,2) NOT NULL,
	`currentValue` decimal(15,2) NOT NULL,
	`totalProfitLoss` decimal(15,2) NOT NULL,
	`totalProfitLossPercent` decimal(8,2) NOT NULL,
	`winRate` decimal(8,2) NOT NULL,
	`totalTrades` int NOT NULL,
	`winningTrades` int NOT NULL,
	`losingTrades` int NOT NULL,
	`averageWin` decimal(12,2) NOT NULL,
	`averageLoss` decimal(12,2) NOT NULL,
	`maxDrawdown` decimal(8,2) NOT NULL,
	`monthlyReturn` decimal(8,2) NOT NULL,
	`sharpeRatio` decimal(8,2),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolio_summary_id` PRIMARY KEY(`id`),
	CONSTRAINT `portfolio_summary_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `portfolio_trades` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`quantity` int NOT NULL,
	`entryPrice` decimal(12,2) NOT NULL,
	`exitPrice` decimal(12,2),
	`entryDate` timestamp NOT NULL,
	`exitDate` timestamp,
	`profitLoss` decimal(12,2),
	`profitLossPercent` decimal(8,2),
	`tradeType` enum('long','short') NOT NULL,
	`status` enum('open','closed') NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolio_trades_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `smart_money_data` (
	`id` int AUTO_INCREMENT NOT NULL,
	`date` varchar(20) NOT NULL,
	`fiiNetBuySell` decimal(15,2) NOT NULL,
	`diiNetBuySell` decimal(15,2) NOT NULL,
	`fiiCashBuySell` decimal(15,2) NOT NULL,
	`fiiFutureBuySell` decimal(15,2) NOT NULL,
	`fiiOptionsBuySell` decimal(15,2) NOT NULL,
	`diiCashBuySell` decimal(15,2) NOT NULL,
	`diiFutureBuySell` decimal(15,2) NOT NULL,
	`diiOptionsBuySell` decimal(15,2) NOT NULL,
	`blockDeals` json,
	`marketParticipationScore` decimal(8,2),
	`sentiment` enum('bullish','bearish','neutral') NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `smart_money_data_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `technical_patterns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`category` enum('ict','wyckoff','elliott_wave','candlestick') NOT NULL,
	`description` text NOT NULL,
	`imageUrl` varchar(500),
	`bullishBearish` enum('bullish','bearish','neutral') NOT NULL,
	`reliability` int NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `technical_patterns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `trade_ideas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`entryPrice` decimal(12,2) NOT NULL,
	`stopLoss` decimal(12,2) NOT NULL,
	`target1` decimal(12,2) NOT NULL,
	`target2` decimal(12,2),
	`target3` decimal(12,2),
	`riskRewardRatio` decimal(8,2) NOT NULL,
	`confidenceScore` int NOT NULL,
	`tradeType` enum('long','short') NOT NULL,
	`analysisType` enum('technical','fundamental','ict','wyckoff','elliott_wave') NOT NULL,
	`status` enum('active','completed','cancelled') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `trade_ideas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `watchlist` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`symbol` varchar(50) NOT NULL,
	`name` varchar(100) NOT NULL,
	`addedAt` timestamp NOT NULL DEFAULT (now()),
	`notes` text,
	CONSTRAINT `watchlist_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `symbol_timeframe_idx` ON `chart_data_cache` (`symbol`,`timeframe`);--> statement-breakpoint
CREATE INDEX `symbol_idx` ON `market_data` (`symbol`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `news_alerts` (`category`);--> statement-breakpoint
CREATE INDEX `published_at_idx` ON `news_alerts` (`publishedAt`);--> statement-breakpoint
CREATE INDEX `symbol_expiry_idx` ON `options_data` (`symbol`,`expiryDate`);--> statement-breakpoint
CREATE INDEX `user_idx` ON `portfolio_summary` (`userId`);--> statement-breakpoint
CREATE INDEX `user_symbol_idx` ON `portfolio_trades` (`userId`,`symbol`);--> statement-breakpoint
CREATE INDEX `user_status_idx` ON `portfolio_trades` (`userId`,`status`);--> statement-breakpoint
CREATE INDEX `date_idx` ON `smart_money_data` (`date`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `technical_patterns` (`category`);--> statement-breakpoint
CREATE INDEX `user_symbol_idx` ON `trade_ideas` (`userId`,`symbol`);--> statement-breakpoint
CREATE INDEX `user_symbol_idx` ON `watchlist` (`userId`,`symbol`);