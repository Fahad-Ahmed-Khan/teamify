import { InvestorStartupType } from "@/types/investorTypes";
import { apiSlice } from "../api/apiSlice";

interface InvestorStartupTypeResponse {
  data: InvestorStartupType[];
}

interface InvestorStartupTypeSingleResponse {
  data: InvestorStartupType;
}

export const investorStartupApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getInvestorStartups: builder.query<
      InvestorStartupTypeResponse,
      {
        searchTerm: string;
        industry: string;
        stage: string;
      }
    >({
      query: ({ searchTerm, industry, stage }) => ({
        url: "/investor/startups/list",
        method: "GET",
        credentials: "include",
        params: {
          ...(searchTerm && { searchTerm: searchTerm }),
          ...(industry && { industry: industry }),
          ...(stage && { stage: stage }),
        },
      }),
    }),
    getInvestorStartupById: builder.query<
      InvestorStartupTypeSingleResponse,
      string
    >({
      query: (id) => ({
        url: `/investor/startups/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),
    investorApplyToStartup: builder.mutation({
      query: (data) => ({
        url: `/investor/startups/join`,
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetInvestorStartupsQuery,
  useGetInvestorStartupByIdQuery,
  useInvestorApplyToStartupMutation,
} = investorStartupApi;
