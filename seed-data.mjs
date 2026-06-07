import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Sample market data
const marketDataSamples = [
  {
    symbol: 'NIFTY50',
    name: 'Nifty 50',
    currentPrice: '23450.50',
    previousClose: '23200.75',
    dayHigh: '23550.00',
    dayLow: '23100.00',
    fiftyTwoWeekHigh: '24500.00',
    fiftyTwoWeekLow: '20100.00',
    volume: 15000000,
    marketCap: '1200000Cr',
    pe: '22.5',
    pb: '3.2',
    dividend: '1.8',
    sector: 'Index',
    marketBreadth: JSON.stringify({ advances: 35, declines: 15, unchanged: 0 }),
    vix: '16.5',
  },
  {
    symbol: 'BANKNIFTY',
    name: 'Bank Nifty',
    currentPrice: '48750.25',
    previousClose: '48200.00',
    dayHigh: '49100.00',
    dayLow: '48500.00',
    fiftyTwoWeekHigh: '52000.00',
    fiftyTwoWeekLow: '42500.00',
    volume: 8000000,
    marketCap: '800000Cr',
    pe: '18.5',
    pb: '2.8',
    dividend: '2.1',
    sector: 'Index',
    marketBreadth: JSON.stringify({ advances: 28, declines: 12, unchanged: 0 }),
    vix: '17.2',
  },
  {
    symbol: 'SENSEX',
    name: 'BSE Sensex',
    currentPrice: '77850.35',
    previousClose: '77200.50',
    dayHigh: '78100.00',
    dayLow: '77000.00',
    fiftyTwoWeekHigh: '80500.00',
    fiftyTwoWeekLow: '71200.00',
    volume: 12000000,
    marketCap: '1500000Cr',
    pe: '24.2',
    pb: '3.5',
    dividend: '1.9',
    sector: 'Index',
    marketBreadth: JSON.stringify({ advances: 38, declines: 12, unchanged: 0 }),
    vix: '16.8',
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    currentPrice: '3850.50',
    previousClose: '3800.00',
    dayHigh: '3900.00',
    dayLow: '3820.00',
    fiftyTwoWeekHigh: '4200.00',
    fiftyTwoWeekLow: '3200.00',
    volume: 5000000,
    marketCap: '1200000Cr',
    pe: '28.5',
    pb: '4.2',
    dividend: '7.0',
    sector: 'IT',
    marketBreadth: null,
    vix: null,
  },
  {
    symbol: 'INFY',
    name: 'Infosys',
    currentPrice: '1450.75',
    previousClose: '1420.00',
    dayHigh: '1480.00',
    dayLow: '1440.00',
    fiftyTwoWeekHigh: '1650.00',
    fiftyTwoWeekLow: '1200.00',
    volume: 8000000,
    marketCap: '600000Cr',
    pe: '32.1',
    pb: '3.8',
    dividend: '5.5',
    sector: 'IT',
    marketBreadth: null,
    vix: null,
  },
];

// Sample options data
const optionsDataSamples = [
  {
    symbol: 'NIFTY50',
    expiryDate: '2026-06-12',
    strikePrice: '23500',
    callOI: 5000000,
    putOI: 4500000,
    callVolume: 150000,
    putVolume: 140000,
    callIV: '18.5',
    putIV: '19.2',
    callPrice: '125.50',
    putPrice: '175.25',
    maxPain: '23450',
    pcr: '0.9',
    gammaExposure: '2500000',
  },
  {
    symbol: 'BANKNIFTY',
    expiryDate: '2026-06-12',
    strikePrice: '49000',
    callOI: 3000000,
    putOI: 2800000,
    callVolume: 80000,
    putVolume: 75000,
    callIV: '20.1',
    putIV: '21.5',
    callPrice: '250.75',
    putPrice: '300.50',
    maxPain: '48800',
    pcr: '0.93',
    gammaExposure: '1800000',
  },
];

// Sample smart money data
const smartMoneyDataSamples = [
  {
    date: new Date().toISOString().split('T')[0],
    fiiNetBuySell: '1250.50',
    diiNetBuySell: '-850.25',
    fiiCashBuySell: '500.00',
    fiiFutureBuySell: '600.00',
    fiiOptionsBuySell: '150.50',
    diiCashBuySell: '-300.00',
    diiFutureBuySell: '-400.00',
    diiOptionsBuySell: '-150.25',
    blockDeals: JSON.stringify([
      { symbol: 'TCS', quantity: 100000, price: 3850 },
      { symbol: 'INFY', quantity: 50000, price: 1450 },
    ]),
    marketParticipationScore: '78.5',
    sentiment: 'bullish',
  },
];

