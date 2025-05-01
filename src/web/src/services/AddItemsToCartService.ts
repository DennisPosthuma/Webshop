export class AddItemsToCartService {
    public async addItem(gameid: number): Promise<void> {
        try {
            const response: Response = await fetch("http://localhost:3001/putincart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameid: gameid,
                    userid: 8,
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
