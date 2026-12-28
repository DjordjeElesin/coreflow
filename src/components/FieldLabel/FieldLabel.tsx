import { Box, Chip, Typography, type SxProps } from "@mui/material";

type TFieldLabelProps = {
  label?: string;
  required?: boolean;
  characterCount?: number;
  maxCharacters?: number;
  sx?: SxProps;
};

export const FieldLabel = ({
  label,
  required,
  maxCharacters,
  characterCount,
  sx,
}: TFieldLabelProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        justifyContent: "space-between",
        alignItems: "center",
        ...sx,
      }}
    >
      {label && (
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
      )}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {required && (
          <Chip
            size="small"
            color="primary"
            label={
              <Typography variant="caption" fontWeight={700}>
                Required
              </Typography>
            }
          />
        )}
        {maxCharacters && characterCount !== undefined && (
          <Typography variant="caption" color="text.secondary">
            {characterCount}/{maxCharacters}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
