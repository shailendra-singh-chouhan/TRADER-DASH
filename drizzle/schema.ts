import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
  index,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Market data table - stores live and historical market indices data
 */
export const marketData = mysqlTable(
  "market_data",
  {
    id: int("id").autoincrement().primaryKey(),
    symbol: varchar("symbol", { length: 50 }).notNull(), // NIFTY50, BANKNIFTY, SENSEX, etc.
    name: varchar("name", { length: 100 }).notNull(),
    currentPrice: decimal("currentPrice", { precision: 12, scale: 2 }).notNull(),
    previousClose: decimal("previousClose", { precision: 12, scale: 2 }).notNull(),
    dayHigh: decimal("dayHigh", { precision: 12, scale: 2 }).notNull(),
    dayLow: decimal("dayLow", { precision: 12, scale: 2 }).notNull(),
    fiftyTwoWeekHigh: decimal("fiftyTwoWeekHigh", { precision: 12, scale: 2 }).notNull(),
    fiftyTwoWeekLow: decimal("fiftyTwoWeekLow", { precision: 12, scale: 2 }).notNull(),
    volume: int("volume").notNull(),
    marketCap: varchar("marketCap", { length: 50 }),
    pe: decimal("pe", { precision: 8, scale: 2 }),
    pb: decimal("pb", { precision: 8, scale: 2 }),
    dividend: decimal("dividend", { precision: 8, scale: 2 }),
    sector: varchar("sector", { length: 100 }),
    marketBreadth: json("marketBreadth"), // { advances, declines, unchanged }
    vix: decimal("vix", { precision: 8, scale: 2 }),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    symbolIdx: index("symbol_idx").on(table.symbol),
  })
);

export type MarketData = typeof marketData.$inferSelect;
export type InsertMarketData = typeof marketData.$inferInsert;

/**
 * Watchlist table - user's custom watchlist of stocks
 */
export const watchlist = mysqlTable(
  "watchlist",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    symbol: varchar("symbol", { length: 50 }).notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    addedAt: timestamp("addedAt").defaultNow().notNull(),
    notes: text("notes"),
  },
  (table) => ({
    userSymbolIdx: index("user_symbol_idx").on(table.userId, table.symbol),
  })
);

export type Watchlist = typeof watchlist.$inferSelect;
export type InsertWatchlist = typeof watchlist.$inferInsert;

/**
 * Options data table - stores options analytics data
 */
export const optionsData = mysqlTable(
  "options_data",
  {
    id: int("id").autoincrement().primaryKey(),
    symbol: varchar("symbol", { length: 50 }).notNull(), // NIFTY50, BANKNIFTY
    expiryDate: varchar("expiryDate", { length: 20 }).notNull(), // YYYY-MM-DD
    strikePrice: decimal("strikePrice", { precision: 10, scale: 2 }).notNull(),
    callOI: int("callOI").notNull(),
    putOI: int("putOI").notNull(),
    callVolume: int("callVolume").notNull(),
    putVolume: int("putVolume").notNull(),
    callIV: decimal("callIV", { precision: 8, scale: 2 }).notNull(),
    putIV: decimal("putIV", { precision: 8, scale: 2 }).notNull(),
    callPrice: decimal("callPrice", { precision: 10, scale: 2 }).notNull(),
    putPrice: decimal("putPrice", { precision: 10, scale: 2 }).notNull(),
    maxPain: decimal("maxPain", { precision: 10, scale: 2 }),
    pcr: decimal("pcr", { precision: 8, scale: 4 }), // Put-Call Ratio
    gammaExposure: decimal("gammaExposure", { precision: 12, scale: 2 }),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    symbolExpiryIdx: index("symbol_expiry_idx").on(table.symbol, table.expiryDate),
  })
);

export type OptionsData = typeof optionsData.$inferSelect;
export type InsertOptionsData = typeof optionsData.$inferInsert;

/**
 * Smart money data table - FII/DII activity and institutional flows
 */
