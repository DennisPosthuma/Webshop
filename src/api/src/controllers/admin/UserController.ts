import { UserService } from "@api/services/admin/UserService";
import { User } from "@shared/types";
import { Request, Response } from "express";

export class UserController {
    private readonly _userService: UserService = new UserService();

    public async getUsers(_req: Request, res: Response): Promise<void> {
        try {
            const users: User[] = await this._userService.getUsers();

            res.status(200).json({
                success: true,
                users: users,
            });
        }
        catch (err: unknown) {
            console.error("Error in getUsers: ", err);

            res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
}
