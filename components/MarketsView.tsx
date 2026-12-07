'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarClock, MapPin, TrendingUp } from 'lucide-react';
import {
  DEMO_MARKETS,
  formatIstDate,
  formatIstDateTime,
  getCropName,
  getDemoFreshness,
  getDistrictName,
  getFarmerName,
  getMarketCommodity,
  getMarketName,
  getMarketUnit,
} from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';
import { ProfileLanguageBar } from './ProfileLanguageBar';

type MarketFilter = 'active' | 'Tomato' | 'Ragi' | 'all';

export function MarketsView() {
  const { activeFarm, activeMarket, language } = useDemoState();
  const [filter, setFilter] = useState<MarketFilter>('active');

  const farmerName = getFarmerName(activeFarm, language);
  const districtName = getDistrictName(activeFarm, language);
  const cropName = getCropName(activeFarm, language);
  const activeMarketName = getMarketName(activeMarket, language);
  const activeUnit = getMarketUnit(activeMarket, language);
  const activeFreshness = getDemoFreshness(activeMarket.reportedAtIso, language);

  const filteredMarkets = useMemo(() => {
    if (filter === 'active') {
      return DEMO_MARKETS.filter((m) => m.commodity === activeFarm.cropName);
    }
    if (filter === 'all') {
      return DEMO_MARKETS;
    }
    return DEMO_MARKETS.filter((m) => m.commodity === filter);
  }, [filter, activeFarm.cropName]);

  const historyPrices = activeMarket.priceHistory;
  const maxHist = Math.max(...historyPrices.map((p) => p.modalPrice));
  const minHist = Math.min(...historyPrices.map((p) => p.modalPrice));
  const span = Math.max(maxHist - minHist, 100);

  return (
    <div className="space-y-6">
      <ProfileLanguageBar />

      <div>
        <p className="text-sm font-medium text-[#146C3B]">Karnataka APMC Market Board</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#132419] text-balance mt-0.5">
          Mandi Prices for {farmerName} ({cropName})
        </h1>
        <p className="mt-1 text-sm text-[#46594C]">
          Primary yard: {activeMarketName} · {districtName} · Freshness measured on 4 Dec 2026 (IST)
        </p>
      </div>

      {/* Primary Market Spotlight */}
      <section
        id="price-board"
        aria-label="Primary mandi price summary"
        className="bg-white border border-[#DCE3DA] rounded-2xl p-5 sm:p-6 scroll-mt-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#146C3B]">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {activeMarketName} · {activeMarket.district}
                </span>
              </div>
              <span className="text-xs font-medium text-[#46594C] tabular-nums">
                Reported {formatIstDateTime(activeMarket.reportedAtIso)} ({activeFreshness.relativeLabel})
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-4xl font-bold tracking-tight text-[#132419] tabular-nums">
                ₹{activeMarket.modalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-base font-medium text-[#46594C]">
                / {activeUnit}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#146C3B] tabular-nums">
                {activeMarket.trendPct >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                )}
                {activeMarket.trendPct >= 0 ? 'Up' : 'Down'} {Math.abs(activeMarket.trendPct)}% vs 7-day avg
              </span>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#E9EEE7] text-sm">
              <div>
                <dt className="text-xs text-[#46594C]">Per kg rate</dt>
                <dd className="mt-0.5 font-semibold text-[#132419] tabular-nums">
                  ₹{activeMarket.perKgEquivalent.toFixed(2)} / kg
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#46594C]">Min – Max</dt>
                <dd className="mt-0.5 font-semibold text-[#132419] tabular-nums">
                  ₹{activeMarket.minPrice.toLocaleString('en-IN')} – ₹{activeMarket.maxPrice.toLocaleString('en-IN')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#46594C]">Grade / Variety</dt>
                <dd className="mt-0.5 font-semibold text-[#132419]">{activeMarket.grade}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#46594C]">Daily arrivals</dt>
                <dd className="mt-0.5 font-semibold text-[#132419] tabular-nums">
                  {activeMarket.arrivalTonnes} tonnes
                </dd>
              </div>
            </dl>

            <p className="text-sm text-[#2E4034] leading-relaxed">{activeMarket.note}</p>
          </div>

          {/* 7-Day Trend Bar Chart */}
          <div className="lg:col-span-5 bg-[#F8FAF7] border border-[#E2E9E1] rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-sm font-semibold text-[#132419]">7-day modal price trend</span>
              <TrendingUp className="w-4 h-4 text-[#146C3B]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
              {historyPrices.map((pt, index) => {
                const heightPct = Math.round(((pt.modalPrice - minHist) / span) * 68 + 24);
                const isLatest = index === historyPrices.length - 1;
                return (
                  <div key={pt.dateIso} className="flex flex-col items-center justify-end h-full min-w-0">
                    <span className="text-[10px] font-medium text-[#46594C] tabular-nums mb-1 truncate">
                      ₹{pt.modalPrice}
                    </span>
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isLatest ? 'bg-[#146C3B]' : 'bg-[#B9D6C3]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                      title={`${formatIstDate(pt.dateIso)}: ₹${pt.modalPrice} / ${activeMarket.unit}`}
                    />
                    <span className="text-[10px] text-[#46594C] mt-1.5 tabular-nums truncate">
                      {formatIstDate(pt.dateIso).split(' ').slice(0, 2).join(' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Yards Comparison */}
      <section aria-label="Nearby Karnataka mandis" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#132419]">Compare nearby mandis</h2>
          <div
            role="group"
            aria-label="Filter markets by crop"
            className="grid grid-cols-2 sm:inline-flex gap-1.5 p-1 bg-[#EFF3EE] rounded-xl border border-[#DCE3DA]"
          >
            {(
              [
                { id: 'active', label: `${activeFarm.cropName} (Active)` },
                { id: 'Tomato', label: 'Tomato' },
                { id: 'Ragi', label: 'Ragi' },
                { id: 'all', label: 'All Mandis' },
              ] as { id: MarketFilter; label: string }[]
            ).map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white text-[#132419] font-semibold border border-[#D4DDD6]'
                      : 'text-[#46594C] hover:text-[#132419]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-column cards on small screens, clean table on md+ */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {filteredMarkets.map((mkt) => {
            const freshness = getDemoFreshness(mkt.reportedAtIso, language);
            const isPrimary = mkt.id === activeMarket.id;
            return (
              <article
                key={mkt.id}
                className={`bg-white rounded-2xl p-4 border ${
                  isPrimary ? 'border-[#146C3B]' : 'border-[#DCE3DA]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#132419]">
                      {getMarketName(mkt, language)}
                    </h3>
                    <p className="text-xs text-[#46594C] mt-0.5">
                      {getMarketCommodity(mkt, language)} · {mkt.grade}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-bold text-[#132419] tabular-nums">
                      ₹{mkt.modalPrice.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-[#46594C]">
                      / {getMarketUnit(mkt, language)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#E9EEE7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#46594C] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                    {freshness.formattedDate} ({freshness.relativeLabel})
                  </span>
                  <span>Arrivals: {mkt.arrivalTonnes} t</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="hidden md:block bg-white border border-[#DCE3DA] rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE3DA] bg-[#F8FAF7] text-xs font-semibold text-[#46594C]">
                <th className="py-3.5 px-5">Mandi Yard</th>
                <th className="py-3.5 px-4">Crop &amp; Grade</th>
                <th className="py-3.5 px-4 text-right">Modal Price</th>
                <th className="py-3.5 px-4 text-right">Range (Min–Max)</th>
                <th className="py-3.5 px-4 text-right">Arrivals</th>
                <th className="py-3.5 px-5 text-right">Reported Date (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EEE7] text-sm">
              {filteredMarkets.map((mkt) => {
                const freshness = getDemoFreshness(mkt.reportedAtIso, language);
                const isPrimary = mkt.id === activeMarket.id;
                return (
                  <tr
                    key={mkt.id}
                    className={isPrimary ? 'bg-[#F2F8F4]' : 'hover:bg-[#F8FAF7]'}
                  >
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[#132419]">
                        {getMarketName(mkt, language)}
                      </div>
                      <div className="text-xs text-[#46594C]">
                        {mkt.district}
                        {isPrimary ? ' · Active farm yard' : ''}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#132419]">
                        {getMarketCommodity(mkt, language)}
                      </div>
                      <div className="text-xs text-[#46594C]">{mkt.grade}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums">
                      <span className="font-bold text-[#132419]">
                        ₹{mkt.modalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#46594C]"> / {getMarketUnit(mkt, language)}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-[#46594C]">
                      ₹{mkt.minPrice.toLocaleString('en-IN')}–₹{mkt.maxPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-[#46594C]">
                      {mkt.arrivalTonnes} t
                    </td>
                    <td className="py-3.5 px-5 text-right tabular-nums">
                      <div className="font-medium text-[#132419]">{freshness.formattedDate}</div>
                      <div className="text-xs text-[#46594C]">{freshness.relativeLabel}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
