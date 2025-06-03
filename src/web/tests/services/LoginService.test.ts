import { describe, expect, test, vi, beforeEach } from "vitest";
import type { Mock } from "vitest";
import { LoginResult, LoginService } from "@web/services/LoginService";

// Mock fetch globally to simulate network requests
globalThis.fetch = vi.fn();

const service: LoginService = new LoginService();

describe("LoginService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        sessionStorage.clear();
    });

    test("should return success message and store user on successful login", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: true,
            json: () => ({
                message: "User logged in successfully.",
                user: {
                    userId: "123",
                    isVerified: 1,
                    firstName: "Jan",
                    lastName: "Jansen",
                },
            }),
        });

        const result: LoginResult = await service.loginUser("test@example.com", "Test123!");

        expect(fetch).toHaveBeenCalledWith(
            expect.stringContaining("login"),
            expect.objectContaining({
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    email: "test@example.com",
                    password: "Test123!",
                }),
            })
        );

        expect(result).toEqual({
            success: true,
            message: "User logged in successfully.",
        });

        expect(sessionStorage.getItem("user")).toEqual(
            JSON.stringify({
                userId: "123",
                isVerified: 1,
                firstName: "Jan",
                lastName: "Jansen",
            })
        );
    });

    test("should return invalid credentials message on 401", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: false,
            status: 401,
            json: () => ({
                message: "Invalid email or password",
            }),
        });

        const result: LoginResult = await service.loginUser("fail@example.com", "wrongpassword");

        expect(result).toEqual({
            success: false,
            message: "Invalid email or password.",
        });
    });

    test("should return not verified message on 403", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: false,
            status: 403,
            json: () => ({
                message: "Your account is not yet verified",
            }),
        });

        const result: LoginResult = await service.loginUser("notverified@example.com", "Password1!");

        expect(result).toEqual({
            success: false,
            message: "Your account is not verified. Please check your inbox for the verification email.",
        });
    });

    test("should return general failure message on other failures", async () => {
        (fetch as Mock).mockResolvedValue({
            ok: false,
            status: 500,
            json: () => ({
                message: "Something went wrong.",
            }),
        });

        const result: LoginResult = await service.loginUser("error@example.com", "Password1!");

        expect(result).toEqual({
            success: false,
            message: "Something went wrong.",
        });
    });

    test("should return network error message on fetch error", async () => {
        (fetch as Mock).mockRejectedValue(new Error("Network error"));

        const result: LoginResult = await service.loginUser("error@example.com", "Password1!");

        expect(result).toEqual({
            success: false,
            message: "A network error occurred. Please try again later.",
        });
    });
});
