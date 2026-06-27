import { InvestorStartupType } from "@/types/investorTypes";
import { apiSlice } from "../api/apiSlice";

interface investorStartupApplicationResponse {
  _id: string;
  startup: InvestorStartupType;
  applicant: string;
  status: string;
  appliedAt: string;
}

interface ApplicationsResponse {
  data: investorStartupApplicationResponse[];
}

export const investorApplicationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getInvestorStartupsApplications: builder.query<ApplicationsResponse, void>({
      query: () => ({
        url: "investor/startups/applications/list",
        method: "GET",
        credentials: "include",
      }),
    }),

    investorWithdrawApplication: builder.mutation({
      query: (data) => ({
        url: "investor/startups/applications/withdrawn",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetInvestorStartupsApplicationsQuery,
  useInvestorWithdrawApplicationMutation,
} = investorApplicationApi;
