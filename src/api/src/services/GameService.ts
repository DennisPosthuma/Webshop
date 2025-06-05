// services/GameService.ts
import { IGameService } from "../interfaces/IGameService";
import { Game, Image, Review } from "@shared/types";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";

export class GameService implements IGameService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
     * Retrieves the featured game for the homepage
     * @returns The featured game or null if not found
     */
    public async getGame(id: number): Promise<Game | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // For simplicity, we're just getting the game with ID 1 as featured
            const games: Game[] = await this._databaseService.query<Game[]>(
                connection,
                "SELECT id, price, title, description, url, creator, cover FROM game WHERE id = ? LIMIT 1",
                [id]
            );

            return games.length > 0 ? games[0] : null;
        }
        catch (err) {
            console.error("Error fetching featured game:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }

    public async getGames(): Promise<Game[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const games: Game[] = await this._databaseService.query<Game[]>(
                connection,
                "SELECT id, price, title, cover FROM game"
            );

            return games;
        }
        catch (err) {
            console.error("Error fetching game list:", err);
            return [];
        }
        finally {
            connection.release();
        }
    }

    /**
 * Retrieves all images related to a specific game by its ID.
 *
 * Opens a database connection and executes a SQL query to fetch image URLs
 * from the `image` table where the gameId matches the given ID.
 *
 * @author Abdel
 * @param id - The ID of the game for which images are requested
 * @returns A Promise resolving to an array of Image objects, or `null` if no images are found or an error occurs
 */
    public async getImages(id: number): Promise<Image[] | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const images: Image[] = await this._databaseService.query<Image[]>(
                connection,
                "SELECT url FROM image WHERE gameId = ?",
                [id]
            );
            console.log(images);
            return images.length > 0 ? images : null;
        }
        catch (err) {
            console.error("Error fetching images for game:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }

    /**
 * Retrieves all reviews related to a specific game by its ID.
 *
 * Opens a database connection and executes a SQL query to fetch review data
 * from the `review` table where the gameId matches the given ID.
 *
 * @param id - The ID of the game for which reviews are requested
 * @returns A Promise resolving to an array of Review objects, or `null` if no reviews are found or an error occurs
 */
    public async getReview(id: number): Promise<Review[] | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const reviews: Review[] = await this._databaseService.query<Review[]>(
                connection,
                "SELECT author, description, recommended, createdAt FROM review WHERE gameId = ?",
                [id]
            );
            return reviews.length > 0 ? reviews : null;
        }
        catch (err) {
            console.error("Error fetching reviews for game:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
