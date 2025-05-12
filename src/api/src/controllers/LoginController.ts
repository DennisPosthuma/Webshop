import { Request, Response } from "express";
import { LoginService } from "../services/LoginService";

const loginService: LoginService = new LoginService();

export class LoginController {
    public async loginUser(req: Request, res: Response): Promise<void> {
        try {
            interface LoginRequest {
                email: string;
                password: string;
            }

            const { email, password }: LoginRequest = req.body as LoginRequest;

            // Log the user in
            const result: { isVerified: number } | null = await loginService.loginUser(email, password);

            if (result) {
                if (result.isVerified === 0) {
                    // If account is not verified, return 403
                    res.status(403).json({ message: "Account not yet verified. Check your email for the verification process." });
                }
                else {
                    // Account is verified, create a session for the user
                    res.status(200).json({ message: "Login successful" });
                }
            }
            else {
                // Invalid email or password
                res.status(401).json({ message: "Invalid email or password" });
            }
        }
        catch (err: unknown) {
            console.error("Error logging in user:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
