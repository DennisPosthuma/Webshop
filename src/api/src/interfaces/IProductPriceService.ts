import { PriceResponse } from "@shared/types";

export interface IProductPriceService {
    getProductPrice(productId: number): Promise<PriceResponse | null>;
    getProductPrices(): Promise<PriceResponse[]>;
}
