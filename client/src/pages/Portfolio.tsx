import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown, Plus } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Portfolio() {
  const { isAuthenticated } = useAuth();
  const { data: summary, isLoading: summaryLoading } =
    trpc.portfolio.summary.useQuery(undefined, { enabled: isAuthenticated });
  const { data: trades, isLoading: tradesLoading } =
    trpc.portfolio.trades.useQuery({ status: "all" }, { enabled: isAuthenticated });
  const { data: equityCurve, isLoading: curveLoading } =
    trpc.portfolio.trades.useQuery({ status: "closed" }, { enabled: isAuthenticated });

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Portfolio</h1>
          <p className="text-muted-foreground">
            Sign in to view your portfolio.
          </p>
        </Card>
      </div>
    );
  }

  const totalPnL = summary ? parseFloat(summary.totalProfitLoss as any) : 0;
  const isProfitable = totalPnL >= 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Portfolio Performance</h1>
            <p className="text-muted-foreground mt-1">
              Track your trades and equity curve
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Trade
          </Button>
        </div>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {summaryLoading ? (
            <>
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </>
          ) : summary ? (
            <>
              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Total P&L
                </h3>
                <p className={`text-2xl font-bold ${isProfitable ? "text-green-500" : "text-red-500"}`}>
                  ₹{Math.abs(totalPnL).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </p>
                <Badge className={isProfitable ? "badge-bullish" : "badge-bearish"}>
                  {isProfitable ? (
                    <ArrowUp className="w-3 h-3 mr-1" />
                  ) : (
                    <ArrowDown className="w-3 h-3 mr-1" />
                  )}
                  {Math.abs(parseFloat(summary.totalProfitLossPercent as any)).toFixed(2)}%
                </Badge>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Win Rate
                </h3>
                <p className="text-2xl font-bold">
                  {parseFloat(summary.winRate as any).toFixed(1)}%
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {summary.winningTrades}/{summary.totalTrades} trades
                </p>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Current Value
                </h3>
                <p className="text-lg font-semibold">
                  ₹{parseFloat(summary.currentValue as any).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </p>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Total Capital
                </h3>
                <p className="text-2xl font-bold">
                  ₹{parseFloat(summary.totalCapital as any).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Initial Investment
                </p>
              </Card>
            </>
          ) : null}
        </div>

        {/* Equity Curve */}
        {equityCurve && equityCurve.length > 0 && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Equity Curve</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={equityCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="equity"
                  stroke="#3b82f6"
                  dot={false}
                  name="Portfolio Value"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* Trade Log */}
        {trades && trades.length > 0 && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Recent Trades</h2>
            <div className="overflow-x-auto">
              <table className="market-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Entry</th>
                    <th>Exit</th>
                    <th>Qty</th>
                    <th>P&L</th>
                    <th>Return</th>
                  </tr>
                </thead>
                <tbody>
                  {(trades as any).map((trade: any) => {
                    const pnl = trade.exitPrice
                      ? (trade.exitPrice - trade.entryPrice) * trade.quantity
                      : 0;
                    const returnPct = trade.exitPrice
                      ? ((trade.exitPrice - trade.entryPrice) / trade.entryPrice) *
                        100
                      : 0;

                    return (
                      <tr key={trade.id}>
                        <td className="font-semibold">{trade.symbol}</td>
                        <td>
                          ₹
                          {parseFloat(trade.entryPrice).toLocaleString(
                            "en-IN",
                            { maximumFractionDigits: 2 }
                          )}
                        </td>
                        <td>
                          {trade.exitPrice
                            ? `₹${parseFloat(trade.exitPrice).toLocaleString(
                                "en-IN",
                                { maximumFractionDigits: 2 }
                              )}`
                            : "Open"}
                        </td>
                        <td>{trade.quantity}</td>
                        <td
                          className={
                            pnl >= 0 ? "text-green-500" : "text-red-500"
                          }
                        >
                          ₹{Math.abs(pnl).toLocaleString("en-IN", {
                            maximumFractionDigits: 0,
                          })}
                        </td>
                        <td
                          className={
                            returnPct >= 0 ? "text-green-500" : "text-red-500"
                          }
                        >
                          {returnPct.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
