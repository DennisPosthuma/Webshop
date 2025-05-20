// interfaces/IGameService.ts
import { Game, Image, Review } from "@shared/types";

export interface IGameService {
    getGame(id: number): Promise<Game | null>;
    getGames(): Promise<Game[]>;
    getGame(id: number): Promise<Game | null>;
    getImages(id: number): Promise<Image[] | null>;
    getReview(id: number): Promise<Review[] | null>;
}
