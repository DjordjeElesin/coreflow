import { Box, styled } from "@mui/material";

export const FilterContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: Number(theme.shape.borderRadius) * 2,
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.palette.background.default,
  },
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
