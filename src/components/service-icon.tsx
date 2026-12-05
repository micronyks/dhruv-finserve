"use client";

import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import SavingsRounded from "@mui/icons-material/SavingsRounded";
import DonutLargeRounded from "@mui/icons-material/DonutLargeRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import PaymentsRounded from "@mui/icons-material/PaymentsRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";
import type { SvgIconComponent } from "@mui/icons-material";

const iconBySlug: Record<string, SvgIconComponent> = {
  "mutual-funds": TrendingUpRounded,
  "life-insurance": ShieldRounded,
  "general-insurance": HomeRounded,
  "financial-planning": SavingsRounded,
  "retirement-planning": ScheduleRounded,
  "portfolio-management": DonutLargeRounded,
  loans: PaymentsRounded,
};

export function ServiceIcon({ slug, size = 21 }: { slug: string; size?: number }) {
  const Icon = iconBySlug[slug] ?? SavingsRounded;
  return <Icon sx={{ fontSize: size }} aria-hidden="true" />;
}
