// IRelatedGamesService.ts
import { RelatedGames } from "@shared/types";

export interface IRelatedGamesService {
    relatedGames(): Promise<RelatedGames[]>;
}
