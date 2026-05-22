/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Hospital, 
  Building2, 
  Star,
  AlertTriangle
} from 'lucide-react';
import { MedicalOrganizationRecord } from '../types';

interface RecordsExplorerProps {
  dataset: MedicalOrganizationRecord[];
  selectedYear: 'all' | 2022 | 2023 | 2024;
}

export default function RecordsExplorer({ dataset, selectedYear }: RecordsExplorerProps) {
  // Filters state
  const [search, setSearch] = useState('');
  const [clusterFilter, setClusterFilter] = useState<'all' | 'hospital' | 'ambulatory'>('all');
  const [profileFilter, setProfileFilter] = useState<string>('all');
  const [showOnlyDirty, setShowOnlyDirty] = useState<boolean>(false); // satisfaction = 0 defect
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 12;

  // Selected row for detail review card at the bottom of the table
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  // Sorting columns
  const [sortField, setSortField] = useState<keyof MedicalOrganizationRecord>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Memoized unique profiles
  const profiles = useMemo(() => {
    const list = new Set<string>();
    dataset.forEach(r => list.add(r.profile));
    return Array.from(list).sort();
  }, [dataset]);

  // Handle column sorting toggle
  const handleSort = (field: keyof MedicalOrganizationRecord) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc'); // default to descending for numbers
    }
    setCurrentPage(1);
  };

  // Perform filtration and sorting
  const processedRecords = useMemo(() => {
    let result = [...dataset];

    // Year filter from parent
    if (selectedYear !== 'all') {
      result = result.filter(r => r.year === selectedYear);
    }

    // Cluster filter
    if (clusterFilter !== 'all') {
      result = result.filter(r => r.cluster === clusterFilter);
    }

    // Profile filter
    if (profileFilter !== 'all') {
      result = result.filter(r => r.profile === profileFilter);
    }

    // Search query (case insensitive name or region)
    if (search.trim() !== '') {
      const query = search.toLowerCase();
      result = result.filter(r => 
        r.name.toLowerCase().includes(query) || 
        r.region.toLowerCase().includes(query) ||
        r.id.toLowerCase().includes(query)
      );
    }

    // Isolate satisfaction input defects (31 records)
    if (showOnlyDirty) {
      result = result.filter(r => r.satisfactionRating === 0);
    }

    // Sorting implementation
    result.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      }
      
      // Strings comparison
      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();
      if (strA < strB) return sortOrder === 'asc' ? -1 : 1;
      if (strA > strB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [dataset, selectedYear, clusterFilter, profileFilter, search, showOnlyDirty, sortField, sortOrder]);

  // Adjust pagination when dataset changes
  const totalPages = Math.ceil(processedRecords.length / rowsPerPage) || 1;
  const paginatedRecords = useMemo(() => {
    const startIdx = (currentPage - 1) * rowsPerPage;
    return processedRecords.slice(startIdx, startIdx + rowsPerPage);
  }, [processedRecords, currentPage]);

  const selectedRecord = useMemo(() => {
    if (!selectedRowId) return null;
    return dataset.find(r => r.id === selectedRowId) || null;
  }, [dataset, selectedRowId]);

  return (
    <div className="space-y-6 animate-fade-in text-brand-dark font-sans">
      
      {/* Search Toolbar */}
      <div className="bg-brand-sand border border-brand-sand-dark rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-brand-dark/40" />
            <input
              type="text"
              placeholder="ПОИСК ПО НАЗВАНИЮ МО, РЕГИОНУ ИЛИ ID (НАПРИМЕР, MO-100021)..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs font-bold uppercase bg-white border border-brand-sand-dark rounded-xl pl-9 pr-4 py-2.5 my-0.5 focus:outline-none focus:border-coral-500 transition-colors placeholder:text-brand-dark/40 placeholder:font-bold"
            />
          </div>

          {/* Quick toggle list of Dirty entries */}
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs select-none">
              <input
                type="checkbox"
                checked={showOnlyDirty}
                onChange={(e) => { setShowOnlyDirty(e.target.checked); setCurrentPage(1); }}
                className="rounded text-coral-600 border-brand-sand-dark focus:ring-coral-500 w-4 h-4 cursor-pointer"
              />
              <span className="text-brand-dark font-bold flex items-center gap-1.5 text-[10px] tracking-wide uppercase">
                <AlertTriangle className="w-4 h-4 text-coral-500" /> ТОЛЬКО ДЕФЕКТЫ ВВОДА (31)
              </span>
            </label>
          </div>

        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-brand-sand-dark">
          
          {/* Cluster Select */}
          <div>
            <label className="text-[9px] font-mono font-bold text-brand-dark/50 uppercase tracking-widest block mb-1">Звено медицинской помощи:</label>
            <select
              value={clusterFilter}
              onChange={(e) => { setClusterFilter(e.target.value as any); setCurrentPage(1); }}
              className="w-full text-xs font-bold bg-white border border-brand-sand-dark rounded-xl p-2.5 focus:outline-none focus:border-coral-500 transition-colors cursor-pointer"
            >
              <option value="all">Все звенья (стационар + амб.)</option>
              <option value="hospital">🏥 Стационары (ЦРБ, Городские/Областные)</option>
              <option value="ambulatory">⚕️ Первичное амбулаторное звено</option>
            </select>
          </div>

          {/* Clinical Profile Select */}
          <div>
            <label className="text-[9px] font-mono font-bold text-brand-dark/50 uppercase tracking-widest block mb-1">Клинический профиль отделения:</label>
            <select
              value={profileFilter}
              onChange={(e) => { setProfileFilter(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs font-bold bg-white border border-brand-sand-dark rounded-xl p-2.5 focus:outline-none focus:border-coral-500 transition-colors cursor-pointer"
            >
              <option value="all">Все профили ({profiles.length})</option>
              {profiles.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Records Counter Output */}
          <div className="bg-white rounded-xl p-3 flex flex-col justify-center border border-brand-sand-dark px-4 shadow-sm">
            <span className="text-[9px] text-brand-dark/50 font-mono leading-none tracking-widest uppercase font-bold">РЕЕСТРОВЫЙ СРЕЗ ФИЛЬТРАЦИИ</span>
            <div className="text-xs font-bold text-brand-dark leading-tight mt-1 items-center font-mono uppercase">
              {processedRecords.length} записей из {dataset.length}
            </div>
          </div>

        </div>
      </div>

      {/* Main Dataset Table with sorting and details */}
      <div className="bg-white border border-brand-sand-dark rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between min-h-[500px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-sand border-b border-brand-sand-dark text-[10px] font-bold text-brand-dark/60 uppercase tracking-wider select-none">
                <th className="py-4 px-5 cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('id')}>
                  ID {sortField === 'id' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-5 cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('name')}>
                  Название МО {sortField === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-4 cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('region')}>
                  Регион {sortField === 'region' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-4 text-center cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('beds')}>
                  Койки {sortField === 'beds' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-4 text-center cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('hospitalizedCount')}>
                  Объем {sortField === 'hospitalizedCount' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-4 text-center cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('alos')}>
                  ALOS {sortField === 'alos' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-4 text-center cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('mortalityRate')}>
                  Летальность {sortField === 'mortalityRate' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="py-4 px-5 text-center cursor-pointer hover:bg-brand-sand-dark/20 transition-colors" onClick={() => handleSort('satisfactionRating')}>
                  Удовл. {sortField === 'satisfactionRating' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-sand-dark/50 text-[11.5px] leading-tight">
              {paginatedRecords.map((row) => {
                const isSelected = selectedRowId === row.id;
                const isAmbulatory = row.cluster === 'ambulatory';
                const isAnomaly = row.satisfactionRating === 0;

                return (
                  <tr 
                    key={row.id} 
                    onClick={() => {
                      if (selectedRowId === row.id) {
                        setSelectedRowId(null);
                      } else {
                        setSelectedRowId(row.id);
                      }
                    }}
                    className={`hover:bg-brand-sand/50 transition-colors cursor-pointer ${
                      isSelected ? 'bg-brand-sand font-bold' : isAnomaly ? 'bg-coral-50' : 'font-semibold'
                    }`}
                  >
                    <td className="py-3 px-5 font-mono font-bold text-brand-dark">{row.id}</td>
                    <td className="py-3 px-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-brand-dark text-xs truncate max-w-xs">{row.name}</span>
                        <span className="text-[10px] text-brand-dark/50 uppercase mt-0.5">Профиль: {row.profile} ({row.year})</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-brand-dark/80">{row.region}</td>
                    <td className="py-3 px-4 text-center font-mono text-brand-dark">
                      {isAmbulatory ? <span className="text-brand-dark/30">—</span> : row.beds}
                    </td>
                    <td className="py-3 px-4 text-center font-mono">
                      {isAmbulatory ? (
                        <span className="text-brand-dark/80">{row.visitsCount} виз.</span>
                      ) : (
                        <span className="text-brand-dark/80">{row.hospitalizedCount} чел.</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center font-mono text-brand-dark/80">
                      {isAmbulatory ? <span className="text-brand-dark/30">—</span> : `${row.alos} дн.`}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {isAmbulatory ? (
                        <span className="text-brand-dark/30">—</span>
                      ) : (
                        <span className={`font-mono font-bold ${
                          row.mortalityRate >= 4.0 ? 'text-coral-600' : 'text-brand-dark'
                        }`}>
                          {row.mortalityRate}%
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-5 text-center">
                      {isAnomaly ? (
                        <span className="bg-coral-100 text-coral-700 text-[9px] font-mono px-2 py-1 rounded shadow-sm shadow-coral-500/10 font-bold tracking-wider">
                          ДЕФЕКТ 0
                        </span>
                      ) : (
                        <div className="flex items-center justify-center gap-1 text-brand-dark font-bold font-mono">
                          <Star className="w-3.5 h-3.5 fill-coral-500 text-coral-500 shrink-0" />
                          <span>{row.satisfactionRating}</span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {paginatedRecords.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-brand-dark/40 font-bold uppercase">
                    Нет медицинских организаций, подходящих под критерии.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dynamic Pagination Controls Bar */}
        <div className="bg-brand-sand border-t border-brand-sand-dark px-6 py-4 flex items-center justify-between text-xs select-none shadow-inner shadow-brand-sand-dark/10">
          <div className="text-brand-dark/60 font-bold">
            ПОКАЗАНО <span className="font-mono text-brand-dark font-black">{(currentPage - 1) * rowsPerPage + 1}</span> - <span className="font-mono text-brand-dark font-black">{Math.min(currentPage * rowsPerPage, processedRecords.length)}</span> ИЗ <span className="font-mono text-brand-dark font-black">{processedRecords.length}</span> МО
          </div>
          <div className="flex items-center gap-2">
            <button
              id="prev-page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="p-1 px-3 border border-brand-sand-dark bg-white rounded-lg text-brand-dark font-bold hover:bg-brand-sand-dark/20 disabled:opacity-40 transition-all cursor-pointer shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono font-bold text-brand-dark px-2 text-xs">
              {currentPage} / {totalPages}
            </span>
            <button
              id="next-page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="p-1 px-3 border border-brand-sand-dark bg-white rounded-lg text-brand-dark font-bold hover:bg-brand-sand-dark/20 disabled:opacity-40 transition-all cursor-pointer shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Record Information Inspector */}
      {selectedRecord && (
        <div className="bg-brand-sand border-l-4 border-l-coral-600 border border-brand-sand-dark rounded-r-2xl p-6 space-y-4 animate-slide-up shadow-sm">
          <div className="flex items-center justify-between border-b border-brand-sand-dark pb-4 w-full gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white border border-brand-sand-dark rounded-xl p-2.5 text-coral-600 shadow-sm shrink-0">
                {selectedRecord.cluster === 'hospital' ? <Hospital className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[9px] font-mono font-bold text-brand-dark/50 uppercase tracking-widest block leading-none">ИНСПЕКТОР МОНИТОРИНГА ЦНИИОИЗ</span>
                <h4 className="font-black text-brand-dark text-sm uppercase tracking-wide mt-1.5">{selectedRecord.name}</h4>
              </div>
            </div>
            <div className="text-right shrink-0 hidden sm:block">
              <span className="text-[9px] text-brand-dark/50 font-mono block font-bold mb-1">ПОРТФЕЛЬНЫЙ HOMEP</span>
              <span className="text-xs font-mono font-bold bg-white px-3 py-1.5 border border-brand-sand-dark rounded-lg text-brand-dark leading-none shadow-sm">{selectedRecord.id}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-brand-dark/60 block font-bold text-[10px] uppercase">Субъект РФ:</span>
              <span className="font-bold text-brand-dark truncate block max-w-full" title={selectedRecord.region}>{selectedRecord.region}</span>
            </div>
            <div className="space-y-1">
              <span className="text-brand-dark/60 block font-bold text-[10px] uppercase">Отчетный период:</span>
              <span className="font-bold text-brand-dark font-mono">{selectedRecord.year} год</span>
            </div>
            <div className="space-y-1">
              <span className="text-brand-dark/60 block font-bold text-[10px] uppercase truncate w-full" title="Линейный профиль:">Линейный профиль:</span>
              <span className="font-bold text-brand-dark truncate block max-w-full" title={selectedRecord.profile}>{selectedRecord.profile}</span>
            </div>
            <div className="space-y-1">
              <span className="text-brand-dark/60 block font-bold font-mono text-[10px] uppercase truncate w-full" title="Штат персонала (врачи):">Штат (врачи):</span>
              <span className="font-bold text-brand-dark font-mono">{selectedRecord.doctorsCount} сотр.</span>
            </div>
          </div>

          <div className="bg-white border border-brand-sand-dark rounded-xl p-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono shadow-sm">
            <div>
              <span className="text-[9px] text-brand-dark/50 block font-bold truncate">МЕСТНЫЙ ФОНД КОЕК:</span>
              <span className="font-bold text-brand-dark mt-0.5 block">
                {selectedRecord.beds > 0 ? `${selectedRecord.beds} коек` : 'Отсутствует (Амб.)'}
              </span>
            </div>
            <div>
              <span className="text-[9px] text-brand-dark/50 block font-bold truncate">НАГРУЗКА В ГОД:</span>
              <span className="font-bold text-brand-dark mt-0.5 block">
                {selectedRecord.cluster === 'hospital' 
                  ? `${selectedRecord.hospitalizedCount} госпит.` 
                  : `${selectedRecord.visitsCount} посещ.`
                }
              </span>
            </div>
            <div>
              <span className="text-[9px] text-brand-dark/50 block font-bold truncate">СРЕДНИЙ КОЙКО-ДЕНЬ:</span>
              <span className="font-bold text-brand-dark mt-0.5 block">
                {selectedRecord.alos > 0 ? `${selectedRecord.alos} суток` : '—'}
              </span>
            </div>
            <div>
              <span className="text-[9px] text-brand-dark/50 block font-bold truncate">БОЛЬНИЧНАЯ ЛЕТАЛЬНОСТЬ:</span>
              <span className="font-bold text-coral-600 mt-0.5 block">
                {selectedRecord.cluster === 'hospital' ? `${selectedRecord.mortalityRate}%` : '0% (Амб.)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="border border-brand-sand-dark bg-white rounded-xl p-4 shadow-sm flex flex-col justify-center">
              <span className="text-[9px] text-brand-dark/60 block uppercase font-mono tracking-wider font-bold">Экстренные госпитализации:</span>
              <span className="font-mono font-bold text-brand-dark mt-1.5 block">{selectedRecord.emergencyShare > 0 ? `${selectedRecord.emergencyShare}%` : '—'}</span>
            </div>
            <div className="border border-brand-sand-dark bg-white rounded-xl p-4 shadow-sm flex flex-col justify-center">
              <span className="text-[9px] text-brand-dark/60 block uppercase font-mono tracking-wider font-bold">Повторные (30 дн.):</span>
              <span className="font-mono font-bold text-brand-dark mt-1.5 block">{selectedRecord.rehospitalizationShare > 0 ? `${selectedRecord.rehospitalizationShare}%` : '—'}</span>
            </div>
            <div className="border border-brand-sand-dark bg-white rounded-xl p-4 shadow-sm flex flex-col justify-center">
              <span className="text-[9px] text-brand-dark/60 block uppercase font-mono tracking-wider font-bold">Оценка удовлетворенности (1-5):</span>
              <span className="font-mono font-black text-coral-500 mt-1.5 block flex items-center gap-1 top-0.5 relative">
                {selectedRecord.satisfactionRating === 0 ? 'Дефект ввода' : (
                  <>
                    <Star className="w-3.5 h-3.5 fill-coral-500 -top-px relative" /> {selectedRecord.satisfactionRating}
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
