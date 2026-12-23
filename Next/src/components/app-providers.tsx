"use client"

import * as React from "react"
import { AppProvider } from "@NamelessLiberty/eleuthia-lib/react"
import type { AppSettingsLoader } from "@NamelessLiberty/eleuthia-lib/react"

const settingsLoaders: Record<string, AppSettingsLoader> = {
  apertune: () => import("@NamelessLiberty/apertune-lib/settings"),
}

export function AppProviders({ children, isDev = false }: { children: React.ReactNode; isDev?: boolean }) {
  return <AppProvider settingsLoaders={settingsLoaders} isDev={isDev}>{children}</AppProvider>
}