// Sample news
const newsAlertsSamples = [
  {
    title: 'RBI Keeps Policy Rate Unchanged at 6.5%',
    content:
      'The Reserve Bank of India kept the benchmark policy rate unchanged at 6.5% in its latest monetary policy decision.',
    category: 'rbi_event',
    symbol: null,
    importance: 'critical',
    source: 'RBI',
    publishedAt: new Date(),
  },
  {
    title: 'TCS Q1 Results Beat Estimates',
    content:
      'Tata Consultancy Services reported Q1 FY2026 results with revenue growth of 8.5% YoY.',
    category: 'earnings',
    symbol: 'TCS',
    importance: 'high',
    source: 'BSE',
    publishedAt: new Date(),
  },
  {
    title: 'Nifty 50 Reaches All-Time High',
    content: 'The Nifty 50 index crossed the 23,500 level for the first time.',
    category: 'market_news',
    symbol: 'NIFTY50',
    importance: 'medium',
    source: 'NSE',
    publishedAt: new Date(),
  },
];

// Sample technical patterns
const technicalPatternsSamples = [
  {
    name: 'Order Block',
    category: 'ict',
    description:
      'A price level where institutional orders were placed, acting as support or resistance.',
    bullishBearish: 'neutral',
    reliability: 75,
    notes: 'Most effective when combined with other ICT concepts.',
  },
  {
    name: 'Fair Value Gap',
    category: 'ict',
    description:
      'An unfilled gap between candles that often acts as a magnet for price.',
    bullishBearish: 'neutral',
    reliability: 72,
    notes: 'Price tends to return to fill these gaps.',
  },
  {
    name: 'Accumulation Phase',
    category: 'wyckoff',
    description:
      'A phase where smart money accumulates shares at lower prices before a rally.',
    bullishBearish: 'bullish',
    reliability: 78,
    notes: 'Characterized by decreasing volume and range compression.',
  },
  {
    name: 'Impulse Wave',
    category: 'elliott_wave',
    description: 'A 5-wave pattern in the direction of the main trend.',
    bullishBearish: 'neutral',
    reliability: 80,
    notes: 'Waves 1, 3, 5 move in trend direction, waves 2, 4 are corrections.',
  },
];

try {
  console.log('Seeding market data...');
  for (const data of marketDataSamples) {
    await connection.execute(
      `INSERT INTO market_data (symbol, name, currentPrice, previousClose, dayHigh, dayLow, fiftyTwoWeekHigh, fiftyTwoWeekLow, volume, marketCap, pe, pb, dividend, sector, marketBreadth, vix) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.symbol,
        data.name,
        data.currentPrice,
        data.previousClose,
        data.dayHigh,
        data.dayLow,
        data.fiftyTwoWeekHigh,
        data.fiftyTwoWeekLow,
        data.volume,
        data.marketCap,
        data.pe,
        data.pb,
        data.dividend,
        data.sector,
        data.marketBreadth,
        data.vix,
      ]
    );
  }

  console.log('Seeding options data...');
  for (const data of optionsDataSamples) {
    await connection.execute(
      `INSERT INTO options_data (symbol, expiryDate, strikePrice, callOI, putOI, callVolume, putVolume, callIV, putIV, callPrice, putPrice, maxPain, pcr, gammaExposure) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.symbol,
        data.expiryDate,
        data.strikePrice,
        data.callOI,
        data.putOI,
        data.callVolume,
        data.putVolume,
        data.callIV,
        data.putIV,
        data.callPrice,
        data.putPrice,
        data.maxPain,
        data.pcr,
        data.gammaExposure,
      ]
    );
  }

  console.log('Seeding smart money data...');
  for (const data of smartMoneyDataSamples) {
    await connection.execute(
      `INSERT INTO smart_money_data (date, fiiNetBuySell, diiNetBuySell, fiiCashBuySell, fiiFutureBuySell, fiiOptionsBuySell, diiCashBuySell, diiFutureBuySell, diiOptionsBuySell, blockDeals, marketParticipationScore, sentiment) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.date,
        data.fiiNetBuySell,
        data.diiNetBuySell,
        data.fiiCashBuySell,
        data.fiiFutureBuySell,
        data.fiiOptionsBuySell,
        data.diiCashBuySell,
        data.diiFutureBuySell,
        data.diiOptionsBuySell,
        data.blockDeals,
        data.marketParticipationScore,
        data.sentiment,
      ]
    );
  }

  console.log('Seeding news alerts...');
  for (const data of newsAlertsSamples) {
    await connection.execute(
      `INSERT INTO news_alerts (title, content, category, symbol, importance, source, publishedAt) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.content,
        data.category,
        data.symbol,
        data.importance,
        data.source,
        data.publishedAt,
      ]
    );
  }

  console.log('Seeding technical patterns...');
  for (const data of technicalPatternsSamples) {
    await connection.execute(
      `INSERT INTO technical_patterns (name, category, description, bullishBearish, reliability, notes) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.category,
        data.description,
        data.bullishBearish,
        data.reliability,
        data.notes,
      ]
    );
  }

  console.log('✅ Seed data inserted successfully!');
  await connection.end();
} catch (error) {
  console.error('❌ Error seeding data:', error);
  process.exit(1);
}
