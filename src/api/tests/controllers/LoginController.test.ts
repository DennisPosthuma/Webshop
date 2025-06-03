import { beforeEach, describe, expect, test, vi } from "vitest";
import type { MockInstance } from "vitest";
import type { Request, Response } from "express";

import {
    createMockRequest,
    createMockResponse,
    MockRequest,
    MockResponse
} from "../__helpers__/express.helpers";

import { LoginController } from "@api/controllers/LoginController";
import { LoginService } from "@api/services/LoginService";

/**
 * Voer voor elke test een reset uit van alle mocks.
 */
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

/**
 * Test suite voor de LoginController.
 * Deze suite controleert de logica van loginUser methode.
 */
describe("LoginController", () => {
    let loginController: LoginController;

    /**
     * Maak een nieuwe instantie van de controller aan vóór elke test.
     */
    beforeEach(() => {
        loginController = new LoginController();
    });

    /**
     * Tests voor de loginUser methode.
     */
    describe("loginUser", () => {
        let loginController: LoginController;

        /**
     * Maak een nieuwe instantie van de controller aan vóór elke test.
     */
        beforeEach(() => {
            loginController = new LoginController();
        });

        /**
         * Test of een 400-status wordt geretourneerd als verplichte velden ontbreken.
         */
        test("returns 400 if email or password missing", async () => {
            const req: MockRequest = createMockRequest({
                body: { email: "", password: "" },
            });
            const res: MockResponse = createMockResponse();

            await loginController.loginUser(req, res);

            expect(res.statusCode).toBe(400);
            const json: { message: string } = res._getJSONData() as { message: string };
            expect(json).toEqual({ message: "Email and password are required." });
        });

        /**
         * Test of de login service wordt aangeroepen als alle velden aanwezig zijn.
         */
        test("calls login service when email and password present", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    password: "secret",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "loginUser")
                .mockImplementation(async (_req, _res) => {});

            await loginController.loginUser(req, res);

            expect(loginSpy).toHaveBeenCalledWith(req, res);

            if (typeof loginSpy.mockRestore === "function") {
                loginSpy.mockRestore();
            }
            loginSpy.mockRestore();
        });

        /**
         * Test of een 401-status wordt geretourneerd als het wachtwoord incorrect is.
         */
        test("returns 401 if incorrect password", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    password: "wrongpassword",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "loginUser")
                .mockImplementation(async (_req, _res) => {
                    res.status(401).json({ message: "Incorrect password" }); // Ensure the response is valid JSON
                });

            await loginController.loginUser(req, res);

            // Check the status code and message in JSON format
            expect(res.statusCode).toBe(401);
            const json: { message: string } = res._getJSONData() as { message: string };
            expect(json).toEqual({ message: "Incorrect password" });

            loginSpy.mockRestore();
        });

        /**
         * Test of een 404-status wordt geretourneerd als de gebruiker niet bestaat.
         */
        test("returns 404 if user not found", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "nonexistent@example.com",
                    password: "secret",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "loginUser")
                .mockImplementation(async (_req, _res) => {
                    res.status(404).json({ message: "User not found" }); // Ensure the response is valid JSON
                });

            await loginController.loginUser(req, res);

            // Check the status code and message in JSON format
            expect(res.statusCode).toBe(401);
            const json: { message: string } = res._getJSONData() as { message: string };
            expect(json).toEqual({ message: "User not found" });

            loginSpy.mockRestore();
        });

        /**
         * Test of een 500-status wordt gegeven bij een exception in de login service.
         */
        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    password: "secret",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "loginUser")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await loginController.loginUser(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            loginSpy.mockRestore();
        });
    });
});
