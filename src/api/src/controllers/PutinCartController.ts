import { Request, Response } from "express";
import { PutinCartService } from "@api/services/PutinCartService";

const putinCartService: PutinCartService = new PutinCartService();

export class PutinCartController {
    public async putinCart(req: Request, res: Response): Promise<void> {
        console.log("Request body:", req.body);

        try {
            interface CartRequestBody {
                gameId: number;
                userid: number;
            }

            const { gameId, userid } = req.body as CartRequestBody;

            // Controleer of beide velden nummers zijn
            if (typeof gameId !== "number" || typeof userid !== "number") {
                res.status(400).json({ message: "gameid and userid are required and must be numbers." });
                return;
            }

            const cartitem: number | null = await putinCartService.putinCart(gameId, userid);

            if (cartitem !== null) {
                res.status(201).json({ message: "Item successfully added to cart.", cartitem });
                return;
            }

            res.status(409).json({ message: "Item is already in the cart." });
        }
        catch (err: unknown) {
            console.error("Error in putinCart controller:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
