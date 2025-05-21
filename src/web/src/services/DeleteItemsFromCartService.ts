// DeleteItemsFromCartService.ts

interface User {
    userId: number;
    firstName?: string;
    lastName?: string;
}

type ParsedUser = User | User[];

export class DeleteItemsFromCartService {
    /**
     * Deletes a game from the schopping cart by it's gameId
     * @param gameId - The gameId of the game to delete
     * @returns A promise that resolves when the item is deleted
     */
    public async deleteItem(gameId: number): Promise<void> {
        try {
            const rawUser: string | null = sessionStorage.getItem("user");

            if (!rawUser) {
                throw new Error("No user in sessionStorage.");
            }

            let userId: number | undefined;

            try {
                const parsed: ParsedUser = JSON.parse(rawUser) as ParsedUser;

                if (Array.isArray(parsed)) {
                    if (parsed.length > 0 && parsed[0].userId) {
                        userId = parsed[0].userId;
                    }
                }
                else {
                    if (parsed.userId) {
                        userId = parsed.userId;
                    }
                }
            }
            catch {
                throw new Error("Invalid user data in sessionStorage.");
            }

            if (userId === undefined) {
                throw new Error("User ID not found in sessionStorage.");
            }

            const response: Response = await fetch("http://localhost:3001/deletefromcart", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameId: gameId,
                    userId: userId,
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
