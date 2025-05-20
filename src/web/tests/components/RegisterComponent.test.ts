/**
 * @fileoverview
 * Testbestand voor het `RegisterComponent` webcomponent.
 * Deze test valideert of het registratieformulier correct de gebruikersinvoer doorstuurt
 * naar de `RegisterService.registerUser` methode, en of het feedback popup-bericht
 * wordt getoond na een succesvolle registratie.
 *
 * Gebruikt:
 * - `@testing-library/user-event` voor gebruikersinteracties simuleren.
 * - `vitest` voor mocking en assertions.
 * - `deepQuerySelector` helper om nested shadow DOM elementen te selecteren.
 */

import userEvent, { UserEvent } from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import type { MockInstance } from "vitest";

import { deepQuerySelector } from "../__helpers__/web.helpers";

import { RegisterComponent } from "@web/components/RegisterComponent";
import { RegisterService } from "@web/services/RegisterService";

// Reset alle mocks voor elke test
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});

describe("RegisterComponent", () => {
    /**
     * Test of de `registerUser` methode wordt aangeroepen met correcte waarden
     * uit het formulier wanneer de gebruiker het formulier invult en verstuurt.
     */
    test("should call registerUser with correct values", async () => {
        // Arrange: spy op de registerUser-methode en geef een gesimuleerd succesvol antwoord
        const registerUserMock: MockInstance<(
            email: string,
            firstName: string,
            lastName: string,
            password: string,
            dob: string
        ) => Promise<{ success: boolean; message: string }>> = vi
            .spyOn(RegisterService.prototype, "registerUser")
            .mockResolvedValue({ success: true, message: "ok" });

        const component: RegisterComponent = new RegisterComponent();
        document.body.append(component);

        const user: UserEvent = userEvent.setup();

        // Zoek inputvelden binnen het component
        const emailInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"email\"]") as HTMLInputElement;
        const passwordInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"password\"]") as HTMLInputElement;
        const firstNameInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"firstName\"]") as HTMLInputElement;
        const lastNameInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"lastName\"]") as HTMLInputElement;
        const dobInput: HTMLInputElement = deepQuerySelector(document, "input[name=\"dob\"]") as HTMLInputElement;
        const termsCheckbox: HTMLInputElement = deepQuerySelector(document, "input[type=\"checkbox\"]") as HTMLInputElement;
        const submitButton: HTMLButtonElement = deepQuerySelector(document, "button[type=\"submit\"]") as HTMLButtonElement;

        // Act: vul het formulier in als gebruiker
        await user.type(emailInput, "test@example.com");
        await user.type(firstNameInput, "Jan");
        await user.type(lastNameInput, "Jansen");
        await user.type(passwordInput, "Test1234!");
        await user.type(dobInput, "2000-01-01");
        await user.click(termsCheckbox);
        await user.click(submitButton);

        // Assert: controleer of registerUser correct is aangeroepen
        expect(registerUserMock).toHaveBeenCalledWith(
            "test@example.com",
            "Jan",
            "Jansen",
            "Test1234!",
            "2000-01-01"
        );

        // Controleer of feedback popup wordt weergegeven in shadow DOM
        const popup: HTMLElement | null = (component.shadowRoot && component.shadowRoot.querySelector("#popup")) || null;
        expect(popup).toBeTruthy();
        expect(popup?.textContent).toMatch(/check your email|thank you for registering|verify/i);
    });
});
