import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Zap } from "lucide-react";

export default function Patterns() {
  const { isAuthenticated } = useAuth();
  const { data: patterns, isLoading } = trpc.patterns.list.useQuery(
    { category: "all" },
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Technical Patterns</h1>
          <p className="text-muted-foreground">
            Sign in to view technical pattern library.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Technical Patterns Library</h1>
          <p className="text-muted-foreground mt-1">
            ICT, Wyckoff, and Elliott Wave patterns with annotations
          </p>
        </div>

        {/* Pattern Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="card-premium">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">ICT Patterns</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Inner Circle Trading structures and concepts
                </p>
              </div>
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
          </Card>

          <Card className="card-premium">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">Wyckoff Method</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Accumulation and distribution patterns
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
          </Card>

          <Card className="card-premium">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">Elliott Waves</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  5-wave impulse and 3-wave corrective patterns
                </p>
              </div>
              <TrendingDown className="w-5 h-5 text-blue-500" />
            </div>
          </Card>
        </div>

        {/* Pattern List */}
        <div className="space-y-4">
          {isLoading ? (
            <>
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </>
          ) : patterns && patterns.length > 0 ? (
            patterns.map((pattern: any) => (
              <Card key={pattern.id} className="card-premium">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">
                          {pattern.patternName}
                        </h3>
                        <Badge
                          className={
                            pattern.patternType === "bullish"
                              ? "badge-bullish"
                              : pattern.patternType === "bearish"
                                ? "badge-bearish"
                                : "badge-neutral"
                          }
                        >
                          {pattern.patternType?.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {pattern.description}
                      </p>
                    </div>
                  </div>

                  {pattern.annotations && (
                    <div className="bg-muted/50 p-3 rounded text-sm">
                      <p className="font-medium mb-1">Key Points:</p>
                      <p className="text-muted-foreground">
                        {pattern.annotations}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                    <div>
                      <span className="font-medium">Category:</span>{" "}
                      {pattern.category}
                    </div>
                    <div>
                      <span className="font-medium">Timeframe:</span>{" "}
                      {pattern.timeframe}
                    </div>
                    <div>
                      <span className="font-medium">Reliability:</span>{" "}
                      {pattern.reliability}%
                    </div>
                    <div>
                      <span className="font-medium">R:R Ratio:</span>{" "}
                      {pattern.riskRewardRatio}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="card-premium">
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No patterns available yet
                </p>
              </div>
            </Card>
          )}
        </div>

        {/* Educational Notes */}
        <Card className="card-premium">
          <h2 className="text-lg font-semibold mb-4">Learning Resources</h2>
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-medium mb-1">ICT (Inner Circle Trading)</h4>
              <p className="text-muted-foreground">
                Focus on market structure, order blocks, fair value gaps, and
                liquidity levels. Look for smart money movements through these
                key levels.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Wyckoff Method</h4>
              <p className="text-muted-foreground">
                Identify accumulation and distribution phases. Watch for spring
                tests, climactic action, and secondary tests to confirm
                reversals.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Elliott Wave Theory</h4>
              <p className="text-muted-foreground">
                Count 5-wave impulses in the trend direction and 3-wave
                corrections. Use Fibonacci ratios for target projections.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
