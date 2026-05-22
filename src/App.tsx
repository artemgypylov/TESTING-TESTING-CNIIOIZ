/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import OverviewSection from './components/OverviewSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import RegionsSection from './components/RegionsSection';
import CorrelationSection from './components/CorrelationSection';
import DiagnosticsCalculator from './components/DiagnosticsCalculator';
import RecordsExplorer from './components/RecordsExplorer';

import { 
  DATASET, 
  getYearlyTrend, 
  getSpecialtyAverages, 
  getRegionSummaries 
} from './data';
import { 
  Heart, 
  ShieldAlert, 
  Award, 
  Layers, 
  FileText 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedYear, setSelectedYear] = useState<'all' | 2022 | 2023 | 2024>('all');

  // Dynamically filter data based on selected year
  const filteredDataset = useMemo(() => {
    if (selectedYear === 'all') return DATASET;
    return DATASET.filter(r => r.year === selectedYear);
  }, [selectedYear]);

  // Dynamically calculate metrics for selected year
  const yearlyTrends = useMemo(() => getYearlyTrend(DATASET), []); // trends chart always spans whole timeline
  
  const specialtyTrends = useMemo(() => {
    return getSpecialtyAverages(filteredDataset);
  }, [filteredDataset]);

  const regionSummaries = useMemo(() => {
    return getRegionSummaries(filteredDataset);
  }, [filteredDataset]);

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col justify-between antialiased">
      
      {/* Scrollable Main Layout */}
      <div className="flex-1">
        <Header 
          totalCount={DATASET.length}
          regionCount={15}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
        />

        {/* Content Container Canvas */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Active Tab Router */}
          {activeTab === 'overview' && (
            <OverviewSection yearlyTrends={yearlyTrends} />
          )}

          {activeTab === 'specialties' && (
            <SpecialtiesSection specialtiesData={specialtyTrends} />
          )}

          {activeTab === 'regions' && (
            <RegionsSection regionSummaries={regionSummaries} />
          )}

          {activeTab === 'correlations' && (
            <CorrelationSection dataset={filteredDataset} />
          )}

          {activeTab === 'simulator' && (
            <DiagnosticsCalculator />
          )}

          {activeTab === 'explorer' && (
            <RecordsExplorer dataset={DATASET} selectedYear={selectedYear} />
          )}

        </main>
      </div>

      {/* Corporate Styled Footer */}
      <footer className="bg-brand-sand border-t border-brand-sand-dark py-8 mt-12 text-brand-dark/60 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://static.tildacdn.com/tild3731-6165-4963-b233-616337656263/__.png" 
              alt="ЦНИИОИЗ Logo Mini" 
              className="w-6 h-6 object-contain grayscale opacity-50" 
            />
            <span className="font-bold text-brand-dark tracking-wide uppercase">ЦНИИОИЗ Минздрава России</span>
            <span className="text-brand-sand-dark">|</span>
            <span className="font-mono text-[10px] uppercase tracking-widest font-semibold">Служба методологии медицинского мониторинга</span>
          </div>
          <div className="flex items-center gap-1 font-medium">
            <span>Разработано по заказу Департамента мониторинга, анализа и реформ</span>
            <span className="text-brand-dark/30 mx-1">•</span>
            <span className="font-mono font-bold tracking-widest bg-white px-2 py-0.5 rounded shadow-sm">2026</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
