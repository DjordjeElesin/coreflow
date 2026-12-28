import { Box, Typography } from "@mui/material";

export const Footer = () => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      color: "text.secondary",
      position: "fixed",
      bottom: 0,
      p: 2,
    }}
  >
    <Typography variant="caption">
      &copy; {new Date().getFullYear()} Coreflow - Djordje Elesin. All rights
      reserved.
    </Typography>
  </Box>
);
