"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { addDaysIso, getRoomById, todayIso } from "./format";

export type EnquirySource =
  | "website"
  | "google"
  | "instagram"
  | "whatsapp"
  | "referral"
  | "booking";

export type EnquiryStatus =
  | "new"
  | "replied"
  | "followup"
  | "confirmed"
  | "lost";

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  source: EnquirySource;
  createdAt: string;
  checkIn: string;
  nights: number;
  guests: number;
  roomId: "deodar" | "meadow" | "loft";
  status: EnquiryStatus;
  notes: string;
  value: number;
  isSeed?: boolean;
}

export interface ToastItem {
  id: string;
  tone: "ok" | "warn";
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SOURCE_LABELS: Record<EnquirySource, string> = {
  website: "वेबसाइट",
  google: "Google",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  referral: "जान-पहचान",
  booking: "Booking.com",
};

export const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "नई",
  replied: "जवाब दिया",
  followup: "फॉलो-अप",
  confirmed: "पक्की",
  lost: "गई",
};

const STORAGE_KEY = "bh_enquiries_v1";

function makeId(prefix = "enq"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function buildSeedEnquiries(): Enquiry[] {
  const rows: Omit<Enquiry, "value" | "isSeed">[] = [
    {
      id: "seed-1",
      name: "अमित शर्मा",
      phone: "9816001101",
      source: "google",
      createdAt: addDaysIso(0),
      checkIn: addDaysIso(8),
      nights: 3,
      guests: 2,
      roomId: "meadow",
      status: "new",
      notes: "सुबह की बस से Aut उतरेंगे, टैक्सी पूछी है।",
    },
    {
      id: "seed-2",
      name: "प्रिया मेहता",
      phone: "9871002202",
      source: "website",
      createdAt: addDaysIso(0),
      checkIn: addDaysIso(12),
      nights: 4,
      guests: 4,
      roomId: "loft",
      status: "new",
      notes: "परिवार के साथ, 2 बच्चे।",
    },
    {
      id: "seed-3",
      name: "रोहित वर्मा",
      phone: "9811003303",
      source: "whatsapp",
      createdAt: addDaysIso(-1),
      checkIn: addDaysIso(6),
      nights: 2,
      guests: 2,
      roomId: "deodar",
      status: "replied",
      notes: "दरें भेज दी हैं, शाम तक बताएँगे।",
    },
    {
      id: "seed-4",
      name: "नेहा कपूर",
      phone: "9820004404",
      source: "instagram",
      createdAt: addDaysIso(-2),
      checkIn: addDaysIso(15),
      nights: 3,
      guests: 2,
      roomId: "meadow",
      status: "followup",
      notes: "बालकनी वाला कमरा पसंद किया था।",
    },
    {
      id: "seed-5",
      name: "सौरभ नेगी",
      phone: "9816005505",
      source: "google",
      createdAt: addDaysIso(-3),
      checkIn: addDaysIso(5),
      nights: 3,
      guests: 2,
      roomId: "deodar",
      status: "confirmed",
      notes: "30% advance UPI से आ गया।",
    },
    {
      id: "seed-6",
      name: "कविता ठाकुर",
      phone: "9418006606",
      source: "referral",
      createdAt: addDaysIso(-4),
      checkIn: addDaysIso(18),
      nights: 4,
      guests: 5,
      roomId: "loft",
      status: "confirmed",
      notes: "कुल्लू वाले मामा जी के परिचित।",
    },
    {
      id: "seed-7",
      name: "अंकित बंसल",
      phone: "9910007707",
      source: "booking",
      createdAt: addDaysIso(-5),
      checkIn: addDaysIso(10),
      nights: 3,
      guests: 2,
      roomId: "meadow",
      status: "confirmed",
      notes: "Booking.com से आया — 18% कमीशन कटेगा।",
    },
    {
      id: "seed-8",
      name: "दीपिका राणा",
      phone: "9815008808",
      source: "website",
      createdAt: addDaysIso(-7),
      checkIn: addDaysIso(22),
      nights: 2,
      guests: 2,
      roomId: "deodar",
      status: "followup",
      notes: "तारीख़ आगे बढ़ाने पर विचार।",
    },
    {
      id: "seed-9",
      name: "मनीष चौहान",
      phone: "9814009909",
      source: "whatsapp",
      createdAt: addDaysIso(-9),
      checkIn: addDaysIso(28),
      nights: 3,
      guests: 3,
      roomId: "meadow",
      status: "confirmed",
      notes: "सीधी बात से पक्का हुआ।",
    },
    {
      id: "seed-10",
      name: "विवेक गुप्ता",
      phone: "9818001010",
      source: "google",
      createdAt: addDaysIso(-11),
      checkIn: addDaysIso(40),
      nights: 2,
      guests: 2,
      roomId: "deodar",
      status: "lost",
      notes: "छुट्टी रद्द हो गई।",
    },
  ];

  return rows.map((row) => ({
    ...row,
    value: row.nights * getRoomById(row.roomId).rate,
    isSeed: true,
  }));
}

interface StoreSnapshot {
  enquiries: Enquiry[];
  lastAddedId: string | null;
  toasts: ToastItem[];
}

/**
 * [P1-1] Stable module-level constant for getServerSnapshot to avoid infinite re-renders.
 * Uses fixed static dates so SSR never calls Date.now().
 */
const SERVER_SNAPSHOT: StoreSnapshot = {
  enquiries: [],
  lastAddedId: null,
  toasts: [],
};

let state: StoreSnapshot = {
  enquiries: [],
  lastAddedId: null,
  toasts: [],
};

let initialized = false;
const listeners = new Set<() => void>();
const toastTimers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
  listeners.forEach((fn) => fn());
}

