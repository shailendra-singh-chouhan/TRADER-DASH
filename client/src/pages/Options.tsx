import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function Options() {
  const { isAuthenticated } = useAuth();
  const [selectedSymbol, setSelectedSymbol] = useState("NIFTY50");

  const { data: optionsData, isLoading } = trpc.options.analytics.useQuery(
    { symbol: selectedSymbol },
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Options Analytics</h1>
          <p className="text-muted-foreground">
            Sign in to view options data.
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
          <h1 className="text-3xl font-bold">Options Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Put-Call Ratio, Max Pain, and IV Analysis
          </p>
        </div>

        {/* Symbol Selector */}
        <Card className="card-premium">
          <label className="text-sm font-medium">Select Symbol</label>
          <div className="flex gap-2 mt-2">
            {["NIFTY50", "BANKNIFTY"].map((symbol) => (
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
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {isLoading ? (
            <>
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </>
          ) : optionsData ? (
            <>
              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Put-Call Ratio (PCR)
                </h3>
                <p className="text-3xl font-bold">
                  {parseFloat(optionsData.pcr as any).toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {parseFloat(optionsData.pcr as any) > 1
                    ? "Bullish Signal"
                    : "Bearish Signal"}
                </p>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">Max Pain</h3>
                <p className="text-3xl font-bold">
                  ₹{parseFloat(optionsData.maxPain as any).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Strike Price Level
                </p>
              </Card>

              <Card className="card-premium">
                <h3 className="text-sm text-muted-foreground mb-2">
                  Gamma Exposure
                </h3>
                <p className="text-3xl font-bold">
                  ₹
                  {parseFloat(optionsData.gammaExposure as any).toLocaleString(
                    "en-IN",
                    { maximumFractionDigits: 0 }
                  )}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Total Exposure
                </p>
              </Card>
            </>
          ) : (
            <Card className="card-premium col-span-full">
              <p className="text-muted-foreground">No data available</p>
            </Card>
          )}
        </div>

        {/* Call vs Put Analysis */}
        {optionsData && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Call vs Put Analysis</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Call OI</p>
                <p className="text-lg font-semibold">
                  {(optionsData.callOI / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Put OI</p>
                <p className="text-lg font-semibold">
                  {(optionsData.putOI / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Call IV</p>
                <p className="text-lg font-semibold">
                  {parseFloat(optionsData.callIV as any).toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Put IV</p>
                <p className="text-lg font-semibold">
                  {parseFloat(optionsData.putIV as any).toFixed(2)}%
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Strike Price Details */}
        {optionsData && (
          <Card className="card-premium">
            <h2 className="text-lg font-semibold mb-4">Strike Price Details</h2>
            <div className="overflow-x-auto">
              <table className="market-table">
                <thead>
                  <tr>
                    <th>Strike</th>
                    <th>Call Price</th>
                    <th>Put Price</th>
                    <th>Call Volume</th>
                    <th>Put Volume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">
                      ₹{parseFloat(optionsData.strikePrice as any).toLocaleString("en-IN")}
                    </td>
                    <td>
                      ₹
                      {parseFloat(optionsData.callPrice as any).toLocaleString(
                        "en-IN",
                        { maximumFractionDigits: 2 }
                      )}
                    </td>
                    <td>
                      ₹
                      {parseFloat(optionsData.putPrice as any).toLocaleString(
                        "en-IN",
                        { maximumFractionDigits: 2 }
                      )}
                    </td>
                    <td>{optionsData.callVolume?.toLocaleString("en-IN")}</td>
                    <td>{optionsData.putVolume?.toLocaleString("en-IN")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
