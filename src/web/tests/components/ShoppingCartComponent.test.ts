import { describe, test, beforeEach, expect, vi } from "vitest";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";
import { ShoppingCartComponent } from "@web/components/ShoppingCartComponent";

describe("ShoppingCartComponent - deleteitemsfromcart", () => {
    let component: ShoppingCartComponent;
    let deleteItemMock: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        // 1. Set fake user in sessionStorage to avoid LoadCartItemsService errors
        sessionStorage.setItem("user", JSON.stringify({ id: 1, name: "Test User" }));

        component = new ShoppingCartComponent();

        // 2. Mock loadCartItems method on the component instance before connectedCallback()
        vi.spyOn(component as unknown as { loadCartItems: () => Promise<void> }, "loadCartItems").mockResolvedValue();

        // 3. Mock loadRelatedGames if called during connectedCallback()
        vi.spyOn(component as unknown as { loadRelatedGames: () => Promise<void> }, "loadRelatedGames").mockResolvedValue();

        document.body.appendChild(component);
        component.connectedCallback();

        // 4. Spy on the deleteItem method of DeleteItemsFromCartService prototype
        deleteItemMock = vi.spyOn(DeleteItemsFromCartService.prototype, "deleteItem") as unknown as ReturnType<typeof vi.spyOn>;
        deleteItemMock.mockResolvedValue(undefined);
    });

    test("should call deleteItem, remove item from DOM and reload cart on trash-button click", async () => {
        const itemDiv: HTMLDivElement = document.createElement("div");
        itemDiv.classList.add("content-box");
        itemDiv.setAttribute("data-game-id", "42");
        itemDiv.innerHTML = "<button class=\"trash-button\">Remove</button>";

        // Append the itemDiv to the shadow root of the component
        component.shadowRoot!.appendChild(itemDiv);

        // Call the deleteitemsfromcart method (assuming it is public or accessible)
        // Using a typed cast to access private/protected if needed
        (component as unknown as { deleteitemsfromcart: (el: HTMLElement, id: number) => void }).deleteitemsfromcart(itemDiv, 42);

        // Grab the trash button
        const trashButton: HTMLButtonElement = itemDiv.querySelector(".trash-button") as HTMLButtonElement;

        // Create a promise that resolves on click event
        const clickPromise: Promise<void> = new Promise<void>(resolve => {
            trashButton.addEventListener("click", () => resolve(), { once: true });
        });

        // Trigger the click on trash button
        trashButton.click();

        // Await the click event
        await clickPromise;

        // Run pending microtasks (async operations triggered by click)
        vi.runAllTicks();

        // Assertions
        expect(deleteItemMock).toHaveBeenCalledWith(42);
        expect(component.shadowRoot!.contains(itemDiv)).toBe(false);
        expect((component as unknown as { loadCartItems: () => Promise<void> }).loadCartItems).toHaveBeenCalled();
    });
});
