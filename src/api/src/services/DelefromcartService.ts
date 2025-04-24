import { IDeletefromcartService } from "@api/interfaces/IDeletefromcartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service voor het verwijderen van een item uit het winkelmandje
 */
export class DeletefromcartService implements IDeletefromcartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Verwijder een game uit het winkelmandje van de gebruiker
     *
     * @param gameid - Het ID van de game
     * @param userid - Het ID van de gebruiker
     * @returns True als de regel werd verwijderd, anders false
     */
    public async removeFromCart(
        gameid: number,
        userid: number
    ): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Probeer de game te verwijderen uit het winkelmandje
            const result: {
                affectedRows: number;
            } = await this._databaseService.query<{ affectedRows: number }>(
                connection,
                "DELETE FROM cart WHERE userId = ? AND gameId = ?",
                userid,
                gameid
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
