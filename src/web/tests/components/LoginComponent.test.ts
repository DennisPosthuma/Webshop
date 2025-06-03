/**
 * @fileoverview
 * Testbestand voor het `LoginComponent` webcomponent.
 * Deze test valideert of het loginformulier correct de gebruikersinvoer doorstuurt
 * naar de `LoginService.loginUser` methode.
 */

import userEvent, { UserEvent } from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import type { MockInstance } from "vitest";

import { deepQuerySelector } from "../__helpers__/web.helpers";

import { LoginComponent } from "@web/components/LoginComponent";
import { LoginService } from "@web/services/LoginService";

beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("LoginComponent", () => {
    test("should call loginUser with correct email and password", async () => {
        // Mock loginUser method to resolve successfully
        const loginUserMock: MockInstance<(
            email: string,
            password: string
        ) => Promise<{ userId: string; isVerified: number; firstName: string; lastName: string } | null>> = vi
            .spyOn(LoginService.prototype, "loginUser")
            .mockResolvedValue({
                userId: "123",
                isVerified: 1,
                firstName: "Jan",
                lastName: "Jansen",
            });

        const component: LoginComponent = new LoginComponent();
        document.body.append(component);

        const user: UserEvent = userEvent.setup();

        const emailInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"email\"]") as HTMLInputElement;
        const passwordInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"password\"]") as HTMLInputElement;
        const submitButton: HTMLButtonElement = deepQuerySelector(document, "button[type=\"submit\"]") as HTMLButtonElement;

        await user.type(emailInput, "test@example.com");
        await user.type(passwordInput, "Test1234!");
        await user.click(submitButton);

        expect(loginUserMock).toHaveBeenCalledWith("test@example.com", "Test1234!");
    });
});
