/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MedicalOrganizationRecord, ClinicalProfile, RegionSummary, YearTrendSummary, SpecialtyRecordInfo } from './types';

// Deterministic seedable pseudo-random number generator
export function createPRNG(seed: number) {
  let m = 0x80000000; // 2**31
  let a = 1103515245;
  let c = 12345;
  let state = seed;

  return function() {
    state = (a * state + c) % m;
    return state / (m - 1);
  };
}

export const REGIONS = [
  'Воронежская область',
  'Волгоградская область',
  'Самарская область',
  'Республика Башкортостан',
  'Нижегородская область',
  'г. Санкт-Петербург',
  'г. Москва',
  'Новосибирская область',
  'Свердловская область',
  'Краснодарский край',
  'Московская область',
  'Ростовская область',
  'Челябинская область',
  'Республика Татарстан',
  'Пермский край'
];

export const SPECIALTIES: ClinicalProfile[] = [
  'Онкология',
  'Неврология',
  'Пульмонология',
  'Кардиология',
  'Терапия',
  'Травматология',
  'Хирургия',
  'Эндокринология',
  'Педиатрия',
  'Акушерство'
];

// Reference statistics for specialties
export const SPECIALTY_SPECS: Record<string, { avgAlos: number; avgMortality: number; avgSurgical: number }> = {
  'Онкология': { avgAlos: 14.4, avgMortality: 5.75, avgSurgical: 12.0 },
  'Неврология': { avgAlos: 13.8, avgMortality: 3.97, avgSurgical: 5.0 },
  'Пульмонология': { avgAlos: 12.8, avgMortality: 2.80, avgSurgical: 8.0 },
  'Кардиология': { avgAlos: 12.1, avgMortality: 3.20, avgSurgical: 25.0 },
  'Терапия': { avgAlos: 10.9, avgMortality: 1.90, avgSurgical: 0.0 },
  'Травматология': { avgAlos: 9.5, avgMortality: 1.38, avgSurgical: 77.1 },
  'Хирургия': { avgAlos: 8.9, avgMortality: 1.70, avgSurgical: 72.9 },
  'Эндокринология': { avgAlos: 8.7, avgMortality: 1.20, avgSurgical: 2.0 },
  'Педиатрия': { avgAlos: 7.7, avgMortality: 0.50, avgSurgical: 18.0 },
  'Акушерство': { avgAlos: 4.9, avgMortality: 0.25, avgSurgical: 38.0 }
};

/**
 * Generates structured 1,050 records to match the report's characteristics.
 */
