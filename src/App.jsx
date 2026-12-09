import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";
import PageLayout from "./components/layout/PageLayout";
import Home from "./pages/Home";
import Technology from "./pages/Technology";
import Beckhoff from "./pages/technology/Beckhoff";
import TwinCAT from "./pages/technology/TwinCAT";
import EtherCAT from "./pages/technology/EtherCAT";
import Solutions from "./pages/technology/Solutions";
import Projects from "./pages/Projects";
import MediaCenter from "./pages/MediaCenter";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/technology/beckhoff" element={<Beckhoff />} />
            <Route path="/technology/twincat" element={<TwinCAT />} />
            <Route path="/technology/ethercat" element={<EtherCAT />} />
            <Route path="/technology/solutions" element={<Solutions />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/media" element={<MediaCenter />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Router>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
