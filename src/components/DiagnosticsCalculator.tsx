/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings2, 
  TrendingDown, 
  TrendingUp, 
  CheckCircle2
} from 'lucide-react';

export default function DiagnosticsCalculator() {
  // Baseline actual state (2024 values reported in the analytical note)
  const baseActuals = {
    ambVisits: 9392,
    hospitalizations: 3953,
    alos: 10.4,
    mortality: 2.34,
    satisfaction: 3.84,
  };

  // Slider controls state (percentage improvements / policy intensity)
  const [preventionPolicy, setPreventionPolicy] = useState<number>(10); // 0% to 100%
  const [routingPolicy, setRoutingPolicy] = useState<number>(15);       // 0% to 100%
  const [icuStaffingPolicy, setIcuStaffingPolicy] = useState<number>(5);  // 0% to 100%

  // Compute simulated outcomes based on the statistical rules in report
  // Rule 1: More prevention leads to a growth in ambulatory visits and a REDUCTION in hospitalizations (early detection)
  const simVisits = Math.round(baseActuals.ambVisits + preventionPolicy * 25);
  const simHospitalizations = Math.round(baseActuals.hospitalizations - preventionPolicy * 9 - routingPolicy * 3);

  // Rule 2: Routing policy reduces ALOS (especially in high ALOS zones) and frees up resources
  const simAlos = parseFloat((baseActuals.alos - (routingPolicy * 0.035) - (preventionPolicy * 0.01)).toFixed(2));

  // Rule 3: Intensive care staffing and prevention (less severe patients) reduce Mortality Rate
  const simMortality = parseFloat(
    Math.max(
      1.15,
      baseActuals.mortality - (preventionPolicy * 0.007) - (icuStaffingPolicy * 0.02) - (routingPolicy * 0.004)
    ).toFixed(2)
  );

  // Rule 4: Prevention and intensive care staffing increase patient satisfaction
  const simSatisfaction = parseFloat(
    Math.min(
      4.85,
      baseActuals.satisfaction + (preventionPolicy * 0.006) + (icuStaffingPolicy * 0.012) + (routingPolicy * 0.003)
    ).toFixed(2)
  );

  // Derive target achievements for badges
  const isMortalityTargetMet = simMortality <= 2.15; // Target is below baseline and approaching lowest possible values
  const isPreventionMet = preventionPolicy >= 40;
  const isSatisfactionTargetMet = simSatisfaction >= 4.0;

  // Render descriptive advice text based on values
  const getDecisionSummaryText = () => {
    if (preventionPolicy < 30 && icuStaffingPolicy < 30 && routingPolicy < 30) {
      return 'Текущий курс характеризуется инерционным развитием. Превентивные механизмы слабы, летальность остается стабильно высокой. Рекомендуется активизировать диспансеризацию и оптимизировать ОРИТ.';
    }
    if (preventionPolicy >= 50 && icuStaffingPolicy >= 40) {
      return 'Сбалансированная агрессивная стратегия. Высокие темпы диспансерного наблюдения способствуют раннему выявлению патологий и разгрузке коек, а укрепление ОРИТ радикально снижает госпитальную летальность до рекордных показателей.';
    }
    if (preventionPolicy >= 50 && icuStaffingPolicy < 40) {
      return 'Амбулаторно-ориентированная стратегия. Основной акцент на первичную диагностику дает ощутимый спад госпитализаций. Однако тяжелая категория стационарных больных по-прежнему нуждается в кадровой поддержке ОРИТ.';
    }
    return 'Умеренно-эффективная стратегия. Проводятся точечные реформы маршрутизации и контроля затяжных госпитализаций. Смертность снижается плавно, растет удовлетворенность обслуживаемого контингента.';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-brand-dark font-sans">
      
      {/* Slider Controls (5 Cols) */}
      <div className="lg:col-span-5 bg-brand-sand border border-brand-sand-dark rounded-2xl p-6 space-y-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-coral-600" />
            <span className="text-[10px] font-bold tracking-widest text-coral-600 uppercase">Панель управления KPI</span>
          </div>
          <p className="text-xs text-brand-dark/70 mt-1 font-sans font-semibold">
            Сделайте управленческий выбор, регулируя ползунки государственной политики на 2025 год.
          </p>
        </div>

        {/* Sliders loop */}
        <div className="space-y-6 py-2">
          
          {/* Slider 1 */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-brand-dark flex items-center gap-1.5 font-sans uppercase tracking-tight">
                1. Амбулаторная профилактика
              </span>
              <span className="font-mono text-[10px] font-bold bg-white border border-brand-sand-dark text-coral-600 px-2 py-0.5 rounded-lg shadow-sm">
                +{preventionPolicy}%
              </span>
            </div>
            <p className="text-[10px] text-brand-dark/50 leading-normal font-sans font-semibold">
              Интенсификация диспансеризиции и KPI поликлиник. Сокращает экстренную госпитализацию на ранних этапах.
            </p>
            <input
              type="range"
              min="0"
              max="100"
              value={preventionPolicy}
              onChange={(e) => setPreventionPolicy(Number(e.target.value))}
              className="w-full h-1.5 bg-brand-sand-dark rounded-full appearance-none cursor-pointer accent-coral-500"
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-brand-dark flex items-center gap-1.5 font-sans uppercase tracking-tight">
                2. Реформы маршрутизации
              </span>
              <span className="font-mono text-[10px] font-bold bg-white border border-brand-sand-dark text-coral-600 px-2 py-0.5 rounded-lg shadow-sm">
                +{routingPolicy}%
              </span>
            </div>
            <p className="text-[10px] text-brand-dark/50 leading-normal font-sans font-semibold">
              Разрешает «Воронежскую аномалию» затяжного лечения за счет внедрения четких критериев DRG и быстрого выписывания.
            </p>
            <input
              type="range"
              min="0"
              max="100"
              value={routingPolicy}
              onChange={(e) => setRoutingPolicy(Number(e.target.value))}
              className="w-full h-1.5 bg-brand-sand-dark rounded-full appearance-none cursor-pointer accent-coral-500"
            />
          </div>

          {/* Slider 3 */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-brand-dark flex items-center gap-1.5 font-sans uppercase tracking-tight">
                3. Кадровой резерв и ОРИТ
              </span>
              <span className="font-mono text-[10px] font-bold bg-white border border-brand-sand-dark text-coral-600 px-2 py-0.5 rounded-lg shadow-sm">
                +{icuStaffingPolicy}%
              </span>
            </div>
            <p className="text-[10px] text-brand-dark/50 leading-normal font-sans font-semibold">
              Направление терапевтов и кардиологов в реанимации стационаров «повышенного риска». Прямо снижает экстренную летальность.
            </p>
            <input
              type="range"
              min="0"
              max="100"
              value={icuStaffingPolicy}
              onChange={(e) => setIcuStaffingPolicy(Number(e.target.value))}
              className="w-full h-1.5 bg-brand-sand-dark rounded-full appearance-none cursor-pointer accent-coral-500"
            />
          </div>

        </div>

        {/* Dynamic AI-Officer Recommendation response block */}
        <div className="bg-white border border-brand-sand-dark rounded-xl p-4 space-y-2 mt-2 shadow-sm">
          <h4 className="text-[9px] font-mono font-bold text-brand-dark/50 uppercase tracking-widest leading-none">
            ЗАКЛЮЧЕНИЕ МОДЕЛИ:
          </h4>
          <p className="text-xs text-brand-dark leading-relaxed font-sans mt-1 font-semibold">
            {getDecisionSummaryText()}
          </p>
        </div>

      </div>

      {/* Numerical Predictions Cards (7 Cols) */}
      <div className="lg:col-span-7 bg-white border border-brand-sand-dark rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
        
        <div className="flex justify-between items-center border-b border-brand-sand-dark pb-4">
          <div>
            <h4 className="text-[9px] font-mono font-bold text-brand-dark/50 uppercase tracking-widest">МАТЕМАТИЧЕСКАЯ ПРОЕКЦИЯ РЕФОРМ</h4>
            <h3 className="text-xs font-bold text-brand-dark mt-1 uppercase tracking-wider">Прогноз эффективности на 2025 год</h3>
          </div>
          <span className="bg-coral-600 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-lg border border-coral-600 tracking-wider font-sans shadow-sm shadow-coral-500/20">
            МОДЕЛЬ ЦНИИОИЗ
          </span>
        </div>

        {/* Dual Cards: Baseline actuals vs Projected */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Card 1: 2024 Actual Baseline */}
          <div className="bg-brand-sand border border-brand-sand-dark rounded-xl p-4.5 space-y-4 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-dark border-b border-brand-sand-dark pb-2 flex justify-between items-center">
              <span className="tracking-wide">ФАКТИЧЕСКИ (2024)</span>
              <span className="text-[8px] bg-white border border-brand-sand-dark text-brand-dark/60 px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider">База</span>
            </h4>
            
            <div className="space-y-2.5 font-sans font-bold">
              <div className="flex justify-between text-xs">
                <span className="text-brand-dark/50">Амбулаторные визиты:</span>
                <span className="font-mono font-bold text-brand-dark">{baseActuals.ambVisits} visit.</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-dark/50">Госпитализации:</span>
                <span className="font-mono font-bold text-brand-dark">{baseActuals.hospitalizations} чел.</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-dark/50">Ср. койко-день (ALOS):</span>
                <span className="font-mono font-bold text-brand-dark">{baseActuals.alos} дн.</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-dark/50 font-sans">Летальность (стационар):</span>
                <span className="font-mono font-bold text-coral-600">{baseActuals.mortality}%</span>
              </div>
              <div className="flex justify-between text-xs font-sans">
                <span className="text-brand-dark/50">Удовлетворенность:</span>
                <span className="font-mono font-bold text-brand-dark">{baseActuals.satisfaction} из 5</span>
              </div>
            </div>
          </div>

          {/* Card 2: 2025 Simulated Projection */}
          <div className="bg-brand-dark border border-brand-dark text-white rounded-xl p-4.5 space-y-4 shadow-sm shadow-brand-dark/30">
            <h4 className="text-[10px] font-bold text-brand-sand/80 border-b border-brand-sand/20 pb-2 flex justify-between items-center">
              <span className="tracking-wide text-brand-sand uppercase">ПРОГНОЗ (2025)</span>
              <span className="text-[8px] bg-white text-brand-dark px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider">Симуляция</span>
            </h4>
            
            <div className="space-y-2.5 font-sans font-bold">
              <div className="flex justify-between text-xs">
                <span className="text-brand-sand/60">Амбулаторные визиты:</span>
                <span className="font-mono font-bold text-white flex items-center gap-1">
                  {simVisits} <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-sand/60">Госпитализации:</span>
                <span className="font-mono font-bold text-white flex items-center gap-1">
                  {simHospitalizations} <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-sand/60">Ср. койко-день (ALOS):</span>
                <span className="font-mono font-bold text-white flex items-center gap-1">
                  {simAlos} дн. <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-sand/60">Летальность (стационар):</span>
                <span className="font-mono font-bold text-emerald-400 flex items-center gap-1">
                  {simMortality}% <TrendingDown className="w-4 h-4 text-emerald-400" />
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-brand-sand/60 font-sans">Удовлетворенность:</span>
                <span className="font-mono font-bold text-white flex items-center gap-1">
                  {simSatisfaction} <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic target badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 pt-2 text-[10px]">
          <div className="bg-brand-sand border border-brand-sand-dark rounded-xl p-3 flex items-center gap-2 font-sans shadow-sm">
            <CheckCircle2 className={`w-4 h-4 shrink-0 ${isMortalityTargetMet ? 'text-coral-500 font-bold' : 'text-brand-dark/20'}`} />
            <div>
              <div className="font-bold text-brand-dark leading-none">СМЕРТНОСТЬ &le; 2.15%</div>
              <div className="text-[9px] text-brand-dark/50 mt-1 font-semibold">{isMortalityTargetMet ? 'Цель достигнута' : 'Надо доработать'}</div>
            </div>
          </div>

          <div className="bg-brand-sand border border-brand-sand-dark rounded-xl p-3 flex items-center gap-2 font-sans shadow-sm">
            <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSatisfactionTargetMet ? 'text-emerald-500 font-bold' : 'text-brand-dark/20'}`} />
            <div>
              <div className="font-bold text-brand-dark leading-none font-sans">УДОВЛЕТВОРЕННОСТЬ &ge; 4.0</div>
              <div className="text-[9px] text-brand-dark/50 mt-1 font-semibold">{isSatisfactionTargetMet ? 'Выполнено' : 'Не достигнуто'}</div>
            </div>
          </div>

          <div className="bg-brand-sand border border-brand-sand-dark rounded-xl p-3 flex items-center gap-2 col-span-2 md:col-span-1 font-sans shadow-sm">
            <CheckCircle2 className={`w-4 h-4 shrink-0 ${isPreventionMet ? 'text-emerald-500 font-bold' : 'text-brand-dark/20'}`} />
            <div>
              <div className="font-bold text-brand-dark leading-none font-sans">ПРОФИЛАКТИКА &ge; 40%</div>
              <div className="text-[9px] text-brand-dark/50 mt-1 font-semibold">{isPreventionMet ? 'Выполнено' : 'Низкие вложения'}</div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
