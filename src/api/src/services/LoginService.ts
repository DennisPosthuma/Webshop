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
     * Fetch user data from the database and validate credentials.
     * @param email - The email of the user.
     * @param password - The password of the user.
     * @returns User ID and isVerified status if login is successful, otherwise null.
     */
    public async loginUser(
        email: string,
        password: string
    ): Promise<{ userId: string; isVerified: number } | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            interface UserRecord {
                id: number;
                password: string;
                isVerified: number;
            }

            // Query the user from the database
            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(
                connection,
                "SELECT id, password, isVerified FROM user WHERE emailAddress = ?",
                [email]
            );

            // If the user doesn't exist, return null
            if (existing.length === 0) {
                return null;
            }

            const user: UserRecord = existing[0];

            // Compare the password with the hashed password in the database
            const passwordMatch: boolean = await bcrypt.compare(password, user.password);
            if (!passwordMatch) {
                return null;
            }

            // Return user ID and isVerified status
            return { userId: user.id.toString(), isVerified: user.isVerified };
        }
        catch (err) {
            console.error("Error logging in user:", err);
            return null; // Return null if any error occurs
        }
        finally {
            connection.release(); // Always release the database connection
        }
    }
}
