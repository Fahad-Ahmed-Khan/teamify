import { apiSlice } from "../api/apiSlice";

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    updateUserProfile: builder.mutation({
      query: (data) => ({
        url: "/user/update",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const { useUpdateUserProfileMutation } = userApi;
