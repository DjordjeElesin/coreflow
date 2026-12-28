import { theme } from "@/styles/muiTheme";
import { toast } from "react-toastify";

export const displayToast = (
  type: "info" | "success" | "warning" | "error",
  message: string,
) => {
  toast[type](message, {
    style: {
      background: theme.vars.palette.background.paper,
      color: theme.vars.palette.text.primary,
      border: `1px solid ${theme.vars.palette.divider}`,
    },
  });
};
