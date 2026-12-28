import {
  Box,
  CircularProgress,
  type CircularProgressProps,
  type SxProps,
} from "@mui/material";
import type { CSSProperties, Theme } from "@mui/material/styles";

type TLoadingVariant = "overlay" | "full-screen" | "inline";

type TLoadingProps = {
  isLoading?: boolean;
  showBlur?: boolean;
  width?: number | string;
  height?: number | string;
  loaderSize?: number;
  variant?: TLoadingVariant;
  color?: CircularProgressProps["color"];
  sx?: SxProps<Theme>;
};

const getStylesByVariant = (variant: TLoadingVariant): CSSProperties => {
  if (variant === "full-screen")
    return {
      position: "fixed",
      minHeight: "100vh",
      inset: "0",
      zIndex: 9999,
    } as const;
  if (variant === "overlay")
    return {
      position: "absolute",
      inset: "0",
      flex: "1",
      zIndex: 9999,
    } as const;

  return {
    position: "relative",
  } as const;
};

export const Loading = ({
  isLoading = true,
  showBlur = false,
  width = "100%",
  height = "auto",
  loaderSize = 38,
  variant = "overlay",
  color = "primary",
  sx,
}: TLoadingProps) => {
  if (!isLoading) return null;
  return (
    <Box
      sx={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: showBlur ? "blur(2.5px)" : "none",
        flex: "1 1 auto",
        userSelect: "none",
        WebkitUserSelect: "none",
        msUserSelect: "none",
        cursor: "default",
        ...getStylesByVariant(variant),
        ...sx,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <CircularProgress
        color={color}
        size={loaderSize}
        thickness={4}
        enableTrackSlot
      />
    </Box>
  );
};
