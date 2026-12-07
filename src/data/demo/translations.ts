import type { LanguageCode } from './types';

export interface UiCopy {
  brandName: string;
  demoTag: string;
  demoDatePrefix: string;
  navHome: string;
  navMarkets: string;
  navFarm: string;
  navCropDoctor: string;
  resetDemo: string;
  activeFarmerLabel: string;
  languageLabel: string;
  homeEyebrow: string;
  homeTitleSuffix: string;
  mandiCardLabel: string;
  mandiCardAction: string;
  fertilizerCardLabel: string;
  fertilizerReasonLabel: string;
  fertilizerCardAction: string;
  irrigationCardLabel: string;
  irrigationConditionLabel: string;
  irrigationCardAction: string;
  fieldOverviewLabel: string;
  sowingDateLabel: string;
  cropStageLabel: string;
  soilReportLabel: string;
  waterSourceLabel: string;
  viewFullFarm: string;
  openCropDoctor: string;
  completedBadge: string;
  duePrefix: string;
  perPrefix: string;
  acresUnit: string;
}

export const UI_COPY: Record<LanguageCode, UiCopy> = {
  en: {
    brandName: 'NammaKrishi',
    demoTag: 'Demo Dashboard · Sample Karnataka Farm Records',
    demoDatePrefix: 'Demo date',
    navHome: 'Home',
    navMarkets: 'Markets',
    navFarm: 'Farm',
    navCropDoctor: 'Crop Doctor',
    resetDemo: 'Reset demo',
    activeFarmerLabel: 'Active farmer profile',
    languageLabel: 'Language',
    homeEyebrow: 'Today’s farm briefing',
    homeTitleSuffix: 'Farm Summary',
    mandiCardLabel: 'Latest Mandi Price',
    mandiCardAction: 'Open market prices',
    fertilizerCardLabel: 'Next Fertilizer Task',
    fertilizerReasonLabel: 'Why now',
    fertilizerCardAction: 'Open fertilizer plan',
    irrigationCardLabel: 'Irrigation & Field Condition',
    irrigationConditionLabel: 'Field condition',
    irrigationCardAction: 'Open irrigation details',
    fieldOverviewLabel: 'Crop & Soil Snapshot',
    sowingDateLabel: 'Sowing date',
    cropStageLabel: 'Crop stage',
    soilReportLabel: 'Soil report',
    waterSourceLabel: 'Water source',
    viewFullFarm: 'View full farm record',
    openCropDoctor: 'Check crop health',
    completedBadge: 'Marked done',
    duePrefix: 'Due',
    perPrefix: 'per',
    acresUnit: 'acres',
  },
  kn: {
    brandName: 'ನಮ್ಮ ಕೃಷಿ',
    demoTag: 'ಡೆಮೊ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ · ಮಾದರಿ ಕರ್ನಾಟಕ ಕೃಷಿ ದಾಖಲೆಗಳು',
    demoDatePrefix: 'ಡೆಮೊ ದಿನಾಂಕ',
    navHome: 'ಮುಖಪುಟ',
    navMarkets: 'ಮಾರುಕಟ್ಟೆ',
    navFarm: 'ಹೊಲ',
    navCropDoctor: 'ಬೆಳೆ ವೈದ್ಯ',
    resetDemo: 'ಮರುಹೊಂದಿಸಿ',
    activeFarmerLabel: 'ಸಕ್ರಿಯ ರೈತ ಪ್ರೊಫೈಲ್',
    languageLabel: 'ಭಾಷೆ',
    homeEyebrow: 'ಇಂದಿನ ಕೃಷಿ ಸಾರಾಂಶ',
    homeTitleSuffix: 'ಕೃಷಿ ವಿವರ',
    mandiCardLabel: 'ಇತ್ತೀಚಿನ ಮಂಡಿ ಬೆಲೆ',
    mandiCardAction: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ನೋಡಿ',
    fertilizerCardLabel: 'ಮುಂದಿನ ಗೊಬ್ಬರ ಕಾರ್ಯ',
    fertilizerReasonLabel: 'ಕಾರಣ',
    fertilizerCardAction: 'ಗೊಬ್ಬರ ಯೋಜನೆ ನೋಡಿ',
    irrigationCardLabel: 'ನೀರಾವರಿ ಮತ್ತು ಹೊಲದ ಸ್ಥಿತಿ',
    irrigationConditionLabel: 'ಹೊಲದ ಸ್ಥಿತಿ',
    irrigationCardAction: 'ನೀರಾವರಿ ವಿವರ ನೋಡಿ',
    fieldOverviewLabel: 'ಬೆಳೆ ಮತ್ತು ಮಣ್ಣಿನ ಸಾರಾಂಶ',
    sowingDateLabel: 'ಬಿತ್ತನೆ ದಿನಾಂಕ',
    cropStageLabel: 'ಬೆಳೆ ಹಂತ',
    soilReportLabel: 'ಮಣ್ಣು ವರದಿ',
    waterSourceLabel: 'ನೀರಿನ ಮೂಲ',
    viewFullFarm: 'ಪೂರ್ಣ ಹೊಲದ ದಾಖಲೆ ನೋಡಿ',
    openCropDoctor: 'ಬೆಳೆ ಆರೋಗ್ಯ ಪರಿಶೀಲಿಸಿ',
    completedBadge: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    duePrefix: 'ದಿನಾಂಕ',
    perPrefix: 'ಪ್ರತಿ',
    acresUnit: 'ಎಕರೆ',
  },
  hi: {
    brandName: 'नम्मा कृषि',
    demoTag: 'डेमो डैशबोर्ड · नमूना कर्नाटक कृषि रिकॉर्ड',
    demoDatePrefix: 'डेमो तिथि',
    navHome: 'होम',
    navMarkets: 'मंडी भाव',
    navFarm: 'खेत',
    navCropDoctor: 'फसल डॉक्टर',
    resetDemo: 'रीसेट डेमो',
    activeFarmerLabel: 'सक्रिय किसान प्रोफ़ाइल',
    languageLabel: 'भाषा',
    homeEyebrow: 'आज का खेत सारांश',
    homeTitleSuffix: 'खेत विवरण',
    mandiCardLabel: 'ताज़ा मंडी भाव',
    mandiCardAction: 'मंडी भाव देखें',
    fertilizerCardLabel: 'अगला खाद कार्य',
    fertilizerReasonLabel: 'क्यों ज़रूरी है',
    fertilizerCardAction: 'खाद योजना देखें',
    irrigationCardLabel: 'सिंचाई और खेत की स्थिति',
    irrigationConditionLabel: 'खेत की स्थिति',
    irrigationCardAction: 'सिंचाई विवरण देखें',
    fieldOverviewLabel: 'फसल व मिट्टी सारांश',
    sowingDateLabel: 'बुवाई तिथि',
    cropStageLabel: 'फसल अवस्था',
    soilReportLabel: 'मिट्टी रिपोर्ट',
    waterSourceLabel: 'जल स्रोत',
    viewFullFarm: 'पूरा खेत रिकॉर्ड देखें',
    openCropDoctor: 'फसल स्वास्थ्य जांचें',
    completedBadge: 'पूर्ण चिह्नित',
    duePrefix: 'नियत तिथि',
    perPrefix: 'प्रति',
    acresUnit: 'एकड़',
  },
};

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];
