'use client';

import React, { useMemo, useState } from 'react';
import { CheckSquare, ShieldAlert, Square, Stethoscope } from 'lucide-react';
import {
  DEMO_CROP_ISSUES,
  getCropName,
  getDemoFreshness,
  getFarmerName,
  getIssueTitle,
} from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';
import { ProfileLanguageBar } from './ProfileLanguageBar';
import { SafeImage } from './SafeImage';

function severityLabel(severity: 'low' | 'moderate' | 'high'): {
  text: string;
  className: string;
} {
  if (severity === 'high') {
    return { text: 'High priority', className: 'text-[#B91C1C]' };
  }
  if (severity === 'moderate') {
    return { text: 'Moderate watch', className: 'text-[#B45309]' };
  }
  return { text: 'Low / preventive', className: 'text-[#146C3B]' };
}

export function CropDoctorView() {
  const {
    activeFarm,
    activeEdits,
    toggleSymptomCheck,
    updateActiveFarmEdits,
    language,
  } = useDemoState();
  const [showAllCrops, setShowAllCrops] = useState(false);

  const farmerName = getFarmerName(activeFarm, language);
  const cropName = getCropName(activeFarm, language);
  const checkedIds = activeEdits.checkedSymptomIds ?? [];

  const visibleIssues = useMemo(() => {
    if (showAllCrops) return DEMO_CROP_ISSUES;
    return DEMO_CROP_ISSUES.filter((issue) => issue.farmId === activeFarm.id);
  }, [showAllCrops, activeFarm.id]);

  return (
    <div className="space-y-6">
      <ProfileLanguageBar />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#146C3B]">Field Symptom &amp; Advisory Guide</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#132419] text-balance mt-0.5">
            Crop Doctor for {farmerName} ({cropName})
          </h1>
          <p className="mt-1 text-sm text-[#46594C]">
            Tap observed leaf or fruit symptoms below to record field scouting for {farmerName}’s plot.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter crop advisories"
          className="grid grid-cols-2 sm:inline-flex gap-1.5 p-1 bg-[#EFF3EE] rounded-xl border border-[#DCE3DA] shrink-0"
        >
          <button
            type="button"
            aria-pressed={!showAllCrops}
            onClick={() => setShowAllCrops(false)}
            className={`min-h-[44px] px-3.5 py-2 text-sm font-medium rounded-lg whitespace-nowrap cursor-pointer ${
              !showAllCrops
                ? 'bg-white text-[#132419] font-semibold border border-[#D4DDD6]'
                : 'text-[#46594C] hover:text-[#132419]'
            }`}
          >
            {activeFarm.cropName} only
          </button>
          <button
            type="button"
            aria-pressed={showAllCrops}
            onClick={() => setShowAllCrops(true)}
            className={`min-h-[44px] px-3.5 py-2 text-sm font-medium rounded-lg whitespace-nowrap cursor-pointer ${
              showAllCrops
                ? 'bg-white text-[#132419] font-semibold border border-[#D4DDD6]'
                : 'text-[#46594C] hover:text-[#132419]'
            }`}
          >
            All crops
          </button>
        </div>
      </div>

      {/* Diagnostic Issue Cards */}
      <div className="grid grid-cols-1 gap-5">
        {visibleIssues.map((issue) => {
          const sev = severityLabel(issue.severity);
          const freshness = getDemoFreshness(issue.reportedDateIso, language);
          const matchedCount = issue.symptomChecklist.filter((s) =>
            checkedIds.includes(s.id)
          ).length;

          return (
            <article
              key={issue.id}
              className="bg-white border border-[#DCE3DA] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {issue.imageUrl ? (
                <div className="lg:col-span-4 relative min-h-[210px] sm:min-h-[240px]">
                  <SafeImage
                    src={issue.imageUrl}
                    alt={issue.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="lg:col-span-4 bg-[#F2F6F1] p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#E2E9E1]">
                  <Stethoscope className="w-8 h-8 text-[#146C3B] mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#132419]">
                    Nutritional &amp; moisture check
                  </p>
                  <p className="text-xs text-[#46594C] mt-1">
                    Linked to {issue.crop} soil and irrigation schedule.
                  </p>
                </div>
              )}

              <div className="lg:col-span-8 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className={`text-xs font-semibold ${sev.className}`}>
                      {issue.crop} · {sev.text} · Reviewed {freshness.formattedDate} ({freshness.relativeLabel})
                    </p>
                    <h2 className="text-xl font-bold text-[#132419] mt-1">
                      {getIssueTitle(issue, language)}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#146C3B] tabular-nums">
                    {matchedCount}/{issue.symptomChecklist.length} symptoms checked
                  </span>
                </div>

                {/* Interactive Symptom Checklist */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#46594C]">
                    Field symptom checklist (tap to mark observed)
                  </p>
                  <div className="space-y-2">
                    {issue.symptomChecklist.map((symptom) => {
                      const isChecked = checkedIds.includes(symptom.id);
                      return (
                        <button
                          key={symptom.id}
                          type="button"
                          aria-pressed={isChecked}
                          onClick={() => toggleSymptomCheck(symptom.id)}
                          className={`min-h-[44px] w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-[#EFF6F1] border-[#146C3B] text-[#132419] font-medium'
                              : 'bg-[#F8FAF7] border-[#E2E9E1] text-[#2E4034] hover:bg-[#EFF4EE]'
                          }`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-5 h-5 text-[#146C3B] shrink-0" aria-hidden="true" />
                          ) : (
                            <Square className="w-5 h-5 text-[#718276] shrink-0" aria-hidden="true" />
                          )}
                          <span>{symptom.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actionable Guidance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E9EEE7] text-sm">
                  <div>
                    <p className="text-xs font-semibold text-[#46594C]">Likely cause</p>
                    <p className="mt-1 text-[#2E4034] leading-relaxed">{issue.likelyCause}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#46594C]">Immediate action</p>
                    <p className="mt-1 text-[#132419] font-medium leading-relaxed">
                      {issue.immediateAction}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#46594C]">Prevention</p>
                    <p className="mt-1 text-[#2E4034] leading-relaxed">{issue.preventionTip}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#46594C]">Safe spray / work window</p>
                    <p className="mt-1 text-[#2E4034] leading-relaxed">{issue.safeSprayWindow}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Farmer Scouting Notes */}
      <section className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#146C3B]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#132419]">
            Scouting notes for {farmerName}
          </h2>
        </div>
        <label htmlFor={`doctor-note-${activeFarm.id}`} className="sr-only">
          Crop doctor scouting notes for {farmerName}
        </label>
        <textarea
          id={`doctor-note-${activeFarm.id}`}
          rows={3}
          value={activeEdits.customDoctorNote ?? ''}
          onChange={(e) => updateActiveFarmEdits({ customDoctorNote: e.target.value })}
          placeholder={`Record leaf spot counts, block numbers, or spray dates for ${farmerName}'s ${activeFarm.cropName.toLowerCase()} crop...`}
          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF7] border border-[#C9D4CB] rounded-xl text-[#132419] placeholder:text-[#718276]"
        />
      </section>
    </div>
  );
}
