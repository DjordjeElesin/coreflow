import type { TSelectOption } from "@/types";
import {
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { FieldLabel } from "../FieldLabel";

type TDropdownSelectProps = {
  options: TSelectOption[];
  value: TSelectOption | null;
  label?: string;
  variant?: "outlined" | "filled" | "standard";
  size?: "small" | "medium";
  disabled?: boolean;
  isError?: boolean;
  width?: string;
  required?: boolean;
  placeholder?: string;
  errorMessage?: string;
  onChange: (value: TSelectOption) => void;
};

const menuProps = {
  MenuListProps: {
    sx: {
      p: 0,
      maxHeight: 300,
      overflowY: "auto",
    },
  },
};

export const DropdownSelect = ({
  options,
  value,
  label,
  variant = "outlined",
  size = "medium",
  disabled = false,
  isError = false,
  width = "100%",
  required,
  placeholder,
  errorMessage,
  onChange,
}: TDropdownSelectProps) => {
  const handleChange = (e: SelectChangeEvent<string>) => {
    const selected = options.find(({ id }) => id.toString() === e.target.value);
    if (selected) onChange(selected);
  };

  const renderValue = () =>
    value?.value ?? (
      <Typography component="span" variant="inherit" color="text.secondary">
        {placeholder ?? ""}
      </Typography>
    );

  return (
    <FormControl
      variant={variant}
      size={size}
      disabled={disabled}
      error={isError}
      sx={{ width, flexShrink: 0 }}
    >
      {label && (
        <FieldLabel label={label} required={required} sx={{ mb: 0.3 }} />
      )}
      <Select
        value={value?.id?.toString() ?? ""}
        displayEmpty
        onChange={handleChange}
        renderValue={renderValue}
        MenuProps={menuProps}
      >
        {options.map((option) => (
          <MenuItem key={option.id} value={option.id.toString()}>
            {option.value}
          </MenuItem>
        ))}
      </Select>
      {errorMessage?.trim() && (
        <FormHelperText sx={{ color: "error.main" }}>
          {errorMessage}
        </FormHelperText>
      )}
    </FormControl>
  );
};
