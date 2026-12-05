"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import DashboardRounded from "@mui/icons-material/DashboardRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import LinkBehavior from "@/components/link-behavior";
import { Logo } from "@/components/brand-logo";

const links = [
  ["/services", "Services"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Logo />
        <IconButton
          type="button"
          className="mobile-menu-button"
          color="primary"
          size="large"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="public-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseRounded fontSize="small" /> : <MenuRounded fontSize="small" />}
        </IconButton>
        <nav id="public-navigation" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          <div className="site-nav-inner">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="nav-link" aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link href="/admin/dashboard" className="admin-nav-link nav-link" onClick={() => setOpen(false)}>
              <DashboardRounded fontSize="small" aria-hidden="true" /> Admin portal
            </Link>
          </div>
        </nav>
        <Button className="header-cta" component={LinkBehavior} href="/contact" variant="contained" color="primary" endIcon={<OpenInNewRounded/>}>Start a conversation</Button>
      </div>
    </header>
  );
}
