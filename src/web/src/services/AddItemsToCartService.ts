interface User {
    firstName: string;
    lastName: string;
    userId: number;
}

export class AddItemsToCartService {
    /**
     * Adds the shoppingcart by its gameId
     * @param gameId - The gameId of the game to add
     * @returns A promise that resolves when the item is added
     */
    public async addItem(gameId: number): Promise<void> {
        try {
            const sessionStorageUser: User | null = JSON.parse(sessionStorage.getItem("user") ?? "null") as User | null;
            console.log(sessionStorageUser);

            const response: Response = await fetch("http://localhost:3001/putincart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameId: gameId,
                    userId: sessionStorageUser?.userId,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        }

        catch (error) {
            console.error("Error adding item to cart:", error);
        }
    }
}
