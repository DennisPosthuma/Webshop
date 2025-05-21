// tests/api/DeletefromcartService.test.ts

import { beforeEach, describe, expect, Mock, test, vi } from "vitest";
import { DeletefromcartService } from "@api/services/DelefromcartService";
import {
    createMockDatabaseService,
    MockDatabaseService
} from "../__helpers__/databaseService.helpers";

describe("DeletefromcartService", () => {
    let deleteFromCartService: DeletefromcartService;
    let mockDatabaseService: MockDatabaseService;
    let releaseMock: Mock<typeof mockDatabaseService.poolConnection.release>;

    beforeEach(() => {
        deleteFromCartService = new DeletefromcartService();
        mockDatabaseService = createMockDatabaseService();

        // Casten naar unknown om private member te kunnen mocken
        vi.spyOn(
            deleteFromCartService as unknown as { _databaseService: MockDatabaseService },
            "_databaseService",
            "get"
        ).mockReturnValue(mockDatabaseService);

        releaseMock = vi.fn();
        (mockDatabaseService.poolConnection.release as unknown) = releaseMock;
    });

    test("verwijdert item succesvol uit winkelwagen", async () => {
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

    test("retourneert false als item niet in winkelwagen gevonden wordt", async () => {
        // Arrange
        mockDatabaseService.query.mockResolvedValueOnce({ affectedRows: 0 });

        // Act
        const result: boolean = await deleteFromCartService.removeFromCart(1, 42);

        // Assert
        expect(result).toBe(false);
        expect(mockDatabaseService.query).toHaveBeenCalled();
        expect(releaseMock).toHaveBeenCalled();
    });

    test("retourneert false bij een databasefout", async () => {
    // Arrange
        mockDatabaseService.query.mockRejectedValueOnce(new Error("Database error"));

        // Act
        const result: boolean = await deleteFromCartService.removeFromCart(1, 42);

        // Assert
        expect(result).toBe(false);
        expect(releaseMock).toHaveBeenCalled();
    });
});
