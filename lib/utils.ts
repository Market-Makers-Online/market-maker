import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Hosts the CMS may write into links that are really this site.
const OWN_HOSTS = ["marketmakersacademy.in", "www.marketmakersacademy.in"]

/** A CMS link made safe for this site: own-domain URLs become paths (so they work on every deployment), bare slugs get a leading "/". */
export function siteHref(href?: string | null) {
  if (!href) return "/"
  if (/^(#|\/|mailto:|tel:)/.test(href)) return href
  try {
    const url = new URL(href)
    return OWN_HOSTS.includes(url.hostname) ? `${url.pathname}${url.search}${url.hash}` : href
  } catch {
    return `/${href}`
  }
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).replace(/ /g, "-"); // Converts "12 Jan 2025" → "12-Jan-2025"
}

export function getBatchDuration(startDate: string, endDate: string): string {
  const days = Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1
  // Nearest whole week, so a 2 Jan – 17 Jan batch (16 days) reads "2 weeks", not "3 weeks".
  const weeks = Math.round(days / 7)
  return weeks > 1 ? `${weeks} weeks` : `${days} day${days === 1 ? "" : "s"}`
}

export function generateOrderNumber(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let random = ""

  for (let i = 0; i < 8; i++) {
    random += chars[Math.floor(Math.random() * chars.length)]
  }

  return `MM${random}`
}
