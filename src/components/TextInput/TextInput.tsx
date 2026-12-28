import { InputAdornment, Stack, TextField, type SxProps } from "@mui/material";
import { FieldLabel } from "../FieldLabel";

type TextInputProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  type?: string;
  placeholder?: string;
  variant?: "outlined" | "filled" | "standard";
  size?: "small" | "medium";
  required?: boolean;
  width?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  isError?: boolean;
  sx?: SxProps;
};

export const TextInput = ({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
  required,
  width = "100%",
  variant = "outlined",
  size = "medium",
  startIcon,
  endIcon,
  isError = false,
  sx,
}: TextInputProps) => {
  const renderStartIcon = () => (
    <InputAdornment position="start">{startIcon}</InputAdornment>
  );
  const renderEndIcon = () => (
    <InputAdornment position="end">{endIcon}</InputAdornment>
  );

  return (
    <Stack width={width}>
      {label && <FieldLabel label={label} />}
      <TextField
        value={value}
        placeholder={placeholder}
        type={type}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        variant={variant}
        size={size}
        sx={{ width, ...sx }}
        error={isError}
        slotProps={{
          input: {
            ...(startIcon && { startAdornment: renderStartIcon() }),
            ...(endIcon && { endAdornment: renderEndIcon() }),
          },
        }}
      />
    </Stack>
  );
};
