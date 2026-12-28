import { IconButton } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

import { useLogoutMutation } from "@/api/endpoints/auth";

export const Logout = () => {
  const [logout] = useLogoutMutation();

  const onLogout = () => logout();

  return (
    <IconButton
      id="sidebar-logout"
      aria-label="Logout"
      title="Logout"
      size="small"
      onClick={onLogout}
    >
      <LogoutIcon fontSize="small" />
    </IconButton>
  );
};
