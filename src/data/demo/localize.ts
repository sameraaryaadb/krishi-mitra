import type {
  CropDoctorIssue,
  FarmProfile,
  FertilizerTask,
  LanguageCode,
  MarketRecord,
} from './types';

export function getFarmerName(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.farmerNameKn;
  if (lang === 'hi') return farm.farmerNameHi;
  return farm.farmerName;
}

export function getDistrictName(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.districtKn;
  if (lang === 'hi') return farm.districtHi;
  return farm.district;
}

export function getCropName(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.cropNameKn;
  if (lang === 'hi') return farm.cropNameHi;
  return farm.cropName;
}

export function getCropStage(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.cropStageKn;
  if (lang === 'hi') return farm.cropStageHi;
  return farm.cropStage;
}

export function getIrrigationMethod(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.irrigation.methodKn;
  if (lang === 'hi') return farm.irrigation.methodHi;
  return farm.irrigation.method;
}

export function getIrrigationCondition(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.irrigation.fieldConditionKn;
  if (lang === 'hi') return farm.irrigation.fieldConditionHi;
  return farm.irrigation.fieldCondition;
}

export function getWaterSource(farm: FarmProfile, lang: LanguageCode): string {
  if (lang === 'kn') return farm.irrigation.waterSourceKn;
  if (lang === 'hi') return farm.irrigation.waterSourceHi;
  return farm.irrigation.waterSource;
}

export function getTaskTitle(task: FertilizerTask, lang: LanguageCode): string {
  if (lang === 'kn') return task.titleKn;
  if (lang === 'hi') return task.titleHi;
  return task.title;
}

export function getTaskReason(task: FertilizerTask, lang: LanguageCode): string {
  if (lang === 'kn') return task.reasonKn;
  if (lang === 'hi') return task.reasonHi;
  return task.reason;
}

export function getMarketName(market: MarketRecord, lang: LanguageCode): string {
  if (lang === 'kn') return market.marketNameKn;
  if (lang === 'hi') return market.marketNameHi;
  return market.marketName;
}

export function getMarketUnit(market: MarketRecord, lang: LanguageCode): string {
  if (lang === 'kn') return market.unitKn;
  if (lang === 'hi') return market.unitHi;
  return market.unit;
}

export function getMarketCommodity(market: MarketRecord, lang: LanguageCode): string {
  if (lang === 'kn') return market.commodityKn;
  if (lang === 'hi') return market.commodityHi;
  return market.commodity;
}

export function getIssueTitle(issue: CropDoctorIssue, lang: LanguageCode): string {
  if (lang === 'kn') return issue.titleKn;
  if (lang === 'hi') return issue.titleHi;
  return issue.title;
}
