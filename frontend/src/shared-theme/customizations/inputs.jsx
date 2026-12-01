import { alpha } from "@mui/material/styles";
import { outlinedInputClasses } from "@mui/material/OutlinedInput";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { toggleButtonGroupClasses } from "@mui/material/ToggleButtonGroup";
import { toggleButtonClasses } from "@mui/material/ToggleButton";
import CheckBoxOutlineBlankRoundedIcon from "@mui/icons-material/CheckBoxOutlineBlankRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import { gray, brand, green, navy } from "../themePrimitives";

export const inputsCustomizations = {
  MuiButtonBase: {
    defaultProps: {
      disableTouchRipple: true,
      disableRipple: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        boxSizing: "border-box",
        transition:
          "background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, transform 120ms ease",
        "&:focus-visible": {
          outline: `3px solid ${alpha(theme.palette.primary.main, 0.38)}`,
          outlineOffset: "2px",
        },
      }),
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        boxShadow: "none",
        borderRadius: 10,
        textTransform: "none",
        fontWeight: 600,
        letterSpacing: "-0.005em",
        "&:active:not(:disabled)": {
          transform: "scale(0.985)",
        },
        variants: [
          {
            props: { size: "small" },
            style: {
              height: "2.15rem",
              padding: "6px 12px",
              fontSize: "0.8125rem",
            },
          },
          {
            props: { size: "medium" },
            style: {
              height: "2.5rem",
              padding: "8px 16px",
            },
          },
          {
            props: { size: "large" },
            style: {
              height: "2.85rem",
              padding: "10px 20px",
              fontSize: "0.9375rem",
            },
          },
          {
            props: {
              color: "primary",
              variant: "contained",
            },
            style: ({ theme }) => ({
              color: "#FFFFFF",
              backgroundColor: green[500],
              backgroundImage: `linear-gradient(180deg, ${green[500]} 0%, ${green[700]} 100%)`,
              boxShadow: `0 1px 2px ${alpha(green[900], 0.16)}, inset 0 1px 0 ${alpha("#FFFFFF", 0.16)}`,
              border: `1px solid ${green[700]}`,
              "&:hover": {
                backgroundImage: `linear-gradient(180deg, ${green[600]} 0%, ${green[800]} 100%)`,
                boxShadow: `0 6px 16px -4px ${alpha(green[500], 0.4)}`,
              },
              "&:active": {
                backgroundColor: green[800],
                backgroundImage: "none",
              },
              "&.Mui-disabled": {
                color: gray[400],
                backgroundColor: gray[100],
                backgroundImage: "none",
                boxShadow: "none",
                borderColor: gray[200],
                opacity: 1,
              },
              ...theme.applyStyles("dark", {
                color: "#052E16",
                backgroundColor: green[400],
                backgroundImage: `linear-gradient(180deg, ${green[300]} 0%, ${green[400]} 100%)`,
                boxShadow: `0 4px 14px -4px ${alpha(green[400], 0.4)}`,
                border: `1px solid ${green[300]}`,
                "&:hover": {
                  backgroundImage: `linear-gradient(180deg, ${green[200]} 0%, ${green[400]} 100%)`,
                  boxShadow: `0 6px 18px -4px ${alpha(green[400], 0.55)}`,
                },
                "&.Mui-disabled": {
                  color: gray[500],
                  backgroundColor: navy[900],
                  backgroundImage: "none",
                  borderColor: alpha(gray[400], 0.16),
                },
              }),
            }),
          },
          {
            props: {
              color: "secondary",
              variant: "contained",
            },
            style: {
              color: "#FFFFFF",
              backgroundColor: brand[500],
              backgroundImage: `linear-gradient(180deg, ${brand[500]} 0%, ${brand[600]} 100%)`,
              border: `1px solid ${brand[700]}`,
              "&:hover": {
                backgroundColor: brand[700],
                backgroundImage: "none",
              },
            },
          },
          {
            props: {
              variant: "outlined",
            },
            style: ({ theme }) => ({
              color: (theme.vars || theme).palette.text.primary,
              border: "1px solid",
              borderColor: gray[200],
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: green[50],
                borderColor: green[500],
                color: green[700],
              },
              "&:active": {
                backgroundColor: green[100],
              },
              ...theme.applyStyles("dark", {
                backgroundColor: "#101E2C",
                borderColor: alpha(gray[400], 0.22),
                "&:hover": {
                  backgroundColor: alpha(green[900], 0.45),
                  borderColor: alpha(green[400], 0.5),
                  color: green[200],
                },
              }),
            }),
          },
          {
            props: {
              variant: "text",
            },
            style: ({ theme }) => ({
              color: gray[600],
              "&:hover": {
                backgroundColor: green[50],
                color: green[700],
              },
              ...theme.applyStyles("dark", {
                color: gray[300],
                "&:hover": {
                  backgroundColor: alpha(green[400], 0.12),
                  color: green[300],
                },
              }),
            }),
          },
        ],
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        boxShadow: "none",
        borderRadius: 10,
        textTransform: "none",
        fontWeight: theme.typography.fontWeightMedium,
        letterSpacing: 0,
        color: (theme.vars || theme).palette.text.primary,
        border: "1px solid",
        borderColor: gray[200],
        backgroundColor: "#FFFFFF",
        "&:hover": {
          backgroundColor: green[50],
          borderColor: green[500],
          color: green[700],
        },
        ...theme.applyStyles("dark", {
          backgroundColor: "#101E2C",
          borderColor: alpha(gray[400], 0.2),
          "&:hover": {
            backgroundColor: alpha(green[900], 0.5),
            borderColor: alpha(green[400], 0.45),
            color: green[300],
          },
        }),
        variants: [
          {
            props: { size: "small" },
            style: {
              width: "2.25rem",
              height: "2.25rem",
              padding: "0.25rem",
              [`& .${svgIconClasses.root}`]: { fontSize: "1.1rem" },
            },
          },
          {
            props: { size: "medium" },
            style: {
              width: "2.5rem",
              height: "2.5rem",
            },
          },
        ],
      }),
    },
  },
  MuiToggleButtonGroup: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        backgroundColor: gray[100],
        padding: 3,
        border: `1px solid ${gray[200]}`,
        [`& .${toggleButtonGroupClasses.selected}`]: {
          color: green[700],
          backgroundColor: "#FFFFFF",
          boxShadow: "0 1px 3px rgba(20, 45, 69, 0.12)",
        },
        ...theme.applyStyles("dark", {
          backgroundColor: navy[950],
          borderColor: alpha(gray[400], 0.2),
          [`& .${toggleButtonGroupClasses.selected}`]: {
            color: green[300],
            backgroundColor: navy[800],
          },
        }),
      }),
    },
  },
  MuiToggleButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: "6px 14px",
        textTransform: "none",
        border: "none",
        borderRadius: "8px !important",
        fontWeight: 600,
        color: gray[500],
        ...theme.applyStyles("dark", {
          color: gray[400],
          [`&.${toggleButtonClasses.selected}`]: {
            color: green[300],
          },
        }),
      }),
    },
  },
  MuiCheckbox: {
    defaultProps: {
      disableRipple: true,
      icon: (
        <CheckBoxOutlineBlankRoundedIcon
          sx={{ color: "hsla(210, 0%, 0%, 0.0)" }}
        />
      ),
      checkedIcon: <CheckRoundedIcon sx={{ height: 14, width: 14 }} />,
      indeterminateIcon: <RemoveRoundedIcon sx={{ height: 14, width: 14 }} />,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        margin: 10,
        height: 18,
        width: 18,
        borderRadius: 5,
        border: "1px solid",
        borderColor: gray[300],
        backgroundColor: "#FFFFFF",
        transition: "border-color 120ms ease, background-color 120ms ease",
        "&:hover": {
          borderColor: green[500],
        },
        "&.Mui-focusVisible": {
          outline: `3px solid ${alpha(green[500], 0.35)}`,
          outlineOffset: "2px",
          borderColor: green[500],
        },
        "&.Mui-checked": {
          color: "#FFFFFF",
          backgroundColor: green[500],
          borderColor: green[500],
          boxShadow: "none",
          "&:hover": {
            backgroundColor: green[700],
          },
        },
        ...theme.applyStyles("dark", {
          borderColor: gray[600],
          backgroundColor: navy[950],
          "&:hover": {
            borderColor: green[400],
          },
          "&.Mui-checked": {
            color: "#052E16",
            backgroundColor: green[400],
            borderColor: green[400],
          },
        }),
      }),
    },
  },
  MuiInputBase: {
    styleOverrides: {
      root: {
        border: "none",
      },
      input: {
        "&::placeholder": {
          opacity: 1,
          color: gray[400],
        },
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      input: {
        padding: 0,
      },
      root: ({ theme }) => ({
        padding: "8px 12px",
        color: (theme.vars || theme).palette.text.primary,
        borderRadius: 10,
        border: `1px solid ${gray[200]}`,
        backgroundColor: "#FFFFFF",
        transition: "border-color 140ms ease, box-shadow 140ms ease",
        "&:hover": {
          borderColor: gray[300],
        },
        [`&.${outlinedInputClasses.focused}`]: {
          boxShadow: `0 0 0 3px ${alpha(green[500], 0.16)}`,
          borderColor: green[500],
        },
        ...theme.applyStyles("dark", {
          backgroundColor: navy[950],
          borderColor: alpha(gray[400], 0.22),
          "&:hover": {
            borderColor: alpha(gray[400], 0.4),
          },
          [`&.${outlinedInputClasses.focused}`]: {
            boxShadow: `0 0 0 3px ${alpha(green[400], 0.2)}`,
            borderColor: green[400],
          },
        }),
        variants: [
          {
            props: { size: "small" },
            style: { height: "2.35rem" },
          },
          {
            props: { size: "medium" },
            style: { height: "2.65rem" },
          },
        ],
      }),
      notchedOutline: {
        border: "none",
        "& legend": {
          display: "none",
        },
      },
    },
  },
  MuiInputAdornment: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: (theme.vars || theme).palette.grey[500],
        ...theme.applyStyles("dark", {
          color: (theme.vars || theme).palette.grey[400],
        }),
      }),
    },
  },
  MuiFormLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        position: "static",
        transform: "none",
        marginBottom: 6,
        maxWidth: "100%",
        color: (theme.vars || theme).palette.text.primary,
        fontSize: theme.typography.body2.fontSize,
        fontWeight: 600,
        lineHeight: 1.35,
        "&.Mui-focused": {
          color: (theme.vars || theme).palette.primary.main,
        },
      }),
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        position: "static",
        transform: "none",
        color: (theme.vars || theme).palette.text.primary,
        "&&": {
          position: "static",
          transform: "none",
        },
        "&.MuiInputLabel-shrink": {
          position: "static",
          transform: "none",
          fontSize: theme.typography.body2.fontSize,
        },
        "&.Mui-focused": {
          color: (theme.vars || theme).palette.primary.main,
        },
        "&.Mui-error": {
          color: (theme.vars || theme).palette.error.main,
        },
      }),
    },
  },
};
