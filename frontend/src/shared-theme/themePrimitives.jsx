import { createTheme, alpha } from "@mui/material/styles";

const defaultTheme = createTheme();

const customShadows = [...defaultTheme.shadows];

export const brand = {
  50: "#f0f9ff",
  100: "#e0f2fe",
  200: "#bae6fd",
  300: "#7dd3fc",
  400: "#38bdf8",
  500: "#0ea5e9",
  600: "#0284c7",
  700: "#0369a1",
  800: "#075985",
  900: "#0c4a6e",
};

export const gray = {
  50: "#f8faf9",
  100: "#f1f5f3",
  200: "#e2e8e5",
  300: "#cbd5d0",
  400: "#94a39c",
  500: "#64746d",
  600: "#47554f",
  700: "#33413b",
  800: "#18241f",
  900: "#0d1512",
};

export const green = {
  50: "#ecfdf5",
  100: "#d1fae5",
  200: "#a7f3d0",
  300: "#6ee7b7",
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
  800: "#065f46",
  900: "#064e3b",
};

export const orange = {
  50: "#fffbeb",
  100: "#fef3c7",
  200: "#fde68a",
  300: "#fcd34d",
  400: "#f59e0b",
  500: "#d97706",
  600: "#b45309",
  700: "#92400e",
  800: "#78350f",
  900: "#451a03",
};

export const red = {
  50: "#fff1f2",
  100: "#ffe4e6",
  200: "#fecdd3",
  300: "#fda4af",
  400: "#fb7185",
  500: "#e11d48",
  600: "#be123c",
  700: "#9f1239",
  800: "#881337",
  900: "#4c0519",
};

const FONT_STACK =
  '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export const typography = {
  fontFamily: FONT_STACK,
  h1: {
    fontSize: defaultTheme.typography.pxToRem(42),
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: "-0.025em",
  },
  h2: {
    fontSize: defaultTheme.typography.pxToRem(34),
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
  },
  h3: {
    fontSize: defaultTheme.typography.pxToRem(28),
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
    fontSize: defaultTheme.typography.pxToRem(17),
    fontWeight: 600,
    lineHeight: 1.4,
  },
  subtitle1: {
    fontSize: defaultTheme.typography.pxToRem(16),
    fontWeight: 500,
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
  borderRadius: 10,
};

export const getDesignTokens = (mode) => {
  customShadows[1] =
    mode === "dark"
      ? "rgba(0, 0, 0, 0.45) 0px 4px 20px 0px, rgba(0, 0, 0, 0.35) 0px 1px 3px 0px"
      : "rgba(6, 78, 59, 0.05) 0px 1px 3px 0px, rgba(6, 78, 59, 0.07) 0px 10px 24px -6px";

  return {
    palette: {
      mode,
      primary: {
        light: green[400],
        main: green[700],
        dark: green[800],
        contrastText: "#ffffff",
        ...(mode === "dark" && {
          contrastText: "#052e16",
          light: green[300],
          main: green[400],
          dark: green[600],
        }),
      },
      info: {
        light: brand[200],
        main: brand[600],
        dark: brand[700],
        contrastText: "#ffffff",
        ...(mode === "dark" && {
          contrastText: brand[50],
          light: brand[300],
          main: brand[400],
          dark: brand[700],
        }),
      },
      warning: {
        light: orange[300],
        main: orange[500],
        dark: orange[700],
        ...(mode === "dark" && {
          light: orange[300],
          main: orange[400],
          dark: orange[600],
        }),
      },
      error: {
        light: red[300],
        main: red[500],
        dark: red[700],
        ...(mode === "dark" && {
          light: red[300],
          main: red[400],
          dark: red[600],
        }),
      },
      success: {
        light: green[300],
        main: green[600],
        dark: green[800],
        ...(mode === "dark" && {
          light: green[300],
          main: green[400],
          dark: green[600],
        }),
      },
      grey: {
        ...gray,
      },
      divider:
        mode === "dark" ? alpha(gray[600], 0.45) : alpha(gray[300], 0.65),
      background: {
        default: "#f4f7f5",
        paper: "#ffffff",
        ...(mode === "dark" && {
          default: "#0b120f",
          paper: "#121d18",
        }),
      },
      text: {
        primary: gray[800],
        secondary: gray[600],
        warning: orange[600],
        ...(mode === "dark" && {
          primary: "#f2f7f4",
          secondary: gray[400],
        }),
      },
      action: {
        hover: alpha(green[700], 0.05),
        selected: alpha(green[700], 0.1),
        ...(mode === "dark" && {
          hover: alpha(green[400], 0.08),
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
        main: green[700],
        dark: green[800],
        contrastText: "#ffffff",
      },
      info: {
        light: brand[200],
        main: brand[600],
        dark: brand[700],
        contrastText: "#ffffff",
      },
      warning: {
        light: orange[300],
        main: orange[500],
        dark: orange[700],
      },
      error: {
        light: red[300],
        main: red[500],
        dark: red[700],
      },
      success: {
        light: green[300],
        main: green[600],
        dark: green[800],
        contrastText: "#ffffff",
      },
      grey: {
        ...gray,
      },
      divider: alpha(gray[300], 0.65),
      background: {
        default: "#f4f7f5",
        paper: "#ffffff",
      },
      text: {
        primary: gray[800],
        secondary: gray[600],
        warning: orange[600],
      },
      action: {
        hover: alpha(green[700], 0.05),
        selected: alpha(green[700], 0.1),
      },
      baseShadow:
        "rgba(6, 78, 59, 0.05) 0px 1px 3px 0px, rgba(6, 78, 59, 0.07) 0px 10px 24px -6px",
    },
  },
  dark: {
    palette: {
      primary: {
        contrastText: "#052e16",
        light: green[300],
        main: green[400],
        dark: green[600],
      },
      info: {
        contrastText: brand[50],
        light: brand[300],
        main: brand[400],
        dark: brand[700],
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
        contrastText: "#052e16",
      },
      grey: {
        ...gray,
      },
      divider: alpha(gray[600], 0.45),
      background: {
        default: "#0b120f",
        paper: "#121d18",
      },
      text: {
        primary: "#f2f7f4",
        secondary: gray[400],
      },
      action: {
        hover: alpha(green[400], 0.08),
        selected: alpha(green[400], 0.16),
      },
      baseShadow:
        "rgba(0, 0, 0, 0.45) 0px 4px 20px 0px, rgba(0, 0, 0, 0.35) 0px 1px 3px 0px",
    },
  },
};

const defaultShadows = [
  "none",
  "var(--template-palette-baseShadow)",
  ...defaultTheme.shadows.slice(2),
];

export const shadows = defaultShadows;
