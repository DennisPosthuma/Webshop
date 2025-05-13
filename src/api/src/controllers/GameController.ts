// controllers/GameController.ts
import { Request, Response } from "express";
import { GameService } from "@api/services/GameService";
import { Game, Image, Review } from "@shared/types";

export class GameController {
    private readonly _gameService: GameService = new GameService();

    /**
     * Retrieves the featured game for the homepage
     * @param req - Express request object
     * @param res - Express response object
     */
    public async getGame(req: Request, res: Response): Promise<void> {
        try {
            if (isNaN(parseInt(req.params.id))) {
                res.status(400).json({
                    success: false,
                    message: "Invalid game ID",
                });
                return;
            }

            // Fetch the game from the database
            const featuredGame: Game | null = await this._gameService.getGame(parseInt(req.params.id));

            if (featuredGame) {
                res.status(200).json({
                    success: true,
                    data: featuredGame,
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

    /**
     * Retrieves the featured game for the homepage
     * @param req - Express request object
     * @param res - Express response object
     */
    public async getGames(_req: Request, res: Response): Promise<void> {
        try {
            // Fetch the games from the database
            const games: Game[] | null = await this._gameService.getGames();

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
