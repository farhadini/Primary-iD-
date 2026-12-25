"use client"

import { useEffect } from "react"
import { initHome } from "./behavior"

let startedOn: Element | null = null

export function HomeBehavior() {
  useEffect(() => {
    // React runs effects twice in development; the page must only be set up once.
    const root = document.querySelector(".hp")
    if (!root || root === startedOn) return
    startedOn = root
    initHome()
  }, [])
  return null
}
