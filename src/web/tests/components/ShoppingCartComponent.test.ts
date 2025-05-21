import { describe, test, expect, vi, beforeEach } from "vitest";
import { ShoppingCartComponent } from "@web/components/ShoppingCartComponent";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";

describe("ShoppingCartComponent - deleteitemsfromcart", () => {
    let component: ShoppingCartComponent;
    let deleteItemMock: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        component = new ShoppingCartComponent();
        document.body.appendChild(component);
        component.connectedCallback();

        deleteItemMock = vi.spyOn(DeleteItemsFromCartService.prototype, "deleteItem") as unknown as ReturnType<typeof vi.spyOn>;
        deleteItemMock.mockResolvedValue(undefined);

        vi.spyOn(component as unknown as { loadCartItems: () => Promise<void> }, "loadCartItems").mockResolvedValue(undefined);
    });

    test("should call deleteItem, remove item from DOM and reload cart on trash-button click", async () => {
        const itemDiv: HTMLDivElement = document.createElement("div");
        itemDiv.classList.add("content-box");
        itemDiv.setAttribute("data-game-id", "42");
        itemDiv.innerHTML = "<button class=\"trash-button\">Remove</button>";

        component.shadowRoot!.appendChild(itemDiv);

        // Bind event listener zoals component dat normaal doet
        (component as unknown as { deleteitemsfromcart: (itemDiv: HTMLDivElement, id: number) => void }).deleteitemsfromcart(itemDiv, 42);

        const trashButton: HTMLButtonElement = itemDiv.querySelector(".trash-button") as HTMLButtonElement;

        // Simuleer click en wacht asynchroon
        const clickPromise: Promise<void> = new Promise<void>(resolve => {
            trashButton.addEventListener("click", () => {
                resolve();
            }, { once: true });
        });

        trashButton.click();

        // Wacht tot de click-handler af is
        await clickPromise;

        // Omdat je async code in click-handler hebt, wacht je nog event loop af
        vi.runAllTicks();

        expect(deleteItemMock).toHaveBeenCalledWith(42);

        expect(component.shadowRoot!.contains(itemDiv)).toBe(false);

        expect((component as unknown as { loadCartItems: { mock: { calls: unknown[] } } }).loadCartItems).toHaveBeenCalled();
    });
});
