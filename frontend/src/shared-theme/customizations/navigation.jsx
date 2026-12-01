import * as React from "react";
import { alpha } from "@mui/material/styles";

import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { dividerClasses } from "@mui/material/Divider";
import { menuItemClasses } from "@mui/material/MenuItem";
import { selectClasses } from "@mui/material/Select";
import { tabClasses } from "@mui/material/Tab";
import UnfoldMoreRoundedIcon from "@mui/icons-material/UnfoldMoreRounded";
import { brand, gray, green, navy } from "../themePrimitives";

export const navigationCustomizations = {
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        padding: "7px 10px",
        [`&.${menuItemClasses.focusVisible}`]: {
          backgroundColor: "transparent",
        },
        [`&.${menuItemClasses.selected}`]: {
          backgroundColor: green[50],
          color: green[700],
          fontWeight: 600,
          [`&.${menuItemClasses.focusVisible}`]: {
            backgroundColor: green[100],
          },
          ...theme.applyStyles("dark", {
            backgroundColor: alpha(green[400], 0.16),
            color: green[200],
          }),
        },
      }),
    },
  },
  MuiMenu: {
    defaultProps: {
      transitionDuration: 150,
    },
    styleOverrides: {
      list: {
        gap: "2px",
        [`&.${dividerClasses.root}`]: {
          margin: "0 -8px",
        },
      },
      paper: ({ theme }) => ({
        marginTop: "6px",
        borderRadius: 12,
        border: `1px solid ${(theme.vars || theme).palette.divider}`,
        backgroundImage: "none",
        background: "#FFFFFF",
        boxShadow:
          "0 6px 22px rgba(20, 45, 69, 0.12), 0 1px 3px rgba(20, 45, 69, 0.06)",
        [`& .${buttonBaseClasses.root}`]: {
          "&.Mui-selected": {
            backgroundColor: green[50],
          },
        },
        ...theme.applyStyles("dark", {
          background: "#101E2C",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.65)",
        }),
      }),
    },
  },
  MuiSelect: {
    defaultProps: {
      IconComponent: React.forwardRef((props, ref) => (
        <UnfoldMoreRoundedIcon fontSize="small" {...props} ref={ref} />
      )),
    },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        border: "1px solid",
        borderColor: gray[200],
        backgroundColor: "#FFFFFF",
        "&:hover": {
          borderColor: gray[300],
          backgroundColor: "#FFFFFF",
        },
        [`&.${selectClasses.focused}`]: {
          outlineOffset: 0,
          borderColor: green[500],
        },
        "&:before, &:after": {
          display: "none",
        },
        ...theme.applyStyles("dark", {
          borderColor: alpha(gray[400], 0.22),
          backgroundColor: navy[950],
          "&:hover": {
            borderColor: alpha(gray[400], 0.4),
            backgroundColor: navy[950],
          },
          [`&.${selectClasses.focused}`]: {
            borderColor: green[400],
          },
        }),
      }),
      select: ({ theme }) => ({
        display: "flex",
        alignItems: "center",
        ...theme.applyStyles("dark", {
          display: "flex",
          alignItems: "center",
          "&:focus-visible": {
            backgroundColor: navy[950],
          },
        }),
      }),
    },
  },
  MuiLink: {
    defaultProps: {
      underline: "none",
    },
    styleOverrides: {
      root: ({ theme }) => ({
        color: (theme.vars || theme).palette.primary.main,
        fontWeight: 500,
        position: "relative",
        textDecoration: "none",
        width: "fit-content",
        "&::before": {
          content: '""',
          position: "absolute",
          width: "100%",
          height: "1px",
          bottom: 0,
          left: 0,
          backgroundColor: (theme.vars || theme).palette.primary.main,
          opacity: 0.35,
          transition: "width 0.3s ease, opacity 0.3s ease",
        },
        "&:hover::before": {
          width: 0,
        },
        "&:focus-visible": {
          outline: `3px solid ${alpha(brand[500], 0.5)}`,
          outlineOffset: "4px",
          borderRadius: "2px",
        },
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: (theme.vars || theme).palette.background.paper,
      }),
    },
  },
  MuiPaginationItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        fontWeight: 600,
        "&.Mui-selected": {
          color: "#FFFFFF",
          backgroundColor: green[500],
          "&:hover": {
            backgroundColor: green[700],
          },
        },
        ...theme.applyStyles("dark", {
          "&.Mui-selected": {
            color: "#052E16",
            backgroundColor: green[400],
            "&:hover": {
              backgroundColor: green[300],
            },
          },
        }),
      }),
    },
  },
  MuiTabs: {
    styleOverrides: {
      root: { minHeight: "fit-content" },
      indicator: ({ theme }) => ({
        backgroundColor: (theme.vars || theme).palette.primary.main,
        height: 2.5,
        borderRadius: 99,
      }),
    },
  },
  MuiTab: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: "8px 14px",
        textTransform: "none",
        minWidth: "fit-content",
        minHeight: "fit-content",
        fontWeight: 600,
        color: (theme.vars || theme).palette.text.secondary,
        borderRadius: 10,
        ":hover": {
          color: (theme.vars || theme).palette.text.primary,
          backgroundColor: alpha(green[500], 0.06),
        },
        [`&.${tabClasses.selected}`]: {
          color: green[700],
        },
        ...theme.applyStyles("dark", {
          ":hover": {
            color: (theme.vars || theme).palette.text.primary,
            backgroundColor: alpha(green[400], 0.08),
          },
          [`&.${tabClasses.selected}`]: {
            color: green[300],
          },
        }),
      }),
    },
  },
};
