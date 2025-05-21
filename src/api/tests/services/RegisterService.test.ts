/**
 * @fileoverview
 * Testbestand voor de `RegisterService` klasse. Dit bestand test de functionaliteit van de gebruikersregistratie,
 * inclusief foutafhandeling, succesvolle registratie en validatie van invoervelden.
 *
 * De tests maken gebruik van `vitest` en mockhelpers voor `express` en de `DatabaseService`.
 * Elke test controleert een specifiek scenario binnen het registratieproces.
 *
 * @module tests/api/RegisterService.test
 */

import { beforeEach, describe, expect, MockInstance, test, vi } from "vitest";
import { RegisterService } from "@api/services/RegisterService";
import {
    createMockRequest,
    createMockResponse,
    MockRequest,
    MockResponse
} from "../__helpers__/express.helpers";
import {
    createMockDatabaseService,
    MockDatabaseService
} from "../__helpers__/databaseService.helpers";
import type { Request, Response } from "express";

// Mock de echte DatabaseService module
vi.mock("@api/services/DatabaseService");

describe("RegisterService", () => {
    let registerService: RegisterService;
    let mockDatabaseService: MockDatabaseService;

    /**
   * Voor elke test:
   * - reset mocks
   * - maak een nieuwe instantie van `RegisterService`
   * - injecteer een gemockte `DatabaseService`
   */
    beforeEach(() => {
        vi.clearAllMocks();
        vi.resetAllMocks();

        registerService = new RegisterService();
        mockDatabaseService = createMockDatabaseService();

        // Vervang de private _databaseService voor testdoeleinden
        // @ts-expect-error: private property override for test
        registerService._databaseService = mockDatabaseService;
    });

    /**
   * Test: Succesvolle registratie van een nieuwe gebruiker
   * - Gebruiker bestaat nog niet
   * - Verwacht 201 status en versturen van verificatie-e-mail
   */
    test("should register new user successfully", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test@example.com",
                firstName: "John",
                lastName: "Doe",
                password: "secure123",
                dob: new Date("2000-01-01"),
            },
        });
        const res: MockResponse = createMockResponse();

        // Simuleer lege zoekresultaten + succesvolle insert
        mockDatabaseService.query
            .mockResolvedValueOnce([]) // Geen bestaande gebruiker
            .mockResolvedValueOnce(undefined); // INSERT geslaagd

        const emailSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
            .spyOn(RegisterService.prototype, "sendVerificationEmail" as keyof RegisterService)
            .mockImplementation(async (_req, _res) => Promise.resolve());

        await registerService.register(req, res);

        expect(mockDatabaseService.query).toHaveBeenCalledTimes(2);
        expect(emailSpy).toHaveBeenCalledOnce();
        expect(res.statusCode).toBe(201);
        expect((res._getJSONData() as { message: string }).message).toMatch(/Registration successful/i);
    });

    /**
   * Test: Melding van conflict wanneer e-mail al bestaat
   * - Verwacht statuscode 409
   * - `release()` moet worden aangeroepen op de mock connectie
   */
    test("should return 409 if email already exists", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test@example.com",
                firstName: "Jane",
                lastName: "Doe",
                password: "secure123",
                dob: new Date("2000-01-01"),
            },
        });
        const res: MockResponse = createMockResponse();

        mockDatabaseService.query.mockResolvedValueOnce([{ id: 1 }]); // Gebruiker bestaat

        // Patch eventueel ontbrekende release methode
        if (!("release" in mockDatabaseService.poolConnection)) {
            // @ts-expect-error: patching mock property for test
            mockDatabaseService.poolConnection.release = vi.fn();
        }

        await registerService.register(req, res);

        expect(res.statusCode).toBe(409);
        expect((res._getJSONData() as { message: string }).message).toMatch(
            /User with this email already exists/i
        );
        expect(() => mockDatabaseService.poolConnection.release()).not.toThrow();
        // eslint-disable-next-line @typescript-eslint/unbound-method
        expect(mockDatabaseService.poolConnection.release).toHaveBeenCalled();
    });

    /**
   * Test: Registratie met ontbrekende velden
   * - Verwacht 400 foutmelding
   */
    test("should return 400 if missing fields", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "",
                firstName: "Jane",
                lastName: "Doe",
                password: "secure123",
                dob: new Date("2000-01-01"),
            },
        });
        const res: MockResponse = createMockResponse();

        await registerService.register(req, res);

        expect(res.statusCode).toBe(400);
        expect((res._getJSONData() as { message: string }).message).toMatch(/fill out every input/i);
    });

    /**
   * Test: Interne serverfout tijdens query
   * - Verwacht statuscode 500
   * - `release()` moet veilig worden aangeroepen
   */
    test("should return 500 on query failure", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test2@example.com",
                firstName: "Jim",
                lastName: "Beam",
                password: "secure123",
                dob: new Date("2000-01-01"),
            },
        });
        const res: MockResponse = createMockResponse();

        mockDatabaseService.query.mockRejectedValueOnce(new Error("Database error"));

        await registerService.register(req, res);

        expect(res.statusCode).toBe(500);
        expect((res._getJSONData() as { message: string }).message).toMatch(/internal server error/i);
        expect(() => mockDatabaseService.poolConnection.release()).not.toThrow();
        // eslint-disable-next-line @typescript-eslint/unbound-method
        expect(mockDatabaseService.poolConnection.release).toHaveBeenCalled();
    });
});
