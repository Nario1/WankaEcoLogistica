import { alpha } from "@mui/material/styles";
import { outlinedInputClasses } from "@mui/material/OutlinedInput";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { toggleButtonGroupClasses } from "@mui/material/ToggleButtonGroup";
import { toggleButtonClasses } from "@mui/material/ToggleButton";
import CheckBoxOutlineBlankRoundedIcon from "@mui/icons-material/CheckBoxOutlineBlankRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import { gray, brand, green } from "../themePrimitives";

export const inputsCustomizations = {
  MuiButtonBase: {
    defaultProps: {
      disableTouchRipple: true,
      disableRipple: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        boxSizing: "border-box",
        transition: "all 140ms cubic-bezier(0.2, 0, 0, 1)",
        "&:focus-visible": {
          outline: `3px solid ${alpha(theme.palette.primary.main, 0.4)}`,
          outlineOffset: "2px",
        },
      }),
    },
  },
  MuiButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        boxShadow: "none",
        borderRadius: (theme.vars || theme).shape.borderRadius,
        textTransform: "none",
        fontWeight: 600,
        letterSpacing: "-0.005em",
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
            style: {
              color: "#ffffff",
              backgroundColor: green[700],
              backgroundImage: `linear-gradient(180deg, ${green[600]} 0%, ${green[700]} 100%)`,
              boxShadow: `0 1px 2px ${alpha(green[900], 0.18)}, inset 0 1px 0 ${alpha("#ffffff", 0.18)}`,
              border: `1px solid ${green[800]}`,
              "&:hover": {
                backgroundImage: `linear-gradient(180deg, ${green[700]} 0%, ${green[800]} 100%)`,
                boxShadow: `0 6px 14px -4px ${alpha(green[700], 0.45)}`,
              },
              "&:active": {
                backgroundColor: green[900],
                backgroundImage: "none",
              },
              "&.Mui-disabled": {
                color: gray[500],
                backgroundColor: gray[100],
                backgroundImage: "none",
                boxShadow: "none",
                borderColor: gray[200],
                opacity: 1,
              },
              ...theme.applyStyles("dark", {
                color: "#052e16",
                backgroundColor: green[400],
                backgroundImage: `linear-gradient(180deg, ${green[300]} 0%, ${green[400]} 100%)`,
                boxShadow: `0 4px 14px -4px ${alpha(green[400], 0.4)}`,
                border: `1px solid ${green[300]}`,
                "&:hover": {
                  backgroundImage: `linear-gradient(180deg, ${green[200]} 0%, ${green[400]} 100%)`,
                  boxShadow: `0 6px 18px -4px ${alpha(green[400], 0.55)}`,
                },
                "&:active": {
                  backgroundColor: green[500],
                  backgroundImage: "none",
                },
                "&.Mui-disabled": {
                  color: gray[500],
                  backgroundColor: gray[800],
                  backgroundImage: "none",
                  borderColor: gray[700],
                },
              }),
            },
          },
          {
            props: {
              color: "secondary",
              variant: "contained",
            },
            style: {
              color: "#ffffff",
              backgroundColor: brand[600],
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
            style: {
              color: (theme.vars || theme).palette.text.primary,
              border: "1px solid",
              borderColor: gray[300],
              backgroundColor: "#ffffff",
              "&:hover": {
                backgroundColor: green[50],
                borderColor: green[300],
                color: green[800],
              },
              "&:active": {
                backgroundColor: green[100],
              },
              ...theme.applyStyles("dark", {
                backgroundColor: alpha(gray[800], 0.7),
                borderColor: gray[700],
                "&:hover": {
                  backgroundColor: alpha(green[900], 0.45),
                  borderColor: alpha(green[400], 0.5),
                  color: green[200],
                },
                "&:active": {
                  backgroundColor: alpha(green[900], 0.7),
                },
              }),
            },
          },
          {
            props: {
              variant: "text",
            },
            style: {
              color: gray[700],
              "&:hover": {
                backgroundColor: alpha(green[700], 0.07),
                color: green[800],
              },
              "&:active": {
                backgroundColor: alpha(green[700], 0.12),
              },
              ...theme.applyStyles("dark", {
                color: gray[200],
                "&:hover": {
                  backgroundColor: alpha(green[400], 0.1),
                  color: green[300],
                },
                "&:active": {
                  backgroundColor: alpha(green[400], 0.16),
                },
              }),
            },
          },
        ],
      }),
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        boxShadow: "none",
        borderRadius: (theme.vars || theme).shape.borderRadius,
        textTransform: "none",
        fontWeight: theme.typography.fontWeightMedium,
        letterSpacing: 0,
        color: (theme.vars || theme).palette.text.primary,
        border: "1px solid",
        borderColor: gray[200],
        backgroundColor: "#ffffff",
        "&:hover": {
          backgroundColor: green[50],
          borderColor: green[300],
        },
        "&:active": {
          backgroundColor: green[100],
        },
        ...theme.applyStyles("dark", {
          backgroundColor: gray[800],
          borderColor: gray[700],
          "&:hover": {
            backgroundColor: alpha(green[900], 0.5),
            borderColor: alpha(green[400], 0.4),
          },
          "&:active": {
            backgroundColor: gray[900],
          },
        }),
        variants: [
          {
            props: { size: "small" },
            style: {
              width: "2.25rem",
              height: "2.25rem",
              padding: "0.25rem",
              [`& .${svgIconClasses.root}`]: { fontSize: "1.05rem" },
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
          color: green[800],
          backgroundColor: "#ffffff",
          boxShadow: "0 1px 3px rgba(6, 78, 59, 0.12)",
        },
        ...theme.applyStyles("dark", {
          backgroundColor: gray[900],
          borderColor: gray[700],
          [`& .${toggleButtonGroupClasses.selected}`]: {
            color: green[300],
            backgroundColor: gray[800],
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
        color: gray[600],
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
        backgroundColor: "#ffffff",
        transition: "border-color, background-color, 120ms ease-in",
        "&:hover": {
          borderColor: green[500],
        },
        "&.Mui-focusVisible": {
          outline: `3px solid ${alpha(green[500], 0.35)}`,
          outlineOffset: "2px",
          borderColor: green[600],
        },
        "&.Mui-checked": {
          color: "white",
          backgroundColor: green[700],
          borderColor: green[700],
          boxShadow: "none",
          "&:hover": {
            backgroundColor: green[800],
          },
        },
        ...theme.applyStyles("dark", {
          borderColor: gray[600],
          backgroundColor: gray[900],
          "&:hover": {
            borderColor: green[400],
          },
          "&.Mui-checked": {
            color: "#052e16",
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
        borderRadius: (theme.vars || theme).shape.borderRadius,
        border: `1px solid ${gray[300]}`,
        backgroundColor: "#ffffff",
        transition: "border-color 140ms ease, box-shadow 140ms ease",
        "&:hover": {
          borderColor: gray[400],
        },
        [`&.${outlinedInputClasses.focused}`]: {
          boxShadow: `0 0 0 3px ${alpha(green[600], 0.16)}`,
          borderColor: green[600],
        },
        ...theme.applyStyles("dark", {
          backgroundColor: gray[900],
          borderColor: gray[700],
          "&:hover": {
            borderColor: gray[500],
          },
          [`&.${outlinedInputClasses.focused}`]: {
            boxShadow: `0 0 0 3px ${alpha(green[400], 0.2)}`,
            borderColor: green[400],
          },
        }),
        variants: [
          {
            props: { size: "small" },
            style: { height: "2.25rem" },
          },
          {
            props: { size: "medium" },
            style: { height: "2.625rem" },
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
