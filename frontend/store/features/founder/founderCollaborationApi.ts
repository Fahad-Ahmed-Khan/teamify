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
  founder: {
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

export const founderCollaborationApi = apiSlice.injectEndpoints({
  overrideExisting: true,

  endpoints: (builder) => ({
    getAllTeamMembers: builder.query<ResponseType, string>({
      query: (id) => ({
        url: `/founder/collaborations/startup/teams/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),

    getAllAnnouncements: builder.query<AnnouncementResponse, string>({
      query: (id) => ({
        url: `founder/collaborations/startup/${id}/announcement/list`,
        method: "GET",
        credentials: "include",
      }),
    }),

    createAnnouncement: builder.mutation({
      query: (data) => ({
        url: `founder/collaborations/startup/announcement/create`,
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),

    deleteAnnouncement: builder.mutation({
      query: (id) => ({
        url: `founder/collaborations/startup/announcement/delete/${id}`,
        method: "DELETE",
        credentials: "include",
      }),
    }),
    getTasksByFounder: builder.query<TaskResponse, void>({
      query: () => ({
        url: "/founder/team-insight/tasks",
        method: "GET",
        credentials: "include",
      }),
    }),

    getTasksByStartup: builder.query<TaskResponse, string>({
      query: (id) => ({
        url: `founder/collaborations/startups/${id}/tasks`,
        method: "GET",
        credentials: "include",
      }),
    }),

    createTask: builder.mutation({
      query: (data) => ({
        url: `founder/collaborations/startups/tasks`,
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),

    deleteTask: builder.mutation({
      query: (id) => ({
        url: `/founder/collaborations/startups/tasks/${id}`,
        method: "DELETE",
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useGetAllTeamMembersQuery,
  useCreateAnnouncementMutation,
  useDeleteAnnouncementMutation,
  useGetAllAnnouncementsQuery,
  useGetTasksByStartupQuery,
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useGetTasksByFounderQuery
} = founderCollaborationApi;
