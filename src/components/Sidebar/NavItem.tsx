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

  const isActive = location.pathname === item.path;
  const shouldRender =
    item.roles && userRole ? item.roles.includes(userRole) : true;

  if (!shouldRender) return null;

  return (
    <Link to={item.path} style={{ textDecoration: "none", width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          borderRadius: 2,
          padding: 1,
          backgroundColor: isActive ? "primary.main" : "transparent",
          fontWeight: isActive ? 600 : 400,
          ":hover": {
            backgroundColor: isActive ? "primary.main" : "action.hover",
          },
          color: isActive ? "primary.contrastText" : "text.secondary",
          cursor: "pointer",
        }}
      >
        {item.icon && <Box mr={1}>{item.icon}</Box>}
        {item.name}
      </Box>
    </Link>
  );
};
