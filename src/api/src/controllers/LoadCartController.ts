import { Request, Response } from "express";
import { LoadCartService } from "@api/services/LoadCartService";
import { PriceResponse } from "@shared/types";
import { ProductPriceService } from "@api/services/ProductPriceService";

// Define the interface for the cart item structure
interface ICartItem {
    gameId: number;
    price: number;
    title: string;
    creator: string;
    url: string;
}

const loadCartService: LoadCartService = new LoadCartService();

export class LoadCartController {
    private readonly _productPriceService: ProductPriceService = new ProductPriceService();
    /**
     * Loads the user's shopping cart and calculates total items and total price.
     *
     * @param _req - The request sent to the server
     * @param res - The response the server sends back
     * @returns An object that contains cart items, the amount of items and the total price
     * @throws 500 if there is an error loading the cart
     */
    public async loadthecart(req: Request, res: Response): Promise<void> {
        try {
            const userid: number = Number(req.headers["x-user-id"]);
            console.log("Dit is de userid: ", userid);
            const cartItemsRaw: string = await loadCartService.LoadCart(userid);
            const cartItems: ICartItem[] = JSON.parse(cartItemsRaw) as ICartItem[];

            // Fetch all product prices
            const prices: PriceResponse[] = await this._productPriceService.getProductPrices();

            // Map prices to a dictionary for quick access
            const priceMap: { [key: number]: number } = {};
            prices.forEach((price: PriceResponse) => {
                priceMap[price.productId] = price.price;
            });

            // Update game prices
            cartItems.forEach((game: ICartItem) => {
                if (priceMap[game.gameId]) {
                    game.price = priceMap[game.gameId];
                }
            });

            // Calculate total items and total price
            const { totalItems, totalPrice } = this.calculateCartTotals(cartItems);

            res.status(200).json({
                items: cartItems,
                totalItems,
                totalPrice,
            });
        }
        catch (err: unknown) {
            console.error("Error in loadthecart controller:", err);
            res.status(500).json({ message: "Internal server error while loading cart." });
        }
    }

    /**
     * Calculates the total items and total price from the cart items
     *
     * @param cartItems - The list of cart items
     * @returns An object containing the total number of items and the total price
     */
    private calculateCartTotals(cartItems: ICartItem[]): { totalItems: number; totalPrice: number } {
        const totalItems: number = cartItems.length;
        const totalPrice: number = cartItems.reduce((acc: number, item: ICartItem) => acc + Number(item.price), 0);

        return { totalItems, totalPrice };
    }
}
