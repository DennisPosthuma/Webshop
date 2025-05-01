// RelatedGamesService.ts
export interface RelatedGames {
    url: string;
    gameId: number;
    price: number;
}

export class LoadRelatedGamesService {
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
