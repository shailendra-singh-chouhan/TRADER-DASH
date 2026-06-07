import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, TrendingUp, Calendar } from "lucide-react";

export default function News() {
  const { isAuthenticated } = useAuth();
  const { data: newsAlerts, isLoading } = trpc.news.list.useQuery(
    { limit: 50 },
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">News & Alerts</h1>
          <p className="text-muted-foreground">
            Sign in to view market news and alerts.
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
          <h1 className="text-3xl font-bold">News & Alerts</h1>
          <p className="text-muted-foreground mt-1">
            Market news, earnings calendar, and economic events
          </p>
        </div>

        {/* News Feed */}
        <div className="space-y-4">
          {isLoading ? (
            <>
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
            </>
          ) : newsAlerts && newsAlerts.length > 0 ? (
            newsAlerts.map((alert: any) => (
              <Card key={alert.id} className="card-premium">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          className={
                            alert.alertType === "earnings"
                              ? "badge-bullish"
                              : alert.alertType === "economic"
                                ? "badge-neutral"
                                : "badge-bearish"
                          }
                        >
                          {alert.alertType?.toUpperCase()}
                        </Badge>
                        {alert.importance === "high" && (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <h3 className="font-semibold text-lg">{alert.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {alert.content}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                    {alert.symbol && (
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {alert.symbol}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(alert.publishedAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="card-premium">
              <div className="text-center py-12">
                <p className="text-muted-foreground">No news alerts available</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
