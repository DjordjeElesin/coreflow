import { useGetEmployeeByIdQuery } from "@/api/endpoints/employees";
import { useState } from "react";
import { useParams } from "react-router-dom";

export type TEmployeeTab = "details" | "tasks";

export const useEmployeeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<TEmployeeTab>("tasks");

  const { isLoading } = useGetEmployeeByIdQuery({ id });

  const onTabChange = (_: React.SyntheticEvent, value: TEmployeeTab) =>
    setActiveTab(value);

  return {
    isLoading,
    activeTab,
    onTabChange,
  };
};
