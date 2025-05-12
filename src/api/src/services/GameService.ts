// services/GameService.ts
import { IGameService } from "../interfaces/IGameService";
import { Game } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class GameService implements IGameService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Retrieves the featured game for the homepage
     * @returns The featured game or null if not found
     */
    public async getGame(id: number): Promise<Game | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // For simplicity, we're just getting the game with ID 1 as featured
            const games: Game[] = await this._databaseService.query<Game[]>(
                connection,
                "SELECT id, price, title, description, url, creator, cover FROM game WHERE id = ? LIMIT 1",
                [id]
            );

            return games.length > 0 ? games[0] : null;
        }
        catch (err) {
            console.error("Error fetching featured game:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }

    public async getGames(): Promise<Game[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const games: Game[] = await this._databaseService.query<Game[]>(
                connection,
                "SELECT id, price, title, cover FROM game"
            );

            return games;
        }
        catch (err) {
            console.error("Error fetching game list:", err);
            return [];
        }
        finally {
            connection.release();
        }
    }
}
