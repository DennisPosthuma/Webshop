// interfaces/IGameService.ts
import { IGame } from "./IGame";

export interface IGameService {
    getGame(id: number): Promise<IGame | null>;
}
