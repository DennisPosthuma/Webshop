import { IImportService } from "@api/interfaces/IImportService";
import { ImportService } from "@api/services/ImportService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection, RowDataPacket } from "mysql2/promise";
import { Request, Response as ExpressResponse } from "express";

export class ImportController {
    private readonly _importService: IImportService = new ImportService();
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async importData(_req: Request, res: ExpressResponse): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const isEmpty: boolean = await this.isGameTableEmpty(connection);

            if (!isEmpty) {
                res.status(400).json({
                    message: "Game table is not empty",
                });

                return;
            }
            else {
                // De URL van de API die je wilt aanroepen
                const apiUrl: string = "https://lucastars.hbo-ict.cloud/api/games/json";

                // De interface voor de verwachte data
                interface ApiResponse {
                    // Voeg hier de verwachte velden van de API-respons toe
                    // Bijvoorbeeld:
                    SKU: string;
                    Title: string;
                    DescriptionMarkdown: string;
                    DescriptionHtml: string;
                    Url: string;
                    Authors: string[];
                    Thumbnail: string;
                    Images: string[];
                    Reviews: { Author: string; ReviewMarkdown: string; Recommended: boolean; Created: string }[] | null;
                    Tags: string[];
                    // Voeg meer velden toe naargelang de API-respons
                }

                // De fetch-functie om een GET-verzoek te doen
                const fetchResponse: Response = await fetch(apiUrl);

                // Controleren of het antwoord succesvol is
                if (!fetchResponse.ok) {
                    throw new Error("Netwerkantwoord was niet oké " + fetchResponse.statusText);
                }

                // Het antwoord omzetten naar JSON
                const response: ApiResponse[] = await fetchResponse.json() as ApiResponse[];

                let result: string | null = null;

                for (const game of response) {
                    result = await this._importService.importData(
                        "19.99", // Price is hardcoded for now,
                        game.Title,
                        game.DescriptionMarkdown,
                        game.Url,
                        game.Authors,
                        game.Thumbnail,
                        game.Images,
                        game.Reviews
                            ? game.Reviews.map(review => ({
                                author: review.Author,
                                description: review.ReviewMarkdown,
                                recommended: review.Recommended,
                                createdAt: new Date(review.Created).toISOString().slice(0, 19).replace("T", " "), // Convert Date to string
                            }))
                            : null,
                        connection
                    );
                }

                if (result === null) {
                    res.status(400).end();

                    return;
                }

                await connection.commit();
                res.json({
                    message: "Game imported successfully",
                });
            }
        }
        catch (error) {
            res.status(500).json({
                message: "Error importing game :" + String(error),
            });
        }
        finally {
            connection.release();
        }
    }

    public async isGameTableEmpty(connection: PoolConnection): Promise<boolean> {
        try {
            // Execute a COUNT query to check if there are any rows
            const [rows] = await connection.execute<RowDataPacket[]>("SELECT COUNT(*) as count FROM game");

            // The result will be an array with one object containing the count
            const count: number = rows[0].count as number;

            // If count is 0, the table is empty
            return count === 0;
        }
        catch (error) {
            console.error("Error checking if game table is empty:", error);
            throw error;
        }
    }
}
