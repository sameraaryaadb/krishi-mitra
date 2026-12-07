'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  FlaskConical,
  IndianRupee,
  Sprout,
  Stethoscope,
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
  getMarketName,
  getMarketUnit,
  getTaskReason,
  getTaskTitle,
  getWaterSource,
} from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';
import { ProfileLanguageBar } from './ProfileLanguageBar';
import { SafeImage } from './SafeImage';

export function HomeDashboard() {
  const { activeFarm, activeMarket, activeEdits, language, copy } = useDemoState();

  const farmerName = getFarmerName(activeFarm, language);
  const districtName = getDistrictName(activeFarm, language);
  const cropName = getCropName(activeFarm, language);
  const cropStage = getCropStage(activeFarm, language);
  const marketName = getMarketName(activeMarket, language);
  const marketUnit = getMarketUnit(activeMarket, language);
  const marketFreshness = getDemoFreshness(activeMarket.reportedAtIso, language);
  const soilFreshness = getDemoFreshness(activeFarm.soilReport.testedAtIso, language);
  const daysSinceSowing = getDaysBetweenIst(activeFarm.sowingDateIso);

  const taskTitle = getTaskTitle(activeFarm.nextFertilizerTask, language);
  const taskReason = getTaskReason(activeFarm.nextFertilizerTask, language);
  const dueLabel = getDueLabel(activeFarm.nextFertilizerTask.dueDateIso, language);

  const irrigationMethod = getIrrigationMethod(activeFarm, language);
  const irrigationCondition = getIrrigationCondition(activeFarm, language);
  const waterSource = getWaterSource(activeFarm, language);

  const isFertilizerDone = Boolean(activeEdits.fertilizerCompleted);
  const displayIrrigationCondition =
    activeEdits.irrigationFieldObservation?.trim() || irrigationCondition;

  return (
    <div className="space-y-6">
      <ProfileLanguageBar />

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-[#146C3B]">{copy.homeEyebrow}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#132419] text-balance mt-0.5">
            {farmerName} · {cropName} ({activeFarm.areaAcres} {copy.acresUnit}, {districtName})
          </h1>
        </div>
        <p className="text-sm text-[#46594C] tabular-nums">
          {activeFarm.variety} · Day {daysSinceSowing}
        </p>
      </div>

      {/* Three Primary Answers — Single-Column on 360px phones, 3-column on desktop */}
      <motion.section
        key={activeFarm.id}
        initial={{ opacity: 0.9, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Key daily farm answers"
        className="grid grid-cols-1 lg:grid-cols-3 gap-4"
      >
        {/* Answer 1: Latest Mandi Price */}
        <article className="bg-white border border-[#DCE3DA] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#46594C]">
              <span>{copy.mandiCardLabel}</span>
              <IndianRupee className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-3 flex items-baseline gap-1.5 flex-wrap">
              <span className="text-3xl font-bold tracking-tight text-[#132419] tabular-nums">
                ₹{activeMarket.modalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-base font-medium text-[#46594C]">
                / {marketUnit}
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold text-[#132419]">
              {marketName} · {activeMarket.grade}
            </p>
            <p className="mt-1 text-sm text-[#46594C] tabular-nums">
              {marketFreshness.formattedDate} · {marketFreshness.relativeLabel} · ₹
              {activeMarket.perKgEquivalent.toFixed(2)}/kg
            </p>
          </div>

          <Link
            href="/markets#price-board"
            className="mt-5 min-h-[44px] inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#EFF5F0] hover:bg-[#E2EDE4] text-sm font-semibold text-[#146C3B] transition-colors"
          >
            <span>{copy.mandiCardAction}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </article>

        {/* Answer 2: Next Fertilizer Task + Reason */}
        <article className="bg-white border border-[#DCE3DA] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#46594C]">
              <span>{copy.fertilizerCardLabel}</span>
              <FlaskConical className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
            </div>

            <h2 className="mt-3 text-lg font-bold text-[#132419] leading-snug">
              {taskTitle}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#46594C] tabular-nums">
              <span className="font-medium text-[#132419]">
                {copy.duePrefix}: {dueLabel}
              </span>
              {isFertilizerDone && (
                <span className="inline-flex items-center gap-1 font-semibold text-[#146C3B]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {copy.completedBadge}
                </span>
              )}
            </div>

            <p className="mt-2.5 text-sm text-[#2E4034] leading-relaxed">
              <span className="font-semibold text-[#132419]">{copy.fertilizerReasonLabel}: </span>
              {taskReason}
            </p>
          </div>

          <Link
            href="/farm#fertilizer-plan"
            className="mt-5 min-h-[44px] inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#EFF5F0] hover:bg-[#E2EDE4] text-sm font-semibold text-[#146C3B] transition-colors"
          >
            <span>{copy.fertilizerCardAction}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </article>

        {/* Answer 3: Irrigation Method + Field Condition */}
        <article className="bg-white border border-[#DCE3DA] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#46594C]">
              <span>{copy.irrigationCardLabel}</span>
              <Droplets className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
            </div>

            <h2 className="mt-3 text-lg font-bold text-[#132419] leading-snug">
              {irrigationMethod}
            </h2>

            <p className="mt-1.5 text-sm font-medium text-[#46594C] tabular-nums">
              {activeFarm.irrigation.scheduleSummary}
            </p>

            <p className="mt-2.5 text-sm text-[#2E4034] leading-relaxed">
              <span className="font-semibold text-[#132419]">{copy.irrigationConditionLabel}: </span>
              {displayIrrigationCondition}
            </p>
          </div>

          <Link
            href="/farm#irrigation-condition"
            className="mt-5 min-h-[44px] inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#EFF5F0] hover:bg-[#E2EDE4] text-sm font-semibold text-[#146C3B] transition-colors"
          >
            <span>{copy.irrigationCardAction}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </article>
      </motion.section>

      {/* Secondary Context Section: Crop, Soil, Water & Crop Doctor Shortcut */}
      <section
        aria-label={copy.fieldOverviewLabel}
        className="bg-white border border-[#DCE3DA] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="lg:col-span-5 relative min-h-[210px] sm:min-h-[260px]">
          <SafeImage
            src={activeFarm.fieldImage}
            alt={activeFarm.fieldImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <p className="text-xs font-medium text-[#D6EDE0]">
              {activeFarm.taluk}
            </p>
            <p className="text-base font-semibold mt-0.5">
              {farmerName} · {cropName} ({activeFarm.areaAcres} {copy.acresUnit})
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#132419]">{copy.fieldOverviewLabel}</h2>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div className="border-b border-[#E9EEE7] pb-3">
                <dt className="text-xs font-medium text-[#46594C]">{copy.sowingDateLabel}</dt>
                <dd className="mt-1 font-semibold text-[#132419] tabular-nums">
                  {formatIstDate(activeFarm.sowingDateIso)} (Day {daysSinceSowing})
                </dd>
              </div>
              <div className="border-b border-[#E9EEE7] pb-3">
                <dt className="text-xs font-medium text-[#46594C]">{copy.cropStageLabel}</dt>
                <dd className="mt-1 font-semibold text-[#132419]">{cropStage}</dd>
              </div>
              <div className="border-b border-[#E9EEE7] pb-3">
                <dt className="text-xs font-medium text-[#46594C]">{copy.soilReportLabel}</dt>
                <dd className="mt-1 font-semibold text-[#132419] tabular-nums">
                  {activeFarm.soilReport.texture} · pH {activeFarm.soilReport.ph} ({soilFreshness.relativeLabel})
                </dd>
              </div>
              <div className="border-b border-[#E9EEE7] pb-3">
                <dt className="text-xs font-medium text-[#46594C]">{copy.waterSourceLabel}</dt>
                <dd className="mt-1 font-semibold text-[#132419]">{waterSource}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link
              href="/farm#soil-report"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#146C3B] hover:bg-[#0F5730] text-white text-sm font-semibold transition-colors"
            >
              <Sprout className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.viewFullFarm}</span>
            </Link>
            <Link
              href="/crop-doctor"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#C9D4CB] bg-white hover:bg-[#EFF4EE] text-[#132419] text-sm font-semibold transition-colors"
            >
              <Stethoscope className="w-4 h-4 text-[#146C3B] shrink-0" aria-hidden="true" />
              <span>{copy.openCropDoctor}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
