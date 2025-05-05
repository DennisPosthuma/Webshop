import { Request, Response } from "express";
import { DeletefromcartService } from "@api/services/DelefromcartService";

const deletefromCartService: DeletefromcartService = new DeletefromcartService();

export class DeletefromCartController {
    public async deletefromcart(req: Request, res: Response): Promise<void> {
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

            const wasDeleted: boolean = await deletefromCartService.removeFromCart(gameId, userid);

            if (wasDeleted) {
                res.status(200).json({ message: "Item successfully removed from cart." });
            }

            else {
                res.status(404).json({ message: "Item not found in cart." });
            }
        }

        catch (err: unknown) {
            console.error("Error in deletefromcart controller:", err);
            res.status(500).json({ message: "Internal server error." });
        }
    }
}
