import { describe, expect, test, vi, beforeEach } from "vitest";
import type { Mock } from "vitest";
import { RegisterService } from "@web/services/RegisterService";

// Mock fetch globaal zodat netwerkverzoeken gesimuleerd kunnen worden
globalThis.fetch = vi.fn();

const service: RegisterService = new RegisterService();

/**
 * Test suite voor de RegisterService.
 * Deze suite test het registeren van een gebruiker via de registerUser methode.
 */
describe("RegisterService", () => {
    /**
     * Zorgt ervoor dat alle mocks worden gereset voor elke test.
     */
    beforeEach(() => {
        vi.clearAllMocks();
    });

    /**
     * Test of registerUser een succesvolle registratie correct afhandelt.
     * Verwacht een succesresultaat als de fetch-respons `ok` is.
     */
    test("should return success on successful registration", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: true,
        });

        const result: { success: boolean; message: string } = await service.registerUser(
            "test@example.com",
            "Jan",
            "Jansen",
            "Test123!",
            "2000-01-01"
        );

        expect(fetch).toHaveBeenCalledWith(
            expect.stringContaining("register"),
            expect.objectContaining({
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            })
        );

        expect(result).toEqual({
            success: true,
            message: "User registered successfully.",
        });
    });

    /**
     * Test of registerUser een foutmelding geeft wanneer de server een foutstatus retourneert.
     * Verwacht een `success: false` resultaat met een passende boodschap.
     */
    test("should return failure when response is not ok", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: false,
        });

        const result: { success: boolean; message: string } = await service.registerUser(
            "fail@example.com",
            "Piet",
            "Peters",
            "Wachtwoord123",
            "1990-05-05"
        );

        expect(result).toEqual({
            success: false,
            message: "Registration failed. Please try again.",
        });
    });

    /**
     * Test of registerUser een netwerkfout correct afhandelt.
     * Simuleert een fetch die faalt en controleert op een foutmelding.
     */
    test("should return failure when fetch throws an error", async () => {
        (fetch as Mock).mockRejectedValue(new Error("Network error"));

        const result: { success: boolean; message: string } = await service.registerUser(
            "error@example.com",
            "Anna",
            "Anders",
            "SecurePass1!",
            "1985-03-03"
        );

        expect(result).toEqual({
            success: false,
            message: "An error occurred. Please try again later.",
        });
    });
});
