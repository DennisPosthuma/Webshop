export interface IPutincartService {
    putinCart(gameId: number, userid: number): Promise<number | null>;
}
