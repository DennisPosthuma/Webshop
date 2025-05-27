// tests/api/DeletefromcartService.test.ts

import { beforeEach, describe, expect, Mock, test, vi } from "vitest";
import { DeletefromcartService } from "@api/services/DelefromcartService";
import {
    createMockDatabaseService,
    MockDatabaseService
} from "../__helpers__/databaseService.helpers";

/**
 * Test suite for the DeletefromcartService.
 *
 * This suite checks if the removeFromCart method behaves correctly in different situations.
 * These situations are success, not found, and database error.
 */
describe("DeletefromcartService", () => {
    let deleteFromCartService: DeletefromcartService;
    let mockDatabaseService: MockDatabaseService;
    let releaseMock: Mock<typeof mockDatabaseService.poolConnection.release>;

    /**
     * Set up a fresh instance of the service and mock database before each test. It also mocks the internal _databaseService.
     */
    beforeEach(() => {
        deleteFromCartService = new DeletefromcartService();
        mockDatabaseService = createMockDatabaseService();

        // Override private _databaseService with the mock.
        vi.spyOn(
            deleteFromCartService as unknown as { _databaseService: MockDatabaseService },
            "_databaseService",
            "get"
        ).mockReturnValue(mockDatabaseService);

        releaseMock = vi.fn();
        (mockDatabaseService.poolConnection.release as unknown) = releaseMock;
    });

    /**
     * Test that checks if the item is successfully deleted from the cart.
     */
    test("Item successfully deleted from the cart.", async () => {
        // Arrange
        mockDatabaseService.query.mockResolvedValueOnce({ affectedRows: 1 });

        // Act
        const result: boolean = await deleteFromCartService.removeFromCart(1, 42);

        // Assert
        expect(result).toBe(true);
        expect(mockDatabaseService.query).toHaveBeenCalledWith(
            expect.anything(),
            "DELETE FROM cart WHERE userId = ? AND gameId = ?",
            42,
            1
        );
        expect(releaseMock).toHaveBeenCalled();
    });

    /**
     * Test that returns false if no item is found in the cart.
     */
    test("returns false if item was not found in the cart.", async () => {
        // Arrange
        mockDatabaseService.query.mockResolvedValueOnce({ affectedRows: 0 });

        // Act
        const result: boolean = await deleteFromCartService.removeFromCart(1, 42);

        // Assert
        expect(result).toBe(false);
        expect(mockDatabaseService.query).toHaveBeenCalled();
        expect(releaseMock).toHaveBeenCalled();
    });

    /**
     * Test that returns false if there is a database error.
     */
    test("returns false when there is a database error.", async () => {
    // Arrange
        mockDatabaseService.query.mockRejectedValueOnce(new Error("Database error"));

        // Act
        const result: boolean = await deleteFromCartService.removeFromCart(1, 42);

        // Assert
        expect(result).toBe(false);
        expect(releaseMock).toHaveBeenCalled();
    });
});
