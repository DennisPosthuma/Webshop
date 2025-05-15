// interfaces/IGameService.ts
import { Game } from "@shared/types";

export interface IGameService {
    getGame(id: number): Promise<Game | null>;
    getGames(): Promise<Game[]>;
}
