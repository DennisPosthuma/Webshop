// ILoadCartItemsService.ts
import { RelatedGames } from "@shared/types";

export interface IChangedRelatedGamesService {
    changerelatedgames(gameId: number): Promise<RelatedGames>;
}
