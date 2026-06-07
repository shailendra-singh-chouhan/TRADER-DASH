import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown, Plus, Trash2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

export default function Watchlist() {
  const { isAuthenticated } = useAuth();
  const [newSymbol, setNewSymbol] = useState("");
  const [newName, setNewName] = useState("");

  const { data: watchlist, isLoading, refetch } = trpc.watchlist.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const addMutation = trpc.watchlist.add.useMutation({
    onSuccess: () => {
      refetch();
      setNewSymbol("");
      setNewName("");
    },
  });

  const removeMutation = trpc.watchlist.remove.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">Watchlist</h1>
          <p className="text-muted-foreground">
            Sign in to manage your watchlist.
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
          <h1 className="text-3xl font-bold">My Watchlist</h1>
          <p className="text-muted-foreground mt-1">
            Track your favorite stocks and indices
          </p>
        </div>

        {/* Add to Watchlist Form */}
        <Card className="card-premium">
          <h2 className="text-lg font-semibold mb-4">Add to Watchlist</h2>
          <div className="flex gap-2">
            <Input
              placeholder="Symbol (e.g., TCS, INFY)"
              value={newSymbol}
              onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
              className="flex-1"
            />
            <Input
              placeholder="Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={() => {
                if (newSymbol && newName) {
                  addMutation.mutate({
                    symbol: newSymbol,
                    name: newName,
                  });
                }
              }}
              disabled={addMutation.isPending || !newSymbol || !newName}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
        </Card>

        {/* Watchlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading ? (
            <>
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
            </>
          ) : watchlist && watchlist.length > 0 ? (
            watchlist.map((item) => (
              <Card key={item.id} className="card-premium">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{item.symbol}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.name}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMutation.mutate({ symbol: item.symbol })}
                      disabled={removeMutation.isPending}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {item.notes && (
                    <div className="p-3 bg-muted/50 rounded text-sm">
                      <p className="text-muted-foreground">{item.notes}</p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-border text-xs text-muted-foreground">
                    <p>
                      Added:{" "}
                      {new Date(item.addedAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="card-premium col-span-full">
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  Your watchlist is empty
                </p>
                <p className="text-sm text-muted-foreground">
                  Add stocks and indices to track them here
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
