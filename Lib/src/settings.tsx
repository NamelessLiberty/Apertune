"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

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

function ApertuneNotificationsSettings() {
  return <AppNotificationsSettings appId="apertune" appName="Apertune" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: ApertuneGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: ApertuneNotificationsSettings,
  },
]

export default settingsTabs
