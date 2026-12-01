import { alpha } from "@mui/material/styles";
import { gray, navy } from "../themePrimitives";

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
        borderRadius: 10,
        "&:hover": { backgroundColor: gray[50] },
        "&:focus-visible": { backgroundColor: "transparent" },
        ...theme.applyStyles("dark", {
          "&:hover": { backgroundColor: navy[800] },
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
          "border-color 180ms ease, box-shadow 200ms ease, transform 200ms ease",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        border: `1px solid ${gray[200]}`,
        boxShadow:
          "0 1px 2px rgba(20, 45, 69, 0.04), 0 8px 22px -10px rgba(20, 45, 69, 0.07)",
        ...theme.applyStyles("dark", {
          backgroundColor: "#101E2C",
          borderColor: alpha(gray[400], 0.16),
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
              background: "#FFFFFF",
              ...theme.applyStyles("dark", {
                background: "#101E2C",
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
