export interface IPutincartService {
    putinCart(gameid: number, userid: number): Promise<number | null>;
}
