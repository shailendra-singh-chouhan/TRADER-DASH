import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getMarketOverview,
  getMarketDataBySymbol,
  getAllMarketData,
  getUserWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  getOptionsDataBySymbol,
  getOptionsAnalytics,
  getSmartMoneyLatest,
  getSmartMoneyHistory,
  getNewsAlerts,
  getHighImpactNews,
  getUserTradeIdeas,
  createTradeIdea,
  getUserPortfolioTrades,
  getUserPortfolioSummary,
  createPortfolioTrade,
  updatePortfolioTrade,
  getTechnicalPatterns,
  getChartData,
  saveChartData,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ==================== Market Data Routes ====================
  market: router({
    overview: publicProcedure.query(async () => {
      return await getMarketOverview();
    }),

    allData: publicProcedure.query(async () => {
      return await getAllMarketData();
    }),

    bySymbol: publicProcedure
      .input(z.object({ symbol: z.string() }))
      .query(async ({ input }) => {
        return await getMarketDataBySymbol(input.symbol);
      }),
  }),

  // ==================== Watchlist Routes ====================
  watchlist: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserWatchlist(ctx.user.id);
    }),

    add: protectedProcedure
      .input(
        z.object({
          symbol: z.string(),
          name: z.string(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await addToWatchlist(
          ctx.user.id,
          input.symbol,
          input.name,
          input.notes
        );
      }),

    remove: protectedProcedure
      .input(z.object({ symbol: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return await removeFromWatchlist(ctx.user.id, input.symbol);
      }),
  }),

  // ==================== Options Analytics Routes ====================
  options: router({
    bySymbol: publicProcedure
      .input(
        z.object({
          symbol: z.string(),
          expiryDate: z.string().optional(),
        })
      )
      .query(async ({ input }) => {
        return await getOptionsDataBySymbol(input.symbol, input.expiryDate);
      }),

    analytics: publicProcedure
      .input(z.object({ symbol: z.string() }))
      .query(async ({ input }) => {
        return await getOptionsAnalytics(input.symbol);
      }),
  }),

  // ==================== Smart Money Routes ====================
  smartMoney: router({
    latest: publicProcedure.query(async () => {
      return await getSmartMoneyLatest();
    }),

    history: publicProcedure
      .input(z.object({ days: z.number().default(30) }))
      .query(async ({ input }) => {
        return await getSmartMoneyHistory(input.days);
      }),
  }),

  // ==================== News & Alerts Routes ====================
  news: router({
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().default(20),
          category: z.string().optional(),
        })
      )
      .query(async ({ input }) => {
        return await getNewsAlerts(input.limit, input.category);
      }),

    highImpact: publicProcedure.query(async () => {
      return await getHighImpactNews();
    }),
  }),

  // ==================== Trade Ideas Routes ====================
  tradeIdeas: router({
    list: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ ctx, input }) => {
        return await getUserTradeIdeas(ctx.user.id, input.status);
      }),

    create: protectedProcedure
      .input(
        z.object({
          symbol: z.string(),
          title: z.string(),
          description: z.string().optional(),
          entryPrice: z.string(),
          stopLoss: z.string(),
          target1: z.string(),
          target2: z.string().optional(),
          target3: z.string().optional(),
          riskRewardRatio: z.string(),
          confidenceScore: z.number().min(0).max(100),
          tradeType: z.enum(["long", "short"]),
          analysisType: z.enum([
            "technical",
            "fundamental",
            "ict",
            "wyckoff",
            "elliott_wave",
          ]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await createTradeIdea({
          userId: ctx.user.id,
          ...input,
        });
      }),
  }),

  // ==================== Portfolio Routes ====================
  portfolio: router({
    trades: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ ctx, input }) => {
        return await getUserPortfolioTrades(ctx.user.id, input.status);
      }),

    summary: protectedProcedure.query(async ({ ctx }) => {
      return await getUserPortfolioSummary(ctx.user.id);
    }),

    addTrade: protectedProcedure
      .input(
        z.object({
          symbol: z.string(),
          quantity: z.number(),
          entryPrice: z.string(),
          entryDate: z.date(),
          tradeType: z.enum(["long", "short"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await createPortfolioTrade({
          userId: ctx.user.id,
          ...input,
          status: "open",
        });
      }),

    closeTrade: protectedProcedure
      .input(
        z.object({
          tradeId: z.number(),
          exitPrice: z.string(),
          exitDate: z.date(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const entryPrice = 100; // Placeholder - would fetch from DB
        const quantity = 1; // Placeholder - would fetch from DB
        const profitLoss =
          (parseFloat(input.exitPrice) - entryPrice) * quantity;
        const profitLossPercent =
          ((parseFloat(input.exitPrice) - entryPrice) / entryPrice) * 100;

        return await updatePortfolioTrade(input.tradeId, {
          exitPrice: input.exitPrice,
          exitDate: input.exitDate,
          profitLoss: profitLoss.toString(),
          profitLossPercent: profitLossPercent.toString(),
          status: "closed",
        });
      }),
  }),

  // ==================== Technical Patterns Routes ====================
  patterns: router({
    list: publicProcedure
      .input(z.object({ category: z.string().optional() }))
      .query(async ({ input }) => {
        return await getTechnicalPatterns(input.category);
      }),
  }),

  // ==================== Chart Data Routes ====================
  charts: router({
    data: publicProcedure
      .input(
        z.object({
          symbol: z.string(),
          timeframe: z.string(),
          limit: z.number().default(100),
        })
      )
      .query(async ({ input }) => {
        return await getChartData(input.symbol, input.timeframe, input.limit);
      }),

    save: publicProcedure
      .input(
        z.object({
          symbol: z.string(),
          timeframe: z.string(),
          timestamp: z.number(),
          open: z.string(),
          high: z.string(),
          low: z.string(),
          close: z.string(),
          volume: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        return await saveChartData(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
