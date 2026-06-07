import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  marketData,
  watchlist,
  optionsData,
  smartMoneyData,
  newsAlerts,
  tradeIdeas,
  portfolioTrades,
  portfolioSummary,
  technicalPatterns,
  chartDataCache,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ==================== Market Data Queries ====================

export async function getMarketOverview() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(marketData)
    .where(
      eq(marketData.symbol, "NIFTY50") ||
        eq(marketData.symbol, "BANKNIFTY") ||
        eq(marketData.symbol, "SENSEX")
    )
    .limit(10);
}

export async function getMarketDataBySymbol(symbol: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(marketData)
    .where(eq(marketData.symbol, symbol))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getAllMarketData() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(marketData);
}

// ==================== Watchlist Queries ====================

export async function getUserWatchlist(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(watchlist)
    .where(eq(watchlist.userId, userId))
    .orderBy(desc(watchlist.addedAt));
}

export async function addToWatchlist(
  userId: number,
  symbol: string,
  name: string,
  notes?: string
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(watchlist).values({
    userId,
    symbol,
    name,
    notes,
  });

  return result;
}

export async function removeFromWatchlist(userId: number, symbol: string) {
  const db = await getDb();
  if (!db) return null;

  return await db
    .delete(watchlist)
    .where(and(eq(watchlist.userId, userId), eq(watchlist.symbol, symbol)));
}

// ==================== Options Data Queries ====================

export async function getOptionsDataBySymbol(symbol: string, expiryDate?: string) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db.select().from(optionsData).where(eq(optionsData.symbol, symbol));

  if (expiryDate) {
    query = query.where(eq(optionsData.expiryDate, expiryDate));
  }

  return await query;
}

export async function getOptionsAnalytics(symbol: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(optionsData)
    .where(eq(optionsData.symbol, symbol))
    .orderBy(desc(optionsData.updatedAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ==================== Smart Money Queries ====================

export async function getSmartMoneyLatest() {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(smartMoneyData)
    .orderBy(desc(smartMoneyData.updatedAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getSmartMoneyHistory(days: number = 30) {
  const db = await getDb();
  if (!db) return [];

  const dateFrom = new Date();
  dateFrom.setDate(dateFrom.getDate() - days);

  return await db
    .select()
    .from(smartMoneyData)
    .orderBy(desc(smartMoneyData.date));
}

// ==================== News & Alerts Queries ====================

export async function getNewsAlerts(limit: number = 20, category?: string) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db
    .select()
    .from(newsAlerts);

  if (category) {
    query = query.where(eq(newsAlerts.category, category as any));
  }

  return await query.orderBy(desc(newsAlerts.publishedAt)).limit(limit);
}

export async function getHighImpactNews() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(newsAlerts)
    .where(eq(newsAlerts.importance, "critical"))
    .orderBy(desc(newsAlerts.publishedAt))
    .limit(10);
}

// ==================== Trade Ideas Queries ====================

export async function getUserTradeIdeas(userId: number, status?: string) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db
    .select()
    .from(tradeIdeas)
    .where(eq(tradeIdeas.userId, userId));

  if (status) {
    query = query.where(eq(tradeIdeas.status, status as any));
  }

  return await query.orderBy(desc(tradeIdeas.createdAt));
}

export async function createTradeIdea(data: any) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(tradeIdeas).values(data);
  return result;
}

// ==================== Portfolio Queries ====================

export async function getUserPortfolioTrades(userId: number, status?: string) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db
    .select()
    .from(portfolioTrades)
    .where(eq(portfolioTrades.userId, userId));

  if (status) {
    query = query.where(eq(portfolioTrades.status, status as any));
  }

  return await query.orderBy(desc(portfolioTrades.entryDate));
}

export async function getUserPortfolioSummary(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(portfolioSummary)
    .where(eq(portfolioSummary.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createPortfolioTrade(data: any) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(portfolioTrades).values(data);
  return result;
}

export async function updatePortfolioTrade(tradeId: number, data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db
    .update(portfolioTrades)
    .set(data)
    .where(eq(portfolioTrades.id, tradeId));
}

// ==================== Technical Patterns Queries ====================

export async function getTechnicalPatterns(category?: string) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db.select().from(technicalPatterns);

  if (category) {
    query = query.where(eq(technicalPatterns.category, category as any));
  }

  return await query.orderBy(desc(technicalPatterns.createdAt));
}

// ==================== Chart Data Queries ====================

export async function getChartData(symbol: string, timeframe: string, limit: number = 100) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(chartDataCache)
    .where(
      and(eq(chartDataCache.symbol, symbol), eq(chartDataCache.timeframe, timeframe))
    )
    .orderBy(desc(chartDataCache.timestamp))
    .limit(limit);
}

export async function saveChartData(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(chartDataCache).values(data);
}
