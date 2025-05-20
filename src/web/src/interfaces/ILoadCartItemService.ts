// ILoadCartItemsService.ts
import { CartResponse } from "@shared/types";

export interface ILoadCartItemsService {
    loadItemsCart(): Promise<CartResponse>;
}
