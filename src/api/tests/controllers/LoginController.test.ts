import { beforeEach, describe, expect, test, vi, type MockInstance } from "vitest";
import type { Request, Response } from "express";

import {
    createMockRequest,
    createMockResponse,
    type MockRequest,
    type MockResponse
} from "../__helpers__/express.helpers";

import { LoginController } from "@api/controllers/LoginController";
import { LoginService } from "@api/services/LoginService";

beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("LoginController", () => {
    let loginController: LoginController;

    beforeEach(() => {
        loginController = new LoginController();
    });

    describe("loginUser", () => {
        test("returns 400 if fields missing", async () => {
            const req: MockRequest = createMockRequest({
                body: { email: "", password: "" },
            });
            const res: MockResponse = createMockResponse();

            await loginController.loginUser(req, res);

            expect(res.statusCode).toBe(400);
            const json = res._getJSONData() as { message: string } as MockResponse;
            expect(json).toEqual({ message: "Email and password are required." });
        });

        test("calls login service when fields present", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    password: "secret",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "login")
                .mockImplementation(async () => {});

            await loginController.loginUser(req, res);

            expect(loginSpy).toHaveBeenCalledWith(req, res);
            loginSpy.mockRestore();
        });

        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({
                body: {
                    email: "test@example.com",
                    password: "secret",
                },
            });
            const res: MockResponse = createMockResponse();

            const loginSpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "login")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await loginController.loginUser(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            loginSpy.mockRestore();
        });
    });

    describe("verifyUser", () => {
        test("returns 400 if email query missing", async () => {
            const req: MockRequest = createMockRequest({ query: {} });
            const res: MockResponse = createMockResponse();

            await loginController.verifyUser(req, res);

            expect(res.statusCode).toBe(400);
            expect(res._getJSONData()).toEqual({ message: "E-mailadres is vereist." });
        });

        test("calls verifyEmail service when email query present", async () => {
            const req: MockRequest = createMockRequest({ query: { email: "test@example.com" } });
            const res: MockResponse = createMockResponse();

            const verifySpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "verifyEmail")
                .mockResolvedValue(undefined);

            await loginController.verifyUser(req, res);

            expect(verifySpy).toHaveBeenCalledWith(req, res);

            verifySpy.mockRestore();
        });

        test("returns 500 on exception", async () => {
            const req: MockRequest = createMockRequest({ query: { email: "test@example.com" } });
            const res: MockResponse = createMockResponse();

            const verifySpy: MockInstance<(req: Request, res: Response) => Promise<void>> = vi
                .spyOn(LoginService.prototype, "verifyEmail")
                .mockImplementation(() => {
                    throw new Error("Fail");
                });

            await loginController.verifyUser(req, res);

            expect(res.statusCode).toBe(500);
            expect(res._getJSONData()).toEqual({ message: "Internal server error." });

            verifySpy.mockRestore();
        });
    });
});
