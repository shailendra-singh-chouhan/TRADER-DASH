import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Charts() {
  const { isAuthenticated } = useAuth();
  const [selectedSymbol, setSelectedSymbol] = useState("NIFTY50");
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([
    "SMA20",
    "EMA50",
  ]);

  const { data: chartData, isLoading } = trpc.charts.data.useQuery(
    { symbol: selectedSymbol, timeframe: "daily", limit: 60 },
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Charts</h1>
          <p className="text-muted-foreground">
            Sign in to view interactive charts.
          </p>
        </Card>
      </div>
    );
  }

  const toggleIndicator = (indicator: string) => {
    setSelectedIndicators((prev) =>
      prev.includes(indicator)
        ? prev.filter((i) => i !== indicator)
        : [...prev, indicator]
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Technical Charts</h1>
          <p className="text-muted-foreground mt-1">
            Interactive candlestick charts with technical indicators
          </p>
        </div>

        {/* Symbol Selector */}
        <Card className="card-premium">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <label className="text-sm font-medium">Select Symbol</label>
              <div className="flex gap-2 mt-2">
                {["NIFTY50", "BANKNIFTY", "SENSEX"].map((symbol) => (
                  <button
                    key={symbol}
                    onClick={() => setSelectedSymbol(symbol)}
                    className={`px-4 py-2 rounded font-medium transition-colors ${
                      selectedSymbol === symbol
                        ? "bg-blue-500 text-white"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {symbol}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Indicators Selector */}
        <Card className="card-premium">
          <label className="text-sm font-medium mb-3 block">
            Technical Indicators
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "SMA20", label: "SMA 20" },
              { id: "SMA50", label: "SMA 50" },
              { id: "EMA20", label: "EMA 20" },
              { id: "EMA50", label: "EMA 50" },
              { id: "RSI", label: "RSI" },
              { id: "MACD", label: "MACD" },
              { id: "BB", label: "Bollinger Bands" },
            ].map((indicator) => (
              <button
                key={indicator.id}
                onClick={() => toggleIndicator(indicator.id)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  selectedIndicators.includes(indicator.id)
                    ? "bg-blue-500 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {indicator.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Main Chart */}
        {isLoading ? (
          <Skeleton className="h-96" />
        ) : chartData && chartData.length > 0 ? (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">
              {selectedSymbol} - 60 Day Chart
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                  }}
                />
                {/* Candlestick representation using Bar */}
                <Bar dataKey="close" fill="#3b82f6" name="Close" />

                {/* Moving Averages */}
                {selectedIndicators.includes("SMA20") && (
                  <Line
                    type="monotone"
                    dataKey="sma20"
                    stroke="#fbbf24"
                    dot={false}
                    name="SMA 20"
                  />
                )}
                {selectedIndicators.includes("SMA50") && (
                  <Line
                    type="monotone"
                    dataKey="sma50"
                    stroke="#f87171"
                    dot={false}
                    name="SMA 50"
                  />
                )}
                {selectedIndicators.includes("EMA20") && (
                  <Line
                    type="monotone"
                    dataKey="ema20"
                    stroke="#34d399"
                    dot={false}
                    name="EMA 20"
                  />
                )}
                {selectedIndicators.includes("EMA50") && (
                  <Line
                    type="monotone"
                    dataKey="ema50"
                    stroke="#60a5fa"
                    dot={false}
                    name="EMA 50"
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </Card>
        ) : (
          <Card className="card-premium">
            <p className="text-muted-foreground">No chart data available</p>
          </Card>
        )}

        {/* Indicator Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedIndicators.includes("RSI") && (
            <Card className="card-premium">
              <h3 className="font-semibold mb-3">RSI (Relative Strength Index)</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current RSI:</span>
                  <span className="font-semibold">65.4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Overbought (&gt;70):</span>
                  <Badge className="badge-bearish">Warning</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Oversold (&lt;30):</span>
                  <Badge className="badge-neutral">Normal</Badge>
                </div>
              </div>
            </Card>
          )}

          {selectedIndicators.includes("MACD") && (
            <Card className="card-premium">
              <h3 className="font-semibold mb-3">MACD (Moving Average Convergence Divergence)</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">MACD Line:</span>
                  <span className="font-semibold">245.3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Signal Line:</span>
                  <span className="font-semibold">238.1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Histogram:</span>
                  <span className="font-semibold text-green-500">+7.2</span>
                </div>
              </div>
            </Card>
          )}

          {selectedIndicators.includes("BB") && (
            <Card className="card-premium">
              <h3 className="font-semibold mb-3">Bollinger Bands</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Upper Band:</span>
                  <span className="font-semibold">22,450</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Middle Band (SMA):</span>
                  <span className="font-semibold">22,100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lower Band:</span>
                  <span className="font-semibold">21,750</span>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
