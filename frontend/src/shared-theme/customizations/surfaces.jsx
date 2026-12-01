import { alpha } from "@mui/material/styles";
import { gray, green } from "../themePrimitives";

export const surfacesCustomizations = {
  MuiAccordion: {
    defaultProps: {
      elevation: 0,
      disableGutters: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        padding: 4,
        overflow: "clip",
        backgroundColor: (theme.vars || theme).palette.background.paper,
        border: "1px solid",
        borderColor: (theme.vars || theme).palette.divider,
        ":before": {
          backgroundColor: "transparent",
        },
        "&:not(:last-of-type)": {
          borderBottom: "none",
        },
        "&:first-of-type": {
          borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
          borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
        },
        "&:last-of-type": {
          borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
          borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
        },
      }),
    },
  },
  MuiAccordionSummary: {
    styleOverrides: {
      root: ({ theme }) => ({
        border: "none",
        borderRadius: 8,
        "&:hover": { backgroundColor: gray[50] },
        "&:focus-visible": { backgroundColor: "transparent" },
        ...theme.applyStyles("dark", {
          "&:hover": { backgroundColor: gray[800] },
        }),
      }),
    },
  },
  MuiAccordionDetails: {
    styleOverrides: {
      root: { mb: 20, border: "none" },
    },
  },
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: 20,
        gap: 16,
        transition:
          "border-color 150ms ease, box-shadow 180ms ease, transform 180ms ease",
        backgroundColor: "#ffffff",
        borderRadius: 14,
        border: `1px solid ${alpha(gray[300], 0.7)}`,
        boxShadow:
          "0 1px 2px rgba(6, 78, 59, 0.04), 0 8px 24px -10px rgba(6, 78, 59, 0.08)",
        ...theme.applyStyles("dark", {
          backgroundColor: "#121d18",
          borderColor: alpha(green[400], 0.14),
          boxShadow: "0 8px 24px -8px rgba(0, 0, 0, 0.55)",
        }),
        variants: [
          {
            props: {
              variant: "outlined",
            },
            style: {
              border: `1px solid ${(theme.vars || theme).palette.divider}`,
              boxShadow: "none",
              background: "#ffffff",
              ...theme.applyStyles("dark", {
                background: alpha("#121d18", 0.7),
              }),
            },
          },
        ],
      }),
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: {
        padding: 0,
        "&:last-child": { paddingBottom: 0 },
      },
    },
  },
  MuiCardHeader: {
    styleOverrides: {
      root: {
        padding: 0,
      },
    },
  },
  MuiCardActions: {
    styleOverrides: {
      root: {
        padding: 0,
      },
    },
  },
};
