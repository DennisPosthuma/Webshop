// controllers/GameController.ts
import { Request, Response } from "express";
import { GameService } from "@api/services/GameService";
import { Game, Image, Review, PriceResponse } from "@shared/types";
import { ProductPriceService } from "@api/services/ProductPriceService";

export class GameController {
    private readonly _gameService: GameService = new GameService();
    private readonly _productPriceService: ProductPriceService = new ProductPriceService();

    /**
     * Retrieves the featured game for the homepage
     * @param req - Express request object
     * @param res - Express response object
     */
    public async getGame(req: Request, res: Response): Promise<void> {
        try {
            // Check if the game ID is a valid number
            if (isNaN(parseInt(req.params.id))) {
                res.status(400).json({
                    success: false,
                    message: "Invalid game ID",
                });
                return;
            }

            // Fetch the game from the database
            const featuredGame: Game | null = await this._gameService.getGame(parseInt(req.params.id));

            // Check price with API
            const price: PriceResponse | null = await this._productPriceService.getProductPrice(parseInt(req.params.id));

            // Does game & price exist? Return values
            if (featuredGame && price) {
                featuredGame.price = price.price;

                res.status(200).json({
                    success: true,
                    data: featuredGame,
                });
            }
            // Error handling
            else {
                res.status(404).json({
                    success: false,
                    message: "No game found",
                });
            }
        }
        // Internal server error
        catch (err: unknown) {
            console.error("Error in getGame:", err);
            res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    }

    /**
     * Retrieves the featured game for the homepage
     * @param req - Express request object
     * @param res - Express response object
     */
    public async getGames(_req: Request, res: Response): Promise<void> {
        try {
            // Fetch the games from the database
            const games: Game[] | null = await this._gameService.getGames();

            // Fetch all product prices
            const prices: PriceResponse[] = await this._productPriceService.getProductPrices();

            // Map prices to a dictionary for quick access
            const priceMap: { [key: number]: number } = {};
            prices.forEach((price: PriceResponse) => {
                priceMap[price.productId] = price.price;
            });

            // Update game prices
            games.forEach((game: Game) => {
                if (priceMap[game.id]) {
                    game.price = priceMap[game.id];
                }
            });

            // Check if games exist
            if (games.length !== 0) {
                res.status(200).json({
                    success: true,
                    data: games,
                });
            }
            else {
                res.status(404).json({
                    success: false,
                    message: "No games found",
                });
            }
        }
        catch (err: unknown) {
            console.error("Error in getGames:", err);
            res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    }

    public async getDetails(req: Request, res: Response): Promise<void> {
        try {
            if (isNaN(parseInt(req.params.id))) {
                res.status(400).json({
                    success: false,
                    message: "Invalid game ID",
                });
                return;
            }

            // Fetch the game from the database
            const game: Game | null = await this._gameService.getGame(parseInt(req.params.id));
            const images: Image[] | null = await this._gameService.getImages(parseInt(req.params.id));
            const reviews: Review[] | null = await this._gameService.getReview(parseInt(req.params.id));
            const price: PriceResponse | null = await this._productPriceService.getProductPrice(parseInt(req.params.id));

            game!.price = price ? price.price : 0;

            if (game) {
                res.status(200).json({
                    success: true,
                    game: game,
                    images: images,
                    reviews: reviews,
                });
            }
            else {
                res.status(404).json({
                    success: false,
                    message: "No featured game found",
                });
            }
        }
        catch (err: unknown) {
            console.error("Error in getFeaturedGame:", err);
            res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
}
