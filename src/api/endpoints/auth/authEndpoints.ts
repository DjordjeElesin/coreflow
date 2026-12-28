import type { TApiResponse, TUser } from "@/types";
import { baseApi } from "../../baseApi";
import {
  onGetMeStarted,
  onLoginStarted,
  onLogoutStarted,
} from "./authEndpointHandlers";

export type TLoginRequest = { username: string; password: string };
export type TLoginResponse = TUser & {
  accessToken: string;
  refreshToken: string;
};

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<TLoginResponse, TLoginRequest>({
      query: ({ username, password }) => ({
        url: "/auth/login",
        method: "POST",
        body: {
          email: username,
          password,
        },
      }),

      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        onLoginStarted({ dispatch, queryFulfilled });
      },
    }),
    refreshToken: builder.mutation({
      query: (refreshToken) => ({
        url: "/auth/refresh",
        method: "POST",
        body: { refreshToken, expiresInMins: 2900 },
      }),
    }),
    getMe: builder.query<TUser, void>({
      query: () => ({ url: "/auth/me" }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        onGetMeStarted({ dispatch, queryFulfilled });
      },
      transformResponse: (res: TApiResponse<TUser>) => res.data as TUser,
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        onLogoutStarted({ dispatch, queryFulfilled });
      },
    }),
  }),
});

export const {
  useGetMeQuery,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
} = userApi;
