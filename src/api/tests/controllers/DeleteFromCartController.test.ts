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
 * This runs before each test.
 * It resets all mocks to make sure tests don't interfere with each other.
 */
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

/**
 * Test suite for the DeletefromCartController.
 * It checks that the deletefromcart method works as it should.
 */
describe("DeletefromCartController", () => {
    let deletefromCartController: DeletefromCartController;

    /**
     * A new controller instance is created before each test.
     */
    beforeEach(() => {
        deletefromCartController = new DeletefromCartController();
    });

    /**
     * Group of tests for the deletefromcart method.
     */
    describe("deletefromcart", () => {
        /**
         * Test that checks if a 400 error is returned when gameId or userId is missing or not a number.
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
         * Test that checks if the service method removeFromCart is called when valid gameId and userId are provided.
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
         * Test that checks if a 500 error is returned when the removeFromCart service throws an exception.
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

        /**
         * Test that checks if a 404 error is returned when the item is not found in the cart.
         */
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
