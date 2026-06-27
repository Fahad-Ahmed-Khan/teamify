import { apiSlice } from "../api/apiSlice";

interface ResponseIdeaType {
  title: string;
  tagline: string;
  description: string;
  industry: string;
  stage: string;
  targetMarket: string;
  competitiveAdvantage: string;
  fundingRequired?: number;
  equityOffered?: number;
  website?: string;
  timeline: string;
  pitchDeck: {
    key: string;
    url: string;
  };
  collaborationTerms: string;
  requiredSkills: string[];
  founder: string;
  id: string;
  teamMembers: string[];
  interestedUsers: string[];
}

interface StartupIdeaResponse {
  data: ResponseIdeaType[];
}

interface SingleIdeaResponse {
  data: ResponseIdeaType;
}

const startupApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createStartupIdea: builder.mutation<StartupIdeaResponse, FormData>({
      query: (data) => ({
        url: "/ideas/my/create",
        method: "POST",
        body: data,
        headers: {},
        credentials: "include",
      }),
    }),
    deleteStartupIdea: builder.mutation<void, string>({
      query: (id) => ({
        url: `/ideas/my/${id}`,
        method: "DELETE",
        credentials: "include",
      }),
    }),
    getAllMyStartups: builder.query<
      StartupIdeaResponse,
      { searchTerm: string; industry: string; stage: string }
    >({
      query: ({ searchTerm, industry, stage }) => ({
        url: "/ideas/my/list",
        method: "GET",
        credentials: "include",
        params: {
          ...(searchTerm && { searchTerm: searchTerm }),
          ...(industry && { industry: industry }),
          ...(stage && { stage: stage }),
        },
      }),
    }),
    getFounderStartupById: builder.query<SingleIdeaResponse, string>({
      query: (id) => ({
        url: `/ideas/my/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),
    
  }),
});

export const {
  useCreateStartupIdeaMutation,
  useDeleteStartupIdeaMutation,
  useGetAllMyStartupsQuery,
  useGetFounderStartupByIdQuery,
} = startupApi;
