import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/Dashboard";
import Watchlist from "@/pages/Watchlist";
import Charts from "@/pages/Charts";
import SmartMoney from "@/pages/SmartMoney";
import Options from "@/pages/Options";
import News from "@/pages/News";
import Portfolio from "@/pages/Portfolio";
import Patterns from "@/pages/Patterns";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/watchlist"} component={Watchlist} />
      <Route path={"/charts"} component={Charts} />
      <Route path={"/smart-money"} component={SmartMoney} />
      <Route path={"/options"} component={Options} />
      <Route path={"/news"} component={News} />
      <Route path={"/portfolio"} component={Portfolio} />
      <Route path={"/patterns"} component={Patterns} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
