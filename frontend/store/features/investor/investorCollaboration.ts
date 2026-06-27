import { AnnouncementType } from "@/types/collaborations";
import { apiSlice } from "../api/apiSlice";
import { TaskType } from "@/types/task";

interface TeamMemberResponseType {
  _id: string;
  title: string;
  tagline: string;
  pitchDeck: {
    url: string;
    key: string;
  };
  skiller: {
    _id: string;
    fullName: string;
    email: string;
  };
  teamMembers: [
    {
      user: {
        _id: string;
        fullName: string;
        email: string;
        role: string;
        profilePicture: {
          publicId: string;
          url: string;
        };
      };
      joinedAt: string;
    }
  ];
}

interface ResponseType {
  data: TeamMemberResponseType;
}

interface AnnouncementResponse {
  data: AnnouncementType[];
}

interface TaskResponse {
  data: TaskType[];
}

export const investorCollaborationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllTeamMembers: builder.query<ResponseType, string>({
      query: (id) => ({
        url: `investor/collaborations/startup/teams/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),

    getAllAnnouncements: builder.query<AnnouncementResponse, string>({
      query: (id) => ({
        url: `investor/collaborations/startup/${id}/announcement/list`,
        method: "GET",
        credentials: "include",
      }),
    }),

    getTasksByStartup: builder.query<TaskResponse, string>({
      query: (id) => ({
        url: `investor/collaborations/startups/${id}/tasks`,
        method: "GET",
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetAllTeamMembersQuery,
  useGetAllAnnouncementsQuery,
  useGetTasksByStartupQuery,
} = investorCollaborationApi;