function persist(enquiries: Enquiry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function ensureClientInit() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Enquiry[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        state = { ...state, enquiries: parsed };
        return;
      }
    }
  } catch {
    // Fallback to seed
  }
  const freshSeed = buildSeedEnquiries();
  state = { ...state, enquiries: freshSeed };
  persist(freshSeed);
}

export function subscribe(listener: () => void): () => void {
  ensureClientInit();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): StoreSnapshot {
  ensureClientInit();
  return state;
}

export function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

export function useStore(): StoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

export function pushToast(toast: Omit<ToastItem, "id">): string {
  const id = makeId("toast");
  const item: ToastItem = { ...toast, id };
  state = { ...state, toasts: [...state.toasts, item] };
  emit();

  const duration = toast.actionLabel ? 6500 : 3800;
  const timer = setTimeout(() => {
    dismissToast(id);
  }, duration);
  toastTimers.set(id, timer);
  return id;
}

export function dismissToast(id: string) {
  const timer = toastTimers.get(id);
  if (timer) {
    clearTimeout(timer);
    toastTimers.delete(id);
  }
  if (!state.toasts.some((t) => t.id === id)) return;
  state = { ...state, toasts: state.toasts.filter((t) => t.id !== id) };
  emit();
}

export function addEnquiry(input: {
  name: string;
  phone: string;
  checkIn: string;
  nights: number;
  guests: number;
  roomId: "deodar" | "meadow" | "loft";
  source?: EnquirySource;
  notes?: string;
}): Enquiry {
  ensureClientInit();
  const room = getRoomById(input.roomId);
  const newItem: Enquiry = {
    id: makeId("enq"),
    name: input.name.trim(),
    phone: input.phone.trim(),
    source: input.source ?? "website",
    createdAt: todayIso(),
    checkIn: input.checkIn,
    nights: input.nights,
    guests: input.guests,
    roomId: room.id,
    status: "new",
    notes: input.notes?.trim() ?? "",
    value: input.nights * room.rate,
    isSeed: false,
  };
  const next = [newItem, ...state.enquiries];
  state = { ...state, enquiries: next, lastAddedId: newItem.id };
  persist(next);
  emit();
  return newItem;
}

export function updateEnquiry(id: string, patch: Partial<Omit<Enquiry, "id" | "value">>) {
  ensureClientInit();
  const next = state.enquiries.map((item) => {
    if (item.id !== id) return item;
    const updated = { ...item, ...patch };
    const room = getRoomById(updated.roomId);
    updated.value = updated.nights * room.rate;
    return updated;
  });
  state = { ...state, enquiries: next };
  persist(next);
  emit();
}

export function bulkUpdateStatus(ids: string[], status: EnquiryStatus) {
  ensureClientInit();
  const idSet = new Set(ids);
  const next = state.enquiries.map((item) =>
    idSet.has(item.id) ? { ...item, status } : item
  );
  state = { ...state, enquiries: next };
  persist(next);
  emit();
}

export function removeWithUndo(ids: string[], label?: string) {
  ensureClientInit();
  const idSet = new Set(ids);
  const removedWithIndex = state.enquiries
    .map((item, index) => ({ item, index }))
    .filter((entry) => idSet.has(entry.item.id));

  if (removedWithIndex.length === 0) return;

  const next = state.enquiries.filter((item) => !idSet.has(item.id));
  state = { ...state, enquiries: next };
  persist(next);
  emit();

  const msg =
    label ??
    (removedWithIndex.length === 1
      ? `${removedWithIndex[0].item.name} को हटाया गया`
      : `${removedWithIndex.length} प्रविष्टियाँ हटाई गईं`);

  pushToast({
    tone: "warn",
    message: msg,
    actionLabel: "वापस लाएँ",
    onAction: () => {
      const restored = [...state.enquiries];
      for (const { item, index } of removedWithIndex) {
        if (!restored.some((x) => x.id === item.id)) {
          const insertAt = Math.min(index, restored.length);
          restored.splice(insertAt, 0, item);
        }
      }
      state = { ...state, enquiries: restored };
      persist(restored);
      emit();
    },
  });
}

export function resetSeedData() {
  const freshSeed = buildSeedEnquiries();
  state = { ...state, enquiries: freshSeed, lastAddedId: null };
  persist(freshSeed);
  emit();
  pushToast({
    tone: "ok",
    message: "नमूना डेटा ताज़ा कर दिया गया (आज की नई पूछताछ तैयार)।",
  });
}