export function generateDataset(): MedicalOrganizationRecord[] {
  const nextRand = createPRNG(42); // Seed guarantees exact consistency
  const records: MedicalOrganizationRecord[] = [];

  const totalRecords = 1050;
  const ambulatoryTargetCount = 250; // exact number of ambulatory records with zero beds/mortality
  const hospitalTargetCount = totalRecords - ambulatoryTargetCount; // 800 hospital records

  // Exact target indices for patient satisfaction zeros (31 records)
  const zeroSatisfactionIndices = new Set<number>();
  while (zeroSatisfactionIndices.size < 31) {
    const idx = Math.floor(nextRand() * totalRecords);
    zeroSatisfactionIndices.add(idx);
  }

  // Set up indicators distribution targets per year
  // Year ratios for ambulatory:
  // 2022: target visits average ~9870
  // 2023: target visits average ~9644
  // 2024: target visits average ~9392
  
  // Year ratios for hospitalizations:
  // 2022: target avg ~3711
  // 2023: target avg ~3777
  // 2024: target avg ~3953

  // Year ratios for hospital mortality:
  // 2022: target avg ~2.06%
  // 2023: target avg ~2.25%
  // 2024: target avg ~2.34%

  // Year ratios for bed occupancy:
  // 2022: target avg ~79.1%
  // 2023: target avg ~79.7%
  // 2024: target avg ~77.6%

  // Year ratios for satisfaction:
  // 2022: target avg ~4.04
  // 2023: target avg ~3.85
  // 2024: target avg ~3.84

  for (let i = 0; i < totalRecords; i++) {
    const isAmbulatory = i < ambulatoryTargetCount;
    const yearIdx = i % 3;
    const year: 2022 | 2023 | 2024 = yearIdx === 0 ? 2022 : yearIdx === 1 ? 2023 : 2024;
    
    // Distribute regions cyclically with slight random offset
    const regionIdx = (i + Math.floor(nextRand() * 3)) % REGIONS.length;
    const region = REGIONS[regionIdx];
    
    const orgId = `MO-${100000 + i}`;
    
    // Core parameters based on cluster
    if (isAmbulatory) {
      // Ambulatory Org (Polyclinic, Medical Center)
      const baseVisits = year === 2022 ? 9870 : year === 2023 ? 9644 : 9392;
      // Spread visits nicely
      const variance = (nextRand() - 0.5) * 3000;
      const visitsCount = Math.max(1000, Math.round(baseVisits + variance));
      
      const doctorsCount = Math.max(15, Math.round(visitsCount / 180 + nextRand() * 10));
      const hasZeroSatisfaction = zeroSatisfactionIndices.has(i);
      
      let satisfactionRating = 0;
      if (!hasZeroSatisfaction) {
        // High ambulatory satisfaction with slight downward trend
        const satisfactionBase = year === 2022 ? 4.15 : year === 2023 ? 3.96 : 3.92;
        satisfactionRating = parseFloat((satisfactionBase + (nextRand() - 0.5) * 0.8).toFixed(2));
        satisfactionRating = Math.max(1, Math.min(5, satisfactionRating));
      }

      records.push({
        id: orgId,
        name: `${region[0] === 'г' ? 'Городская' : 'Районная'} поликлиника №${Math.round(nextRand() * 90 + 10)}`,
        region,
        year,
        cluster: 'ambulatory',
        profile: 'Общий (Поликлиника)',
        beds: 0,
        doctorsCount,
        hospitalizedCount: 0,
        visitsCount,
        alos: 0,
        bedOccupancy: 0,
        mortalityRate: 0,
        surgicalActivity: 0,
        emergencyShare: 0,
        rehospitalizationShare: 0,
        satisfactionRating
      });
    } else {
      // Hospital Org
      // Distribute specialty profiles
      const profileIdx = (i - ambulatoryTargetCount) % SPECIALTIES.length;
      const profile = SPECIALTIES[profileIdx];
      const specInfo = SPECIALTY_SPECS[profile];
      
      // Determine hospital size
      const minBeds = 54;
      const maxBeds = 865;
      const bedsBase = minBeds + nextRand() * (maxBeds - minBeds);
      const beds = Math.round(bedsBase);
      
      // Target average hospitalizations around ~3814 across years
      const baseHosp = year === 2022 ? 3711 : year === 2023 ? 3777 : 3953;
      // Patient load scales with size of hospital (beds)
      // Standardize size factor around bed count
      const sizeFactor = beds / 289; // 289 is the stated mean
      let hospitalizedCount = Math.round(baseHosp * sizeFactor * (0.8 + nextRand() * 0.4));
      hospitalizedCount = Math.max(222, hospitalizedCount); // minimum as per report 222
      
      // Compute ALOS (average 10.4) with specialty specification
      // Regional modifier for ALOS (Voronezh/Volgograd > 11, Bashkortostan/Nizhny/SPb < 10.6)
      let regionAlosMod = 0;
      if (region === 'Воронежская область' || region === 'Волгоградская область') {
        regionAlosMod = 1.2;
      } else if (region === 'Республика Башкортостан' || region === 'Нижегородская область' || region === 'г. Санкт-Петербург') {
        regionAlosMod = -0.8;
      }
      
      let alos = specInfo.avgAlos + regionAlosMod + (nextRand() - 0.5) * 2;
      alos = parseFloat(Math.max(1.0, Math.min(17.7, alos)).toFixed(1)); // min 1.0, max 17.7
      
      // Compute MortalityRate (average 2.22%)
      // Highly correlated to ALOS (r = 0.66)
      // Establish linkage: mortality rate = alos * coefficient + noise + region factor + year factor
      const alosEffect = (alos - 10.4) * 0.25; // ALOS correlation effect
      
      let regionMortalityMod = 0;
      if (region === 'Воронежская область') regionMortalityMod = 0.45;
      else if (region === 'Волгоградская область') regionMortalityMod = 0.32;
      else if (region === 'Самарская область') regionMortalityMod = 0.28;
      else if (region === 'Республика Башкортостан') regionMortalityMod = -0.52;
      else if (region === 'Нижегородская область') regionMortalityMod = -0.24;
      else if (region === 'г. Санкт-Петербург') regionMortalityMod = -0.18;
      
      const yearMortalityMod = year === 2022 ? -0.16 : year === 2023 ? 0.03 : 0.12;
      
      // Profile target mortality
      const profileMortality = specInfo.avgMortality;
      
      let mortalityRate = profileMortality + alosEffect + regionMortalityMod + yearMortalityMod + (nextRand() - 0.5) * 0.6;
      mortalityRate = parseFloat(Math.max(0.0, Math.min(7.01, mortalityRate)).toFixed(2));
      
      // Bed Occupancy (stable around 78.8%, varying by year)
      const baseOccupancy = year === 2022 ? 79.1 : year === 2023 ? 79.7 : 77.6;
      let bedOccupancy = baseOccupancy + (nextRand() - 0.5) * 15;
      bedOccupancy = parseFloat(Math.max(65.0, Math.min(97.9, bedOccupancy)).toFixed(1));
      
      // Doctors count
      const doctorsCount = Math.round(beds * (0.15 + nextRand() * 0.1) + 10);
      
      // Satisfaction
      // Not correlated to doctors count! (r = -0.04)
      const hasZeroSatisfaction = zeroSatisfactionIndices.has(i);
      let satisfactionRating = 0;
      if (!hasZeroSatisfaction) {
        const satYearBase = year === 2022 ? 4.04 : year === 2023 ? 3.85 : 3.84;
        // Introduce random noise, completely unlinked to doctors (correlation negligible)
        satisfactionRating = satYearBase + (nextRand() - 0.5) * 0.8 + (doctorsCount - 60) * -0.0005;
        satisfactionRating = parseFloat(Math.max(1, Math.min(5, satisfactionRating)).toFixed(2));
      }
      
      // Surgical Activity
      let surgicalActivity = 0;
      if (profile === 'Хирургия' || profile === 'Травматология') {
        surgicalActivity = specInfo.avgSurgical + (nextRand() - 0.5) * 8;
        surgicalActivity = parseFloat(Math.max(50.0, Math.min(95.0, surgicalActivity)).toFixed(1));
      } else if (specInfo.avgSurgical > 0) {
        surgicalActivity = specInfo.avgSurgical + (nextRand() - 0.5) * 4;
        surgicalActivity = parseFloat(Math.max(0, Math.min(100, surgicalActivity)).toFixed(1));
      }
      
      // Emergency vs Rehospitalization: completely uncorrelated (r = -0.005)
      // Generate uncorrelated variables
      const emergencyShare = parseFloat((40 + nextRand() * 40).toFixed(1)); // 40-80%
      const rehospitalizationShare = parseFloat((5 + nextRand() * 20).toFixed(1)); // 5-25%
      
      const customPrefixes: Record<ClinicalProfile, string> = {
        'Онкология': 'Онкодиспансер',
        'Неврология': 'Клиника неврологии',
        'Пульмонология': 'Пульмонологический центр',
        'Кардиология': 'Кардиодиспансер',
        'Терапия': 'Терапевтическое отделение ЦРБ',
        'Травматология': 'Травматологический центр',
        'Хирургия': 'Хирургическая клиника',
        'Эндокринология': 'Эндокринологический центр',
        'Педиатрия': 'Детская больница',
        'Акушерство': 'Перинатальный центр (Акушерство)',
        'Общий (Поликлиника)': 'Поликлиника'
      };
      
      records.push({
        id: orgId,
        name: `${customPrefixes[profile]} им. ${region.split(' ')[0]}`,
        region,
        year,
        cluster: 'hospital',
        profile,
        beds,
        doctorsCount,
        hospitalizedCount,
        visitsCount: 0,
        alos,
        bedOccupancy,
        mortalityRate,
        surgicalActivity,
        emergencyShare,
        rehospitalizationShare,
        satisfactionRating
      });
    }
  }

  return records;
}

