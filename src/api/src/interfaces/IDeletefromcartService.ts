// IDeletefromcartService.ts
export interface IDeletefromcartService {
    removeFromCart(gameId: number, userid: number): Promise<boolean>;
}