export const smartMoneyData = mysqlTable(
  "smart_money_data",
  {
    id: int("id").autoincrement().primaryKey(),
    date: varchar("date", { length: 20 }).notNull(), // YYYY-MM-DD
    fiiNetBuySell: decimal("fiiNetBuySell", { precision: 15, scale: 2 }).notNull(),
    diiNetBuySell: decimal("diiNetBuySell", { precision: 15, scale: 2 }).notNull(),
    fiiCashBuySell: decimal("fiiCashBuySell", { precision: 15, scale: 2 }).notNull(),
    fiiFutureBuySell: decimal("fiiFutureBuySell", { precision: 15, scale: 2 }).notNull(),
    fiiOptionsBuySell: decimal("fiiOptionsBuySell", { precision: 15, scale: 2 }).notNull(),
    diiCashBuySell: decimal("diiCashBuySell", { precision: 15, scale: 2 }).notNull(),
    diiFutureBuySell: decimal("diiFutureBuySell", { precision: 15, scale: 2 }).notNull(),
    diiOptionsBuySell: decimal("diiOptionsBuySell", { precision: 15, scale: 2 }).notNull(),
    blockDeals: json("blockDeals"), // Array of block deal objects
    marketParticipationScore: decimal("marketParticipationScore", { precision: 8, scale: 2 }),
    sentiment: mysqlEnum("sentiment", ["bullish", "bearish", "neutral"]).notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    dateIdx: index("date_idx").on(table.date),
  })
);

export type SmartMoneyData = typeof smartMoneyData.$inferSelect;
export type InsertSmartMoneyData = typeof smartMoneyData.$inferInsert;

/**
 * News and alerts table
 */
export const newsAlerts = mysqlTable(
  "news_alerts",
  {
    id: int("id").autoincrement().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content").notNull(),
    category: mysqlEnum("category", [
      "market_news",
      "earnings",
      "economic_event",
      "rbi_event",
      "fed_event",
      "high_impact",
    ]).notNull(),
    symbol: varchar("symbol", { length: 50 }),
    importance: mysqlEnum("importance", ["low", "medium", "high", "critical"]).default("medium").notNull(),
    source: varchar("source", { length: 100 }),
    publishedAt: timestamp("publishedAt").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    categoryIdx: index("category_idx").on(table.category),
    publishedAtIdx: index("published_at_idx").on(table.publishedAt),
  })
);

export type NewsAlerts = typeof newsAlerts.$inferSelect;
export type InsertNewsAlerts = typeof newsAlerts.$inferInsert;

/**
 * Trade ideas table - stores trade setups and analysis
 */
export const tradeIdeas = mysqlTable(
  "trade_ideas",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    symbol: varchar("symbol", { length: 50 }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    entryPrice: decimal("entryPrice", { precision: 12, scale: 2 }).notNull(),
    stopLoss: decimal("stopLoss", { precision: 12, scale: 2 }).notNull(),
    target1: decimal("target1", { precision: 12, scale: 2 }).notNull(),
    target2: decimal("target2", { precision: 12, scale: 2 }),
    target3: decimal("target3", { precision: 12, scale: 2 }),
    riskRewardRatio: decimal("riskRewardRatio", { precision: 8, scale: 2 }).notNull(),
    confidenceScore: int("confidenceScore").notNull(), // 0-100
    tradeType: mysqlEnum("tradeType", ["long", "short"]).notNull(),
    analysisType: mysqlEnum("analysisType", [
      "technical",
      "fundamental",
      "ict",
      "wyckoff",
      "elliott_wave",
    ]).notNull(),
    status: mysqlEnum("status", ["active", "completed", "cancelled"]).default("active").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userSymbolIdx: index("user_symbol_idx").on(table.userId, table.symbol),
  })
);

export type TradeIdeas = typeof tradeIdeas.$inferSelect;
export type InsertTradeIdeas = typeof tradeIdeas.$inferInsert;

/**
 * Portfolio trades table - actual executed trades
 */
