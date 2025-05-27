import { describe, expect, test, vi, beforeEach } from "vitest";
import type { Mock, MockInstance } from "vitest";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";

// Mock the global fetch API for testing.
globalThis.fetch = vi.fn();

// Create an instance of the service to test.
const service: DeleteItemsFromCartService = new DeleteItemsFromCartService();

/**
 * Test suite for the DeleteItemsFromCartService.
 *
 * This suite tests whether items can be deleted from the cart using the fetch API and how the service handles errors.
 */
describe("DeleteItemsFromCartService", () => {
    /**
     * Runs before each test.
     * Clears all mocks and sets a fake user in sessionStorage.
     */
    beforeEach(() => {
        vi.clearAllMocks();
        sessionStorage.setItem("user", JSON.stringify({ userId: 123, firstName: "Test", lastName: "Gebruiker" }));
    });

    /**
     * Test that verifies successful deletion of an item from the cart.
     * It checks that fetch is called with the correct URL and request body.
     */
    test("should successfully delete item from cart", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: true,
        });

        await service.deleteItem(42);

        expect(fetch).toHaveBeenCalledWith(
            "http://localhost:3001/deletefromcart",
            expect.objectContaining({
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    gameId: 42,
                    userId: 123,
                }),
            })
        );
    });

    /**
     * Test that verifies an error is logged if the server responds with a failure status.
     */
    test("should throw error on failed deletion", async () => {
        const consoleErrorSpy: MockInstance<(...args: Parameters<typeof console.error>) => ReturnType<typeof console.error>> = vi.spyOn(console, "error").mockImplementation(() => {});
        (fetch as Mock).mockResolvedValue({ ok: false, status: 500 });

        await service.deleteItem(42);

        expect(consoleErrorSpy).toHaveBeenCalledWith(
            "Error removing item from cart:",
            expect.any(Error)
        );
    });

    /**
     * Test that verifies proper handling if fetch throws an exception like a network error.
     */
    test("should handle fetch throwing an error", async () => {
        const consoleErrorSpy: MockInstance<(...args: Parameters<typeof console.error>) => ReturnType<typeof console.error>> = vi.spyOn(console, "error").mockImplementation(() => {});

        (fetch as Mock).mockRejectedValue(new Error("Network error"));

        await service.deleteItem(42);

        expect(consoleErrorSpy).toHaveBeenCalledWith(
            "Error removing item from cart:",
            expect.any(Error)
        );
    });
});
