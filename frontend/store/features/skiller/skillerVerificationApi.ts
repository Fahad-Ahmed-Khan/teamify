import { apiSlice } from "../api/apiSlice";

export const skillerVerificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitSkillerVerificationDocs: builder.mutation({
      query: (data) => ({
        url: "/skiller/verification",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const { useSubmitSkillerVerificationDocsMutation } =
  skillerVerificationApi;
