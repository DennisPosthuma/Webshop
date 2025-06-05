import { Request, Response } from "express";
import { GameService } from "@api/services/GameService";
import { Game, Image, Review } from "@shared/types";

/**
 * Controller responsible for handling HTTP requests related to game data.
 * It acts as a layer between incoming HTTP requests and the game service layer.
 */
export class GameController {
    private readonly _gameService: GameService = new GameService();

    /**
     * Handles HTTP GET requests to retrieve a specific game by ID.
     *
     * Validates the provided ID and fetches the corresponding game
     * from the service layer. Responds with the game if found,
     * or returns an appropriate error response otherwise.
     *
     *@athor Abdel
     * @param req - Express request object, expects `id` in `req.params`
     * @param res - Express response object, used to send back JSON responses
     *
     * @returns A Promise that resolves when the response is sent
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
     * Handles HTTP GET requests to retrieve a list of all games.
     *
     * Fetches all games from the service layer and returns them as a JSON array.
     * If no games are found, a 404 status is returned.
     *
     * @param _req - Express request object (unused)
     * @param res - Express response object, used to send back JSON responses
     *
     * @returns A Promise that resolves when the response is sent
     */
    public async getGames(_req: Request, res: Response): Promise<void> {
        try {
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

    /**
     * Handles HTTP GET requests to retrieve detailed information about a game,
     * including its basic data, images, and user reviews.
     *
     * Validates the game ID and fetches related data from multiple service methods.
     * Returns all the data as a single JSON object.
     *
     * @param req - Express request object, expects `id` in `req.params`
     * @param res - Express response object, used to send back JSON responses
     *
     * @returns A Promise that resolves when the response is sent
     */
    public async getDetails(req: Request, res: Response): Promise<void> {
        try {
            if (isNaN(parseInt(req.params.id))) {
                res.status(400).json({
                    success: false,
                    message: "Invalid game ID",
                });
                return;
            }

            const gameId: number = parseInt(req.params.id);

            const game: Game | null = await this._gameService.getGame(gameId);
            const images: Image[] | null = await this._gameService.getImages(gameId);
            const reviews: Review[] | null = await this._gameService.getReview(gameId);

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
