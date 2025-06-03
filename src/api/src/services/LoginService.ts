import { Request, Response } from "express";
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
     * @returns A response object with status code, message, and user data if login is successful.
     */
    public async loginUser(req: Request, res: Response): Promise<void> {
        const { email, password } = req.body as { email: string; password: string };

        let connection: PoolConnection | undefined;
        try {
            connection = await this._databaseService.openConnection();

            interface UserRecord {
                id: number;
                firstName: string;
                lastName: string;
                password: string;
                isVerified: number;
            }

            // Query the user from the database
            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(connection,
                "SELECT id, firstName, lastName, password, isVerified FROM user WHERE emailAddress = ?",
                [email]);

            // If the user doesn't exist, return a 404 error response
            if (existing.length === 0) {
                res.status(404).json({ message: "User not found" });
                return;
            }

            const user: UserRecord = existing[0];

            // Compare the password with the hashed password in the database
            const passwordMatch: boolean = await bcrypt.compare(password, user.password);
            if (!passwordMatch) {
                res.status(401).json({ message: "Incorrect password" });
                return;
            }

            // Return the successful login response with user data
            res.status(200).json({
                message: "Login successful",
                data: {
                    userId: user.id.toString(),
                    isVerified: user.isVerified,
                    firstName: user.firstName,
                    lastName: user.lastName,
                },
            });
        }
        catch (err) {
            console.error("Error logging in user:", err);
            res.status(500).json({ message: "Internal server error" });
        }
        finally {
            if (connection && typeof connection.release === "function") {
                connection.release();
            }
        }
    }
}
