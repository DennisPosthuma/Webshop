import { IImportService } from "@api/interfaces/IImportService";
import { ImportService } from "@api/services/ImportService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import { Request, Response as ExpressResponse } from "express";

export class ImportController {
    private readonly _importService: IImportService = new ImportService();
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async importData(_req: Request, res: ExpressResponse): Promise<void> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // De URL van de API die je wilt aanroepen
            const apiUrl: string = "https://pastebin.com/raw/6ZPgQdAb";

            // De interface voor de verwachte data
            interface ApiResponse {
                // Voeg hier de verwachte velden van de API-respons toe
                // Bijvoorbeeld:
                SKU: string;
                title: string;
                descriptionMarkdown: string;
                descriptionHtml: string;
                url: string;
                authors: string[];
                thumbnail: string;
                images: string[];
                reviews: { author: string; description: string; recommended: boolean; createdAt: string }[];
                tags: string[];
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
                    game.title,
                    game.descriptionMarkdown,
                    game.url,
                    game.authors,
                    game.thumbnail,
                    game.images,
                    game.reviews.map(review => ({
                        author: review.author,
                        description: review.description,
                        recommended: review.recommended, // Replace with actual recommendation if available
                        createdAt: new Date(review.createdAt).toISOString(), // Convert Date to string
                    })),
                    connection
                );
            }

            if (result === null) {
                res.status(400).end();

                return;
            }

            void res.json({
                message: "Game imported successfully",
            });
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

    public test(_req: Request, _res: ExpressResponse): void {
        _res.json({
            message: "test",
        });
    }
}
