// IGameService.ts
import { GameResponse } from "@shared/types";

export interface IGameService {
    getGame(id: number): Promise<GameResponse>;
    getFeaturedGame(): Promise<GameResponse>;
}
