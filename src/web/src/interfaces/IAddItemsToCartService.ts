// AddItemsToCartService.ts
export interface AddItemsToCartService {
    addItem(gameId: number): Promise<void>;
}
