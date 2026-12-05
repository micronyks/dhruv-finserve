"use client";

import type { SvgIconComponent } from "@mui/icons-material";
import KeyboardArrowLeftRounded from "@mui/icons-material/KeyboardArrowLeftRounded";
import KeyboardArrowRightRounded from "@mui/icons-material/KeyboardArrowRightRounded";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import ExploreRounded from "@mui/icons-material/ExploreRounded";
import ForumRounded from "@mui/icons-material/ForumRounded";
import VerifiedUserRounded from "@mui/icons-material/VerifiedUserRounded";
import HandshakeRounded from "@mui/icons-material/HandshakeRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";
import SecurityRounded from "@mui/icons-material/SecurityRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import InboxRounded from "@mui/icons-material/InboxRounded";
import SupervisorAccountRounded from "@mui/icons-material/SupervisorAccountRounded";
import EmailRounded from "@mui/icons-material/EmailRounded";
import PhoneInTalkRounded from "@mui/icons-material/PhoneInTalkRounded";
import LocationOnRounded from "@mui/icons-material/LocationOnRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import SendRounded from "@mui/icons-material/SendRounded";
import SaveRounded from "@mui/icons-material/SaveRounded";
import ScheduleSendRounded from "@mui/icons-material/ScheduleSendRounded";
import DashboardRounded from "@mui/icons-material/DashboardRounded";
import SettingsRounded from "@mui/icons-material/SettingsRounded";
import PaymentsRounded from "@mui/icons-material/PaymentsRounded";
import SavingsRounded from "@mui/icons-material/SavingsRounded";
import DonutLargeRounded from "@mui/icons-material/DonutLargeRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";

const icons = {
  arrowBack: KeyboardArrowLeftRounded,
  arrowNext: KeyboardArrowRightRounded,
  open: OpenInNewRounded,
  check: CheckCircleRounded,
  explore: ExploreRounded,
  forum: ForumRounded,
  verified: VerifiedUserRounded,
  handshake: HandshakeRounded,
  visibility: VisibilityRounded,
  error: ErrorOutlineRounded,
  security: SecurityRounded,
  schedule: ScheduleRounded,
  inbox: InboxRounded,
  supervisor: SupervisorAccountRounded,
  email: EmailRounded,
  phone: PhoneInTalkRounded,
  location: LocationOnRounded,
  search: SearchRounded,
  send: SendRounded,
  save: SaveRounded,
  scheduleSend: ScheduleSendRounded,
  dashboard: DashboardRounded,
  settings: SettingsRounded,
  payments: PaymentsRounded,
  savings: SavingsRounded,
  donut: DonutLargeRounded,
  home: HomeRounded,
  shield: ShieldRounded,
  trending: TrendingUpRounded,
} satisfies Record<string, SvgIconComponent>;

export type MaterialIconName = keyof typeof icons;

export function MaterialIcon({ name, fontSize = "small", className, "aria-hidden": ariaHidden = true }: { name: MaterialIconName; fontSize?: "inherit" | "small" | "medium" | "large"; className?: string; "aria-hidden"?: boolean }) {
  const Icon = icons[name];
  return <Icon fontSize={fontSize} className={className} aria-hidden={ariaHidden}/>;
}
