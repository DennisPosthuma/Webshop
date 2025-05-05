import { IDeletefromcartService } from "@api/interfaces/IDeletefromcartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service for deleting an item from the shopping cart
 */
export class DeletefromcartService implements IDeletefromcartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Delete a game from the shopping cart of the user
     *
     * @param gameId - The ID of the game
     * @param userId - The ID of the user
     * @returns True if the line got the defeated. False if the line doesn't get deleted.
     */
    public async removeFromCart(gameId: number, userId: number): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // The game gets deleted from the cart
            const result: {
                affectedRows: number;
            } = await this._databaseService.query<{ affectedRows: number }>(
                connection,
                "DELETE FROM cart WHERE userId = ? AND gameId = ?",
                userId,
                gameId
            );

            return result.affectedRows > 0;
        }

        catch (err) {
            console.error("Error deleting from cart:", err);
            return false;
        }

        finally {
            connection.release();
        }
    }
}
