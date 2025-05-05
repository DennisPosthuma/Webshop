import { IRelatedGamesService } from "@api/interfaces/IRelatedGamesService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

interface RelatedGame {
    gameId: number;
    title: string;
    price: number;
    creator: string;
    url: string;
}

export class RelatedGamesService implements IRelatedGamesService {
    private readonly _databaseService = new DatabaseService();

    /**
     * Load two related games that the user hasn't added to their cart
     *
     * @param userId - The user's ID
     * @returns A stringified array of related games (JSON)
     */
    public async LoadRelatedGames(userId?: number): Promise<string> {
        if (!userId) {
            return JSON.stringify([]); // Return an empty array as a JSON string
        }

        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const results: RelatedGame[] = await this._databaseService.query(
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

            return JSON.stringify(results); // ✅ Return as string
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
