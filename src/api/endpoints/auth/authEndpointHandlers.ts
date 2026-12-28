import {
  logout,
  setFetchingUser,
  setInitialized,
  setUser,
} from "@/store/auth/authReducer";
import { userApi, type TLoginResponse } from "./authEndpoints";
import type { AppDispatch } from "@/store/store";
import { handleErrors } from "@/utils/handleErrors";
import type { TUser } from "@/types";

export const onLoginStarted = async ({
  dispatch,
  queryFulfilled,
}: {
  dispatch: AppDispatch;
  queryFulfilled: Promise<{ data: TLoginResponse }>;
}) => {
  try {
    dispatch(setFetchingUser(true));
    await queryFulfilled;
    await dispatch(
      userApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
    ).unwrap();
  } catch (error) {
    handleErrors(error);
  } finally {
    dispatch(setFetchingUser(false));
  }
};

export const onLogoutStarted = async ({
  dispatch,
  queryFulfilled,
}: {
  dispatch: AppDispatch;
  queryFulfilled: Promise<unknown>;
}) => {
  try {
    await queryFulfilled;
  } catch (error) {
    handleErrors(error);
  } finally {
    dispatch(logout());
  }
};

export const onGetMeStarted = async ({
  dispatch,
  queryFulfilled,
}: {
  dispatch: AppDispatch;
  queryFulfilled: Promise<{ data: TUser }>;
}) => {
  try {
    const { data } = await queryFulfilled;
    dispatch(setUser(data));
    dispatch(setInitialized());
  } catch (error) {
    console.error("Failed to fetch user data during boot check: ", error);
    dispatch(logout());
    dispatch(setInitialized());
  }
};
