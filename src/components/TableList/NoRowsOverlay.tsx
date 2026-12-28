import { Box, TableCell, TableRow, Typography } from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";

export const NoRowsOverlay = ({ colSpan }: { colSpan: number }) => {
  return (
    <TableRow>
      <TableCell colSpan={colSpan}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flex: "auto",
          }}
        >
          <SearchOffIcon color="disabled" />
          <Typography variant="subtitle2" color="text.secondary">
            No results found.
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};
