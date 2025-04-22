// services/RegisterService.ts
import { IImportService } from "@api/interfaces/IImportService";
import { FieldPacket, PoolConnection, ResultSetHeader } from "mysql2/promise";

/**
 * Service voor het registreren van een gebruiker
 */
export class ImportService implements IImportService {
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

            const result: [ResultSetHeader, FieldPacket[]] = await connection.query(
                `INSERT INTO game (price, title, description, url, creator, cover)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [price, title, description, url, creator.join(", "), cover]
            );

            const insertedId: number = result[0].insertId;

            if (images) {
                for (const image of images) {
                    // Voeg afbeeldingen toe
                    void connection.query(
                        `INSERT INTO image (gameId, url)
                        VALUES (?, ?)`,
                        [insertedId, image]
                    );
                }
            }

            if (reviews) {
                for (const review of reviews) {
                    // Voeg reviews toe
                    void connection.query(
                        `INSERT INTO review (gameId, author, description, recommended, createdAt)
                        VALUES (?, ?, ?, ?, ?)`,
                        [insertedId, review.author, review.description, review.recommended, review.createdAt]
                    );
                }
            }

            return null;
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
