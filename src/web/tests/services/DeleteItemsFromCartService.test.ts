import { describe, expect, test, vi, beforeEach } from "vitest";
import type { Mock, MockInstance } from "vitest";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";

globalThis.fetch = vi.fn();

const service: DeleteItemsFromCartService = new DeleteItemsFromCartService();

describe("DeleteItemsFromCartService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        sessionStorage.setItem("user", JSON.stringify({ userId: 123, firstName: "Test", lastName: "Gebruiker" }));
    });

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

    test("should throw error on failed deletion", async () => {
        const consoleErrorSpy: MockInstance<(...args: Parameters<typeof console.error>) => ReturnType<typeof console.error>> = vi.spyOn(console, "error").mockImplementation(() => {});
        (fetch as Mock).mockResolvedValue({ ok: false, status: 500 });

        await service.deleteItem(42);

        expect(consoleErrorSpy).toHaveBeenCalledWith(
            "Error removing item from cart:",
            expect.any(Error)
        );
    });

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
