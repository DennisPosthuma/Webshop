import { User } from "@shared/types";
import { DatabaseService } from "../DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class UserService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getUsers(): Promise<User[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const users: User[] = await this._databaseService.query<User[]>(
                connection,
                "SELECT id, emailAddress, firstName, lastName, isVerified, isAdmin, dateOfBirth FROM user"
            );

            return users;
        }
        catch (err) {
            console.error("Error fetching user list:", err);
            return [];
        }
        finally {
            connection.release();
        }
    }
}
