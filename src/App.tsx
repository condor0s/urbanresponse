import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Instructor from "./pages/Instructor";
import Mission from "./pages/Mission";
import TrainingTracks from "./pages/TrainingTracks";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Constitution from "./pages/Constitution";
import International from "./pages/International";
import CorporateLearning from "./pages/CorporateLearning";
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
          <Route path="/about" element={<About />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/training-tracks" element={<TrainingTracks />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/constitution" element={<Constitution />} />
          <Route path="/international" element={<International />} />

          <Route path="/corporate-learning" element={<CorporateLearning />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
