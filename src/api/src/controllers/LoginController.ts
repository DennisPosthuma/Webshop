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

            // Check if email or password is missing and return a 400 status code
            if (!email || !password) {
                res.status(400).json({ message: "Email and password are required." });
                return; // Stop execution if the request is invalid
            }

            // Log the user in using the service, which handles the response itself
            await loginService.loginUser(req, res);
            return;
        }
        catch (err: unknown) {
            console.error("Error logging in user:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
