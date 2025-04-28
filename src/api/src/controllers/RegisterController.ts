// controllers/RegisterController.ts
import { Request, Response } from "express";
import { RegisterService } from "@api/services/RegisterService";

const registerService: RegisterService = new RegisterService();

export class RegisterController {
    public async registerUser(req: Request, res: Response): Promise<void> {
        try {
            interface RegisterRequestBody {
                email: string;
                firstName: string;
                lastName: string;
                password: string;
                dob: string;
            }

            const { email, firstName, lastName, password, dob } = req.body as RegisterRequestBody;

            // Controleer of alle velden aanwezig zijn
            if (!email || !firstName || !lastName || !password || !dob) {
                res.status(400).json({ message: "All fields are required." });
            }

            // Registreer de gebruiker
            const userId: string | null = await registerService.registerUser(email, firstName, lastName, password, new Date(dob));

            if (userId) {
                res.status(201).json({ message: "User registered successfully.", userId });
            }

            res.status(409).json({ message: "Email is already registered." });
        }
        catch (err: unknown) {
            console.error("Error in registerUser:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
