import { ChatType } from "@/types/chat";
import { apiSlice } from "./api/apiSlice";

interface ChatResponse {
  data: ChatType[];
}

interface SingleChatResponse {
  data: ChatType;
}

export const chatApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    uploadChatFile: builder.mutation<SingleChatResponse, FormData>({
      query: (data) => ({
        url: `/statups/chat/upload-file`,
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
    getAllChatsByStartup: builder.query<ChatResponse, string>({
      query: (id) => ({
        url: `/statups/chat/${id}`,
        method: "GET",
        credentials: "include",
      }),
    }),
  }),
});

export const { useGetAllChatsByStartupQuery, useUploadChatFileMutation } =
  chatApi;
