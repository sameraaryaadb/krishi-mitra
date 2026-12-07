'use client';

import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Droplets,
  FlaskConical,
  Layers,
  Minus,
  NotebookPen,
  Plus,
} from 'lucide-react';
import {
  formatIstDate,
  getCropName,
  getCropStage,
  getDaysBetweenIst,
  getDemoFreshness,
  getDistrictName,
  getDueLabel,
  getFarmerName,
  getIrrigationCondition,
  getIrrigationMethod,
  getTaskReason,
  getTaskTitle,
  getWaterSource,
} from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';
import { ProfileLanguageBar } from './ProfileLanguageBar';
import { SafeImage } from './SafeImage';

function statusText(status: 'low' | 'medium' | 'optimal' | 'high'): string {
  switch (status) {
    case 'low':
      return 'Low — action needed';
    case 'medium':
      return 'Medium';
    case 'optimal':
      return 'Optimal';
    case 'high':
      return 'High / sufficient';
  }
}

export function FarmView() {
  const { activeFarm, activeEdits, updateActiveFarmEdits, language, copy } = useDemoState();

  const farmerName = getFarmerName(activeFarm, language);
  const districtName = getDistrictName(activeFarm, language);
  const cropName = getCropName(activeFarm, language);
  const cropStage = getCropStage(activeFarm, language);
  const daysSinceSowing = getDaysBetweenIst(activeFarm.sowingDateIso);
  const soilFreshness = getDemoFreshness(activeFarm.soilReport.testedAtIso, language);

  const taskTitle = getTaskTitle(activeFarm.nextFertilizerTask, language);
  const taskReason = getTaskReason(activeFarm.nextFertilizerTask, language);
  const dueLabel = getDueLabel(activeFarm.nextFertilizerTask.dueDateIso, language);

  const irrigationMethod = getIrrigationMethod(activeFarm, language);
  const irrigationCondition = getIrrigationCondition(activeFarm, language);
  const waterSource = getWaterSource(activeFarm, language);

  const isFertilizerDone = Boolean(activeEdits.fertilizerCompleted);
  const plannedMinutes = activeEdits.irrigationMinutes ?? activeFarm.irrigation.recommendedMinutes;
  const observationValue = activeEdits.irrigationFieldObservation ?? '';
  const fertilizerNoteValue = activeEdits.customFertilizerNote ?? '';
  const farmerNoteValue = activeEdits.farmerNote ?? activeFarm.defaultFarmerNote;

  return (
    <div className="space-y-6">
      <ProfileLanguageBar />

      {/* Farm Profile Overview Header */}
      <section className="bg-white border border-[#DCE3DA] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[210px] sm:min-h-[250px]">
          <SafeImage
            src={activeFarm.fieldImage}
            alt={activeFarm.fieldImageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <p className="text-xs font-medium text-[#D6EDE0]">{activeFarm.taluk}</p>
            <p className="text-lg font-bold mt-0.5">
              {farmerName} · {activeFarm.areaAcres} {copy.acresUnit} {cropName}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl font-bold text-[#132419]">
              {farmerName}’s {districtName} Farm Record
            </h1>
            <span className="text-xs font-medium text-[#46594C] tabular-nums">
              Profile ID: {activeFarm.id}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="border-b border-[#E9EEE7] pb-3">
              <dt className="text-xs text-[#46594C]">Crop &amp; Variety</dt>
              <dd className="mt-1 font-semibold text-[#132419]">
                {cropName} · {activeFarm.variety}
              </dd>
            </div>
            <div className="border-b border-[#E9EEE7] pb-3">
              <dt className="text-xs text-[#46594C]">Sowing / Transplanting Date</dt>
              <dd className="mt-1 font-semibold text-[#132419] tabular-nums">
                {formatIstDate(activeFarm.sowingDateIso)} (Day {daysSinceSowing})
              </dd>
            </div>
            <div className="border-b border-[#E9EEE7] pb-3">
              <dt className="text-xs text-[#46594C]">Current Crop Stage</dt>
              <dd className="mt-1 font-semibold text-[#132419]">{cropStage}</dd>
            </div>
            <div className="border-b border-[#E9EEE7] pb-3">
              <dt className="text-xs text-[#46594C]">Water Source</dt>
              <dd className="mt-1 font-semibold text-[#132419]">{waterSource}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Fertilizer Plan Section */}
      <section
        id="fertilizer-plan"
        aria-label="Fertilizer schedule and reason"
        className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 space-y-5 scroll-mt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-[#146C3B]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-[#132419]">Fertilizer Plan</h2>
          </div>
          <span className="text-sm font-medium text-[#46594C] tabular-nums">
            Next due: {dueLabel}
          </span>
        </div>

        <div className="bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[#132419]">{taskTitle}</h3>
              <p className="text-sm text-[#46594C] tabular-nums">
                Dose: {activeFarm.nextFertilizerTask.dosePerAcre} ({activeFarm.nextFertilizerTask.totalDose}) · Method: {activeFarm.nextFertilizerTask.method}
              </p>
            </div>

            <button
              type="button"
              aria-pressed={isFertilizerDone}
              onClick={() => updateActiveFarmEdits({ fertilizerCompleted: !isFertilizerDone })}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer ${
                isFertilizerDone
                  ? 'bg-[#146C3B] text-white'
                  : 'bg-white border border-[#146C3B] text-[#146C3B] hover:bg-[#EFF5F0]'
              }`}
            >
              {isFertilizerDone ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Completed (tap to undo)</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Mark task done</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm text-[#2E4034] leading-relaxed">
            <span className="font-semibold text-[#132419]">Reason: </span>
            {taskReason}
          </p>

          <div className="pt-2">
            <label
              htmlFor={`fert-note-${activeFarm.id}`}
              className="block text-xs font-semibold text-[#46594C] mb-1.5"
            >
              Fertilizer application note (saved for {farmerName} in browser storage)
            </label>
            <input
              id={`fert-note-${activeFarm.id}`}
              type="text"
              value={fertilizerNoteValue}
              onChange={(e) => updateActiveFarmEdits({ customFertilizerNote: e.target.value })}
              placeholder="E.g., Bought 10 kg 13-0-45 bag from Kolar coop, ready for 06:30 cycle"
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#C9D4CB] rounded-xl text-[#132419] placeholder:text-[#718276]"
            />
          </div>
        </div>

        {/* Upcoming Task */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-[#46594C]">Following scheduled step</h3>
          {activeFarm.upcomingTasks.map((task) => (
            <div
              key={task.id}
              className="border-t border-[#E9EEE7] pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
            >
              <div>
                <p className="font-semibold text-[#132419]">{getTaskTitle(task, language)}</p>
                <p className="text-[#46594C] mt-0.5">{getTaskReason(task, language)}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#46594C] tabular-nums shrink-0">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {formatIstDate(task.dueDateIso)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Irrigation & Field Condition Section */}
      <section
        id="irrigation-condition"
        aria-label="Irrigation method and field condition"
        className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 space-y-5 scroll-mt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-[#146C3B]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-[#132419]">Irrigation &amp; Field Condition</h2>
          </div>
          <span className="text-sm font-semibold text-[#146C3B]">
            {irrigationMethod}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4">
            <p className="text-xs font-medium text-[#46594C]">Root-zone moisture</p>
            <p className="mt-1 text-2xl font-bold text-[#132419] tabular-nums">
              {activeFarm.irrigation.soilMoisturePct}%
            </p>
            <p className="mt-1 text-xs text-[#46594C]">
              {activeFarm.irrigation.holdRecommended
                ? 'Adequate — hold supplemental water'
                : 'Target 60–70% for tomato sizing'}
            </p>
          </div>

          <div className="bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4">
            <p className="text-xs font-medium text-[#46594C]">Field weather outlook</p>
            <p className="mt-1 font-semibold text-[#132419] tabular-nums">
              {activeFarm.irrigation.weatherSummary}
            </p>
            <p className="mt-1 text-xs text-[#46594C]">
              Next check: {activeFarm.irrigation.nextRunLabel}
            </p>
          </div>

          <div className="bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4">
            <p className="text-xs font-medium text-[#46594C]">Planned run duration</p>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease irrigation minutes"
                onClick={() =>
                  updateActiveFarmEdits({
                    irrigationMinutes: Math.max(15, plannedMinutes - 15),
                  })
                }
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#C9D4CB] bg-white hover:bg-[#EFF4EE] text-[#132419] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="flex-1 text-center text-lg font-bold text-[#132419] tabular-nums">
                {plannedMinutes} min
              </span>
              <button
                type="button"
                aria-label="Increase irrigation minutes"
                onClick={() =>
                  updateActiveFarmEdits({
                    irrigationMinutes: Math.min(180, plannedMinutes + 15),
                  })
                }
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#C9D4CB] bg-white hover:bg-[#EFF4EE] text-[#132419] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-sm text-[#2E4034]">
          <p>
            <span className="font-semibold text-[#132419]">Water source: </span>
            {waterSource}
          </p>
          <p>
            <span className="font-semibold text-[#132419]">Field condition: </span>
            {irrigationCondition}
          </p>
        </div>

        <div>
          <label
            htmlFor={`irr-obs-${activeFarm.id}`}
            className="block text-xs font-semibold text-[#46594C] mb-1.5"
          >
            Update field condition observation (updates Home summary for {farmerName})
          </label>
          <textarea
            id={`irr-obs-${activeFarm.id}`}
            rows={2}
            value={observationValue}
            onChange={(e) => updateActiveFarmEdits({ irrigationFieldObservation: e.target.value })}
            placeholder="Optional: log today's moisture check, emitter pressure, or canal gate timing..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C9D4CB] rounded-xl text-[#132419] placeholder:text-[#718276]"
          />
        </div>
      </section>

      {/* Soil Report Section */}
      <section
        id="soil-report"
        aria-label="Soil report details"
        className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#146C3B]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-[#132419]">Soil Test Report</h2>
          </div>
          <span className="text-sm text-[#46594C] tabular-nums">
            Tested {soilFreshness.formattedDate} ({soilFreshness.relativeLabel}) · {activeFarm.soilReport.sampleCode}
          </span>
        </div>

        <p className="text-sm text-[#2E4034] leading-relaxed">
          <span className="font-semibold text-[#132419]">{activeFarm.soilReport.labName}: </span>
          {activeFarm.soilReport.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {activeFarm.soilReport.metrics.map((metric) => (
            <div
              key={metric.id}
              className="bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4"
            >
              <p className="text-xs font-medium text-[#46594C]">{metric.label}</p>
              <p className="mt-1 text-xl font-bold text-[#132419] tabular-nums">
                {metric.value}{' '}
                <span className="text-xs font-normal text-[#46594C]">{metric.unit}</span>
              </p>
              <p
                className={`mt-1.5 text-xs font-semibold ${
                  metric.status === 'low'
                    ? 'text-[#B45309]'
                    : metric.status === 'optimal' || metric.status === 'high'
                      ? 'text-[#146C3B]'
                      : 'text-[#2E4034]'
                }`}
              >
                {statusText(metric.status)} · {metric.note}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#E9EEE7] flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#46594C] tabular-nums">
          <span>Texture: {activeFarm.soilReport.texture}</span>
          <span>Organic Carbon: {activeFarm.soilReport.organicCarbonPct}%</span>
          <span>Electrical Conductivity (EC): {activeFarm.soilReport.ecDsM} dS/m</span>
        </div>
      </section>

      {/* Farmer Field Journal Note */}
      <section className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2">
          <NotebookPen className="w-5 h-5 text-[#146C3B]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#132419]">
            {farmerName}’s Field Log
          </h2>
        </div>
        <label htmlFor={`farmer-note-${activeFarm.id}`} className="sr-only">
          Field log for {farmerName}
        </label>
        <textarea
          id={`farmer-note-${activeFarm.id}`}
          rows={3}
          value={farmerNoteValue}
          onChange={(e) => updateActiveFarmEdits({ farmerNote: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF7] border border-[#C9D4CB] rounded-xl text-[#132419]"
        />
        <p className="text-xs text-[#46594C]">
          Edits are saved per farmer profile in browser storage.
        </p>
      </section>
    </div>
  );
}
