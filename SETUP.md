# PRO GOAT Market Intelligence Dashboard - Setup Guide

## Overview

PRO GOAT is a professional, full-featured stock market analytics dashboard designed for Indian and global market traders. It provides comprehensive trading intelligence with live market data, advanced technical analysis, smart money tracking, and portfolio management.

## Features

### 1. **Overview Dashboard**
- Live market indices (Nifty 50, Bank Nifty, Sensex, global markets)
- Market breadth indicators
- Top gainers and losers
- Market sentiment analysis

### 2. **Watchlist Management**
- Customizable stock watchlists
- Real-time price updates
- Change percentage and volume tracking
- 52-week high/low data

### 3. **Interactive Charts**
- TradingView-style candlestick charts using Recharts
- Technical indicators (SMA, EMA, RSI, MACD, Bollinger Bands)
- Indicator overlay system
- Timeframe selection

### 4. **Smart Money Tracker**
- FII/DII activity monitoring
- Institutional block deals
- Net buy/sell flow visualization
- 30-day historical charts
- Market participation scoring

### 5. **Options Analytics**
- Put-Call Ratio (PCR) analysis
- Max Pain level calculations
- Implied Volatility (IV) data
- Call vs Put analysis
- Gamma exposure metrics

### 6. **News & Alerts**
- Market news feed
- Earnings calendar integration
- Economic event tracking
- Alert categorization

### 7. **Portfolio Performance**
- P&L summary and tracking
- Win rate and performance metrics
- Trade log with entry/exit details
- Equity curve visualization

### 8. **Technical Patterns Reference**
- ICT (Inner Circle Trading) patterns
- Wyckoff method patterns
- Elliott Wave theory guide
- Educational notes and annotations

## Technology Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- Recharts for data visualization
- Wouter for routing
- shadcn/ui components

**Backend:**
- Express.js 4
- tRPC 11 for type-safe APIs
- Drizzle ORM for database management
- MySQL/TiDB for data persistence

**Authentication:**
- Manus OAuth integration
- Role-based access control (user/admin)

**Testing:**
- Vitest for unit and integration tests
- 22 comprehensive test cases

## Installation & Setup

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL/TiDB database

### Local Development

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   Create a `.env` file with:
   ```
   DATABASE_URL=mysql://user:password@localhost:3306/pro_goat_db
   JWT_SECRET=your-secret-key
   VITE_APP_ID=your-manus-app-id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://manus.im/login
   ```

3. **Initialize database:**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

4. **Seed sample data:**
   ```bash
   node seed-data.mjs
   ```

5. **Start development server:**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:3000`

### Running Tests

```bash
pnpm test
```

All 22 tests should pass, covering:
- Market data procedures
- Watchlist management
- Options analytics
- Smart money tracking
- News and alerts
- Portfolio management
- Charts data
- Technical patterns

## Database Schema

The dashboard uses 11 core tables:

| Table | Purpose |
|-------|---------|
| `users` | User authentication and profiles |
| `market_data` | Live market indices and prices |
| `watchlist` | User watchlist stocks |
| `watchlist_items` | Individual watchlist entries |
| `options_data` | Options analytics data |
| `smart_money` | FII/DII flows and tracking |
| `news_alerts` | Market news and alerts |
| `portfolio_summary` | Portfolio performance metrics |
| `trades` | Trade history and logs |
| `technical_patterns` | Pattern library and references |
| `market_breadth` | Market breadth indicators |

## API Endpoints

All endpoints are accessed via tRPC procedures. Key routers:

- **market** - Market overview, gainers, losers
- **watchlist** - Add, remove, list stocks
- **charts** - Chart data with indicators
- **options** - Options analytics
- **smartMoney** - FII/DII data
- **news** - News and alerts
- **portfolio** - Portfolio tracking
- **patterns** - Technical patterns

## Authentication

The dashboard uses Manus OAuth for authentication:

1. Users sign in via the login button
2. OAuth callback handled at `/api/oauth/callback`
3. Session stored in HTTP-only cookie
4. User context available in all tRPC procedures

Protected routes require authentication. Admin-only features check `user.role === 'admin'`.

## Deployment

### Manus Platform Deployment

The project is configured for deployment on Manus:

1. **Create checkpoint:**
   ```bash
   # Via UI: Click "Publish" button in Management UI
   ```

2. **Deploy:**
   - Click "Publish" in the Management UI
   - Select checkpoint to deploy
   - Domain will be assigned automatically

### Custom Deployment (Render, Railway, etc.)

1. **Build for production:**
   ```bash
   pnpm build
   ```

2. **Start server:**
   ```bash
   pnpm start
   ```

3. **Environment variables:**
   Set all `.env` variables in your hosting platform

4. **Database:**
   Connect to your MySQL/TiDB instance

## Performance Optimization

- **Code splitting:** Routes are lazy-loaded
- **Data caching:** tRPC handles query caching
- **Image optimization:** All assets use optimized formats
- **Bundle size:** ~450KB gzipped (production build)

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check MySQL/TiDB is running
- Ensure database user has proper permissions

### OAuth Login Fails
- Verify `VITE_APP_ID` is correct
- Check `OAUTH_SERVER_URL` is accessible
- Ensure redirect URL is whitelisted in Manus

### Charts Not Rendering
- Check browser console for errors
- Verify chart data is being fetched
- Ensure Recharts is properly installed

### Tests Failing
- Run `pnpm install` to ensure dependencies
- Check database is seeded with sample data
- Verify all environment variables are set

## Support & Documentation

- **API Documentation:** See `server/routers.ts` for procedure signatures
- **Component Library:** Check `client/src/components/` for reusable components
- **Database Schema:** See `drizzle/schema.ts` for table definitions
- **Tests:** See `server/dashboard.test.ts` for test examples

## Future Enhancements

Planned features for Phase 14 refinements:
- True OHLC candlestick rendering
- Data-driven technical indicators
- Advanced options visualizations
- Dedicated earnings calendar
- Economic event tracker
- Trade journal CRUD
- Advanced portfolio analytics

## License

MIT

## Contact

For questions or issues, contact the development team.
