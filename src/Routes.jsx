import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PilgrimagePlanner from './pages/pilgrimage-planner';
import CulturalCalendar from './pages/cultural-calendar';
import MonasteryExplorer from './pages/monastery-explorer';
import WisdomArchive from './pages/wisdom-archive';
import VirtualSanctuary from './pages/virtual-sanctuary';
import HomepageSacredGateway from './pages/homepage-sacred-gateway';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CulturalCalendar />} />
        <Route path="/pilgrimage-planner" element={<PilgrimagePlanner />} />
        <Route path="/cultural-calendar" element={<CulturalCalendar />} />
        <Route path="/monastery-explorer" element={<MonasteryExplorer />} />
        <Route path="/wisdom-archive" element={<WisdomArchive />} />
        <Route path="/virtual-sanctuary" element={<VirtualSanctuary />} />
        <Route path="/homepage-sacred-gateway" element={<HomepageSacredGateway />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
