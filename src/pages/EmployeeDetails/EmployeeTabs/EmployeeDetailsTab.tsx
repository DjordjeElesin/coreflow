import { Box, Typography } from "@mui/material";
import type { TEmployee } from "@/types";
import { format } from "date-fns";
import capitalize from "lodash/capitalize";

type TEmployeeDetailsTabProps = {
  employee: TEmployee;
};

const InfoField = ({ label, value }: { label: string; value: string }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      alignItems: "center",
      gap: 4,
      py: 1,
      borderBottom: "1px solid",
      borderColor: "divider",
      "&:last-of-type": { borderBottom: "none" },
    }}
  >
    <Typography
      variant="body1"
      color="text.secondary"
      sx={{ textWrap: "nowrap" }}
    >
      {label}:
    </Typography>
    <Typography variant="body1" fontWeight={600} color="text.primary">
      {value}
    </Typography>
  </Box>
);

export const EmployeeDetailsTab = ({ employee }: TEmployeeDetailsTabProps) => {
  const { gender, birthDate, position, education } = employee;

  return (
    <Box sx={{ display: "flex", gap: 4 }}>
      <Box sx={{ flex: 1 }}>
        <InfoField label="Job Title" value={position.name} />
        <InfoField label="Gender" value={capitalize(gender ?? "-")} />
        <InfoField
          label="Birthday"
          value={birthDate ? format(birthDate, "PP") : "-"}
        />
        <InfoField label="Education" value={education ?? "-"} />
      </Box>
    </Box>
  );
};
