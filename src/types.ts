/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ClusterType = 'ambulatory' | 'hospital';

export type ClinicalProfile =
  | 'Онкология'
  | 'Неврология'
  | 'Пульмонология'
  | 'Кардиология'
  | 'Терапия'
  | 'Травматология'
  | 'Хирургия'
  | 'Эндокринология'
  | 'Педиатрия'
  | 'Акушерство'
  | 'Общий (Поликлиника)';

export interface MedicalOrganizationRecord {
  id: string;
  name: string;
  region: string;
  year: 2022 | 2023 | 2024;
  cluster: ClusterType;
  profile: ClinicalProfile;
  
  // Resource indicators
  beds: number;              // 0 for ambulatory
  doctorsCount: number;      // doctor staff
  
  // Performance and volume metrics
  hospitalizedCount: number; // 0 for ambulatory
  visitsCount: number;       // 0 for hospitals
  alos: number;              // average length of stay (0 for ambulatory)
  bedOccupancy: number;      // bed occupancy rate % (0 for ambulatory)
  mortalityRate: number;     // hospital mortality % (0 for ambulatory)
  
  surgicalActivity: number;  // % (primarily for Surgery / Traumatology)
  emergencyShare: number;    // % of emergencies among hospitalizations
  rehospitalizationShare: number; // % of rehospitalizations within 30 days
  satisfactionRating: number; // 1-5 score, or 0 (signifying dirty/missing data)
}

export interface RegionSummary {
  region: string;
  hospitalCount: number;
  ambulatoryCount: number;
  avgMortality: number;
  avgAlos: number;
  avgBeds: number;
  avgOccupancy: number;
  avgSatisfaction: number;
}

export interface YearTrendSummary {
  year: number;
  avgAmbulatoryVisits: number;
  avgHospitalizations: number;
  avgOccupancy: number;
  avgMortality: number;
  avgSatisfaction: number;
}

export interface SpecialtyRecordInfo {
  profile: ClinicalProfile;
  alos: number;
  mortality: number;
  surgicalActivity: number;
  occupancy: number;
  volume: number;
}
