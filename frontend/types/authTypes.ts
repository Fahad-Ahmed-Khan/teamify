import { UserType } from "./user"

export interface LoginResponse {
    user: UserType,
    token: string;
}