import { apiSlice } from "./api/apiSlice";

export interface ContractsResponseType {
  _id: string;
  templateType: string;
  founder: {
    _id: string;
    fullName: string;
    email: string;
    role: string;
  };
  skiller: {
    _id: string;
    fullName: string;
    email: string;
    role: string;
  };
  startupId: {
    _id: string;
    title: string;
    description: string;
  };
  terms: {
    equityPercent: number;
    vestingMonths: number;
    ipClause: boolean;
  };
  status: string;
  founderSignedAt?: Date;
  skillerSignedAt?: Date;
  createdAt: string;
  updatedAt: string;
}

interface ContractsResponse {
  data: ContractsResponseType[];
}

const contractApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createContract: builder.mutation({
      query: (data) => ({
        url: "/startups/contracts/create",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
    signedContract: builder.mutation({
      query: (contractId) => ({
        url: `/startups/contracts/signed/${contractId}`,
        method: "PUT",
        credentials: "include",
      }),
    }),
    getAllContracts: builder.query<ContractsResponse, void>({
      query: (data) => ({
        url: "startups/contracts",
        method: "GET",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useCreateContractMutation,
  useGetAllContractsQuery,
  useSignedContractMutation,
} = contractApi;
