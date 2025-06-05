// tests/services/GameService.test.ts
import { beforeEach, describe, expect, MockInstance, test, vi } from "vitest";
import type { PoolConnection } from "mysql2/promise";

import { GameService } from "@api/services/GameService";
import { DatabaseService } from "@api/services/DatabaseService";
import type { Game } from "@shared/types";

// Prepare a global mock connection object for each test
let mockConnection: { release: () => void };

// Reset mocks and prepare mock connection before each test
beforeEach(() => {
    mockConnection = { release: vi.fn() };
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("GameService", () => {
    let gameService: GameService;

    // Create a new GameService instance before each test
    beforeEach(() => {
        gameService = new GameService();
    });

    describe("getGame", () => {
        // Test: returns game if found
        test("returns game if found", async () => {
            const mockGame: Game = {
                id: 1,
                price: 1.23,
                title: "test",
                description: "",
                url: "",
                creator: "dev",
                cover: "img.jpg",
                images: [],
            };

            // Mock database connection and query to return a game
            vi.spyOn(DatabaseService.prototype, "openConnection").mockResolvedValue(mockConnection as unknown as PoolConnection);
            vi.spyOn(DatabaseService.prototype, "query").mockResolvedValue([mockGame]);

            const result: Game | null = await gameService.getGame(1);

            // Should return the found game and release the connection
            expect(result).toEqual(mockGame);
            expect(mockConnection.release).toHaveBeenCalled();
        });

        // Test: returns null if not found
        test("returns null if not found", async () => {
            // Mock database connection and query to return empty array
            vi.spyOn(DatabaseService.prototype, "openConnection").mockResolvedValue(mockConnection as unknown as PoolConnection);
            vi.spyOn(DatabaseService.prototype, "query").mockResolvedValue([]); // no results

            const result: Game | null = await gameService.getGame(42);

            // Should return null and release the connection if no game is found
            expect(result).toBeNull();
            expect(mockConnection.release).toHaveBeenCalled();
        });

        // Test: returns null and logs error on db error
        test("returns null and logs error on db error", async () => {
            // Mock database connection and query to throw error
            vi.spyOn(DatabaseService.prototype, "openConnection").mockResolvedValue(mockConnection as unknown as PoolConnection);
            vi.spyOn(DatabaseService.prototype, "query").mockRejectedValue(new Error("fail"));

            // Spy on console.error
            const logSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi.spyOn(console, "error").mockImplementation(() => {});

            const result: Game | null = await gameService.getGame(10);

            // Should handle DB error: return null, release connection, log error, and restore console.error
            expect(result).toBeNull();
            expect(mockConnection.release).toHaveBeenCalled();
            expect(logSpy).toHaveBeenCalledWith("Error fetching featured game:", expect.any(Error));
            logSpy.mockRestore();
        });
    });

    describe("getGames", () => {
        // Test: returns list of games if any
        test("returns list of games if any", async () => {
            const mockGames: Game[] = [
                { id: 1, price: 1.23, title: "A", cover: "a", description: "", url: "", creator: "c", images: [] },
                { id: 2, price: 2.34, title: "B", cover: "b", description: "", url: "", creator: "d", images: [] },
            ];

            // Mock database connection and query to return games
            vi.spyOn(DatabaseService.prototype, "openConnection").mockResolvedValue(mockConnection as unknown as PoolConnection);
            vi.spyOn(DatabaseService.prototype, "query").mockResolvedValue(mockGames);

            const result: Game[] | null = await gameService.getGames();

            // Should return the list of games and release the connection
            expect(result).toEqual(mockGames);
            expect(mockConnection.release).toHaveBeenCalled();
        });

        // Test: returns empty array on db error
        test("returns empty array on db error", async () => {
            // Mock database connection and query to throw error
            vi.spyOn(DatabaseService.prototype, "openConnection").mockResolvedValue(mockConnection as unknown as PoolConnection);
            vi.spyOn(DatabaseService.prototype, "query").mockRejectedValue(new Error("fail"));

            // Spy on console.error
            const logSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi.spyOn(console, "error").mockImplementation(() => {});

            const result: Game[] | null = await gameService.getGames();

            // Should handle DB error: return empty array, release connection, log error, and restore console.error
            expect(result).toEqual([]);
            expect(mockConnection.release).toHaveBeenCalled();
            expect(logSpy).toHaveBeenCalledWith("Error fetching game list:", expect.any(Error));
            logSpy.mockRestore();
        });
    });
});
