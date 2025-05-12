// DeleteItemsFromCartService.ts

export class DeleteItemsFromCartService {
    /**
     * Deletes a game from the schopping cart by it's gameId
     * @param gameId - The gameId of the game to delete
     * @returns A promise that resolves when the item is deleted
     */
    public async deleteItem(gameId: number): Promise<void> {
        try {
            const response: Response = await fetch("http://localhost:3001/deletefromcart", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameId: gameId,
                    userId: 8, // Temporarily hardcoded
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
