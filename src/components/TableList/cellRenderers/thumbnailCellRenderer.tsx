import { Box } from "@mui/material";

export const thumbnailCellRenderer = (value: string) => (
  <Box
    component="img"
    src={value}
    alt=""
    sx={{
      display: "block",
      width: 35,
      height: 35,
      borderRadius: "50%",
      objectFit: "cover",
      backgroundColor: "action.selected",
    }}
  />
);
