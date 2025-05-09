import { IRelatedGame } from "@api/interfaces/IRelatedGame";
import { RelatedGamesService } from "@api/services/RelatedGamesService";
import { Request, Response } from "express";

export interface CartRequestBody {
    gameId: number;
}

export interface ChangeRelatedGameRequestBody {
    userId: number;
    clickedGameId: number;
}

export class ChangeRelatedGamesController {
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
    public async changeRelatedGame(req: Request, res: Response): Promise<void> {
        const { userId, clickedGameId } = req.body as ChangeRelatedGameRequestBody;

        if (typeof userId !== "number" || typeof clickedGameId !== "number") {
            res.status(400).json({ message: "userId and clickedGameId must be numbers" });
            return;
        }

        try {
            const service: RelatedGamesService = new RelatedGamesService();
            const newGame: IRelatedGame | null = await service.getReplacementGame(userId, clickedGameId);

            if (newGame) {
                res.status(200).json(newGame);
            }
            else {
                res.status(404).json({ message: "No replacement game found" });
                console.log("No new game found");
            }
        }
        catch (err) {
            console.error("Error changing related game:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
