// services/RegisterService.ts
import { IPutincartService } from "../interfaces/IPutinCartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service voor het registreren van een gebruiker
 */
export class PutinCartService implements IPutincartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
   * Registreer een gebruiker in de database
   *
   * @param gamid - Het id van het item
   * @param userid - Het id van de gebruiker
   * @returns Het gebruikers-ID als de registratie slaagt, anders null
   */
    public async putinCart(
        gameid: number,
        userid: number
    ): Promise<number | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Controleer of de gebruiker dit item al toegevoegd heeft
            interface UserRecord {
                gameid: number;
            }

            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(
                connection,
                "SELECT gameId FROM cart WHERE userId = ? AND gameId = ?",
                gameid, userid
            );
            if (existing.length > 0) {
                return null;
            }

            // Voeg nieuw item toe
            interface InsertResult {
                insertId: number;
            }

            const result: InsertResult = await this._databaseService.query<InsertResult>(
                connection,
        `INSERT INTO cart 
          (gameId, userId)
         VALUES (?)`,
        [gameid, userid]
            );

            return result.insertId;
        }
        catch (err) {
            console.error("Error registering user:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
