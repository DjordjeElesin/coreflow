import { Box, Stack, Typography } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { ScrollableContent } from "./ScrollableContent";
import { getTitle } from "@/hooks/useTitle";

export const MainLayout = () => {
  const location = useLocation();
  return (
    <Box
      sx={{
        display: "flex",
        paddingLeft: "200px",
      }}
    >
      <Sidebar />
      <ScrollableContent>
        <Stack
          component="header"
          alignItems="center"
          justifyContent="space-between"
          flexShrink={0}
          height={64}
        >
          <Typography variant="h4">{getTitle(location.pathname)}</Typography>
        </Stack>
        <Outlet />
      </ScrollableContent>
    </Box>
  );
};
