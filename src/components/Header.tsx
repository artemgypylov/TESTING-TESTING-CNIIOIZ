/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Building2, MapPin, Database, Award, Calendar } from 'lucide-react';

interface HeaderProps {
  totalCount: number;
  regionCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedYear: 'all' | 2022 | 2023 | 2024;
  setSelectedYear: (year: 'all' | 2022 | 2023 | 2024) => void;
}

export default function Header({
  totalCount,
  regionCount,
  activeTab,
  setActiveTab,
  selectedYear,
  setSelectedYear
}: HeaderProps) {
  const tabs = [
    { id: 'overview', label: 'ДИНАМИКА (2022-2024)', icon: '📊' },
    { id: 'specialties', label: 'ПРОФИЛЬНАЯ СТРУКТУРА', icon: '🩺' },
    { id: 'regions', label: 'РЕГИОНАЛЬНЫЙ БЕНЧМАРК', icon: '🗺️' },
    { id: 'correlations', label: 'КОРРЕЛЯЦИОННЫЙ АНАЛИЗ', icon: '🧮' },
    { id: 'simulator', label: 'УПРАВЛЕНЧЕСКИЙ СИМУЛЯТОР', icon: '💡' },
    { id: 'explorer', label: 'РЕЕСТР МО (1050 ЗАПИСЕЙ)', icon: '🔍' },
  ];

  return (
    <header className="bg-hero-gradient relative border-b border-brand-sand-dark sticky top-0 z-40 overflow-hidden">
      <div className="absolute inset-0 pattern-plus opacity-70 pointer-events-none mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between pt-10 pb-4 gap-6">
          {/* Logo & Title */}
          <div className="flex items-start gap-5">
            <img 
              src="https://static.tildacdn.com/tild3731-6165-4963-b233-616337656263/__.png" 
              alt="ЦНИИОИЗ Logo" 
              className="w-16 h-16 object-contain hidden sm:block drop-shadow-sm" 
            />
            <div>
              <div className="flex items-center gap-2.5 mb-1.5 animate-fade-in">
                <span className="text-[10px] font-bold tracking-[0.1em] text-coral-600 uppercase bg-[#F9F6F0]/80 px-2 py-0.5 rounded-full border border-coral-500/20 backdrop-blur-sm">
                  АНАЛИТИЧЕСКАЯ ЗАПИСКА 2022–2024
                </span>
                <span className="bg-white/60 text-brand-dark text-[9px] px-2 py-0.5 rounded-full font-mono font-semibold border border-brand-sand-dark shadow-sm">
                  v1.2.5
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight uppercase leading-none">
                Эффективность медицинских<br className="hidden md:block"/> организаций РФ
              </h1>
              <p className="text-sm text-brand-dark/70 mt-2 max-w-2xl font-medium tracking-wide">
                Методологический мониторинг ресурсов и исходов лечения стационарного и амбулаторного звена субъектов РФ.
              </p>
            </div>
          </div>

          {/* Quick Meta-stats and Year Selector */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-5 items-start sm:items-center bg-white/70 backdrop-blur-md border border-white/50 p-4 rounded-3xl shadow-sm">
            <div className="flex gap-5 divide-x divide-brand-sand-dark/60">
              <div>
                <p className="text-[9px] text-brand-dark/50 uppercase tracking-[0.1em] font-bold">Выборка данных</p>
                <p className="text-sm font-bold text-coral-600 mt-0.5">1,050 записей</p>
              </div>
              <div className="pl-5">
                <p className="text-[9px] text-brand-dark/50 uppercase tracking-[0.1em] font-bold">География</p>
                <p className="text-sm font-bold text-coral-600 mt-0.5">15 субъектов РФ</p>
              </div>
              <div className="pl-5 hidden md:block">
                <p className="text-[9px] text-brand-dark/50 uppercase tracking-[0.1em] font-bold">Источник</p>
                <p className="text-sm font-bold text-brand-dark mt-0.5">ЦНИИОИЗ</p>
              </div>
            </div>

            {/* Year Selector */}
            <div className="bg-[#F9F6F0] border p-1 rounded-2xl flex items-center gap-1 shadow-inner border-brand-sand-dark/50 sm:ml-2">
              {(['all', 2022, 2023, 2024] as const).map((yr) => (
                <button
                  key={yr}
                  onClick={() => setSelectedYear(yr)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer tracking-wide ${
                    selectedYear === yr
                      ? 'bg-white text-coral-600 shadow-sm border border-brand-sand-dark'
                      : 'text-brand-dark/60 hover:text-brand-dark hover:bg-white/50'
                  }`}
                >
                  {yr === 'all' ? 'ВСЕ ГОДЫ' : yr}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex overflow-x-auto scrollbar-none mt-2 -mx-4 px-4 sm:mx-0 sm:px-0 relative pt-2">
          <nav className="flex space-x-2 py-2 min-w-max">
            {tabs.map((tab) => {
              const rActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-2 px-4 text-[11px] font-bold uppercase tracking-wider rounded-2xl transition-all cursor-pointer ${
                    rActive
                      ? 'bg-coral-500 text-white shadow-md shadow-coral-500/25 border border-coral-600 scale-100'
                      : 'bg-white/50 border border-white/60 text-brand-dark hover:bg-white/90 hover:scale-105'
                  }`}
                >
                  <span className="text-sm">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
