'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Sprout, Stethoscope, TrendingUp } from 'lucide-react';
import { DEMO_REFERENCE_DISPLAY_EN } from '@/src/data/demo';
import { useDemoState } from './DemoStateProvider';

interface NavItem {
  href: string;
  labelKey: 'navHome' | 'navMarkets' | 'navFarm' | 'navCropDoctor';
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const NAV_ITEMS: NavItem[] = [
  { href: '/', labelKey: 'navHome', icon: Home },
  { href: '/markets', labelKey: 'navMarkets', icon: TrendingUp },
  { href: '/farm', labelKey: 'navFarm', icon: Sprout },
  { href: '/crop-doctor', labelKey: 'navCropDoctor', icon: Stethoscope },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { copy, resetDemo } = useDemoState();

  return (
    <div className="min-h-dvh flex flex-col bg-[#F6F8F5] text-[#132419]">
      {/* Desktop Top Bar: strict 3-zone contract */}
      <header className="hidden md:block bg-white border-b border-[#DCE3DA]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#132419] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-3 focus-visible:outline-[#146C3B]"
          >
            {copy.brandName}
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] inline-flex items-center px-1 text-[15px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-[#146C3B] text-[#146C3B] font-semibold'
                      : 'border-transparent text-[#46594C] hover:text-[#132419] hover:border-[#B9C7BC]'
                  }`}
                >
                  {copy[item.labelKey]}
                </Link>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={resetDemo}
              className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg border border-[#C9D4CB] bg-white text-[#132419] hover:bg-[#EFF4EE] active:scale-[0.99] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.resetDemo}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Non-Sticky Compact Top Strip (keeps sticky footprint strictly <= 15% via bottom nav only) */}
      <header className="md:hidden bg-white border-b border-[#DCE3DA] px-4 py-3 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#132419] whitespace-nowrap shrink-0"
        >
          {copy.brandName}
        </Link>
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-medium text-[#46594C] truncate">
            Demo · {DEMO_REFERENCE_DISPLAY_EN}
          </span>
          <button
            type="button"
            onClick={resetDemo}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-[#C9D4CB] bg-white text-[#132419] hover:bg-[#EFF4EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.resetDemo}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-24 md:pb-12">
        {children}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="hidden md:block border-t border-[#DCE3DA] bg-white/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#46594C]">
          <span>
            {copy.demoTag} · {copy.demoDatePrefix}: {DEMO_REFERENCE_DISPLAY_EN} (IST)
          </span>
          <span>Kolar &amp; Mandya Sample Farm Profiles</span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (4 labeled items, 64px height = ~9.6% of mobile viewport) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE3DA]"
      >
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#146C3B] font-semibold bg-[#EFF6F1]'
                    : 'text-[#46594C] hover:text-[#132419]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span className="text-[11px] leading-tight mt-1 whitespace-nowrap truncate max-w-full">
                  {copy[item.labelKey]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
