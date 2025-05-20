import { PriceResponse } from "@shared/types";

/**
 * Service for interacting with the Product Price API
 */
export class ProductPriceService {
    /**
     * Get product price from the API
     * @param productId - The ID of the product to fetch the price for
     * @returns PriceResponse{} - The price response from the API
     */
    public async getProductPrice(productId: number): Promise<PriceResponse | null> {
        // Fetch from Third Party API
        const request: Response = await fetch(`http://oege.ie.hva.nl:8080/api/productprices/${productId}`);

        // Error handling
        if (!request.ok) {
            console.error(`Failed to fetch product price for ID ${productId}`);
            return null;
        }

        // Parse data and return it
        const data: PriceResponse[] = await request.json() as PriceResponse[];
        return data[0];
    }

    /**
     * Returns all product prices from the API
     * @returns PriceResponse[] - The price response from the API
     */
    public async getProductPrices(): Promise<PriceResponse[]> {
        // Fetch from Third Party API
        const request: Response = await fetch("http://oege.ie.hva.nl:8080/api/productprices");

        // Error handling
        if (!request.ok) {
            console.error("Failed to fetch product prices");
            return [];
        }

        // Parse data and return it
        const data: PriceResponse[] = await request.json() as PriceResponse[];
        return data;
    }
}
