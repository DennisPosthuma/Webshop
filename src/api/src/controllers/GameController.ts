// controllers/GameController.ts
import { Request, Response } from "express";
import { GameService } from "@api/services/GameService";
import { IGame } from "../interfaces/IGame";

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
            const featuredGame: IGame | null = await this._gameService.getGame(parseInt(req.params.id));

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
}
