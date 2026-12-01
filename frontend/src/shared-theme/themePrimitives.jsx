import { createTheme, alpha } from "@mui/material/styles";

const defaultTheme = createTheme();

const customShadows = [...defaultTheme.shadows];

export const navy = {
  950: "#0B1622",
  900: "#0F2235",
  800: "#142D45",
  700: "#1C3D5C",
  600: "#264F75",
};

export const brand = {
  50: "#EFF6FF",
  100: "#DBEAFE",
  200: "#BFDBFE",
  300: "#93C5FD",
  400: "#60A5FA",
  500: "#2675B8",
  600: "#1D5E96",
  700: "#164A78",
  800: "#142D45",
  900: "#0F2235",
};

export const gray = {
  50: "#F8FAFC",
  100: "#F5F7FA",
  200: "#E2E8F0",
  300: "#CBD5E1",
  400: "#94A3B8",
  500: "#64748B",
  600: "#475569",
  700: "#334155",
  800: "#1E293B",
  900: "#0F172A",
};

export const green = {
  50: "#E8F7EF",
  100: "#CCF0DC",
  200: "#9BE2BE",
  300: "#5ECF97",
  400: "#2EC07C",
  500: "#16A36A",
  600: "#118B59",
  700: "#087443",
  800: "#065A34",
  900: "#044226",
};

export const orange = {
  50: "#FFF7ED",
  100: "#FFEDD5",
  200: "#FED7AA",
  300: "#FDBA74",
  400: "#FB923C",
  500: "#F97316",
  600: "#EA580C",
  700: "#C2410C",
  800: "#9A3412",
  900: "#7C2D12",
};

export const red = {
  50: "#FEF2F2",
  100: "#FEE2E2",
  200: "#FECACA",
  300: "#FCA5A5",
  400: "#F87171",
  500: "#EF4444",
  600: "#DC2626",
  700: "#B91C1C",
  800: "#991B1B",
  900: "#7F1D1D",
};

const FONT_STACK =
  '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export const typography = {
  fontFamily: FONT_STACK,
  h1: {
    fontSize: defaultTheme.typography.pxToRem(40),
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: "-0.025em",
  },
  h2: {
    fontSize: defaultTheme.typography.pxToRem(32),
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
  },
  h3: {
    fontSize: defaultTheme.typography.pxToRem(26),
    fontWeight: 700,
    lineHeight: 1.25,
    letterSpacing: "-0.015em",
  },
  h4: {
    fontSize: defaultTheme.typography.pxToRem(24),
    fontWeight: 700,
    lineHeight: 1.3,
    letterSpacing: "-0.01em",
  },
  h5: {
    fontSize: defaultTheme.typography.pxToRem(20),
    fontWeight: 700,
    lineHeight: 1.35,
    letterSpacing: "-0.01em",
  },
  h6: {
    fontSize: defaultTheme.typography.pxToRem(16.5),
    fontWeight: 600,
    lineHeight: 1.4,
  },
  subtitle1: {
    fontSize: defaultTheme.typography.pxToRem(15),
    fontWeight: 600,
  },
  subtitle2: {
    fontSize: defaultTheme.typography.pxToRem(13),
    fontWeight: 600,
  },
  body1: {
    fontSize: defaultTheme.typography.pxToRem(14),
    lineHeight: 1.55,
  },
  body2: {
    fontSize: defaultTheme.typography.pxToRem(13.5),
    fontWeight: 400,
    lineHeight: 1.5,
  },
  caption: {
    fontSize: defaultTheme.typography.pxToRem(12),
    fontWeight: 500,
  },
};

export const shape = {
  borderRadius: 12,
};

