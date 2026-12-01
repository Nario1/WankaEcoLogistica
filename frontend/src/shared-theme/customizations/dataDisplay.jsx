import { alpha } from "@mui/material/styles";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { typographyClasses } from "@mui/material/Typography";
import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { chipClasses } from "@mui/material/Chip";
import { iconButtonClasses } from "@mui/material/IconButton";
import { brand, gray, green, navy, orange, red } from "../themePrimitives";

export const dataDisplayCustomizations = {
  MuiList: {
    styleOverrides: {
      root: {
        padding: "8px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      },
    },
  },
  MuiListItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        [`& .${svgIconClasses.root}`]: {
          width: "1.15rem",
          height: "1.15rem",
        },
        [`& .${typographyClasses.root}`]: {
          fontWeight: 500,
        },
        [`& .${buttonBaseClasses.root}`]: {
          display: "flex",
          gap: 10,
          padding: "9px 12px",
          borderRadius: 10,
          "&:focus-visible": {
            outline: `2px solid ${alpha(green[500], 0.55)}`,
            outlineOffset: "2px",
          },
          ...theme.applyStyles("dark", {}),
        },
      }),
    },
  },
  MuiListItemText: {
    styleOverrides: {
      primary: ({ theme }) => ({
        fontSize: theme.typography.body2.fontSize,
        fontWeight: 500,
        lineHeight: theme.typography.body2.lineHeight,
      }),
      secondary: ({ theme }) => ({
        fontSize: theme.typography.caption.fontSize,
        lineHeight: theme.typography.caption.lineHeight,
      }),
    },
  },
  MuiListSubheader: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: "transparent",
        padding: "4px 8px",
        fontSize: theme.typography.caption.fontSize,
        fontWeight: 600,
        lineHeight: theme.typography.caption.lineHeight,
      }),
    },
  },
  MuiListItemIcon: {
    styleOverrides: {
      root: {
        minWidth: 0,
      },
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: ({ theme }) => ({
        "& .MuiTableCell-head": {
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          color: gray[500],
          backgroundColor: gray[50],
          borderBottom: `1px solid ${gray[200]}`,
          paddingTop: 12,
          paddingBottom: 12,
          whiteSpace: "nowrap",
          ...theme.applyStyles("dark", {
            color: gray[300],
            backgroundColor: navy[900],
            borderBottomColor: alpha(gray[400], 0.16),
          }),
        },
      }),
    },
  },
  MuiTableRow: {
    styleOverrides: {
      root: ({ theme }) => ({
        transition: "background-color 140ms ease",
        "&:last-child td": {
          borderBottom: 0,
        },
        "&.MuiTableRow-hover:hover": {
          backgroundColor: alpha(green[500], 0.045),
        },
        "&.Mui-selected": {
          backgroundColor: alpha(green[50], 0.85),
          "&:hover": {
            backgroundColor: green[50],
          },
        },
        ...theme.applyStyles("dark", {
          "&.MuiTableRow-hover:hover": {
            backgroundColor: alpha(green[400], 0.06),
          },
          "&.Mui-selected": {
            backgroundColor: alpha(green[400], 0.14),
            "&:hover": {
              backgroundColor: alpha(green[400], 0.18),
            },
          },
        }),
      }),
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderBottomColor: gray[200],
        paddingTop: 12,
        paddingBottom: 12,
        fontSize: "0.875rem",
        ...theme.applyStyles("dark", {
          borderBottomColor: alpha(gray[400], 0.14),
        }),
      }),
    },
  },
  MuiChip: {
    defaultProps: {
      size: "small",
    },
    styleOverrides: {
      root: ({ theme }) => ({
        border: "1px solid",
        borderRadius: "999px",
        [`& .${chipClasses.label}`]: {
          fontWeight: 600,
        },
        variants: [
          {
            props: { color: "default" },
            style: {
              borderColor: gray[200],
              backgroundColor: gray[100],
              [`& .${chipClasses.label}`]: { color: gray[700] },
              [`& .${chipClasses.icon}`]: { color: gray[500] },
              ...theme.applyStyles("dark", {
                borderColor: alpha(gray[400], 0.2),
                backgroundColor: navy[900],
                [`& .${chipClasses.label}`]: { color: gray[300] },
                [`& .${chipClasses.icon}`]: { color: gray[400] },
              }),
            },
          },
          {
            props: { color: "primary" },
            style: {
              borderColor: green[200],
              backgroundColor: green[50],
              [`& .${chipClasses.label}`]: { color: green[700] },
              [`& .${chipClasses.icon}`]: { color: green[500] },
              ...theme.applyStyles("dark", {
                borderColor: green[700],
                backgroundColor: alpha(green[900], 0.65),
                [`& .${chipClasses.label}`]: { color: green[200] },
                [`& .${chipClasses.icon}`]: { color: green[300] },
              }),
            },
          },
          {
            props: { color: "success" },
            style: {
              borderColor: green[200],
              backgroundColor: green[50],
              [`& .${chipClasses.label}`]: { color: green[700] },
              [`& .${chipClasses.icon}`]: { color: green[500] },
              ...theme.applyStyles("dark", {
                borderColor: green[700],
                backgroundColor: alpha(green[900], 0.65),
                [`& .${chipClasses.label}`]: { color: green[200] },
                [`& .${chipClasses.icon}`]: { color: green[300] },
              }),
            },
          },
          {
            props: { color: "info" },
            style: {
              borderColor: brand[200],
              backgroundColor: brand[50],
              [`& .${chipClasses.label}`]: { color: brand[600] },
              [`& .${chipClasses.icon}`]: { color: brand[500] },
              ...theme.applyStyles("dark", {
                borderColor: brand[600],
                backgroundColor: alpha(brand[800], 0.55),
                [`& .${chipClasses.label}`]: { color: brand[200] },
                [`& .${chipClasses.icon}`]: { color: brand[300] },
              }),
            },
          },
          {
            props: { color: "warning" },
            style: {
              borderColor: orange[200],
              backgroundColor: orange[50],
              [`& .${chipClasses.label}`]: { color: orange[700] },
              [`& .${chipClasses.icon}`]: { color: orange[600] },
              ...theme.applyStyles("dark", {
                borderColor: orange[700],
                backgroundColor: alpha(orange[900], 0.55),
                [`& .${chipClasses.label}`]: { color: orange[200] },
                [`& .${chipClasses.icon}`]: { color: orange[300] },
              }),
            },
          },
          {
            props: { color: "error" },
            style: {
              borderColor: red[200],
              backgroundColor: red[50],
              [`& .${chipClasses.label}`]: { color: red[700] },
              [`& .${chipClasses.icon}`]: { color: red[600] },
              ...theme.applyStyles("dark", {
                borderColor: red[700],
                backgroundColor: alpha(red[900], 0.55),
                [`& .${chipClasses.label}`]: { color: red[200] },
                [`& .${chipClasses.icon}`]: { color: red[300] },
              }),
            },
          },
          {
            props: { size: "small" },
            style: {
              height: 24,
              [`& .${chipClasses.label}`]: {
                fontSize: "0.75rem",
                paddingLeft: 9,
                paddingRight: 9,
              },
              [`& .${svgIconClasses.root}`]: {
                fontSize: "0.95rem",
              },
            },
          },
          {
            props: { size: "medium" },
            style: {
              [`& .${chipClasses.label}`]: {
                fontSize: theme.typography.caption.fontSize,
              },
            },
          },
        ],
      }),
    },
  },
  MuiTablePagination: {
    styleOverrides: {
      actions: {
        display: "flex",
        gap: 8,
        marginRight: 6,
        [`& .${iconButtonClasses.root}`]: {
          minWidth: 0,
          width: 36,
          height: 36,
        },
      },
    },
  },
  MuiIcon: {
    defaultProps: {
      fontSize: "small",
    },
    styleOverrides: {
      root: {
        variants: [
          {
            props: { fontSize: "small" },
            style: { fontSize: "1rem" },
          },
        ],
      },
    },
  },
};
