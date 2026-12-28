import { useGetMeQuery } from "@/api/endpoints/auth";
import { logout, setInitialized, setUser } from "@/store/auth/authReducer";
import { useAppDispatch } from "@/store/store";
import { useEffect } from "react";

export const useAuth = () => {
  const dispatch = useAppDispatch();

  const { data: user, isSuccess, isError } = useGetMeQuery();

  useEffect(() => {
    if (isSuccess && user) {
      dispatch(setUser(user));
      dispatch(setInitialized());
    }
    if (isError) {
      dispatch(logout());
      dispatch(setInitialized());
    }
  }, [isSuccess, isError, user, dispatch]);
};