export const portfolioTrades = mysqlTable(
  "portfolio_trades",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    symbol: varchar("symbol", { length: 50 }).notNull(),
    quantity: int("quantity").notNull(),
    entryPrice: decimal("entryPrice", { precision: 12, scale: 2 }).notNull(),
    exitPrice: decimal("exitPrice", { precision: 12, scale: 2 }),
    entryDate: timestamp("entryDate").notNull(),
    exitDate: timestamp("exitDate"),
    profitLoss: decimal("profitLoss", { precision: 12, scale: 2 }),
    profitLossPercent: decimal("profitLossPercent", { precision: 8, scale: 2 }),
    tradeType: mysqlEnum("tradeType", ["long", "short"]).notNull(),
    status: mysqlEnum("status", ["open", "closed"]).notNull(),
    notes: text("notes"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userSymbolIdx: index("user_symbol_idx").on(table.userId, table.symbol),
    userStatusIdx: index("user_status_idx").on(table.userId, table.status),
  })
);

export type PortfolioTrades = typeof portfolioTrades.$inferSelect;
export type InsertPortfolioTrades = typeof portfolioTrades.$inferInsert;

/**
 * Portfolio summary table - aggregated portfolio metrics
 */
export const portfolioSummary = mysqlTable(
  "portfolio_summary",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull().unique(),
    totalCapital: decimal("totalCapital", { precision: 15, scale: 2 }).notNull(),
    currentValue: decimal("currentValue", { precision: 15, scale: 2 }).notNull(),
    totalProfitLoss: decimal("totalProfitLoss", { precision: 15, scale: 2 }).notNull(),
    totalProfitLossPercent: decimal("totalProfitLossPercent", { precision: 8, scale: 2 }).notNull(),
    winRate: decimal("winRate", { precision: 8, scale: 2 }).notNull(),
    totalTrades: int("totalTrades").notNull(),
    winningTrades: int("winningTrades").notNull(),
    losingTrades: int("losingTrades").notNull(),
    averageWin: decimal("averageWin", { precision: 12, scale: 2 }).notNull(),
    averageLoss: decimal("averageLoss", { precision: 12, scale: 2 }).notNull(),
    maxDrawdown: decimal("maxDrawdown", { precision: 8, scale: 2 }).notNull(),
    monthlyReturn: decimal("monthlyReturn", { precision: 8, scale: 2 }).notNull(),
    sharpeRatio: decimal("sharpeRatio", { precision: 8, scale: 2 }),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdx: index("user_idx").on(table.userId),
  })
);

export type PortfolioSummary = typeof portfolioSummary.$inferSelect;
export type InsertPortfolioSummary = typeof portfolioSummary.$inferInsert;

/**
 * Technical analysis patterns reference table
 */
export const technicalPatterns = mysqlTable(
  "technical_patterns",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    category: mysqlEnum("category", ["ict", "wyckoff", "elliott_wave", "candlestick"]).notNull(),
    description: text("description").notNull(),
    imageUrl: varchar("imageUrl", { length: 500 }),
    bullishBearish: mysqlEnum("bullishBearish", ["bullish", "bearish", "neutral"]).notNull(),
    reliability: int("reliability").notNull(), // 0-100
    notes: text("notes"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    categoryIdx: index("category_idx").on(table.category),
  })
);

export type TechnicalPatterns = typeof technicalPatterns.$inferSelect;
export type InsertTechnicalPatterns = typeof technicalPatterns.$inferInsert;

/**
 * Chart data cache table - stores candlestick data for performance
 */
export const chartDataCache = mysqlTable(
  "chart_data_cache",
  {
    id: int("id").autoincrement().primaryKey(),
    symbol: varchar("symbol", { length: 50 }).notNull(),
    timeframe: varchar("timeframe", { length: 20 }).notNull(), // 1m, 5m, 15m, 1h, 4h, 1d, 1w, 1m
    timestamp: int("timestamp").notNull(), // Unix timestamp
    open: decimal("open", { precision: 12, scale: 2 }).notNull(),
    high: decimal("high", { precision: 12, scale: 2 }).notNull(),
    low: decimal("low", { precision: 12, scale: 2 }).notNull(),
    close: decimal("close", { precision: 12, scale: 2 }).notNull(),
    volume: int("volume").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    symbolTimeframeIdx: index("symbol_timeframe_idx").on(table.symbol, table.timeframe),
  })
);

export type ChartDataCache = typeof chartDataCache.$inferSelect;
export type InsertChartDataCache = typeof chartDataCache.$inferInsert;
