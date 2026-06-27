import { ApiResponse } from "@/types/dashboardTypes";
import { apiSlice } from "../api/apiSlice";

interface TeamPerformaceResponse {
  data: {
    _id: string;
    totalTasks: number;
    completedTasks: number;
    userId: string;
    fullName: string;
    avatar: string;
    completionRate: number;
  }[];
}

interface TimelineResponse {
  data: {
    date: string;
    events: {
      id: string;
      title: string;
      description: string;
      status: string;
      assignedTo: string;
      timestamp: string;
      assignedUser: {
        _id: string;
        fullName: string;
        profilePicture: {
          url: string;
        };
      };
    }[];
  }[];
}

const founderDashboardApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFounderAnalytics: builder.query<ApiResponse, void>({
      query: () => ({
        url: "founder/dashboard/analytics",
        credentials: "include",
      }),
    }),
    getTimelineByFounder: builder.query<TimelineResponse, void>({
      query: () => ({
        url: "founder/team-insight/timeline",
        method: "GET",
        credentials: "include",
      }),
    }),
    getTeamPerformaceByFounder: builder.query<TeamPerformaceResponse, void>({
      query: () => ({
        url: "founder/team-insight/performace",
        method: "GET",
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetFounderAnalyticsQuery,
  useGetTeamPerformaceByFounderQuery,
  useGetTimelineByFounderQuery,
} = founderDashboardApi;
