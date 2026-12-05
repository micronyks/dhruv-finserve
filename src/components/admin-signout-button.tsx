"use client";

import Button from "@mui/material/Button";
import { signOut } from "next-auth/react";
import LogoutRounded from "@mui/icons-material/LogoutRounded";

export default function AdminSignOutButton() {
  return <Button variant="text" color="inherit" startIcon={<LogoutRounded fontSize="small"/>} onClick={() => signOut({ redirectTo: "/admin/login" })}>Sign out</Button>;
}
