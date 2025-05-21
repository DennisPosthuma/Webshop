// LoadCartItemService.ts
import { CartResponse } from "@shared/types";
import { ILoadCartItemsService } from "@web/interfaces/ILoadCartItemService";

interface User {
    userId: number;
    firstName?: string;
    lastName?: string;
}

type ParsedUser = User | User[];

/**
 * Retrieves all the games in the shopping cart
 * @implements {ILoadCartItemsService}
 */
export class LoadCartItemsService implements ILoadCartItemsService {
    /**
     * Fetches all the games in the shopping cart
     * @returns the details of all the games that have been added to the shopping cart
     * @throws An error if the request fails or the response is not ok.
     */
    public async loadItemsCart(): Promise<CartResponse> {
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

            const response: Response = await fetch("http://localhost:3001/loadcart", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-id": userId.toString(),
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: CartResponse = await response.json() as CartResponse;
            return data;
        }
        catch (error) {
            console.error("Error loading cart items:", error);
            throw error;
        }
    }
}
