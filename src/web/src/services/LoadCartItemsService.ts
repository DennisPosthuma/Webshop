// LoadCartItemService.ts
import { CartResponse } from "@shared/types";
import { ILoadCartItemsService } from "@web/interfaces/ILoadCartItemService";
/**
 * Retrieves all the games in the shopping cart
 * @implements {ILoadCartItemsService}
 */
export class LoadCartItemsService implements ILoadCartItemsService {
    /**
     * Fetches all the games in the shopping cart
     * @returns the details of all the games that have been added to the shopping cart
     * @throws An error if the request fails or the response is not ok.
     */
    public async loadItemsCart(): Promise<CartResponse> {
        try {
            const response: Response = await fetch("http://localhost:3001/loadcart", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: CartResponse = await response.json() as CartResponse;
            return data;
        }
        catch (error) {
            console.error("Error loading cart items:", error);
            throw error;
        }
    }
}
