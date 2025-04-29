// LoadCartItemsService.ts
export interface CartItem {
    url: string;
    gameId: number;
    price: number;
    title: string;
    creator: string;
}

export class LoadCartItemsService {
    public async loadItemsCart(): Promise<CartItem[]> {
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

            const data: CartItem[] = await response.json() as CartItem[];
            return data;
        }
        catch (error) {
            console.error("Error loading cart items:", error);
            throw error;
        }
    }
}
