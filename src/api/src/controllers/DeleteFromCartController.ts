// DeleteItemsFromCartController.ts
import { Request, Response } from "express";
import { DeletefromcartService } from "@api/services/DelefromcartService";
import { CartRequestforDeleteBody } from "@api/interfaces/ICartRequestforDeleteBody";

const deletefromCartService: DeletefromcartService = new DeletefromcartService();

export class DeletefromCartController {
    /**
     * Removes an item from the user's cart
     *
     * @param req - The request object containing gameId and userId
     * @param res - The response object to send back the result
     * @returns 200 if the item is removed, 404 if the item was not found, 400 if input is invalid or 500 if there is a server error
     */
    public async deletefromcart(req: Request, res: Response): Promise<void> {
        try {
            const body: unknown = req.body as unknown;

            const { gameId: gameIdRaw, userId: userIdRaw } = body as { gameId: unknown; userId: unknown };

            const gameId: number = Number(gameIdRaw);
            const userId: number = Number(userIdRaw);

            if (isNaN(gameId) || isNaN(userId)) {
                res.status(400).json({ message: "gameid and userid are required and must be valid numbers." });
                return;
            }

            const wasDeleted: boolean = await deletefromCartService.removeFromCart(gameId, userId);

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
