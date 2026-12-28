"use client"

import { useEffect, useRef } from "react"

import { useMediaQuery } from "@/hooks/use-media-query"

import styles from "./carbon-ad.module.css"

export function CarbonAd({ mobile = false }: { mobile?: boolean }) {
  const desktop = useMediaQuery("(min-width: 80rem)")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container || desktop === undefined || desktop === mobile) return

    // Carbon injects the ad next to its script, so keep both inside this slot.
    const script = document.createElement("script")
    script.id = "_carbonads_js"
    script.async = true
    script.src = `https://cdn.carbonads.com/carbon.js?serve=CWBICK7Y&placement=intentuicom${mobile ? "&format=cover" : ""}`
    container.appendChild(script)

    return () => {
      container.replaceChildren()
    }
  }, [desktop, mobile])

  return (
    <div
      ref={ref}
      className={`not-typeset scheme-light dark:scheme-dark ${mobile ? "mx-auto mt-6 min-h-40 w-full max-w-sm xl:hidden" : styles.sidebar}`}
    />
  )
}
