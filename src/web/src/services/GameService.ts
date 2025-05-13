// GameService.ts
import { IGameService } from "@web/interfaces/IGameService";
import { GameResponse, FeaturedGameResponse, GameListResponse, DetailResponse } from "@shared/types";

/**
 * Service for interacting with the Games API
 */
export class GameService implements IGameService {
    /**
     * Fetches a specific game by its ID
     * @param id - The ID of the game to fetch
     * @returns The game data
     */
    public async getGame(id: number): Promise<GameResponse> {
        const response: Response = await fetch(`${VITE_API_URL}game/${id}`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch game with ID ${id}`);
        }

        return (await response.json()) as GameResponse;
    }

    /**
     * Fetches the featured game for the homepage
     * @returns The featured game data
     */
    public async getFeaturedGame(): Promise<FeaturedGameResponse> {
        const response: Response = await fetch(`${VITE_API_URL}games/featured`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch featured game");
        }

        return (await response.json()) as FeaturedGameResponse;
    }

    public async getGameList(): Promise<GameListResponse> {
        const response: Response = await fetch(`${VITE_API_URL}games`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch game list");
        }

        return (await response.json()) as GameListResponse;
    }

    public async getDetails(id: number): Promise<DetailResponse> {
        const response: Response = await fetch(`${VITE_API_URL}detail/${id}`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch featured game");
        }

        return (await response.json()) as DetailResponse;
    }
}
