'use client';

import React from 'react';
import { Globe, UserCheck } from 'lucide-react';
import {
  DEMO_FARM_LIST,
  DEMO_REFERENCE_DISPLAY_EN,
  getCropName,
  getDistrictName,
  getFarmerName,
  LANGUAGE_OPTIONS,
} from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';
import { SafeImage } from './SafeImage';

export function ProfileLanguageBar() {
  const { selectedFarmId, setSelectedFarmId, language, setLanguage, copy } = useDemoState();

  return (
    <section
      aria-label="Demo status, farmer profile, and language controls"
      className="bg-white border border-[#DCE3DA] rounded-2xl p-4 sm:p-5 mb-5"
    >
      {/* Clear unboxed Demo indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E9EEE7] text-xs sm:text-sm text-[#46594C]">
        <span className="font-semibold text-[#146C3B]">{copy.demoTag}</span>
        <span className="tabular-nums">
          {copy.demoDatePrefix}: {DEMO_REFERENCE_DISPLAY_EN} (IST)
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        {/* Active Farmer Profile Switcher */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#46594C] mb-2">
            <UserCheck className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
            <span>{copy.activeFarmerLabel}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DEMO_FARM_LIST.map((farm) => {
              const isSelected = farm.id === selectedFarmId;
              const fName = getFarmerName(farm, language);
              const dName = getDistrictName(farm, language);
              const cName = getCropName(farm, language);
              return (
                <button
                  key={farm.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFarmId(farm.id)}
                  className={`min-h-[52px] w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#146C3B] border-[#146C3B] text-white'
                      : 'bg-[#F8FAF7] border-[#D4DDD6] text-[#132419] hover:bg-[#EFF4EE]'
                  }`}
                >
                  <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-white/30">
                    <SafeImage
                      src={farm.farmerAvatar}
                      alt={farm.farmerAvatarAlt}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold leading-tight truncate">
                      {fName} · {dName}
                    </div>
                    <div
                      className={`text-xs leading-tight mt-0.5 truncate tabular-nums ${
                        isSelected ? 'text-[#E3F2E8]' : 'text-[#46594C]'
                      }`}
                    >
                      {farm.areaAcres} {copy.acresUnit} · {cName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language Switcher */}
        <div className="shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#46594C] mb-2">
            <Globe className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
            <span>{copy.languageLabel}</span>
          </div>
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFF3EE] rounded-xl border border-[#DCE3DA]"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setLanguage(opt.code)}
                  className={`min-h-[44px] px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#132419] font-semibold shadow-xs border border-[#D4DDD6]'
                      : 'text-[#46594C] hover:text-[#132419]'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
