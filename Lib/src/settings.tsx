"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconSettings } from "@NamelessLiberty/hephaestus"
import type { AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function ApertuneGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Apertune Settings</CardTitle>
        <CardDescription>Configure preferences for Apertune.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Apertune-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: ApertuneGeneralSettings,
  },
]

export default settingsTabs
