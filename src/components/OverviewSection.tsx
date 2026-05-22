/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  ArrowDownRight, 
  ArrowUpRight, 
  ShieldAlert, 
  Users, 
  Calendar,
  Layers,
  HeartCrack,
  Smile
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { YearTrendSummary } from '../types';

interface OverviewSectionProps {
  yearlyTrends: YearTrendSummary[];
}

export default function OverviewSection({ yearlyTrends }: OverviewSectionProps) {
  // Hardcoded values from the official analytical note to ensure 100% exact styling
  const trendsData = [
    {
      year: '2022 год',
      ambulatoryVisits: 9870,
      hospitalizations: 3711,
      occupancy: 79.1,
      mortality: 2.06,
      satisfaction: 4.04
    },
    {
      year: '2023 год',
      ambulatoryVisits: 9644,
      hospitalizations: 3777,
      occupancy: 79.7,
      mortality: 2.25,
      satisfaction: 3.85
    },
    {
      year: '2024 год',
      ambulatoryVisits: 9392,
      hospitalizations: 3953,
      occupancy: 77.6,
      mortality: 2.34,
      satisfaction: 3.84
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Editorial Introduction Box */}
      <div className="bg-brand-sand border border-brand-sand-dark p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start rounded-2xl">
        <div className="bg-coral-600 text-white rounded-xl p-3 shrink-0 shadow-sm">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-coral-600 uppercase">МЕТОДОЛОГИЧЕСКИЙ ДЕФИЦИТ</span>
          <h2 className="text-lg font-bold text-brand-dark leading-snug uppercase">
            Критический паттерн: дисбаланс первичного и госпитального звеньев
          </h2>
          <p className="text-xs text-brand-dark/70 leading-relaxed max-w-5xl">
            Сокращение числа профилактических визитов в поликлиники (<span className="text-coral-600 font-bold">-4.8%</span>) сопровождается вынужденным ростом числа госпитализаций (<span className="text-brand-dark font-bold">+6.5%</span>). 
            Это свидетельствует о <strong className="text-brand-dark font-bold">снижении эффективности ранней диагностики:</strong> пациенты реже обращаются на начальных стадиях, что утяжеляет поступающий контингент.
            В итоге больничная летальность выросла на <span className="text-coral-600 font-bold">+13.5%</span> на фоне снижения удовлетворенности граждан.
          </p>
        </div>
      </div>

      {/* Grid of Key Diagnostic Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Metric 1 */}
        <div className="bg-brand-sand border border-brand-sand-dark p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">Посещения поликлиник</div>
            <span className="text-coral-600 text-[10px] font-bold tracking-wider flex items-center gap-0.5">
              <TrendingDown className="w-3.5 h-3.5" /> -4.8%
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-3xl font-bold tracking-tight text-brand-dark font-sans">9 392</h3>
            <p className="text-[10px] text-brand-dark/50 mt-1 uppercase tracking-tight font-semibold">визита на 1 поликлинику (2024)</p>
          </div>
          <div className="border-t border-brand-sand-dark pt-3 flex items-center justify-between text-[11px] text-brand-dark/50 font-mono font-semibold">
            <span>2022: 9 870</span>
            <span>→</span>
            <span>2024: 9 392</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-brand-sand border border-brand-sand-dark p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">Госпитализации</div>
            <span className="text-brand-dark text-[10px] font-bold tracking-wider flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +6.5%
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-3xl font-bold tracking-tight text-brand-dark font-sans">3 953</h3>
            <p className="text-[10px] text-brand-dark/50 mt-1 uppercase tracking-tight font-semibold">пациентов на 1 стационар (2024)</p>
          </div>
          <div className="border-t border-brand-sand-dark pt-3 flex items-center justify-between text-[11px] text-brand-dark/50 font-mono font-semibold">
            <span>2022: 3 711</span>
            <span>→</span>
            <span>2024: 3 953</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-brand-sand border border-brand-sand-dark p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">Занятость коек</div>
            <span className="text-brand-dark/60 text-[10px] font-bold tracking-wider flex items-center gap-0.5">
              <Minus className="w-3.5 h-3.5" /> СТАБИЛЬНО
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-3xl font-bold tracking-tight text-brand-dark font-sans">77.6%</h3>
            <p className="text-[10px] text-brand-dark/50 mt-1 uppercase tracking-tight font-semibold">загрузка коечного фонда (2024)</p>
          </div>
          <div className="border-t border-brand-sand-dark pt-3 flex items-center justify-between text-[11px] text-brand-dark/50 font-mono font-semibold">
            <span>2022: 79.1%</span>
            <span>→</span>
            <span>2024: 77.6%</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-brand-sand border border-brand-sand-dark p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">Летальность</div>
            <span className="text-coral-600 text-[10px] font-bold tracking-wider flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +13.5%
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-3xl font-bold tracking-tight text-coral-600 font-sans">2.34%</h3>
            <p className="text-[10px] text-brand-dark/50 mt-1 uppercase tracking-tight font-semibold">средний стационарный замер</p>
          </div>
          <div className="border-t border-brand-sand-dark pt-3 flex items-center justify-between text-[11px] text-brand-dark/50 font-mono font-semibold">
            <span>2022: 2.06%</span>
            <span>→</span>
            <span>2024: 2.34%</span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="bg-brand-sand border border-brand-sand-dark p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">Лояльность граждан</div>
            <span className="text-coral-600 text-[10px] font-bold tracking-wider flex items-center gap-0.5">
              <TrendingDown className="w-3.5 h-3.5" /> СНИЖЕНИЕ
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-3xl font-bold tracking-tight text-brand-dark font-sans">3.84</h3>
            <p className="text-[10px] text-brand-dark/50 mt-1 uppercase tracking-tight font-semibold">индекс удовлетворенности (1-5)</p>
          </div>
          <div className="border-t border-brand-sand-dark pt-3 flex items-center justify-between text-[11px] text-brand-dark/50 font-mono font-semibold">
            <span>2022: 4.04</span>
            <span>→</span>
            <span>2024: 3.84</span>
          </div>
        </div>
      </div>

      {/* Primary Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Prevention vs Treatment Shift */}
        <div className="bg-brand-sand border border-brand-sand-dark rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-start border-b border-brand-sand-dark pb-3">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">РЕСУРСНЫЙ СДВИГ</span>
              <h3 className="text-sm font-bold text-brand-dark mt-1 uppercase">
                Перемещение нагрузки со звена профилактики на стационары
              </h3>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-mono bg-white text-brand-dark px-2 py-1 rounded-md font-bold border border-brand-sand-dark shadow-sm">
              МАСШТАБ 1:1
            </span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trendsData}
                margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFE9DF" />
                <XAxis dataKey="year" stroke="#3F332D" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" orientation="left" stroke="#C9302C" fontSize={11} tickLine={false} domain={[9000, 10200]} />
                <YAxis yAxisId="right" orientation="right" stroke="#3F332D" fontSize={11} tickLine={false} domain={[3500, 4100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#F9F6F0', borderRadius: '12px', border: '1px solid #EFE9DF', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '11px', color: '#3F332D' }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '11px', pt: 10, fontWeight: 'bold' }} />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="ambulatoryVisits" 
                  name="Амбулаторные посещения (ось слева)" 
                  stroke="#C9302C" 
                  strokeWidth={3}
                  activeDot={{ r: 6 }} 
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="hospitalizations" 
                  name="Стационарные госпитализации (ось справа)" 
                  stroke="#3F332D" 
                  strokeWidth={3}
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Clinical Impact & Satisfaction */}
        <div className="bg-brand-sand border border-brand-sand-dark rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-start border-b border-brand-sand-dark pb-3">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-brand-dark/50 uppercase">ДИХОТОМИЯ РЕЗУЛЬТАТОВ</span>
              <h3 className="text-sm font-bold text-brand-dark mt-1 uppercase">
                Смертность контингента и удовлетворенность населения
              </h3>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-mono bg-white text-brand-dark px-2 py-1 rounded-md font-bold border border-brand-sand-dark shadow-sm">
              TREND MAP
            </span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendsData}
                margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorMortality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9302C" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#C9302C" stopOpacity={0.01}/>
                  </linearGradient>
                  <linearGradient id="colorSatisfaction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3F332D" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3F332D" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFE9DF" />
                <XAxis dataKey="year" stroke="#3F332D" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" stroke="#C9302C" fontSize={11} tickLine={false} domain={[1.8, 2.5]} />
                <YAxis yAxisId="right" orientation="right" stroke="#3F332D" fontSize={11} tickLine={false} domain={[3.6, 4.2]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#F9F6F0', borderRadius: '12px', border: '1px solid #EFE9DF', boxShadow: 'none' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                <Area 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="mortality" 
                  name="Больничная летальность (%) (ось слева)" 
                  stroke="#C9302C" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorMortality)" 
                />
                <Area 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="satisfaction" 
                  name="Индекс удовлетворенности (ось справа)" 
                  stroke="#3F332D" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSatisfaction)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Explanatory Technical Audit Notes */}
      <div className="bg-brand-sand-dark/30 border border-brand-sand-dark rounded-2xl p-6 space-y-5">
        <h4 className="text-xs font-mono font-bold text-brand-dark tracking-wider uppercase flex items-center gap-2">
          <Layers className="w-5 h-5 text-coral-600" /> Первичный Опрос и Структура Данных
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-brand-dark/70">
          <div className="space-y-2 border-l-2 border-coral-500/30 pl-4">
            <h5 className="font-bold text-brand-dark uppercase tracking-wide text-[10px]">Изоляция амбулаторного звена</h5>
            <p className="leading-relaxed font-medium">
              Около <strong className="text-brand-dark">250 записей</strong> не имеют коечного фонда и летальности (Поликлиники, МФЦ). Смешивание их с больницами порождает математические искажения.
            </p>
          </div>
          <div className="space-y-2 border-l-2 border-coral-500/30 pl-4">
            <h5 className="font-bold text-brand-dark uppercase tracking-wide text-[10px]">Качество данных (Мусорные записи)</h5>
            <p className="leading-relaxed font-medium">
              Выявлено <strong className="text-brand-dark">31 дефектную запись</strong> с оценкой удовлетворенности «0». Они автоматически изолируются из расчетов средних рейтингов для предотвращения ложного занижения.
            </p>
          </div>
          <div className="space-y-2 border-l-2 border-coral-500/30 pl-4">
            <h5 className="font-bold text-brand-dark uppercase tracking-wide text-[10px]">Стабильность фонда</h5>
            <p className="leading-relaxed font-medium">
              Коечный фонд остается стабильной величиной. Оборот не снижается, нагрузка на врачей сохраняется, но усложнение диагнозов ведет к утяжелению исходов.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
