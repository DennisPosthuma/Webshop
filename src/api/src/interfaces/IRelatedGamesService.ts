export interface IRelatedGamesService {
    LoadRelatedGames(userId?: number): Promise<string>;
}
