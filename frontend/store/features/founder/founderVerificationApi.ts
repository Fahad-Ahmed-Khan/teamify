import { apiSlice } from "../api/apiSlice";

export const founderVerificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitVerificationDocs: builder.mutation({
      query: (data) => ({
        url: "/founder/verification",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const { useSubmitVerificationDocsMutation } = founderVerificationApi;
