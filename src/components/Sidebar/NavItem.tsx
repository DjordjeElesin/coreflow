import { Box } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { useAppSelector } from "@/store/store";
import type { TRole } from "@/types";

export type TNavItem = {
  name: string;
  path: string;
  roles: TRole[] | null;
  icon?: React.ReactNode;
};

export const NavItem = ({ item }: { item: TNavItem }) => {
  const location = useLocation();
  const userRole = useAppSelector((state) => state.auth.user?.role);

  const isActive = location.pathname.startsWith(item.path);
  const shouldRender =
    item.roles && userRole ? item.roles.includes(userRole) : true;

  if (!shouldRender) return null;

  return (
    <Link to={item.path} aria-current={isActive ? "page" : undefined}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 1.5,
          py: 0.5,
          borderRadius: 1,
          backgroundColor: isActive ? "sidebar.active" : "transparent",
          fontSize: "0.9375rem",
          fontWeight: isActive ? 600 : 500,
          color: isActive ? "sidebar.activeText" : "sidebar.text",
          "&:hover": {
            backgroundColor: isActive ? "sidebar.active" : "sidebar.hover",
          },
          "& svg": { fontSize: 20 },
        }}
      >
        {item.icon}
        {item.name}
      </Box>
    </Link>
  );
};
