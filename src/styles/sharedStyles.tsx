import { Box, styled } from "@mui/material";

export const PagePanel = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  overflow: "hidden",
  backgroundColor: theme.vars.palette.background.paper,
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));

export const FilterContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));

export const FilterRow = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1.5),
  "& > *": {
    flex: "1 1 0",
    minWidth: 0,
  },
  "& > :first-of-type": {
    flex: "1 1 100%",
    [theme.breakpoints.up("lg")]: {
      flex: "2 1 0",
    },
  },
  "& > .MuiButton-root": {
    flex: "0 0 auto",
  },
}));
