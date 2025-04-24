export interface IDeletefromcartService {
    removeFromCart(gameid: number, userid: number): Promise<boolean>;
}
