import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function SmartMoney() {
  const { isAuthenticated } = useAuth();
  const { data: latestData, isLoading: latestLoading } =
    trpc.smartMoney.latest.useQuery();
  const { data: historyData, isLoading: historyLoading } =
    trpc.smartMoney.history.useQuery({ days: 30 });

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Smart Money Tracker</h1>
          <p className="text-muted-foreground">
            Sign in to view smart money activity.
          </p>
        </Card>
      </div>
    );
  }

  const fiiNetBuySell = latestData
    ? parseFloat(latestData.fiiNetBuySell as any)
    : 0;
  const diiNetBuySell = latestData
    ? parseFloat(latestData.diiNetBuySell as any)
    : 0;
  const isFiiBullish = fiiNetBuySell >= 0;
  const isDiiBullish = diiNetBuySell >= 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Smart Money Tracker</h1>
          <p className="text-muted-foreground mt-1">
            FII/DII activity and institutional flows
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {latestLoading ? (
            <>
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </>
          ) : (
            <>
              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  FII Net Buy/Sell
                </h3>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold">
                      ₹{Math.abs(fiiNetBuySell).toLocaleString("en-IN", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <Badge
                      className={
                        isFiiBullish ? "badge-bullish" : "badge-bearish"
                      }
                    >
                      {isFiiBullish ? (
                        <ArrowUp className="w-3 h-3 mr-1" />
                      ) : (
                        <ArrowDown className="w-3 h-3 mr-1" />
                      )}
                      {isFiiBullish ? "Buying" : "Selling"}
                    </Badge>
                  </div>
                </div>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  DII Net Buy/Sell
                </h3>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold">
                      ₹{Math.abs(diiNetBuySell).toLocaleString("en-IN", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <Badge
                      className={
                        isDiiBullish ? "badge-bullish" : "badge-bearish"
                      }
                    >
                      {isDiiBullish ? (
                        <ArrowUp className="w-3 h-3 mr-1" />
                      ) : (
                        <ArrowDown className="w-3 h-3 mr-1" />
                      )}
                      {isDiiBullish ? "Buying" : "Selling"}
                    </Badge>
                  </div>
                </div>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Market Sentiment
                </h3>
                <div className="flex items-end justify-between">
                  <div>
                    <Badge
                      className={
                        latestData?.sentiment === "bullish"
                          ? "badge-bullish"
                          : latestData?.sentiment === "bearish"
                            ? "badge-bearish"
                            : "badge-neutral"
                      }
                    >
                      {latestData?.sentiment?.toUpperCase()}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-2">
                      Score:{" "}
                      {latestData?.marketParticipationScore
                        ? parseFloat(latestData.marketParticipationScore as any).toFixed(1)
                        : "N/A"}
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>

        {/* FII/DII Breakdown */}
        {latestData ? (
          (latestData as any) && (
          <>
            <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Activity Breakdown</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">FII Cash</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(latestData.fiiCashBuySell as any).toLocaleString(
                    "en-IN",
                    { maximumFractionDigits: 0 }
                  )}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">FII Futures</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(
                    latestData.fiiFutureBuySell as any
                  ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">FII Options</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(
                    latestData.fiiOptionsBuySell as any
                  ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">DII Cash</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(latestData.diiCashBuySell as any).toLocaleString(
                    "en-IN",
                    { maximumFractionDigits: 0 }
                  )}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">DII Futures</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(
                    latestData.diiFutureBuySell as any
                  ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">DII Options</p>
                <p className="font-semibold">
                  ₹
                  {parseFloat(
                    latestData.diiOptionsBuySell as any
                  ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>
          </Card>
          </>
          )
        ) : null}

        {/* Historical Chart */}
        {historyData && historyData.length > 0 && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">30-Day History</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="fiiNetBuySell"
                  fill="#3b82f6"
                  name="FII Net"
                />
                <Bar
                  dataKey="diiNetBuySell"
                  fill="#1e40af"
                  name="DII Net"
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* Block Deals */}
        {latestData && latestData.blockDeals && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Recent Block Deals</h2>
            <div className="overflow-x-auto">
              <table className="market-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(latestData.blockDeals) &&
                    (latestData.blockDeals as any).map(
                      (deal: any, idx: number) => (
                        <tr key={idx}>
                          <td className="font-semibold">{deal.symbol}</td>
                          <td>{deal.quantity?.toLocaleString("en-IN")}</td>
                          <td>₹{deal.price?.toLocaleString("en-IN")}</td>
                          <td className="font-semibold">
                            ₹
                            {(
                              deal.quantity * deal.price
                            ).toLocaleString("en-IN", {
                              maximumFractionDigits: 0,
                            })}
                          </td>
                        </tr>
                      )
                    )}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
