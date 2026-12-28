import { useNavigate } from "react-router-dom";

import { IconButton } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAppDispatch } from "@/store/store";
import { logout } from "@/store/auth/authReducer";

export const Logout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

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
