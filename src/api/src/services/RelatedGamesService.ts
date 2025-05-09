import { IRelatedGame } from "@api/interfaces/IRelatedGame";
import { IRelatedGamesService } from "@api/interfaces/IRelatedGamesService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service for loading other games the user could possibly add to their cart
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
        let results: IRelatedGame[] = [];

        try {
            // Try fetching 2 related games with images
            results = await this.fetchRelatedGames(userId);

            // If there are not enough valid games, attempt to fetch more until we have 2 valid games
            while (results.length < 2) {
                const additionalGames: IRelatedGame[] = await this.fetchRelatedGames(userId);
                // Filter out games with invalid images
                const validGames: IRelatedGame[] = additionalGames.filter(game => game.url && game.url.trim() !== "");
                results = [...results, ...validGames];
                if (results.length >= 2) {
                    break;
                }
            }

            // Only return the first 2 valid results
            results = results.slice(0, 2);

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

    /**
     * Fetches related games that the user hasn't added to their cart already
     * and ensures there is a valid image URL for each game.
     *
     * @param userId - The user's ID
     * @returns A list of related games with valid image URLs
     */
    private async fetchRelatedGames(userId: number): Promise<IRelatedGame[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const results: IRelatedGame[] = await this._databaseService.query(
                connection,
                `
                SELECT g.id AS gameId, g.price, g.title, g.creator, 
                    MIN(i.url) AS url -- Get the first URL (or you can adjust as per your requirements)
                FROM game g
                LEFT JOIN image i ON g.id = i.gameId
                WHERE g.id NOT IN (
                    SELECT gameId FROM cart WHERE userId = ?
                )
                GROUP BY g.id, g.price, g.title, g.creator
                ORDER BY RAND()
                LIMIT 5
                `,
                userId
            );

            // Filter out games that do not have a valid image URL
            const validGames: IRelatedGame[] = results.filter(game => game.url && game.url.trim() !== "");

            return validGames;
        }
        catch (err) {
            console.error("Failed to fetch related games:", err);
            return [];
        }
        finally {
            connection.release();
        }
    }
}
