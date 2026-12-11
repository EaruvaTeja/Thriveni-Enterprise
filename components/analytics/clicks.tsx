"use client"

import { useEffect } from "react"
import { track } from "@/lib/analytics"

// F19 (plan 19.3): one listener for the quote links, WhatsApp links and call links, so no section has to change.
// The source is the link's data-source, or the id of the section it sits in.
export function AnalyticsClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const link = target?.closest?.("a") as HTMLAnchorElement | null | undefined
      if (!link) return
      const source = link.dataset.source || link.closest("[id]")?.id || "unknown"
      const href = link.getAttribute("href") || ""
      if (link.hasAttribute("data-quote")) track("quote_click", { source })
      else if (href.startsWith("https://wa.me/")) track("whatsapp_click", { source })
      else if (href.startsWith("tel:")) track("call_click", { source })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}
