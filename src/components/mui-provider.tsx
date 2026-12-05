"use client";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { MotionConfig } from "motion/react";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#3B5738", dark: "#243B23", light: "#7E9777", contrastText: "#FFFFFF" },
    secondary: { main: "#7E9777", light: "#D5E0CC", dark: "#56764F", contrastText: "#3B5738" },
    background: { default: "#EAF0E7", paper: "#FFFFFF" },
    text: { primary: "#263331", secondary: "#5F706E" },
    divider: "#D7E1D3",
    success: { main: "#3F6D48" },
    warning: { main: "#725E2B" },
    error: { main: "#A33C3C" },
  },
  typography: {
    fontFamily: "var(--font-signika)",
    h1: { fontWeight: 600, letterSpacing: "-.035em" },
    h2: { fontWeight: 600, letterSpacing: "-.025em" },
    h3: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: "none" },
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.55 },
  },
  shape: { borderRadius: 8 },
  transitions: { duration: { shortest: 150, shorter: 180, short: 200, standard: 240, complex: 280, enteringScreen: 240, leavingScreen: 180 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 42, borderRadius: 6, paddingInline: 16, textTransform: "none", fontWeight: 600 }, contained: { backgroundColor: "#3B5738", "&:hover": { backgroundColor: "#2E4729" } }, outlined: { borderColor: "#B7C8AF", "&:hover": { borderColor: "#7E9777", backgroundColor: "#EAF0E7" } } } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 8, transition: "background-color 160ms ease" } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid #D7E1D3", borderRadius: 10, boxShadow: "0 1px 2px rgb(59 87 56 / 7%)" } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 10 }, elevation1: { boxShadow: "0 1px 2px rgb(59 87 56 / 7%), 0 2px 8px rgb(59 87 56 / 4%)" } } },
    MuiTextField: { defaultProps: { size: "medium" } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 6, "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#7E9777" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderWidth: 2, borderColor: "#56764F" } }, notchedOutline: { borderColor: "#B7C8AF" } } },
    MuiInputLabel: { styleOverrides: { root: { color: "#5F706E" } } },
    MuiFormLabel: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiSelect: { styleOverrides: { select: { minHeight: "1.5em" } } },
    MuiTableCell: { styleOverrides: { root: { padding: "13px 14px", borderBottomColor: "#D7E1D3" }, head: { color: "#5F706E", fontSize: 12, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase" } } },
    MuiTableRow: { styleOverrides: { root: { transition: "background-color 150ms ease", "&:hover": { backgroundColor: "#EAF0E7" } } } },
    MuiChip: { styleOverrides: { root: { height: 27, borderRadius: 99, fontWeight: 600 }, colorPrimary: { backgroundColor: "#EAF0E7", color: "#3B5738" } } },
    MuiDrawer: { styleOverrides: { paper: { borderColor: "#D7E1D3", backgroundImage: "none" } } },
    MuiAppBar: { styleOverrides: { root: { backgroundImage: "none", boxShadow: "none" } } },
    MuiTabs: { styleOverrides: { indicator: { height: 3, borderRadius: 3, backgroundColor: "#56764F" } } },
    MuiTab: { styleOverrides: { root: { minHeight: 48, textTransform: "none", fontWeight: 600 } } },
    MuiDialog: { styleOverrides: { paper: { border: "1px solid #D7E1D3", borderRadius: 12, boxShadow: "0 12px 40px rgb(59 87 56 / 18%)" } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiTooltip: { styleOverrides: { tooltip: { borderRadius: 6, fontFamily: "var(--font-signika)", fontSize: 12 } } },
    MuiLinearProgress: { styleOverrides: { root: { height: 5, borderRadius: 99, backgroundColor: "#EAF0E7" }, bar: { borderRadius: 99, backgroundColor: "#56764F" } } },
    MuiPaginationItem: { styleOverrides: { root: { borderRadius: 6 } } },
  },
});

export function MuiProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><ThemeProvider theme={theme}><CssBaseline/>{children}</ThemeProvider></MotionConfig>;
}