export const getDesignTokens = (mode) => {
  customShadows[1] =
    mode === "dark"
      ? "0 4px 20px rgba(0, 0, 0, 0.45), 0 1px 3px rgba(0, 0, 0, 0.35)"
      : "0 1px 3px rgba(20, 45, 69, 0.05), 0 10px 26px -8px rgba(20, 45, 69, 0.08)";

  return {
    palette: {
      mode,
      primary: {
        light: green[400],
        main: green[500],
        dark: green[700],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          contrastText: "#052E16",
          light: green[300],
          main: green[400],
          dark: green[600],
        }),
      },
      secondary: {
        light: brand[400],
        main: brand[500],
        dark: navy[800],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          light: brand[300],
          main: brand[400],
          dark: brand[600],
          contrastText: "#0B1622",
        }),
      },
      info: {
        light: brand[200],
        main: brand[500],
        dark: brand[700],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          contrastText: "#0B1622",
          light: brand[200],
          main: brand[400],
          dark: brand[600],
        }),
      },
      warning: {
        light: orange[300],
        main: orange[500],
        dark: orange[700],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          light: orange[300],
          main: orange[400],
          dark: orange[600],
        }),
      },
      error: {
        light: red[300],
        main: red[600],
        dark: red[700],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          light: red[300],
          main: red[400],
          dark: red[600],
        }),
      },
      success: {
        light: green[300],
        main: green[500],
        dark: green[700],
        contrastText: "#FFFFFF",
        ...(mode === "dark" && {
          light: green[300],
          main: green[400],
          dark: green[600],
          contrastText: "#052E16",
        }),
      },
      grey: {
        ...gray,
      },
      divider: mode === "dark" ? alpha(gray[400], 0.16) : gray[200],
      background: {
        default: gray[100],
        paper: "#FFFFFF",
        ...(mode === "dark" && {
          default: "#0B141E",
          paper: "#101E2C",
        }),
      },
      text: {
        primary: gray[800],
        secondary: gray[500],
        warning: orange[600],
        ...(mode === "dark" && {
          primary: "#F1F5F9",
          secondary: gray[400],
        }),
      },
      action: {
        hover: alpha(navy[800], 0.04),
        selected: alpha(green[500], 0.1),
        ...(mode === "dark" && {
          hover: alpha("#FFFFFF", 0.05),
          selected: alpha(green[400], 0.16),
        }),
      },
    },
    typography,
    shape,
    shadows: customShadows,
  };
};

export const colorSchemes = {
  light: {
    palette: {
      primary: {
        light: green[400],
        main: green[500],
        dark: green[700],
        contrastText: "#FFFFFF",
      },
      secondary: {
        light: brand[400],
        main: brand[500],
        dark: navy[800],
        contrastText: "#FFFFFF",
      },
      info: {
        light: brand[200],
        main: brand[500],
        dark: brand[700],
        contrastText: "#FFFFFF",
      },
      warning: {
        light: orange[300],
        main: orange[500],
        dark: orange[700],
        contrastText: "#FFFFFF",
      },
      error: {
        light: red[300],
        main: red[600],
        dark: red[700],
        contrastText: "#FFFFFF",
      },
      success: {
        light: green[300],
        main: green[500],
        dark: green[700],
        contrastText: "#FFFFFF",
      },
      grey: {
        ...gray,
      },
      divider: gray[200],
      background: {
        default: gray[100],
        paper: "#FFFFFF",
      },
      text: {
        primary: gray[800],
        secondary: gray[500],
        warning: orange[600],
      },
      action: {
        hover: alpha(navy[800], 0.04),
        selected: alpha(green[500], 0.1),
      },
      baseShadow:
        "0 1px 3px rgba(20, 45, 69, 0.05), 0 10px 26px -8px rgba(20, 45, 69, 0.08)",
    },
  },
  dark: {
    palette: {
      primary: {
        contrastText: "#052E16",
        light: green[300],
        main: green[400],
        dark: green[600],
      },
      secondary: {
        light: brand[300],
        main: brand[400],
        dark: brand[600],
        contrastText: "#0B1622",
      },
      info: {
        contrastText: "#0B1622",
        light: brand[200],
        main: brand[400],
        dark: brand[600],
      },
      warning: {
        light: orange[300],
        main: orange[400],
        dark: orange[600],
      },
      error: {
        light: red[300],
        main: red[400],
        dark: red[600],
      },
      success: {
        light: green[300],
        main: green[400],
        dark: green[600],
        contrastText: "#052E16",
      },
      grey: {
        ...gray,
      },
      divider: alpha(gray[400], 0.16),
      background: {
        default: "#0B141E",
        paper: "#101E2C",
      },
      text: {
        primary: "#F1F5F9",
        secondary: gray[400],
      },
      action: {
        hover: alpha("#FFFFFF", 0.05),
        selected: alpha(green[400], 0.16),
      },
      baseShadow:
        "0 4px 20px rgba(0, 0, 0, 0.45), 0 1px 3px rgba(0, 0, 0, 0.35)",
    },
  },
};

const defaultShadows = [
  "none",
  "var(--template-palette-baseShadow)",
  ...defaultTheme.shadows.slice(2),
];

export const shadows = defaultShadows;
