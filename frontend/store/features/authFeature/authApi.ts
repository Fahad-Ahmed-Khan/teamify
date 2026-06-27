import { UserType } from "@/types/user";
import { apiSlice } from "../api/apiSlice";
import { userLoggedIn } from "./authSlice";

interface LoginDataRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  data: {
    user: UserType;
    token: string;
  };
}

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    userSignup: builder.mutation({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
    loginUser: builder.mutation<LoginResponse, LoginDataRequest>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
        credentials: "include",
      }),
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
        const result = await queryFulfilled;
        if (result?.data?.data?.user) {
          const user = result.data.data.user;
          const token = result.data.data.token;
          dispatch(userLoggedIn({ user, token }));
        }
      },
    }),
    updateUserPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/update-password",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const { useUserSignupMutation, useLoginUserMutation, useUpdateUserPasswordMutation } = authApi;
