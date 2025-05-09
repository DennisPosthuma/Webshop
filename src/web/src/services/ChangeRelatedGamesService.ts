import { RelatedGames } from "@shared/types";
import { IChangedRelatedGamesService } from "@web/interfaces/IChangeRelatedGamesService";

export class ChangedRelatedGamesService implements IChangedRelatedGamesService {
    /**
     * Adds the shoppingcart by its gameId
     * @param gameId - The gameId of the game to add
     * @returns A promise that resolves with the related game data
     */
    public async changerelatedgames(gameId: number): Promise<RelatedGames> {
        try {
            const response: Response = await fetch("http://localhost:3001/changerelatedgames", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    clickedGameId: gameId,
                    userId: 8, // Hardcoded for now
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: RelatedGames = await response.json() as RelatedGames; // 👈 Typed properly
            return data;
        }

        catch (error) {
            console.error("Error adding item to cart:", error);
            throw error; // or change return type to RelatedGames | null if needed
        }
    }
}
