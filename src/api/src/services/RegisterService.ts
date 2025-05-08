import { Request, Response } from "express";
import { DatabaseService } from "../services/DatabaseService.js";
import { PoolConnection, RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";

/**
 * Service responsible for handling user registration and email verification.
 */
export class RegisterService {
    private readonly _databaseService: DatabaseService;

    /**
     * Constructs a new instance of the `RegisterService`.
     */
    public constructor() {
        this._databaseService = new DatabaseService();
    }

    /**
     * Handles the registration of a new user.
     *
     * @param req - The HTTP request object containing user registration details.
     * @param res - The HTTP response object used to send the response.
     *
     * @remarks
     * This method performs the following steps:
     * 1. Validates the input fields.
     * 2. Checks if the user already exists in the database.
     * 3. Hashes the user's password using bcrypt.
     * 4. Inserts the new user into the database.
     * 5. Sends a verification email to the user.
     *
     * @throws Will return a 400 status code if required fields are missing.
     * @throws Will return a 409 status code if the user already exists.
     * @throws Will return a 500 status code if an internal server error occurs.
     */
    public async register(req: Request, res: Response): Promise<void> {
        const { email, firstName, lastName, password, dob } = req.body as {
            email: string;
            firstName: string;
            lastName: string;
            password: string;
            dob: Date;
        };

        if (!email || !firstName || !lastName || !password) {
            res.status(400).json({ message: "Fill out every input field." });
            return;
        }

        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const existingUsers: RowDataPacket[] = await this._databaseService.query<RowDataPacket[]>(
                connection,
                "SELECT * FROM user WHERE emailAddress = ?",
                [email]
            );

            if (existingUsers.length > 0) {
                res.status(409).json({ message: "User with this email already exists." });
                return;
            }

            const hashedPassword: string = await bcrypt.hash(password, 10);

            await this._databaseService.query(
                connection,
                "INSERT INTO user (emailAddress, isVerified, firstName, lastName, password, isAdmin, dateOfBirth) VALUES (?)",
                [email, false, firstName, lastName, hashedPassword, false, dob]
            );

            await this.sendVerificationEmail(email);

            res.status(201).json({ message: "Registration successful. Check your email for verification." });
        }
        catch (err) {
            console.error("Registration error:", err);
            res.status(500).json({ message: "Internal server error." });
        }
        finally {
            connection.release();
        }
    }

    /**
     * Verifies a user's email address.
     *
     * @param req - The HTTP request object containing the email address to verify.
     * @param res - The HTTP response object used to send the response.
     *
     * @remarks
     * This method updates the `isVerified` field in the database for the specified email address.
     *
     * @throws Will return a 400 status code if the email is missing.
     * @throws Will return a 404 status code if the user is not found.
     * @throws Will return a 500 status code if an internal server error occurs.
     */
    public async verifyEmail(req: Request, res: Response): Promise<void> {
        const email: string | undefined = req.query.email as string | undefined;

        if (!email) {
            res.status(400).json({ message: "E-mail address is required." });
            return;
        }

        let connection: PoolConnection | undefined;

        try {
            connection = await this._databaseService.openConnection();

            const result: { affectedRows: number } = await this._databaseService.query(
                connection,
                "UPDATE user SET isVerified = 1 WHERE emailAddress = ?",
                [email]
            );

            if (result.affectedRows === 0) {
                res.status(404).json({ message: "User not found." });
                return;
            }

            res.status(200).json({ message: "E-mail address successfully verified!" });
        }
        catch (err) {
            console.error("Error during verification:", err);
            res.status(500).json({ message: "Internal server error." });
        }
        finally {
            if (connection) {
                connection.release();
            }
        }
    }

    /**
     * Sends a verification email to the user.
     *
     * @param email - The email address of the user to send the verification email to.
     *
     * @remarks
     * This method uses an external email API to send a verification email containing a link.
     * The link allows the user to verify their email address.
     *
     * @throws Will throw an error if the email API request fails.
     */
    private async sendVerificationEmail(email: string): Promise<void> {
        const verifyUrl: string = `http://localhost:3000/verify?email=${encodeURIComponent(email)}`;

        await fetch("https://api.hbo-ict.cloud/mail", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer pb4sef2425_zeegiibuuqii94.CvpMgMBCruXSVOBI",
            },
            body: JSON.stringify({
                from: "noreply@lucastars.nl",
                to: email,
                subject: "Confirm Your Registration at LucasStars 🚀",
                html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                        <h1 style="color: #4a37b5; text-align: center;">Welcome to LucasStars!</h1>
                        <p>Dear User,</p>
                        <p>Thank you for registering at <strong>LucasStars</strong>. To complete your registration, please confirm your email address by clicking the button below:</p>
                        <div style="text-align: center; margin: 20px 0;">
                            <a href="${verifyUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4a37b5; color: #fff; text-decoration: none; font-size: 16px; border-radius: 5px;">
                                Confirm My Email
                            </a>
                        </div>
                        <p>If the button above does not work, you can copy and paste the following link into your browser:</p>
                        <p style="word-break: break-word; color: #4a37b5;">${verifyUrl}</p>
                        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                        <p>If you did not register for LucasStars, please ignore this email.</p>
                        <p>Best regards,</p>
                        <p><strong>The LucasStars Team</strong></p>
                    </div>
                `,
            }),
        });
    }
}
