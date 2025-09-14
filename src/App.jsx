import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import FlowAnalysis from './pages/FlowAnalysis';
import Portfolio from './pages/Portfolio';
import DeFiExposure from './pages/DeFiExposure';
import WelcomePage from './pages/WelcomePage';

function App() {
  const { isConnected } = useAccount();

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-bg via-primary-50 to-accent-50">
        {isConnected ? (
          <AppShell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/flow-analysis" element={<FlowAnalysis />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/defi-exposure" element={<DeFiExposure />} />
            </Routes>
          </AppShell>
        ) : (
          <WelcomePage />
        )}
      </div>
    </Router>
  );
}

export default App;