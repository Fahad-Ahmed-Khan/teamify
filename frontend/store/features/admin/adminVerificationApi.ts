import { apiSlice } from "../api/apiSlice";

interface ResponseType {
  data: {
    _id: string;
    status: string;
    document: {
      url: string;
      key: string;
    };
    createdAt: string;
    user: {
      _id: string;
      fullName: string;
      email: string;
      profilePicture: {
        publicId: string;
        url: string;
      };
      role: string;
    };
  }[];
}

export const adminVerificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllVerificationsByAdmin: builder.query<ResponseType, { role: string }>({
      query: ({ role }) => ({
        url: `/admin/verifications?role=${role}`,
        method: "GET",
        credentials: "include",
      }),
    }),
    updateVerificationStatus: builder.mutation<
      { success: boolean },
      { id: string; status: "approved" | "rejected" }
    >({
      query: ({ id, status }) => ({
        url: `/admin/verifications/${id}/status`, // ID in URL params
        method: "PATCH",
        body: { status }, // Status in request body
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetAllVerificationsByAdminQuery,
  useUpdateVerificationStatusMutation,
} = adminVerificationApi;
