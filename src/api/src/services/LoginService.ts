import { ILoginService } from "../interfaces/ILoginService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import bcrypt from "bcryptjs";

/**
 * Service for handling user login operations.
 */
export class LoginService implements ILoginService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Fetch user data from the database.
     * @param email - The email of the user.
     * @param password - The password of the user.
     * @returns The user ID if the login is successful, otherwise null.
     */

    public async loginUser(
        email: string,
        password: string
    ): Promise<string | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        // Get the user from the database
        try {
            interface UserRecord {
                id: number;
                password: string;
            }

            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(
                connection,
                "SELECT id, password FROM user WHERE emailAddress = ?",
                [email]
            );
            if (existing.length === 0) {
                return null;
            }

            const user: UserRecord = existing[0];

            // Compare the password with the hashed password in the database
            const passwordMatch: boolean = await bcrypt.compare(password, user.password);
            if (!passwordMatch) {
                return null;
            }

            // Return the user ID if the password matches
            return user.id.toString();
        }
        catch (err) {
            console.error("Error logging in user:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
