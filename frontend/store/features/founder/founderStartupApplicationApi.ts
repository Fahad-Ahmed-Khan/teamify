import { IdeaType } from "@/types/ideaTypes";
import { apiSlice } from "../api/apiSlice";
import { UserType } from "@/types/user";

interface ResponseType {
  _id: string;
  startup: IdeaType;
  applicant: UserType;
  applicantRole: string;
  status: string;
  appliedAt: string;
}

interface ResponseDataType {
  data: ResponseType[];
}

export const founderStartupApplicationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllStartupApplicationsByFounder: builder.query<ResponseDataType, void>({
      query: () => ({
        url: "founder/startups/applications/list",
        method: "GET",
        credentials: "include",
      }),
    }),
    updateStartupApplicationStatus: builder.mutation({
      query: ({ applicationId, data }) => ({
        url: `/founder/startups/applications/${applicationId}/status`,
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetAllStartupApplicationsByFounderQuery,
  useUpdateStartupApplicationStatusMutation,
} = founderStartupApplicationApi;
