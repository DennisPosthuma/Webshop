export interface ILoadCartService {
    LoadCart(userId?: number): Promise<string>;
}
