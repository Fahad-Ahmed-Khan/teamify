import { SkillerStartupType } from "@/types/skiller";
import { apiSlice } from "../api/apiSlice";

interface SkillerStartupTypeResponse {
  data: SkillerStartupType[];
}

interface SkillerStartupByIdResponse {
  data: SkillerStartupType;
}

export const skillerStartupApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSkillerStartups: builder.query<
      SkillerStartupTypeResponse,
      {
        searchTerm: string;
        industry: string;
        stage: string;
      }
    >({
      query: ({ searchTerm, industry, stage }) => ({
        url: "/skiller/startups/list",
        method: "GET",
        credentials: "include",
        params: {
          ...(searchTerm && { searchTerm: searchTerm }),
          ...(industry && { industry: industry }),
          ...(stage && { stage: stage }),
        },
      }),
    }),
    getJoinedStartupsForSkiller: builder.query<
      SkillerStartupTypeResponse,
      void
    >({
      query: () => ({
        url: "/skiller/startups/joined/list",
        method: "GET",
        credentials: "include",
      }),
    }),
    getSkillerStartupById: builder.query<SkillerStartupByIdResponse, string>({
      query: (id) => ({
        url: `/skiller/startups/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),
    skillerApplyToStartup: builder.mutation({
      query: (data) => ({
        url: `/skiller/startups/join`,
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetSkillerStartupsQuery,
  useGetSkillerStartupByIdQuery,
  useSkillerApplyToStartupMutation,
  useGetJoinedStartupsForSkillerQuery
} = skillerStartupApi;
