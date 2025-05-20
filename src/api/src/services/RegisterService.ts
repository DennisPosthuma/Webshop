import { Request, Response } from "express";
import { DatabaseService } from "../services/DatabaseService.js";
import { PoolConnection, RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";
import crypto from "crypto";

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

        let connection: PoolConnection | undefined;
        try {
            connection = await this._databaseService.openConnection();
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
            const verificationCode: string = crypto.randomBytes(32).toString("hex");

            await this._databaseService.query(
                connection,
                "INSERT INTO user (emailAddress, isVerified, firstName, lastName, password, isAdmin, dateOfBirth, verificationCode) VALUES (?)",
                [email, false, firstName, lastName, hashedPassword, false, dob, verificationCode]
            );

            await this.sendVerificationEmail(email, verificationCode);

            res.status(201).json({ message: "Registration successful. Check your email for verification." });
        }
        catch (err) {
            console.error("Registration error:", err);
            res.status(500).json({ message: "Internal server error." });
        }
        finally {
            if (connection && typeof connection.release === "function") {
                connection.release();
            }
        }
    }

    /**
     * Verifies a user's email address.
     */
    public async verifyEmail(req: Request, res: Response): Promise<void> {
        const code: string | undefined = req.query.code as string | undefined;

        if (!code) {
            res.status(400).json({ message: "Verification code is required." });
            return;
        }

        let connection: PoolConnection | undefined;

        try {
            connection = await this._databaseService.openConnection();

            const result: { affectedRows: number } = await this._databaseService.query(
                connection,
                "UPDATE user SET isVerified = 1, verificationCode = NULL WHERE verificationCode = ?",
                [code]
            );

            if (result.affectedRows === 0) {
                res.status(404).json({ message: "Invalid or expired verification code." });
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
     */
    private async sendVerificationEmail(email: string, code: string): Promise<void> {
        const verifyUrl: string = `https://dev-zeegiibuuqii94-pb4sef2425.hbo-ict.cloud/verify.html?code=${encodeURIComponent(code)}`;

        await fetch("https://api.hbo-ict.cloud/mail", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer pb4sef2425_zeegiibuuqii94.CvpMgMBCruXSVOBI",
            },
            body: JSON.stringify({
                from: "noreply@lucastars.nl",
                to: email,
                subject: "Confirm Your Registration at LucaStars 🚀",
                html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                        <h1 style="color: #4a37b5; text-align: center;">Welcome to LucaStars!</h1>
                        <p>Dear User,</p>
                        <p>Thank you for registering at <strong>LucaStars</strong>. To complete your registration, please confirm your email address by clicking the button below:</p>
                        <div style="text-align: center; margin: 20px 0;">
                            <a href="${verifyUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4a37b5; color: #fff; text-decoration: none; font-size: 16px; border-radius: 5px;">
                                Confirm My Email
                            </a>
                        </div>
                        <p>If the button above does not work, you can copy and paste the following link into your browser:</p>
                        <p style="word-break: break-word; color: #4a37b5;">${verifyUrl}</p>
                        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                        <p>If you did not register for LucaStars, please ignore this email.</p>
                        <p>Best regards,</p>
                        <p><strong>The LucaStars Team</strong></p>
                    </div>
                `,
            }),
        });
    }
}
