export class DeleteItemsFromCartService {
    public async deleteItem(gameId: number): Promise<void> {
        try {
            const response: Response = await fetch("http://localhost:3001/deletefromcart", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameid: gameId,
                    userid: 8,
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
