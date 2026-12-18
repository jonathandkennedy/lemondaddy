"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution, push } from "@/lib/tracking";

// GTM container for go.lemondaddy.com. Override with NEXT_PUBLIC_GTM_ID, or set it to "off" to disable.
const GTM_ENV = process.env.NEXT_PUBLIC_GTM_ID || "GTM-K2ZW74NN";
const GTM_ID = GTM_ENV === "off" ? "" : GTM_ENV;
// CallRail dynamic number insertion for go.lemondaddy.com. Override with NEXT_PUBLIC_CALLRAIL_SWAP_URL, or set it to "off"
// if GTM loads swap.js instead (never both, or it loads twice).
const CALLRAIL_SWAP_DEFAULT = "//cdn.calltrk.com/companies/833701379/1d8e3098b56820570f53/12/swap.js";
const CALLRAIL_SWAP_ENV = process.env.NEXT_PUBLIC_CALLRAIL_SWAP_URL || CALLRAIL_SWAP_DEFAULT;
const CALLRAIL_SWAP = CALLRAIL_SWAP_ENV === "off" ? "" : CALLRAIL_SWAP_ENV;

export function TrackingHead() {
  return (
    <>
      {GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {CALLRAIL_SWAP && <Script src={CALLRAIL_SWAP.startsWith("//") ? `https:${CALLRAIL_SWAP}` : CALLRAIL_SWAP} strategy="afterInteractive" />}
    </>
  );
}

export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
    </noscript>
  );
}

// Captures ad-click attribution and reports tel: clicks (CallRail swaps the number; the click event
// is a secondary conversion, the CallRail call is the primary one).
export function AttributionInit() {
  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a[href^='tel:']") as HTMLAnchorElement | null;
      if (!a) return;
      push("phone_click", { link_location: a.dataset.loc || "inline", phone_number: a.href.replace("tel:", "") });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
