import { Request, Response } from "express";
import bcrypt from "bcryptjs";

export class RegisterController {
    public async registerUser(req: Request, res: Response): Promise<void> {
        interface RegisterRequestBody {
            email: string;
            firstName: string;
            lastName: string;
            password: string;
            dob: string;
        }

        const { email, firstName, lastName, password, dob } = req.body as RegisterRequestBody;

        // Validate input
        if (!email || !firstName || !lastName || !password || !dob) {
            res.status(400).json({ message: "All fields are required." });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            res.status(400).json({ message: "Invalid email format." });
            return;
        }

        if (password.length < 8 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
            res.status(400).json({ message: "Password must be at least 8 characters long and contain a mix of letters and numbers." });
            return;
        }

        try {
            // Hash the password
            const hashedPassword: string = await bcrypt.hash(password, 10);

            // Simulate saving to the database
            console.log("Saving user:", { email, firstName, lastName, dob, password: hashedPassword });

            // Respond with success
            res.status(201).json({ message: "User registered successfully." });
        }
        catch (err) {
            console.error("Error registering user:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
