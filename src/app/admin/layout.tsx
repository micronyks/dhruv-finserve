"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import KeyboardArrowLeftRounded from "@mui/icons-material/KeyboardArrowLeftRounded";
import DashboardRounded from "@mui/icons-material/DashboardRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import SettingsRounded from "@mui/icons-material/SettingsRounded";
import SupervisorAccountRounded from "@mui/icons-material/SupervisorAccountRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import LinkBehavior from "@/components/link-behavior";
import { Logo } from "@/components/brand-logo";
import AdminSignOutButton from "@/components/admin-signout-button";

const navigation = [
  { href: "/admin/dashboard", label: "Overview", icon: DashboardRounded },
  { href: "/admin/leads", label: "Enquiries", icon: SupervisorAccountRounded },
  { href: "/admin/settings", label: "Settings", icon: SettingsRounded },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  if (pathname === "/admin/login") return <>{children}</>;

  return (
    <div className="admin-shell">
      {open && <button className="admin-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <Drawer variant="permanent" className={`admin-nav${open ? " is-open" : ""}`} slotProps={{ paper: { component: "nav", "aria-label": "Admin navigation" } }}>
        <div className="admin-brand"><Logo /></div>
        <div className="admin-nav-label">Workspace</div>
        <List disablePadding>{navigation.map(({ href, label, icon: Icon }) => <ListItemButton key={href} component={LinkBehavior} href={href} selected={pathname === href || (href === "/admin/leads" && pathname.startsWith("/admin/leads/"))} aria-current={pathname === href || (href === "/admin/leads" && pathname.startsWith("/admin/leads/")) ? "page" : undefined}><ListItemIcon><Icon fontSize="small"/></ListItemIcon><ListItemText primary={label}/></ListItemButton>)}</List>
        <div className="admin-nav-spacer" />
        <div className="admin-nav-label">Dhruv Finserve</div>
        <List disablePadding><ListItemButton component={LinkBehavior} href="/" aria-label="Return to public website"><ListItemIcon><KeyboardArrowLeftRounded fontSize="small"/></ListItemIcon><ListItemText primary="Public website"/></ListItemButton></List>
      </Drawer>
      <div className="admin-main-wrap">
        <AppBar position="sticky" color="inherit" className="admin-topbar"><Toolbar className="admin-topbar-content" disableGutters>
          <div className="admin-topbar-left">
            <Tooltip title={open ? "Close navigation" : "Open navigation"}><IconButton className="admin-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen((value) => !value)} color="primary">{open ? <CloseRounded/> : <MenuRounded/>}</IconButton></Tooltip>
            <span className="admin-topbar-title">Dhruv Finserve <span aria-hidden="true">/</span> Workspace</span>
          </div>
          <div className="admin-topbar-actions"><Tooltip title="Administrator workspace"><Avatar className="admin-avatar">DF</Avatar></Tooltip><AdminSignOutButton /></div>
        </Toolbar></AppBar>
        {children}
      </div>
    </div>
  );
}
