import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Header } from "./components/Header";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";

import Index from "./pages/Index";
import Features from "./pages/Features";
import Process from "./pages/Process";
import Insights from "./pages/Insights";
import Reports from "./pages/Reports";
import Standards from "./pages/Standards";
import Dashboard from "./pages/Dashboard";
import MLPredictor from "./pages/MLPredictor";
import Compliance from "./pages/Compliance";
import NotFound from "./pages/NotFound";

import ChatBot from "@/components/ChatBot";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          {/* Global Notifications */}
          <Toaster />
          <Sonner />

          <BrowserRouter>
            {/* Persistent Header */}
            <Header />

            {/* Page Routes */}
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/features" element={<Features />} />
              <Route path="/process" element={<Process />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/standards" element={<Standards />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/ml" element={<MLPredictor />} />
              <Route path="/compliance" element={<Compliance />} />
              <Route path="*" element={<NotFound />} />
            </Routes>

            {/* Floating ChatBot (visible globally) */}
            <ChatBot />
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
