import { Stack } from "@mui/material";
import { NavItem, type TNavItem } from "./NavItem";
import { Logo } from "../Logo";
import { UserAvatar } from "../UserAvatar";
import { useAppSelector } from "@/store/store";
import { Logout } from "./Logout";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ContactMailOutlinedIcon from "@mui/icons-material/ContactMailOutlined";
import { ROLES } from "@/constants";

export const links: TNavItem[] = [
  {
    name: "Dashboard",
    path: "/dashboard",
    roles: null,
    icon: <DashboardOutlinedIcon />,
  },
  {
    name: "Employees",
    path: "/employees",
    roles: [ROLES.ADMIN],
    icon: <GroupOutlinedIcon />,
  },
  {
    name: "Products",
    path: "/products",
    roles: [ROLES.ADMIN, ROLES.MODERATOR],
    icon: <Inventory2OutlinedIcon />,
  },
  {
    name: "Orders",
    path: "/orders",
    roles: [ROLES.ADMIN, ROLES.MODERATOR],
    icon: <ShoppingCartOutlinedIcon />,
  },
  {
    name: "Customers",
    path: "/customers",
    roles: null,
    icon: <ContactMailOutlinedIcon />,
  },
];

export const Sidebar = () => {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) return null;

  return (
    <Stack
      component="nav"
      sx={{
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        width: "200px",
        backgroundColor: "sidebar.background",
        borderRight: "1px solid",
        borderColor: "divider",
        p: 1,
      }}
    >
      <Stack px={1} py={3} alignItems="start">
        <Logo />
      </Stack>
      <Stack gap={0.5}>
        {links.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        mt="auto"
        borderTop="1px solid"
        borderColor="divider"
      >
        <UserAvatar user={user} size={28} sx={{ minWidth: 0 }} showName />
        <Logout />
      </Stack>
    </Stack>
  );
};
