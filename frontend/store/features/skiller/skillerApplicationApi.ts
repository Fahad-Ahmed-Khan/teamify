import { SkillerStartupType } from "@/types/skiller";
import { apiSlice } from "../api/apiSlice";

interface SkillerStartupApplicationResponse {
  _id: string;
  startup: SkillerStartupType;
  skiller: string;
  status: string;
  appliedAt: string;
}

interface ApplicationsResponse {
  data: SkillerStartupApplicationResponse[];
}

export const skillerApplicationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSkillerStartupsApplications: builder.query<ApplicationsResponse, void>({
      query: () => ({
        url: "skiller/startups/applications/list",
        method: "GET",
        credentials: "include",
      }),
    }),
    
    skillerWithdrawApplication: builder.mutation({
      query: (data) => ({
        url: "skiller/startups/applications/withdrawn",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetSkillerStartupsApplicationsQuery,
  useSkillerWithdrawApplicationMutation,
} = skillerApplicationApi;
