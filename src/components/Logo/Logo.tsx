import { Box, Typography } from "@mui/material";

type TCoreflowLogoProps = {
  size?: number;
  showSubTitle?: boolean;
};

export const Logo = ({ size = 28 }: TCoreflowLogoProps) => (
  <Box>
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.25,
      }}
    >
      <Box
        component="img"
        src="/coreflow-logo.svg"
        alt=""
        sx={{ width: size, height: size }}
      />
      <Typography component="span" variant="h2">
        Coreflow
      </Typography>
    </Box>
  </Box>
);
