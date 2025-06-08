// IGameService.ts
import { DetailResponse, GameListResponse, GameResponse } from "@shared/types";

export interface IGameService {
    getGame(id: number): Promise<GameResponse>;
    getFeaturedGame(): Promise<GameResponse>;
    getGameList(): Promise<GameListResponse>;
    getDetails(id: number): Promise<DetailResponse>; // Adjust the return type as needed
}
