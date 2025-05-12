// services/LoadCartService.ts
import { ICombinedGameData } from "@api/interfaces/ICombinedGameData";
import { ILoadCartService } from "@api/interfaces/ILoadCartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service for loading the shopping cart
 */
export class LoadCartService implements ILoadCartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
    * Loads the shopping cart for a given user.
    *
    * @param userId - The ID of the user whose cart is being loaded
    * @returns The combined cart data or an empty array if there is no user or if there are no items
    */
    public async LoadCart(userId?: number): Promise<string> {
        if (!userId) {
            return JSON.stringify([]);
        }

        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const combinedData: ICombinedGameData[] = await this.fetchCartDetails(connection, userId);
            return JSON.stringify(combinedData);
        }

        catch (err) {
            console.error("Error loading cart:", err);
            return JSON.stringify([]);
        }

        finally {
            connection.release();
        }
    }

    /**
    * Fetches the game details and the first image URL for each game in the user's cart
    *
    * @param connection - The active database connection
    * @param userId - The ID of the user
    * @returns An array of the game details and the first image URL
    */
    private async fetchCartDetails(connection: PoolConnection, userId: number): Promise<ICombinedGameData[]> {
        return this._databaseService.query<ICombinedGameData[]>(
            connection,
            `
            SELECT
            c.gameId,
            g.price,
            g.title,
            g.creator,
            MIN(i.url) AS url
            FROM cart c
            JOIN game g ON c.gameId = g.id
            LEFT JOIN image i ON c.gameId = i.gameId
            WHERE c.userId = ?
            GROUP BY c.gameId, g.price, g.title, g.creator
            ORDER BY c.id DESC
            `,
            userId
        );
    }
}
