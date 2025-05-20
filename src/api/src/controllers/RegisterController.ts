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
                return;
            }

            // Registreer de gebruiker
            await registerService.register(req, res);
        }
        catch (err: unknown) {
            console.error("Error in registerUser:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }

    public async verifyUser(req: Request, res: Response): Promise<void> {
        try {
            const email: string = req.query.email as string;

            if (!email) {
                res.status(400).json({ message: "E-mailadres is vereist." });
                return;
            }

            // Roep de verifyEmail functie aan vanuit de service
            await registerService.verifyEmail(req, res);
        }
        catch (err: unknown) {
            console.error("Error in verifyUser:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
