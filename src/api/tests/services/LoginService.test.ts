import { describe, expect, test, vi, beforeEach } from "vitest";
import type { Mock } from "vitest";
import { LoginResult, LoginService } from "@web/services/LoginService";

// Mock fetch globally to simulate network requests
globalThis.fetch = vi.fn();

const service: LoginService = new LoginService();

describe("LoginService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("should return user data on successful login", async () => {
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

        // Your loginUser method returns only { success, message }
        expect(result).toEqual({
            success: true,
            message: "User logged in successfully.",
        });

        // Optionally, check if sessionStorage was called with user info
        type User = {
            userId: string;
            isVerified: number;
            firstName: string;
            lastName: string;
        };
        const storedUser: User = JSON.parse(sessionStorage.getItem("user")!) as User;
        expect(storedUser).toEqual({
            userId: "123",
            isVerified: 1,
            firstName: "Jan",
            lastName: "Jansen",
        });
    });

    test("should return appropriate error messages on failed login", async () => {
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

    test("should return error message when fetch throws an error", async () => {
        (fetch as Mock).mockRejectedValue(new Error("Network error"));

        const result: LoginResult = await service.loginUser("error@example.com", "ErrorPass!");

        expect(result).toEqual({
            success: false,
            message: "A network error occurred. Please try again later.",
        });
    });
});
