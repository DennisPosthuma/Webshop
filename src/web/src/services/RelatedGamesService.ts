// RelatedGamesService.ts
import { RelatedGames } from "@shared/types";
import { IRelatedGamesService } from "@web/interfaces/IRelatedGamesService";

/**
 * Retrieves related games for the shopping cart
 * @implements {IRelatedGamesService}
 */
export class LoadRelatedGamesService implements IRelatedGamesService {
    /**
     * Fetches related games data.
     * @returns an array containing exactly 2 related games.
     * @throws An error if the request fails or the response is not ok.
     */
    public async relatedGames(): Promise<RelatedGames[]> {
        try {
            const response: Response = await fetch("http://localhost:3001/relatedgames", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: RelatedGames[] = await response.json() as RelatedGames[];
            return data;
        }
        catch (error) {
            console.error("Error loading related games:", error);
            throw error;
        }
    }
}
