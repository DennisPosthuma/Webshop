// IGameService.ts
import { GameResponse, FeaturedGameResponse } from "@shared/types";

export interface IGameService {
    getGame(id: number): Promise<GameResponse>;
    getFeaturedGame(): Promise<FeaturedGameResponse>;
}
