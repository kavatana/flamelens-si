"use client";

import { Analytics } from "@vercel/analytics/next";

/** Page traffic only. Never send questions, cabin query strings or URL fragments. */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        if (url.hostname !== "flamelens.si" && url.hostname !== "www.flamelens.si") return null;
        url.search = "";
        url.hash = "";
        return { ...event, url: url.href };
      }}
    />
  );
}
