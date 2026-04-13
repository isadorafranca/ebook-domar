import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useRoute } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Sidebar from "./components/Sidebar";
import IntroPage from "./pages/IntroPage";
import ChapterPage from "./pages/ChapterPage";
import ResourcesPage from "./pages/ResourcesPage";

function Router() {
  const [, params] = useRoute("/:page");
  const currentPage = params?.page || "intro";

  return (
    <div className="flex">
      <Sidebar currentPage={currentPage} />
      <main className="flex-1 ml-56">
        <Switch>
          <Route path="/" component={IntroPage} />
          <Route path="/intro" component={IntroPage} />
          <Route path="/resources" component={ResourcesPage} />
          <Route path="/:chapter" component={ChapterPage} />
          <Route path="/404" component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
