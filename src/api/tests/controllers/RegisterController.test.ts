import { beforeEach, describe, expect, test, vi } from "vitest";
import type { MockInstance } from "vitest";
import type { Request, Response } from "express";

import {
    createMockRequest,
    createMockResponse,
    MockRequest,
    MockResponse
} from "../__helpers__/express.helpers";

import { RegisterController } from "@api/controllers/RegisterController";
import { RegisterService } from "@api/services/RegisterService";

/**
 * Voer voor elke test een reset uit van alle mocks.
 */
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

/**
 * Test suite voor de RegisterController.
 * Deze suite controleert de logica van registerUser en verifyUser methodes.
 */
describe("RegisterController", () => {
    let registerController: RegisterController;

    /**
     * Maak een nieuwe instantie van de controller aan vóór elke test.
     */
    beforeEach(() => {
        registerController = new RegisterController();
    });

    /**
     * Tests voor de registerUser methode.
     */
    describe("registerUser", () => {
        /**
         * Test of een 400-status wordt geretourneerd als verplichte velden ontbreken.
         */
        test("returns 400 if fields missing", async () => {
            const req: MockRequest = createMockRequest({
                body: { email: "", firstName: "", lastName: "", password: "", dob: "" },
            });
            const res: MockResponse = createMockResponse();

            await registerController.registerUser(req, res);

            expect(res.statusCode).toBe(400);
            const json: { message: string } = res._getJSONData() as { message: string };
            expect(json).toEqual({ message: "All fields are required." });
        });

        /**
         * Test of de register service wordt aangeroepen als alle velden aanwezig zijn.
         */
        test("calls register service when fields present", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    firstName: "Jan",
                    lastName: "Jansen",
                    password: "secret",
                    dob: "2000-01-01",
                },
            });
            const res: MockResponse = createMockResponse();

            const registerSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(RegisterService.prototype, "register")
                .mockImplementation(async (_req, _res) => {});

            await registerController.registerUser(req, res);

            expect(registerSpy).toHaveBeenCalledWith(req, res);

            if (typeof registerSpy.mockRestore === "function") {
                registerSpy.mockRestore();
            }
        });

        /**
         * Test of een foutafhandeling plaatsvindt en 500 wordt teruggegeven bij een exception.
         */
        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    firstName: "Jan",
                    lastName: "Jansen",
                    password: "secret",
                    dob: "2000-01-01",
                },
            });
            const res: MockResponse = createMockResponse();

            const registerSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(RegisterService.prototype, "register")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await registerController.registerUser(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            registerSpy.mockRestore();
        });
    });

    /**
     * Tests voor de verifyUser methode.
     */
    describe("verifyUser", () => {
        /**
         * Test of een 400-status wordt gegeven als het e-mailadres ontbreekt in de query.
         */
        test("returns 400 if email query missing", async () => {
            const req: MockRequest = createMockRequest({ query: {} });
            const res: MockResponse = createMockResponse();

            await registerController.verifyUser(req, res);

            expect(res.statusCode).toBe(400);
            expect(res._getJSONData()).toEqual({ message: "E-mailadres is vereist." });
        });

        /**
         * Test of de verifyEmail service wordt aangeroepen als er een e-mailadres aanwezig is.
         */
        test("calls verifyEmail service when email query present", async () => {
            const req: MockRequest = createMockRequest({ query: { email: "test@example.com" } });
            const res: MockResponse = createMockResponse();

            const verifySpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(RegisterService.prototype, "verifyEmail")
                .mockResolvedValue();

            await registerController.verifyUser(req, res);

            expect(verifySpy).toHaveBeenCalledWith(req, res);

            verifySpy.mockRestore();
        });

        /**
         * Test of een 500-status wordt gegeven bij een exception in de verifyEmail service.
         */
        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({ query: { email: "test@example.com" } });
            const res: MockResponse = createMockResponse();

            const verifySpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(RegisterService.prototype, "verifyEmail")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await registerController.verifyUser(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            verifySpy.mockRestore();
        });
    });
});
