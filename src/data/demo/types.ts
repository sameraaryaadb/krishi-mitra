export type LanguageCode = 'en' | 'kn' | 'hi';

export type FarmId = 'farm-kolar-lakshmi' | 'farm-mandya-ravi';

export interface SoilMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: 'low' | 'medium' | 'optimal' | 'high';
  note: string;
}

export interface FertilizerTask {
  id: string;
  title: string;
  titleKn: string;
  titleHi: string;
  dosePerAcre: string;
  totalDose: string;
  dueDateIso: string;
  method: string;
  reason: string;
  reasonKn: string;
  reasonHi: string;
}

export interface IrrigationPlan {
  method: string;
  methodKn: string;
  methodHi: string;
  waterSource: string;
  waterSourceKn: string;
  waterSourceHi: string;
  scheduleSummary: string;
  recommendedMinutes: number;
  fieldCondition: string;
  fieldConditionKn: string;
  fieldConditionHi: string;
  soilMoisturePct: number;
  weatherSummary: string;
  nextRunLabel: string;
  holdRecommended: boolean;
}

export interface SoilReport {
  labName: string;
  sampleCode: string;
  testedAtIso: string;
  texture: string;
  ph: number;
  organicCarbonPct: number;
  ecDsM: number;
  metrics: SoilMetric[];
  summary: string;
}

export interface FarmProfile {
  id: FarmId;
  farmerName: string;
  farmerNameKn: string;
  farmerNameHi: string;
  district: string;
  districtKn: string;
  districtHi: string;
  taluk: string;
  areaAcres: number;
  cropName: string;
  cropNameKn: string;
  cropNameHi: string;
  variety: string;
  sowingDateIso: string;
  cropStage: string;
  cropStageKn: string;
  cropStageHi: string;
  fieldImage: string;
  fieldImageAlt: string;
  farmerAvatar: string;
  farmerAvatarAlt: string;
  primaryMarketId: string;
  soilReport: SoilReport;
  irrigation: IrrigationPlan;
  nextFertilizerTask: FertilizerTask;
  upcomingTasks: FertilizerTask[];
  defaultFarmerNote: string;
}

export interface PricePoint {
  dateIso: string;
  modalPrice: number;
}

export interface MarketRecord {
  id: string;
  marketName: string;
  marketNameKn: string;
  marketNameHi: string;
  district: string;
  commodity: 'Tomato' | 'Ragi';
  commodityKn: string;
  commodityHi: string;
  variety: string;
  grade: string;
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  unit: string;
  unitKn: string;
  unitHi: string;
  perKgEquivalent: number;
  arrivalTonnes: number;
  reportedAtIso: string;
  trendPct: number;
  priceHistory: PricePoint[];
  note: string;
}

export interface CropDoctorIssue {
  id: string;
  farmId: FarmId;
  crop: 'Tomato' | 'Ragi';
  title: string;
  titleKn: string;
  titleHi: string;
  severity: 'low' | 'moderate' | 'high';
  imageUrl: string | null;
  imageAlt: string;
  reportedDateIso: string;
  symptomChecklist: {
    id: string;
    label: string;
  }[];
  likelyCause: string;
  immediateAction: string;
  preventionTip: string;
  safeSprayWindow: string;
}

export interface FarmEdits {
  fertilizerCompleted?: boolean;
  customFertilizerNote?: string;
  irrigationMinutes?: number;
  irrigationFieldObservation?: string;
  farmerNote?: string;
  checkedSymptomIds?: string[];
  customDoctorNote?: string;
}

export interface PersistedDemoState {
  selectedFarmId: FarmId;
  language: LanguageCode;
  farmEdits: Partial<Record<FarmId, FarmEdits>>;
}
