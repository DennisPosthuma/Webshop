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
            const result: { userId: string; isVerified: number; firstName: string; lastName: string } | null =
                await loginService.loginUser(email, password);

            // Check if result is not null and isVerified is 1
            if (result) {
                if (result.isVerified === 0) {
                    // If account is not verified, return 403
                    res.status(403).json({ message: "Account not yet verified. Check your email for the verification process." });
                }
                else {
                    // Account is verified, return user data
                    res
                        .cookie("session", "fa61e28b9a1f4c0e899a5c6d7d0f3bce9f11a7b2d3c6e4f985b5e3c1a2f8d7e6fa61e28b9a1f4c0e899a5c6d7d0f3bce9f11a7b2d3c6e4f985b5e3c1a2f8d7e6")
                        .status(200)
                        .json({
                            message: "Login successful",
                            user: {
                                firstName: result.firstName,
                                lastName: result.lastName,
                                userId: result.userId,
                            },
                        });
                }
            }
            else {
                // If result is null, return 401 for invalid email or password
                res.status(401).json({ message: "Invalid email or password" });
            }
        }
        catch (err: unknown) {
            console.error("Error logging in user:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
