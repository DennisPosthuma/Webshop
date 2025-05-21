import { Request, Response } from "express";
import { PutinCartService } from "@api/services/PutinCartService";

const putinCartService: PutinCartService = new PutinCartService();

export interface CartRequestBody {
    gameId: number;
    userId: number;
}

export class PutinCartController {
    /**
    * Adds a game to the user's cart.
    *
    * @param req - The request containing the gameId and userId
    * @param res - The response the server sends back
    * @returns A success message if the item was added or an error message if something went wrong
    * @throws 400 if gameId or userId are missing or not numbers
    * @throws 409 if the item is already in the cart
    * @throws 500 if there's a server error
    */
    public async putinCart(req: Request, res: Response): Promise<void> {
        try {
            const body: unknown = req.body as unknown;

            const { gameId: gameIdRaw, userId: userIdRaw } = body as { gameId: unknown; userId: unknown };

            const gameId: number = Number(gameIdRaw);
            const userId: number = Number(userIdRaw);

            if (isNaN(gameId) || isNaN(userId)) {
                res.status(400).json({ message: "gameid and userid are required and must be valid numbers." });
                return;
            }

            const cartitem: number | null = await putinCartService.putinCart(gameId, userId);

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
