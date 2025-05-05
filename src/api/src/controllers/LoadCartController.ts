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
            const cartItemsRaw: string = await loadCartService.LoadCart(userid);
            const cartItems: ICartItem[] = JSON.parse(cartItemsRaw) as ICartItem[];

            const totalItems: number = cartItems.length;
            const totalPrice: number = cartItems.reduce((acc: number, item: ICartItem) => acc + Number(item.price), 0);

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
}
