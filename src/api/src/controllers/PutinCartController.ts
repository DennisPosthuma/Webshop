import { Request, Response } from "express";
import { PutinCartService } from "@api/services/PutinCartService";

const putinCartService: PutinCartService = new PutinCartService();

export class PutinCartController {
    public async putinCart(req: Request, res: Response): Promise<void> {
        try {
            interface RegisterRequestBody {
                gameid: 4;
                userid: 4;
            }

            const { gameid, userid } = req.body as RegisterRequestBody;

            // Controleer of alle velden aanwezig zijn
            if (typeof gameid !== "number" || typeof userid !== "number") {
                res.status(400).json({ message: "gameid and userid are required and must be numbers." });
                return;
            }

            // Registreer de gebruiker
            const cartitem: number | null = await putinCartService.putinCart(gameid, userid);

            if (cartitem) {
                res.status(201).json({ message: "User registered successfully.", cartitem });
            }

            res.status(409).json({ message: "Email is already registered." });
        }
        catch (err: unknown) {
            console.error("Error in registerUser:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
