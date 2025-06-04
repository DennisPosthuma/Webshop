import { UserListResponse } from "@shared/types";

export interface IUserService {
    getUsers(): Promise<UserListResponse>;
}
