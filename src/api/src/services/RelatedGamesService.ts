// services/RelatedGamesService.ts
import { IRelatedGame } from "@api/interfaces/IRelatedGame";
import { IRelatedGamesService } from "@api/interfaces/IRelatedGamesService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service for loading other games the user could possibly add to the shopping cart
 */
export class RelatedGamesService implements IRelatedGamesService {
    private readonly _databaseService = new DatabaseService();

    /**
     * Load two games that the user could possibly add to their cart as well
     *
     * @param userId - The user's ID
     * @returns An array of exactly 2 games that the user hasn't added to their cart already
     */
    public async LoadRelatedGames(userId?: number): Promise<string> {
        if (!userId) {
            return JSON.stringify([]);
        }

        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const results: IRelatedGame[] = await this._databaseService.query(
                connection,
                `
                SELECT g.id AS gameId, g.price, g.title, g.creator, i.url
                FROM game g
                LEFT JOIN image i ON g.id = i.gameId
                WHERE g.id NOT IN (
                    SELECT gameId FROM cart WHERE userId = ?
                )
                ORDER BY RAND()
                LIMIT 2
                `,
                userId
            );

            return JSON.stringify(results);
        }

        catch (err) {
            console.error("Failed to load related games:", err);
            return JSON.stringify([]);
        }

        finally {
            connection.release();
        }
    }
}