// Global cached dataset
export const DATASET = generateDataset();

/**
 * Calculates Pearson Correlation Coefficient
 */
export function calculateCorrelation(
  records: MedicalOrganizationRecord[],
  keyX: keyof MedicalOrganizationRecord,
  keyY: keyof MedicalOrganizationRecord
): number {
  // Extract numerical pairs that are not 0
  const pairs: [number, number][] = [];
  
  for (const r of records) {
    const valX = r[keyX];
    const valY = r[keyY];
    if (typeof valX === 'number' && typeof valY === 'number') {
      // Exclude anomalies or structural zeros for relevant checks
      if (keyX === 'satisfactionRating' && valX === 0) continue;
      if (keyY === 'satisfactionRating' && valY === 0) continue;
      pairs.push([valX, valY]);
    }
  }

  if (pairs.length === 0) return 0;

  const n = pairs.length;
  let sumX = 0, sumY = 0, sumXY = 0;
  let sumX2 = 0, sumY2 = 0;

  for (const [x, y] of pairs) {
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumX2 += x * x;
    sumY2 += y * y;
  }

  const num = n * sumXY - sumX * sumY;
  const den = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
  
  if (den === 0) return 0;
  return num / den;
}

/**
 * Aggregates statistics by year
 */
export function getYearlyTrend(records: MedicalOrganizationRecord[]): YearTrendSummary[] {
  const years: (2022 | 2023 | 2024)[] = [2022, 2023, 2024];
  
  return years.map(y => {
    const yearRecords = records.filter(r => r.year === y);
    const ambulatory = yearRecords.filter(r => r.cluster === 'ambulatory');
    const hospitals = yearRecords.filter(r => r.cluster === 'hospital');
    
    // Average visits count per ambulatory MO (target: 2022=9870, 2023=9644, 2024=9392)
    const avgAmbulatoryVisits = ambulatory.length > 0
      ? Math.round(ambulatory.reduce((sum, r) => sum + r.visitsCount, 0) / ambulatory.length)
      : 0;
      
    // Average hospitalized count per hospital (target: 2022=3711, 2023=3777, 2024=3953)
    const avgHospitalizations = hospitals.length > 0
      ? Math.round(hospitals.reduce((sum, r) => sum + r.hospitalizedCount, 0) / hospitals.length)
      : 0;
      
    // Average occupancy rate (stable around 78.8%)
    const avgOccupancy = hospitals.length > 0
      ? parseFloat((hospitals.reduce((sum, r) => sum + r.bedOccupancy, 0) / hospitals.length).toFixed(1))
      : 0;
      
    // Average hospital mortality rate (target: 2022=2.06%, 2023=2.25%, 2024=2.34%)
    const avgMortality = hospitals.length > 0
      ? parseFloat((hospitals.reduce((sum, r) => sum + r.mortalityRate, 0) / hospitals.length).toFixed(2))
      : 0;
      
    // Average patient satisfaction excluding zeros
    const hospitalsWithSatisfaction = hospitals.filter(r => r.satisfactionRating > 0);
    const avgSatisfaction = hospitalsWithSatisfaction.length > 0
      ? parseFloat((hospitalsWithSatisfaction.reduce((sum, r) => sum + r.satisfactionRating, 0) / hospitalsWithSatisfaction.length).toFixed(2))
      : 0;
      
    return {
      year: y,
      avgAmbulatoryVisits,
      avgHospitalizations,
      avgOccupancy,
      avgMortality,
      avgSatisfaction
    };
  });
}

