import { UserListResponse } from "@shared/types";
import { IUserService } from "@web/interfaces/admin/IUserService";

export class UserService implements IUserService {
    public async getUsers(): Promise<UserListResponse> {
        const response: Response = await fetch(`${VITE_API_URL}admin/users`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch user list");
        }

        return (await response.json()) as UserListResponse;
    }
}
