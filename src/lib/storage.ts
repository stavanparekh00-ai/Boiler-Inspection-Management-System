import type { ActivityEntry, Boiler } from "../types";
import { createDemoBoilers, DEMO_DATA_VERSION } from "./demo";

const VERSION_KEY = "boiler-inspection-management:demo-version";
const STORAGE_KEY = "boiler-inspection-management:v2";
const ACTIVITY_KEY = "boiler-inspection-management:activity:v1";

function stampDemoVersion(): void {
  try {
    localStorage.setItem(VERSION_KEY, String(DEMO_DATA_VERSION));
  } catch {
    // ignore
  }
}

function isStoredDemoCurrent(): boolean {
  try {
    return localStorage.getItem(VERSION_KEY) === String(DEMO_DATA_VERSION);
  } catch {
    return false;
  }
}

function clearPersistedState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ACTIVITY_KEY);
    localStorage.removeItem(VERSION_KEY);
  } catch {
    // ignore
  }
}

export function loadBoilers(): Boiler[] {
  try {
    if (!isStoredDemoCurrent()) {
      clearPersistedState();
      stampDemoVersion();
      return createDemoBoilers();
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      stampDemoVersion();
      return createDemoBoilers();
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return createDemoBoilers();
    return parsed as Boiler[];
  } catch {
    return createDemoBoilers();
  }
}

export function saveBoilers(boilers: Boiler[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boilers));
    stampDemoVersion();
  } catch {
    // Ignore quota / serialization errors — persistence is best-effort.
  }
}

export function clearStorage(): void {
  clearPersistedState();
}

/** Replace any saved fleet with the latest seeded demo data. */
export function resetToDemoStorage(): Boiler[] {
  clearPersistedState();
  const boilers = createDemoBoilers();
  saveBoilers(boilers);
  return boilers;
}

export function loadActivity(): ActivityEntry[] {
  try {
    if (!isStoredDemoCurrent()) return [];

    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ActivityEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveActivity(entries: ActivityEntry[]): void {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

export function clearActivityStorage(): void {
  try {
    localStorage.removeItem(ACTIVITY_KEY);
  } catch {
    // ignore
  }
}
