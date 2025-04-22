// services/RegisterService.ts
import { IImportService } from "@api/interfaces/IImportService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

/**
 * Service voor het registreren van een gebruiker
 */
export class ImportService implements IImportService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Registreer een gebruiker in de database
     *
     * @param price - De prijs van het spel
     * @param title - De titel van het spel
     * @param description - De beschrijving van het spel
     * @param url - De URL van het spel
     * @param creator - De maker van het spel
     * @param cover - De thumbnail van het spel
     * @param images - De afbeeldingen van het spel
     * @param reviews - De reviews van het spel
     * @returns String
   */
    public async importData(
        price: string,
        title: string,
        description: string | null,
        url: string,
        creator: string[],
        cover: string | null,
        images: string[] | null,
        reviews: { author: string; description: string; recommended: boolean; createdAt: string }[] | null,
        connection: PoolConnection
    ): Promise<string | null> {
        try {
            await connection.beginTransaction();

            // Voeg nieuwe game toe
            interface InsertResult {
                insertId: number;
            }

            const result: InsertResult = await this._databaseService.query<InsertResult>(
                connection,
                `INSERT INTO game 
                (price, title, description, url, creator, cover)
                VALUES (?)`,
                [price, title, description, url, ...creator, cover]
            );

            if (images) {
                for (const image of images) {
                    // Voeg afbeeldingen toe
                    await this._databaseService.query<undefined>(
                        connection,
                        `INSERT INTO images (gameId, url)
                        VALUES (?)`,
                        [result.insertId, image]
                    );
                }
            }

            if (reviews) {
                for (const review of reviews) {
                    // Voeg reviews toe
                    await this._databaseService.query<undefined>(
                        connection,
                        `INSERT INTO reviews (gameId, author, description, recommended, createdAt)
                        VALUES (?)`,
                        [result.insertId, review.author]
                    );
                }
            }

            return result.insertId.toString();
        }
        catch (err) {
            console.error("Error importing game:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
