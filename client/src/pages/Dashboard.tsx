import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const { data: marketData, isLoading } = trpc.market.overview.useQuery();

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">PRO GOAT Dashboard</h1>
          <p className="text-muted-foreground">
            Sign in to access the market intelligence dashboard.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Market Overview</h1>
            <p className="text-muted-foreground mt-1">
              Real-time market data and indices
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Key Indices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {isLoading ? (
            <>
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </>
          ) : (
            marketData?.map((index) => {
              const change =
                parseFloat(index.currentPrice as any) -
                parseFloat(index.previousClose as any);
              const changePercent = (
                (change / parseFloat(index.previousClose as any)) *
                100
              ).toFixed(2);
              const isPositive = change >= 0;

              return (
                <Card
                  key={index.symbol}
                  className="card-premium hover:shadow-lg transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {index.symbol}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {index.name}
                        </p>
                      </div>
                      <Badge
                        variant={isPositive ? "default" : "destructive"}
                        className="flex items-center gap-1"
                      >
                        {isPositive ? (
                          <ArrowUp className="w-3 h-3" />
                        ) : (
                          <ArrowDown className="w-3 h-3" />
                        )}
                        {Math.abs(parseFloat(changePercent)).toFixed(2)}%
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground text-sm">
                          Current Price
                        </span>
                        <span className="font-semibold">
                          {parseFloat(index.currentPrice as any).toLocaleString(
                            "en-IN",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-muted-foreground text-sm">
                          Day High/Low
                        </span>
                        <span className="text-sm">
                          {parseFloat(index.dayHigh as any).toLocaleString(
                            "en-IN",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }
                          )}{" "}
                          /{" "}
                          {parseFloat(index.dayLow as any).toLocaleString(
                            "en-IN",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-muted-foreground text-sm">
                          52W High/Low
                        </span>
                        <span className="text-sm">
                          {parseFloat(
                            index.fiftyTwoWeekHigh as any
                          ).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{" "}
                          /{" "}
                          {parseFloat(
                            index.fiftyTwoWeekLow as any
                          ).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>

                      {index.vix && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground text-sm">
                            VIX
                          </span>
                          <span className="font-semibold">
                            {parseFloat(index.vix as any).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    {index.marketBreadth ? (
                      <div className="pt-3 border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <TrendingUp className="w-3 h-3" />
                          <span>
                            Breadth:{" "}
                            {String((index.marketBreadth as any)?.advances || 0)}
                            A /{" "}
                            {String((index.marketBreadth as any)?.declines || 0)}
                            D
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Market Summary Section */}
        <Card className="card-premium">
          <h2 className="text-xl font-semibold mb-4">Market Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Volume</p>
              <p className="text-lg font-semibold">
                {marketData
                  ?.reduce((sum, idx) => sum + (idx.volume || 0), 0)
                  .toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg P/E</p>
              <p className="text-lg font-semibold">
                {marketData && marketData.length > 0
                  ? (
                      marketData.reduce((sum, idx) => sum + parseFloat((idx.pe as any) || "0"), 0) /
                      marketData.length
                    ).toFixed(2)
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Dividend</p>
              <p className="text-lg font-semibold">
                {marketData && marketData.length > 0
                  ? (
                      marketData.reduce(
                        (sum, idx) => sum + parseFloat((idx.dividend as any) || "0"),
                        0
                      ) / marketData.length
                    ).toFixed(2)
                  : "N/A"}
                %
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Market Status</p>
              <Badge className="badge-bullish">Open</Badge>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