/**
 * Aggregates statistics by clinical profile for hospital care
 */
export function getSpecialtyAverages(records: MedicalOrganizationRecord[]): SpecialtyRecordInfo[] {
  const hospitals = records.filter(r => r.cluster === 'hospital');
  
  return SPECIALTIES.map(prof => {
    const profRecs = hospitals.filter(r => r.profile === prof);
    const volume = profRecs.reduce((sum, r) => sum + r.hospitalizedCount, 0);
    
    const count = profRecs.length;
    if (count === 0) {
      return { profile: prof, alos: 0, mortality: 0, surgicalActivity: 0, occupancy: 0, volume: 0 };
    }
    
    const alos = parseFloat((profRecs.reduce((sum, r) => sum + r.alos, 0) / count).toFixed(1));
    const mortality = parseFloat((profRecs.reduce((sum, r) => sum + r.mortalityRate, 0) / count).toFixed(2));
    const occupancy = parseFloat((profRecs.reduce((sum, r) => sum + r.bedOccupancy, 0) / count).toFixed(1));
    
    // Surgical activity averages for modules with surgery
    const surgRecs = profRecs.filter(r => r.surgicalActivity > 0);
    const surgicalActivity = surgRecs.length > 0
      ? parseFloat((surgRecs.reduce((sum, r) => sum + r.surgicalActivity, 0) / surgRecs.length).toFixed(1))
      : 0;
      
    return {
      profile: prof,
      alos,
      mortality,
      surgicalActivity,
      occupancy,
      volume
    };
  }).sort((a, b) => b.alos - a.alos); // standard sort on ALOS descending as in the report's Gantt
}

