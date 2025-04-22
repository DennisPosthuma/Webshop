// services/PutinCartService.ts
import { IPutincartService } from "../interfaces/IPutinCartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service voor het toevoegen van een item aan het winkelmandje
 */
export class PutinCartService implements IPutincartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Voeg een game toe aan het winkelmandje van de gebruiker
     *
     * @param gameid - Het ID van de game
     * @param userid - Het ID van de gebruiker
     * @returns Het ID van het nieuwe winkelmand-item als de insert slaagt, anders null
     */
    public async putinCart(
        gameid: number,
        userid: number
    ): Promise<number | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            interface UserRecord {
                gameid: number;
            }

            // Check of de game al in het winkelmandje staat voor deze gebruiker
            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(
                connection,
                "SELECT gameId FROM cart WHERE userId = ? AND gameId = ?",
                userid,
                gameid
            );

            if (existing.length > 0) {
                return null; // Al toegevoegd
            }

            // Voeg de game toe aan het winkelmandje
            const result: {
                insertId: number;
            } = await this._databaseService.query<{ insertId: number }>(
                connection,
                "INSERT INTO cart (gameId, userId) VALUES (?, ?)",
                gameid,
                userid // ✅ losse values
            );

            return result.insertId;
        }
        catch (err) {
            console.error("Error inserting into cart:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
