// DeleteItemsFromCartService.ts

interface User {
    firstName: string;
    lastName: string;
    userId: number;
}

export class DeleteItemsFromCartService {
    /**
     * Deletes a game from the schopping cart by it's gameId
     * @param gameId - The gameId of the game to delete
     * @returns A promise that resolves when the item is deleted
     */
    public async deleteItem(gameId: number): Promise<void> {
        try {
            const sessionStorageUser: User | null = JSON.parse(sessionStorage.getItem("user") ?? "null") as User | null;
            console.log(sessionStorageUser);

            const response: Response = await fetch("http://localhost:3001/deletefromcart", {
                method: "DELETE",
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
            console.error("Error removing item from cart:", error);
        }
    }
}
