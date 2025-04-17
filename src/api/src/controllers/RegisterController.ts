import { Request, Response } from "express";
import { UserService } from "../services/UserService";

const userService: UserService = new UserService();

export class RegisterController {
    public async registerUser(req: Request, res: Response): Promise<void> {
        try {
            interface RegisterUserRequestBody {
                email: string;
                firstName: string;
                lastName: string;
                password: string;
                dob: string;
            }

            const { email, firstName, lastName, password, dob }: RegisterUserRequestBody = req.body as RegisterUserRequestBody;

            // Validate input
            if (!email || !firstName || !lastName || !password || !dob) {
                res.status(400).json({ message: "All fields are required." });
                return;
            }

            // Check if the user already exists
            const userExists: boolean = await userService.userExists(email);

            if (userExists) {
                res.status(409).json({ message: "Email is already registered." });
                return;
            }

            // Register the user
            const userId: string | null = (await userService.registerUser({
                emailAddress: email,
                firstName: firstName,
                lastName: lastName,
                password: password,
                dateOfBirth: new Date(dob),
            }))?.toString() || null;

            if (userId) {
                res.status(201).json({ message: "User registered successfully." });
            }
            else {
                res.status(500).json({ message: "Failed to register user." });
            }
        }
        catch (err: unknown) {
            console.error("Error in registerUser:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
