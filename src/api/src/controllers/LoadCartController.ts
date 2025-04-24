import { Request, Response } from "express";
import { LoadCartService } from "@api/services/LoadCartService";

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
    public async loadthecart(_req: Request, res: Response): Promise<void> {
        try {
            const userid: number = 8; // Hardcoded for now

            // Get the cart items as a JSON string from LoadCart
            const cartItems: string = await loadCartService.LoadCart(userid);

            console.log(cartItems);

            // Parse the string to an object (since it's a JSON string) and explicitly type it using type assertion
            const parsedCartItems: ICartItem[] = JSON.parse(cartItems) as ICartItem[];

            // If parsedCartItems is not empty, send it as the response
            if (parsedCartItems.length > 0) {
                res.status(200).json(parsedCartItems);
                return;
            }

            // 👇 Fixed: use 200 status and return an empty array instead of 204 with body
            res.status(200).json([]);
        }
        catch (err: unknown) {
            console.error("Error in loadthecart controller:", err);
            res.status(500).json({ message: "Internal server error while loading cart." });
        }
    }
}
