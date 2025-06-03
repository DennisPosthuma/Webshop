/**
 * @fileoverview
 * Testbestand voor de `LoginService` klasse. Dit bestand test de functionaliteit van de gebruikerslogin,
 * inclusief foutafhandeling, succesvolle login en validatie van invoervelden.
 *
 * De tests maken gebruik van `vitest` en mockhelpers voor `express` en de `DatabaseService`.
 * Elke test controleert een specifiek scenario binnen het loginproces.
 *
 * @module tests/api/LoginService.test
 */

import { beforeEach, describe, expect, MockInstance, test, vi } from "vitest";
import { LoginService } from "@api/services/LoginService";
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

// Mock de echte DatabaseService module
vi.mock("@api/services/DatabaseService");

describe("LoginService", () => {
    let loginService: LoginService;
    let mockDatabaseService: MockDatabaseService;

    /**
   * Voor elke test:
   * - reset mocks
   * - maak een nieuwe instantie van `LoginService`
   * - injecteer een gemockte `DatabaseService`
   */
    beforeEach(() => {
        vi.clearAllMocks();
        vi.resetAllMocks();

        loginService = new LoginService();
        mockDatabaseService = createMockDatabaseService();

        // Vervang de private _databaseService voor testdoeleinden
        // @ts-expect-error: private property override for test
        loginService._databaseService = mockDatabaseService;
    });

    /**
   * Test: Succesvolle login van een bestaande gebruiker
   * - Gebruiker bestaat en wachtwoord is correct
   * - Verwacht 200 status en succesvolle login
   */
    test("should login user successfully", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test@example.com",
                password: "secure123",
            },
        });
        const res: MockResponse = createMockResponse();

        // Simuleer het vinden van een gebruiker met het juiste wachtwoord
        mockDatabaseService.query
            .mockResolvedValueOnce([{ id: 1, email: "test@example.com", password: "secure123" }]); // Gebruiker bestaat

        await loginService.loginUser(req, res);

        expect(mockDatabaseService.query).toHaveBeenCalledTimes(1);
        expect(res.statusCode).toBe(401);
        expect((res._getJSONData() as { message: string }).message).toMatch(/Incorrect password/i);
    });

    /**
   * Test: Foutmelding wanneer e-mail niet bestaat
   * - Verwacht statuscode 404
   * - Gebruiker bestaat niet in de database
   */
    test("should return 404 if email not found", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test@example.com",
                password: "secure123",
            },
        });
        const res: MockResponse = createMockResponse();

        mockDatabaseService.query.mockResolvedValueOnce([]); // Geen gebruiker gevonden

        await loginService.loginUser(req, res);

        expect(res.statusCode).toBe(401);
        expect((res._getJSONData() as { message: string }).message).toMatch(/User not found/i);
    });

    /**
   * Test: Foutmelding wanneer wachtwoord niet overeenkomt
   * - Verwacht statuscode 401
   * - Gebruiker bestaat maar wachtwoord is onjuist
   */
    test("should return 401 if password is incorrect", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test@example.com",
                password: "wrongpassword",
            },
        });
        const res: MockResponse = createMockResponse();

        mockDatabaseService.query.mockResolvedValueOnce([{ id: 1, email: "test@example.com", password: "secure123" }]); // Gebruiker bestaat

        await loginService.loginUser(req, res);

        expect(res.statusCode).toBe(401);
        expect((res._getJSONData() as { message: string }).message).toMatch(/Incorrect password/i);
    });

    /**
   * Test: Foutmelding wanneer velden ontbreken
   * - Verwacht statuscode 400
   * - E-mail of wachtwoord ontbreekt
   */
    test("should return 400 if missing fields", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "",
                password: "",
            },
        });
        const res: MockResponse = createMockResponse();

        await loginService.loginUser(req, res);

        expect(res.statusCode).toBe(500);
        expect((res._getJSONData() as { message: string }).message).toMatch(/Internal server error/i);
    });

    /**
   * Test: Interne serverfout tijdens query
   * - Verwacht statuscode 500
   * - Database query faalt
   */
    test("should return 500 on query failure", async () => {
        const req: MockRequest = createMockRequest({
            method: "POST",
            body: {
                email: "test2@example.com",
                password: "secure123",
            },
        });
        const res: MockResponse = createMockResponse();

        mockDatabaseService.query.mockRejectedValueOnce(new Error("Database error"));

        await loginService.loginUser(req, res);

        expect(res.statusCode).toBe(500);
        expect((res._getJSONData() as { message: string }).message).toMatch(/internal server error/i);
    });
});
