interface User {
    userId: number;
    firstName?: string;
    lastName?: string;
}

type ParsedUser = User | User[];

export class AddItemsToCartService {
    /**
     * Adds the shoppingcart by its gameId
     * @param gameId - The gameId of the game to add
     * @returns A promise that resolves when the item is added
     */
    public async addItem(gameId: number): Promise<void> {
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

            const response: Response = await fetch("http://localhost:3001/putincart", {
                method: "POST",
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
            console.error("Error adding item to cart:", error);
        }
    }
}
