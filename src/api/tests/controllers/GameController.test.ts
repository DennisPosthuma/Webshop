// tests/controllers/GameController.test.ts

import { beforeEach, describe, expect, test, vi } from "vitest";
import { GameController } from "@api/controllers/GameController";
import { GameService } from "@api/services/GameService";
import { ProductPriceService } from "@api/services/ProductPriceService";
// import type { Request, Response } from "express";
import {
    createMockRequest,
    createMockResponse,
    MockRequest,
    MockResponse
} from "../__helpers__/express.helpers";
import type { Game, PriceResponse } from "@shared/types";

// Clean up and reset spies before each test
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("GameController", () => {
    let gameController: GameController;

    // Create a new controller instance before each test
    beforeEach(() => {
        gameController = new GameController();
    });

    describe("getGame", () => {
        test("returns 400 if invalid game ID (non-number)", async () => {
            // Simulate request with invalid ID
            const req: MockRequest = createMockRequest({ params: { id: "abc" } });
            const res: MockResponse = createMockResponse();

            // Call controller with invalid ID and assert 400 response
            await gameController.getGame(req, res);
            expect(res.statusCode).toBe(400);
            expect(res._getJSONData()).toEqual({
                success: false,
                message: "Invalid game ID",
            });
        });

        test("returns 404 if no game or price found", async () => {
            // Simulate request for non-existent game
            const req: MockRequest = createMockRequest({ params: { id: "5" } });
            const res: MockResponse = createMockResponse();

            // Mock services to return null
            vi.spyOn(GameService.prototype, "getGame").mockResolvedValue(null);
            vi.spyOn(ProductPriceService.prototype, "getProductPrice").mockResolvedValue(null);

            await gameController.getGame(req, res);

            // Assert 404 response when no game or price is found
            expect(res.statusCode).toBe(404);
            expect(res._getJSONData()).toEqual({
                success: false,
                message: "No game found",
            });
        });

        test("returns 200 and game with price if found", async () => {
            // Simulate request for existing game
            const req: MockRequest = createMockRequest({ params: { id: "7" } });
            const res: MockResponse = createMockResponse();

            // Mock game and price data
            const mockGame: Game = {
                id: 7,
                title: "Mock Game",
                description: "desc",
                url: "",
                creator: "dev",
                cover: "",
                price: 0,
                images: null,
            };
            const mockPrice: PriceResponse = {
                productId: 7,
                price: 24.99,
                currency: null,
                validUntil: null,
            };

            // Mock service methods to return data
            vi.spyOn(GameService.prototype, "getGame").mockResolvedValue({ ...mockGame }); // clone so price update does not leak
            vi.spyOn(ProductPriceService.prototype, "getProductPrice").mockResolvedValue(mockPrice);

            await gameController.getGame(req, res);

            expect(res.statusCode).toBe(200);
            expect(res._getJSONData()).toEqual({
                success: true,
                data: {
                    ...mockGame,
                    price: mockPrice.price,
                },
            });
        });

        test("returns 500 on service exception", async () => {
            // Simulate request that triggers a service error
            const req: MockRequest = createMockRequest({ params: { id: "8" } });
            const res: MockResponse = createMockResponse();

            // Mock service to throw error
            vi.spyOn(GameService.prototype, "getGame").mockRejectedValue(new Error("fail"));

            await gameController.getGame(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({
                success: false,
                message: "Internal server error",
            });
        });
    });

    describe("getGames", () => {
        test("returns 404 if no games in list", async () => {
            // Simulate request when no games exist
            const req: MockRequest = createMockRequest({});
            const res: MockResponse = createMockResponse();

            // Mock services to return empty arrays
            vi.spyOn(GameService.prototype, "getGames").mockResolvedValue([]);
            vi.spyOn(ProductPriceService.prototype, "getProductPrices").mockResolvedValue([]);

            await gameController.getGames(req, res);

            expect(res.statusCode).toBe(404);
            expect(res._getJSONData()).toEqual({
                success: false,
                message: "No games found",
            });
        });

        test("returns 200 with games and mapped prices", async () => {
            // Simulate request for games with prices
            const req: MockRequest = createMockRequest({});
            const res: MockResponse = createMockResponse();

            // Mock game and price lists
            const gameList: Game[] = [
                { id: 2, title: "Game 1", cover: "", price: 0 },
                { id: 3, title: "Game 2", cover: "", price: 0 },
            ] as Game[];
            const priceList: PriceResponse[] = [
                {
                    productId: 2,
                    price: 5.99,
                    currency: null,
                    validUntil: null,
                },
                {
                    productId: 3,
                    price: 7.83,
                    currency: null,
                    validUntil: null,
                },
            ];

            // Mock service methods to return data
            vi.spyOn(GameService.prototype, "getGames").mockResolvedValue([
                { ...gameList[0] }, { ...gameList[1] },
            ]);

            vi.spyOn(ProductPriceService.prototype, "getProductPrices").mockResolvedValue(priceList);

            await gameController.getGames(req, res);

            expect(res.statusCode).toBe(200);

            expect(res._getJSONData()).toEqual({
                success: true,
                data: [
                    { ...gameList[0], price: priceList[0].price },
                    { ...gameList[1], price: priceList[1].price },
                ],
            });
        });

        test("games returned even if some prices missing (preserve originals)", async () => {
            // Simulate request where some games have no price
            const req: MockRequest = createMockRequest({});
            const res: MockResponse = createMockResponse();

            // Mock games and only one price
            const gameList: Game[] = [
                { id: 2, title: "Game 1", cover: "", price: 1 },
                { id: 5, title: "Game 2", cover: "", price: 66 },
            ] as Game[];
            const priceList: PriceResponse[] = [{
                productId: 5,
                price: 33.33,
                currency: null,
                validUntil: null,
            }];

            // Mock service methods
            vi.spyOn(GameService.prototype, "getGames").mockResolvedValue([
                { ...gameList[0] }, { ...gameList[1] },
            ]);
            vi.spyOn(ProductPriceService.prototype, "getProductPrices").mockResolvedValue(priceList);

            await gameController.getGames(req, res);

            expect(res.statusCode).toBe(200);

            // Game 2 gets price from API, Game 1 keeps old (1)
            expect(res._getJSONData()).toEqual({
                success: true,
                data: [
                    { ...gameList[0], price: 1 },
                    { ...gameList[1], price: 33.33 },
                ],
            });
        });

        test("returns 500 on service throws", async () => {
            // Simulate request that triggers a service error
            const req: MockRequest = createMockRequest({});
            const res: MockResponse = createMockResponse();

            // Mock service to throw error
            vi.spyOn(GameService.prototype, "getGames").mockRejectedValue(new Error("fail"));

            await gameController.getGames(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({
                success: false,
                message: "Internal server error",
            });
        });
    });
});
