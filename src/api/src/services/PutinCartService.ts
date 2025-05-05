// services/PutinCartService.ts
import { ICartEntry } from "@api/interfaces/ICarEntry";
import { IPutincartService } from "../interfaces/IPutinCartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service for adding an item to the shopping cart
 */
export class PutinCartService implements IPutincartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Adds a game to the user's shopping cart if it's not already present
     *
     * @param userId - The user's ID
     * @param gameId - The ID of the game that's added
     * @returns The ID of the item added to the cart but otherwise null
     */
    public async putinCart(gameId: number, userId: number): Promise<number | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const exists: boolean = await this.isGameAlreadyInCart(connection, gameId, userId);
            if (exists) return null;

            const insertId: number = await this.insertGameIntoCart(connection, gameId, userId);
            return insertId;
        }
        catch (err) {
            console.error("Error inserting into cart:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }

    /**
    * It is checked if the game has already been added to the cart
    *
    * @param connection - The database connection to use
    * @param gameId - The ID of the game
    * @param userId - The ID of the user
    * @returns True if the game is already in the cart but otherwise false
    */
    private async isGameAlreadyInCart(connection: PoolConnection, gameId: number, userId: number): Promise<boolean> {
        const existing: ICartEntry[] = await this._databaseService.query<ICartEntry[]>(
            connection,
            "SELECT gameId FROM cart WHERE userId = ? AND gameId = ?",
            userId,
            gameId
        );
        return existing.length > 0;
    }

    /**
    * Inserts the new game in the cart table for the given user
    *
    * @param connection - The database connection to use
    * @param gameId - The ID of the game
    * @param userId - The ID of the user
    * @returns The ID of the newly inserted cart item
     */
    private async insertGameIntoCart(connection: PoolConnection, gameId: number, userId: number): Promise<number> {
        const result: { insertId: number } = await this._databaseService.query<{ insertId: number }>(
            connection,
            "INSERT INTO cart (gameId, userId) VALUES (?, ?)",
            gameId,
            userId
        );
        return result.insertId;
    }
}
