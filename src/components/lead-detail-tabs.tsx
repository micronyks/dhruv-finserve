"use client";

import { useState, type ReactNode } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

const tabs = [
  { id: "enquiry", label: "Enquiry" },
  { id: "follow-up", label: "Follow-up" },
  { id: "activity", label: "Activity history" },
] as const;

type LeadDetailTabsProps = {
  enquiry: ReactNode;
  followUp: ReactNode;
  activity: ReactNode;
};

export function LeadDetailTabs({ enquiry, followUp, activity }: LeadDetailTabsProps) {
  const [activeTab, setActiveTab] = useState("enquiry");
  const panels = { enquiry, "follow-up": followUp, activity };

  return <section aria-label="Enquiry details">
    <Tabs
      value={activeTab}
      onChange={(_, value: string) => setActiveTab(value)}
      aria-label="Enquiry sections"
      variant="scrollable"
      scrollButtons="auto"
      className="lead-detail-tabs"
    >
      {tabs.map(({ id, label }) => <Tab key={id} value={id} label={label} id={`lead-tab-${id}`} aria-controls={`lead-panel-${id}`} />)}
    </Tabs>
    {tabs.map(({ id }) => <div
      key={id}
      role="tabpanel"
      id={`lead-panel-${id}`}
      aria-labelledby={`lead-tab-${id}`}
      hidden={activeTab !== id}
      className="lead-detail-tab-panel"
      tabIndex={0}
    >{panels[id]}</div>)}
  </section>;
}
