import { Request, Response } from "express";
import { RelatedGamesService } from "@api/services/RelatedGamesService";

// Define the interface for the cart item structure
interface ICartItem {
    gameId: number;
    price: number;
    title: string;
    creator: string;
    url: string;
}

const loadCartService: RelatedGamesService = new RelatedGamesService();

/**
 * Controller to handle requests related to fetching related games
 */
export class RelatedGamesController {
    /**
    * Gets two random games that the user might like, which aren't in their cart.
    *
    * @param _req - The request sent to the server
    * @param res - The response the server sends back
    * @returns An array of related games
    * @throws 500 if something goes wrong while getting the games
    */
    public async relatedgames(_req: Request, res: Response): Promise<void> {
        try {
            const userid: number = 8; // Hardcoded for now

            const RelatedgamesItems: string = await loadCartService.LoadRelatedGames(userid);

            const parsedRelatedgamesItems: ICartItem[] = JSON.parse(RelatedgamesItems) as ICartItem[];

            if (parsedRelatedgamesItems.length > 0) {
                res.status(200).json(parsedRelatedgamesItems);
                return;
            }

            res.status(200).json([]);
        }
        catch (err: unknown) {
            console.error("Error in loadthecart controller:", err);
            res.status(500).json({ message: "Internal server error while loading cart." });
        }
    }
}
