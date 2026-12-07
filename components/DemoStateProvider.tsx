'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  DEFAULT_FARM_ID,
  DEMO_FARMS,
  DEMO_MARKETS,
  type FarmEdits,
  type FarmId,
  type FarmProfile,
  type LanguageCode,
  type MarketRecord,
  type PersistedDemoState,
  UI_COPY,
  type UiCopy,
} from '@/src/data/demo';

const STORAGE_KEY = 'nammakrishi_demo_state_v1';

const DEFAULT_PERSISTED_STATE: PersistedDemoState = {
  selectedFarmId: DEFAULT_FARM_ID,
  language: 'en',
  farmEdits: {},
};

const EMPTY_EDITS: FarmEdits = {};

function isValidFarmId(value: unknown): value is FarmId {
  return value === 'farm-kolar-lakshmi' || value === 'farm-mandya-ravi';
}

function isValidLanguage(value: unknown): value is LanguageCode {
  return value === 'en' || value === 'kn' || value === 'hi';
}

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedParsed: PersistedDemoState = DEFAULT_PERSISTED_STATE;

function parsePersisted(raw: string | null): PersistedDemoState {
  if (!raw) return DEFAULT_PERSISTED_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
    return {
      selectedFarmId: isValidFarmId(parsed.selectedFarmId)
        ? parsed.selectedFarmId
        : DEFAULT_FARM_ID,
      language: isValidLanguage(parsed.language) ? parsed.language : 'en',
      farmEdits:
        parsed.farmEdits && typeof parsed.farmEdits === 'object' ? parsed.farmEdits : {},
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function getClientSnapshot(): PersistedDemoState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedParsed = parsePersisted(raw);
  }
  return cachedParsed;
}

function getServerSnapshot(): PersistedDemoState {
  return DEFAULT_PERSISTED_STATE;
}

function subscribeStore(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      cachedRaw = undefined;
      onStoreChange();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener('storage', handleStorage);
  };
}

function writeStore(updater: (prev: PersistedDemoState) => PersistedDemoState) {
  const prev = getClientSnapshot();
  const next = updater(prev);
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedParsed = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((listener) => listener());
}

function clearStore() {
  cachedRaw = null;
  cachedParsed = DEFAULT_PERSISTED_STATE;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((listener) => listener());
}

const noopSubscribe = () => () => {};

interface DemoStateContextValue {
  selectedFarmId: FarmId;
  setSelectedFarmId: (id: FarmId) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  activeFarm: FarmProfile;
  activeMarket: MarketRecord;
  activeEdits: FarmEdits;
  updateActiveFarmEdits: (patch: Partial<FarmEdits>) => void;
  toggleSymptomCheck: (symptomId: string) => void;
  resetDemo: () => void;
  copy: UiCopy;
  hasHydrated: boolean;
}

const DemoStateContext = createContext<DemoStateContextValue | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const hasHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const setSelectedFarmId = useCallback((selectedFarmId: FarmId) => {
    writeStore((prev) => ({ ...prev, selectedFarmId }));
  }, []);

  const setLanguage = useCallback((language: LanguageCode) => {
    writeStore((prev) => ({ ...prev, language }));
  }, []);

  const updateActiveFarmEdits = useCallback((patch: Partial<FarmEdits>) => {
    writeStore((prev) => {
      const current = prev.farmEdits[prev.selectedFarmId] ?? {};
      return {
        ...prev,
        farmEdits: {
          ...prev.farmEdits,
          [prev.selectedFarmId]: {
            ...current,
            ...patch,
          },
        },
      };
    });
  }, []);

  const toggleSymptomCheck = useCallback((symptomId: string) => {
    writeStore((prev) => {
      const current = prev.farmEdits[prev.selectedFarmId] ?? {};
      const existing = current.checkedSymptomIds ?? [];
      const nextIds = existing.includes(symptomId)
        ? existing.filter((id) => id !== symptomId)
        : [...existing, symptomId];
      return {
        ...prev,
        farmEdits: {
          ...prev.farmEdits,
          [prev.selectedFarmId]: {
            ...current,
            checkedSymptomIds: nextIds,
          },
        },
      };
    });
  }, []);

  const resetDemo = useCallback(() => {
    clearStore();
  }, []);

  const activeFarm = DEMO_FARMS[state.selectedFarmId];
  const activeMarket = useMemo(
    () =>
      DEMO_MARKETS.find((m) => m.id === activeFarm.primaryMarketId) ?? DEMO_MARKETS[0],
    [activeFarm.primaryMarketId]
  );
  const activeEdits = useMemo(
    () => state.farmEdits[state.selectedFarmId] ?? EMPTY_EDITS,
    [state.farmEdits, state.selectedFarmId]
  );
  const copy = UI_COPY[state.language];

  const value = useMemo<DemoStateContextValue>(
    () => ({
      selectedFarmId: state.selectedFarmId,
      setSelectedFarmId,
      language: state.language,
      setLanguage,
      activeFarm,
      activeMarket,
      activeEdits,
      updateActiveFarmEdits,
      toggleSymptomCheck,
      resetDemo,
      copy,
      hasHydrated,
    }),
    [
      state.selectedFarmId,
      state.language,
      setSelectedFarmId,
      setLanguage,
      activeFarm,
      activeMarket,
      activeEdits,
      updateActiveFarmEdits,
      toggleSymptomCheck,
      resetDemo,
      copy,
      hasHydrated,
    ]
  );

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>;
}

export function useDemoState(): DemoStateContextValue {
  const ctx = useContext(DemoStateContext);
  if (!ctx) {
    throw new Error('useDemoState must be used within DemoStateProvider');
  }
  return ctx;
}