/**
 * Aggregates statistics by region
 */
export function getRegionSummaries(records: MedicalOrganizationRecord[]): RegionSummary[] {
  return REGIONS.map(reg => {
    const regionRecs = records.filter(r => r.region === reg);
    const hospitals = regionRecs.filter(r => r.cluster === 'hospital');
    const ambulatory = regionRecs.filter(r => r.cluster === 'ambulatory');
    
    const hospitalCount = hospitals.length;
    const ambulatoryCount = ambulatory.length;
    
    if (hospitalCount === 0) {
      return {
        region: reg,
        hospitalCount: 0,
        ambulatoryCount,
        avgMortality: 0,
        avgAlos: 0,
        avgBeds: 0,
        avgOccupancy: 0,
        avgSatisfaction: 0
      };
    }
    
    const avgMortality = parseFloat((hospitals.reduce((sum, r) => sum + r.mortalityRate, 0) / hospitalCount).toFixed(2));
    const avgAlos = parseFloat((hospitals.reduce((sum, r) => sum + r.alos, 0) / hospitalCount).toFixed(1));
    const avgBeds = Math.round(hospitals.reduce((sum, r) => sum + r.beds, 0) / hospitalCount);
    const avgOccupancy = parseFloat((hospitals.reduce((sum, r) => sum + r.bedOccupancy, 0) / hospitalCount).toFixed(1));
    
    const satHospitals = hospitals.filter(r => r.satisfactionRating > 0);
    const avgSatisfaction = satHospitals.length > 0
      ? parseFloat((satHospitals.reduce((sum, r) => sum + r.satisfactionRating, 0) / satHospitals.length).toFixed(2))
      : 3.9;
      
    return {
      region: reg,
      hospitalCount,
      ambulatoryCount,
      avgMortality,
      avgAlos,
      avgBeds,
      avgOccupancy,
      avgSatisfaction
    };
  }).sort((a, b) => b.avgMortality - a.avgMortality); // standard ranking by mortality descending
}
