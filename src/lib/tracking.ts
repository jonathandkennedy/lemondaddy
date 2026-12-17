"use client";

// Attribution + dataLayer helpers. Everything a conversion needs (gclid, keyword, campaign, landing page)
// is captured on first page view and sent with every lead, so leads can be matched back to Google Ads
// for offline conversion imports even if CallRail misses one.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const KEY = "ld_attr";
const PARAMS = [
  "gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "matchtype", "device", "network", "adgroupid", "campaignid", "keyword", "loc_physical_ms",
] as const;

export type Attribution = Partial<Record<(typeof PARAMS)[number], string>> & {
  landing_page?: string;
  referrer?: string;
  first_seen?: string;
};

function readCookie(name: string) {
  if (typeof document === "undefined") return undefined;
  const m = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/[.$?*|{}()[\]\\/+^]/g, "\\$&") + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let stored: Attribution = {};
  try {
    stored = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {}
  const url = new URL(window.location.href);
  const fresh: Attribution = {};
  PARAMS.forEach((p) => {
    const v = url.searchParams.get(p);
    if (v) fresh[p] = v.slice(0, 300);
  });
  // A new ad click (new click id) replaces the old attribution; otherwise keep first touch.
  const isNewClick = Boolean(fresh.gclid || fresh.gbraid || fresh.wbraid);
  const merged: Attribution = isNewClick || !stored.first_seen
    ? { ...fresh, landing_page: window.location.href.slice(0, 1000), referrer: document.referrer.slice(0, 500), first_seen: new Date().toISOString() }
    : { ...stored, ...fresh };
  try {
    localStorage.setItem(KEY, JSON.stringify(merged));
  } catch {}
  if (merged.gclid) {
    // 90-day first-party cookie so GTM / other tools can read it too.
    document.cookie = `ld_gclid=${encodeURIComponent(merged.gclid)}; Max-Age=${60 * 60 * 24 * 90}; Path=/; SameSite=Lax; Secure`;
  }
  return merged;
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

// CallRail sets these first-party cookies when swap.js runs; used for API-mode form attribution.
export function getCallRailContext() {
  return {
    calltrk_landing: readCookie("calltrk_landing"),
    calltrk_referrer: readCookie("calltrk_referrer"),
    calltrk_session_id: readCookie("calltrk_session_id"),
  };
}

export function push(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}
