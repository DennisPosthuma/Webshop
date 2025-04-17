import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import bcrypt from "bcryptjs";

type User = {
    id: number;
    emailAddress: string;
    isVerified: boolean;
    firstName: string;
    lastName: string;
    password: string;
    isAdmin: boolean;
    dateOfBirth: Date;
};

export class UserService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async registerUser(user: Omit<User, "id" | "isVerified" | "isAdmin">): Promise<number | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Hash the password before storing it
            const hashedPassword: string = await bcrypt.hash(user.password, 10);

            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO user (
                    emailAddress,
                    isVerified,
                    firstName,
                    lastName,
                    password,
                    isAdmin,
                    dateOfBirth
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)
                `,
                [
                    user.emailAddress,
                    false, // isVerified
                    user.firstName,
                    user.lastName,
                    hashedPassword,
                    false, // isAdmin
                    user.dateOfBirth,
                ]
            );

            return result.affectedRows > 0 ? result.insertId : undefined;
        }
        catch (e: unknown) {
            throw new Error(`Failed to register user: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async userExists(emailAddress: string): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: { count: number }[] = await this._databaseService.query<{ count: number }[]>(
                connection,
            `
            SELECT COUNT(*) AS count
            FROM user
            WHERE emailAddress = ?
            `,
            emailAddress
            );

            return result[0].count > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to check if user exists: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
