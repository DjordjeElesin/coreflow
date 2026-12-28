import type {} from "@mui/material/themeCssVarsAugmentation";
import { createTheme, type Theme } from "@mui/material/styles";
import { NEUTRAL, MIST } from "./colors";

type TSidebarPalette = {
  background: string;
  hover: string;
  active: string;
  activeText: string;
  text: string;
};

declare module "@mui/material/styles" {
  interface Palette {
    border: { control: string };
    sidebar: TSidebarPalette;
  }
  interface PaletteOptions {
    border: { control: string };
    sidebar: TSidebarPalette;
  }
}

const RADIUS = 5;

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-color-scheme" },
  defaultColorScheme: "dark",
  shape: { borderRadius: RADIUS },

  colorSchemes: {
    dark: {
      palette: {
        primary: { main: MIST[300], contrastText: NEUTRAL[950] },
        secondary: { main: NEUTRAL[400], contrastText: NEUTRAL[950] },
        info: { main: NEUTRAL[400], contrastText: NEUTRAL[950] },
        success: {
          main: "#3ddc84",
          light: "#22c55e",
          contrastText: NEUTRAL[950],
        },
        warning: {
          main: "#ffc533",
          light: "#ffb300",
          contrastText: NEUTRAL[950],
        },
        error: {
          main: "#ff7070",
          light: "#ff4d4d",
          contrastText: NEUTRAL[950],
        },
        background: { default: NEUTRAL[950], paper: NEUTRAL[900] },
        text: {
          primary: "#e8eaed",
          secondary: NEUTRAL[400],
          disabled: NEUTRAL[500],
        },
        divider: NEUTRAL[800],
        border: { control: NEUTRAL[700] },
        action: {
          hover: "rgba(255, 255, 255, 0.04)",
          selected: "rgba(255, 255, 255, 0.09)",
          active: NEUTRAL[400],
        },
        sidebar: {
          background: NEUTRAL[900],
          hover: NEUTRAL[850],
          active: MIST[300],
          activeText: NEUTRAL[950],
          text: NEUTRAL[300],
        },
      },
    },
    light: {
      palette: {
        primary: { main: MIST[600], contrastText: NEUTRAL[0] },
        secondary: { main: NEUTRAL[600], contrastText: NEUTRAL[0] },
        info: { main: NEUTRAL[600], contrastText: NEUTRAL[0] },
        success: {
          main: "#08702e",
          light: "#22c55e",
          contrastText: NEUTRAL[0],
        },
        warning: {
          main: "#955400",
          light: "#ffb300",
          contrastText: NEUTRAL[0],
        },
        error: { main: "#c01010", light: "#ff4d4d", contrastText: NEUTRAL[0] },
        background: { default: NEUTRAL[50], paper: NEUTRAL[0] },
        text: {
          primary: "#1a1d22",
          secondary: NEUTRAL[600],
          disabled: NEUTRAL[500],
        },
        divider: NEUTRAL[200],
        border: { control: NEUTRAL[300] },
        action: {
          hover: "rgba(0, 0, 0, 0.035)",
          selected: "rgba(0, 0, 0, 0.08)",
          active: NEUTRAL[600],
        },
        sidebar: {
          background: NEUTRAL[0],
          hover: NEUTRAL[50],
          active: MIST[300],
          activeText: NEUTRAL[950],
          text: NEUTRAL[600],
        },
      },
    },
  },

  typography: {
    fontFamily: '"Source Sans 3", "Segoe UI", Arial, sans-serif',
    h1: { fontSize: "1.5rem", fontWeight: 600 },
    h2: { fontSize: "1.375rem", fontWeight: 600 },
    h3: { fontSize: "1.25rem", fontWeight: 600 },
    h4: { fontSize: "1.125rem", fontWeight: 600 },
    h5: { fontSize: "1rem", fontWeight: 600 },
    h6: { fontSize: "0.9375rem", fontWeight: 600 },
    subtitle1: { fontSize: "1rem", fontWeight: 500 },
    subtitle2: { fontSize: "0.875rem", fontWeight: 500 },
    body1: { fontSize: "0.9375rem" },
    body2: { fontSize: "0.875rem" },
    caption: { fontSize: "0.8125rem" },
    button: { textTransform: "none", fontSize: "0.9375rem", fontWeight: 600 },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        "*": {
          scrollbarWidth: "thin",
          scrollbarColor: `${theme.vars.palette.primary.dark} transparent`,
        },
      }),
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: "none",
          border: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 50,
          padding: "0 16px",
          fontSize: "0.9375rem",
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
        head: ({ theme }) => ({
          height: 40,
          fontSize: "0.875rem",
          fontWeight: 600,
          color: theme.vars.palette.text.secondary,
          backgroundColor: theme.vars.palette.background.default,
        }),
      },
    },

    MuiTablePagination: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.vars.palette.text.secondary,
          borderTop: `1px solid ${theme.vars.palette.divider}`,
          overflow: "hidden",
        }),
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          height: 26,
          borderRadius: 8,
          fontSize: "0.8125rem",
          fontWeight: 600,
        },
      },
      variants: [
        {
          props: { variant: "filled", color: "default" },
          style: ({ theme }) => ({
            color: theme.vars.palette.text.primary,
            backgroundColor: theme.vars.palette.action.selected,
          }),
        },
        {
          props: { variant: "filled", color: "primary" },
          style: ({ theme }) => ({
            "&, &:hover, &.Mui-focusVisible": {
              color: theme.vars.palette.sidebar.activeText,
              backgroundColor: theme.vars.palette.sidebar.active,
            },
          }),
        },
        ...(["success", "warning", "error"] as const).map((color) => ({
          props: { variant: "filled" as const, color },
          style: ({ theme }: { theme: Theme }) => ({
            color: theme.vars.palette[color].main,
            backgroundColor: `rgba(${theme.vars.palette[color].lightChannel} / 0.2)`,
          }),
        })),
      ],
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.vars.palette.background.default,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.vars.palette.border.control,
          },
          "&:hover:not(.Mui-focused, .Mui-error) .MuiOutlinedInput-notchedOutline":
            { borderColor: theme.vars.palette.text.secondary },
        }),
        input: ({ theme }) => ({
          fontSize: "0.9375rem",
          "&::placeholder": {
            color: theme.vars.palette.text.secondary,
            opacity: 1,
          },
        }),
      },
    },

    MuiMenuItem: {
      styleOverrides: { root: { fontSize: "0.9375rem", minHeight: 36 } },
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { padding: "7px 16px" },
        containedPrimary: ({ theme }) => ({
          "&.Mui-disabled": {
            color: theme.vars.palette.text.secondary,
            backgroundColor: theme.vars.palette.action.selected,
          },
        }),
        outlined: ({ theme }) => ({
          color: theme.vars.palette.text.primary,
          borderColor: theme.vars.palette.border.control,
        }),
      },
    },

    MuiIconButton: {
      styleOverrides: { root: { borderRadius: RADIUS } },
    },
  },
});
