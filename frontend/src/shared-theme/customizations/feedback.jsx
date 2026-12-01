import { alpha } from "@mui/material/styles";
import { brand, gray, green, navy, orange, red } from "../themePrimitives";

export const feedbackCustomizations = {
  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 12,
        padding: "10px 14px",
        alignItems: "center",
        color: (theme.vars || theme).palette.text.primary,
        border: "1px solid",
        variants: [
          {
            props: { severity: "info" },
            style: {
              backgroundColor: brand[50],
              borderColor: alpha(brand[500], 0.3),
              "& .MuiAlert-icon": { color: brand[500] },
              ...theme.applyStyles("dark", {
                backgroundColor: alpha(brand[800], 0.55),
                borderColor: alpha(brand[400], 0.35),
                "& .MuiAlert-icon": { color: brand[300] },
              }),
            },
          },
          {
            props: { severity: "success" },
            style: {
              backgroundColor: green[50],
              borderColor: alpha(green[500], 0.35),
              "& .MuiAlert-icon": { color: green[700] },
              ...theme.applyStyles("dark", {
                backgroundColor: alpha(green[900], 0.55),
                borderColor: alpha(green[400], 0.35),
                "& .MuiAlert-icon": { color: green[300] },
              }),
            },
          },
          {
            props: { severity: "warning" },
            style: {
              backgroundColor: orange[50],
              borderColor: alpha(orange[400], 0.45),
              "& .MuiAlert-icon": { color: orange[600] },
              ...theme.applyStyles("dark", {
                backgroundColor: alpha(orange[900], 0.45),
                borderColor: alpha(orange[400], 0.35),
                "& .MuiAlert-icon": { color: orange[300] },
              }),
            },
          },
          {
            props: { severity: "error" },
            style: {
              backgroundColor: red[50],
              borderColor: alpha(red[500], 0.32),
              "& .MuiAlert-icon": { color: red[600] },
              ...theme.applyStyles("dark", {
                backgroundColor: alpha(red[900], 0.5),
                borderColor: alpha(red[400], 0.35),
                "& .MuiAlert-icon": { color: red[300] },
              }),
            },
          },
        ],
      }),
    },
  },
  MuiDialog: {
    defaultProps: {
      transitionDuration: 200,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        "& .MuiBackdrop-root": {
          backdropFilter: "blur(4px)",
          backgroundColor: alpha(navy[950], 0.48),
        },
        "& .MuiDialog-paper": {
          borderRadius: 16,
          border: "1px solid",
          borderColor: (theme.vars || theme).palette.divider,
          backgroundColor: "#FFFFFF",
          backgroundImage: "none",
          boxShadow: "0 24px 60px -12px rgba(20, 45, 69, 0.25)",
          ...theme.applyStyles("dark", {
            backgroundColor: "#101E2C",
            boxShadow: "0 24px 60px -12px rgba(0, 0, 0, 0.72)",
          }),
        },
      }),
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        fontWeight: 700,
        fontSize: "1.125rem",
        padding: "18px 24px",
      },
    },
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: "14px 24px",
        gap: 8,
      },
    },
  },
  MuiLinearProgress: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 8,
        borderRadius: 999,
        backgroundColor: gray[200],
        ...theme.applyStyles("dark", {
          backgroundColor: alpha(gray[400], 0.16),
        }),
      }),
    },
  },
  MuiSkeleton: {
    defaultProps: {
      animation: "wave",
    },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        backgroundColor: alpha(gray[300], 0.45),
        ...theme.applyStyles("dark", {
          backgroundColor: alpha(gray[400], 0.14),
        }),
      }),
    },
  },
};
