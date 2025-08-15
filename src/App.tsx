import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { VerificationRecords } from "./pages/VerificationRecords";
import { OperationalRecords } from "./pages/OperationalRecords";
import { FinanceRecords } from "./pages/FinanceRecords";
import { InductionRecords } from "./pages/InductionRecords";
import { TeamRecords } from "./pages/TeamRecords";
import { RozgarDrive } from "./pages/RozgarDrive";
import { FoodDrive } from "./pages/FoodDrive";
import { AftarDrive } from "./pages/AftarDrive";
import { FamilyData } from "./pages/FamilyData";
import { BloodCases } from "./pages/BloodCases";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/verification" element={<VerificationRecords />} />
          <Route path="/operational" element={<OperationalRecords />} />
          <Route path="/finance" element={<FinanceRecords />} />
          <Route path="/induction" element={<InductionRecords />} />
          <Route path="/team" element={<TeamRecords />} />
          <Route path="/rozgar" element={<RozgarDrive />} />
          <Route path="/food" element={<FoodDrive />} />
          <Route path="/aftar" element={<AftarDrive />} />
          <Route path="/family" element={<FamilyData />} />
          <Route path="/blood" element={<BloodCases />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
