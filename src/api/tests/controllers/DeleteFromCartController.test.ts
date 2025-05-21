import { beforeEach, describe, expect, test, vi } from "vitest";
import type { MockInstance } from "vitest";

import {
    createMockRequest,
    createMockResponse,
    MockRequest,
    MockResponse
} from "../__helpers__/express.helpers";

import { DeletefromCartController } from "@api/controllers/DeleteFromCartController";
import { DeletefromcartService } from "@api/services/DelefromcartService";

/**
 * Voer voor elke test een reset uit van alle mocks.
 */
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

/**
 * Test suite voor de DeletefromCartController.
 * Deze suite controleert de logica van registerUser en verifyUser methodes.
 */
describe("DeletefromCartController", () => {
    let deletefromCartController: DeletefromCartController;

    /**
     * Maak een nieuwe instantie van de controller aan vóór elke test.
     */
    beforeEach(() => {
        deletefromCartController = new DeletefromCartController();
    });

    /**
     * Tests voor de deletefromcart methode.
     */
    describe("deletefromcart", () => {
        /**
         * Test of een 400-status wordt geretourneerd als verplichte velden ontbreken.
         */
        test("returns 400 if gameId or userId is missing or not a number", async () => {
            const req: MockRequest = createMockRequest({
                body: { gameId: "not-a-number", userId: null },
            });
            const res: MockResponse = createMockResponse();

            await deletefromCartController.deletefromcart(req, res);

            expect(res.statusCode).toBe(400);
            expect(res._getJSONData()).toEqual({
                message: "gameid and userid are required and must be valid numbers.",
            });
        });

        /**
         * Test of de removeFromCart service wordt aangeroepen als alle velden aanwezig zijn.
         */
        test("calls removeFromCart service when fields are present", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    gameId: 1,
                    userId: 42,
                },
            });
            const res: MockResponse = createMockResponse();

            const removeFromCartSpy: MockInstance<(gameId: number, userId: number) => Promise<boolean>> = vi
                .spyOn(DeletefromcartService.prototype, "removeFromCart")
                .mockImplementation((_gameId, _userId) => Promise.resolve(true));

            await deletefromCartController.deletefromcart(req, res);

            expect(removeFromCartSpy).toHaveBeenCalledWith(1, 42);
            expect(res.statusCode).toBe(200);
            expect(res._getJSONData()).toEqual({
                message: "Item successfully removed from cart.",
            });

            removeFromCartSpy.mockRestore();
        });

        /**
         * Test of een foutafhandeling plaatsvindt en 500 wordt teruggegeven bij een exception.
         */
        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    gameId: 1,
                    userId: 42,
                },
            });
            const res: MockResponse = createMockResponse();

            const registerSpy: MockInstance<(gameId: number, userId: number) => Promise<boolean>> = vi
                .spyOn(DeletefromcartService.prototype, "removeFromCart")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await deletefromCartController.deletefromcart(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            registerSpy.mockRestore();
        });

        test("returns 404 if item not found in cart", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    gameId: 1,
                    userId: 42,
                },
            });
            const res: MockResponse = createMockResponse();

            const removeFromCartSpy: MockInstance<(gameId: number, userId: number) => Promise<boolean>> = vi
                .spyOn(DeletefromcartService.prototype, "removeFromCart")
                .mockImplementation(() => Promise.resolve(false));

            await deletefromCartController.deletefromcart(req, res);

            expect(res.statusCode).toBe(404);
            expect(res._getJSONData()).toEqual({ message: "Item not found in cart." });

            removeFromCartSpy.mockRestore();
        });
    });
});
