import { ILoadCartService } from "@api/interfaces/ILoadCartService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

// Interface for the game data
interface IGameData {
    gameId: number;
    price: number;
    title: string;
    creator: string;
}

// Interface for the image data
interface IImageData {
    gameId: number;
    url: string;
}

/**
 * Service for loading the shopping cart
 */
export class LoadCartService implements ILoadCartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Load the user's shopping cart and fetch details for each game
     *
     * @param userid - The user's ID
     * @returns A string representation of the game information (gameId, price, title, creator, imageUrl)
     */
    public async LoadCart(userid?: number): Promise<string> {
        if (!userid) {
            return JSON.stringify([]); // Return an empty array as a string if no userId is provided
        }

        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Fetch all gameIds for the given userId from the cart
            const cartItems: { gameId: number }[] = await this._databaseService.query(
                connection,
                "SELECT gameId FROM cart WHERE userId = ?",
                userid
            );

            // If there are no items in the cart, return an empty array
            if (cartItems.length === 0) {
                return JSON.stringify([]); // Return empty array as a string if cart is empty
            }

            // Get the gameIds in an array for use in the next query
            const gameIds: number[] = cartItems.map(item => item.gameId);
            const placeholders: string = gameIds.map(() => "?").join(", ");

            // First query
            const gamesData: IGameData[] = await this._databaseService.query(
                connection,
                `SELECT id AS gameId, price, title, creator FROM game WHERE id IN (${placeholders})`,
                ...gameIds
            );

            // Second query
            const imagesData: IImageData[] = await this._databaseService.query(
                connection,
                `SELECT gameId, url FROM image WHERE gameId IN (${placeholders})`,
                ...gameIds
            );

            // Combine the game data with the corresponding image URL
            const combinedData: {
                url: string;
                gameId: number;
                price: number;
                title: string;
                creator: string;
            }[] = gamesData.map(game => {
                const image: IImageData | undefined = imagesData.find(img => img.gameId === game.gameId);
                return {
                    ...game,
                    url: image ? image.url : "",
                };
            });

            // Return the combined data as a string (JSON format)
            return JSON.stringify(combinedData);
        }
        catch (err) {
            console.error("Error loading cart:", err);
            return JSON.stringify([]); // Return an empty array as a string in case of error
        }
        finally {
            connection.release();
        }
    }
}
