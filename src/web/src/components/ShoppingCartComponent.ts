import { CartResponse, RelatedGames, CartItem } from "@shared/types";
import { css, htmlArray, html } from "@web/helpers/webComponents";
import { AddItemsToCartService } from "@web/services/AddItemsToCartService";
import { ChangedRelatedGamesService } from "@web/services/ChangeRelatedGamesService";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";
import { LoadCartItemsService } from "@web/services/LoadCartItemsService";
import { LoadRelatedGamesService } from "@web/services/RelatedGamesService";

const styles: string = css`
    /* General Styles for Host Element */
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

    /* Title Section Styles */
    .shoppingtitle {
        margin-left: 0;
    }

    .titleshopping {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        width: 100%;
        margin-left: 0;
        margin-right: 0;
        background-color: var(--secondary);
        padding: 0.5rem 2rem;
        color: var(--text);
    }

    .minecart-icon-title {
        font-size: 3rem;
        color: var(--text);
    }

    /* Layout Containers */
    .container-fluid {
        width: 100%;
        padding-left: 0;
        padding-right: 0;
        overflow-x: hidden;
    }

    .container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    /* Style of all the divs of all the added items to cart */
    .content-box {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
        width: 100%;
        max-width: 600px;
        padding: 10px;
        border: 1px solid #ccc;
        box-sizing: border-box;
        background-color: var(--primary);
        border-radius: 10px;
        position: relative;
    }

    .image {
        height: auto;
        max-height: 125px;
        max-width: 200px;
        min-width: 100px;
        object-fit: cover;
        flex-shrink: 1;
    }

    .text-content {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
        color: var(--background);
        margin-left: 10px;
        flex-grow: 1;
        position: relative;
    }

    .title {
        margin: 0;
        font-size: 1.2rem;
        font-weight: bold;
        flex-grow: 1;
        word-wrap: break-word;
    }

    .price {
        margin: 0;
        font-size: 1.2rem;
        color: var(--background);
        white-space: nowrap;
        flex-shrink: 0;
    }

    .trash-button {
        all: unset;
        cursor: pointer;
        font-size: 2rem;
        color: var(--background);
        position: absolute;
        bottom: 0.1rem;
        right: 0;
        margin-right: 0.5rem;
    }

    .trash-fill-icon {
        font-size: 2.5rem;
        color: var(--background);
    }

    /* Order Summary Section */
    .order-summary {
        background-color: var(--secondary);
        padding: 2rem;
        border-radius: 1rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        height: auto;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        color: var(--text);
    }

    .order-summary h3 {
        margin: 0.5rem 0;
    }

    .order-button {
        margin-top: 1rem;
        padding: 0.5rem 1.5rem;
        background-color: var(--primary);
        color: var(--background);
        width: max-content;
        border: none;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1rem;
        transition: background-color 0.3s ease;
        white-space: nowrap;
    }

    .order-button:hover {
        background-color: #1a0e5a;
    }

    /* Related Games Section */
    .related-container {
        text-align: center;
    }

    .related-title h1 {
        margin: 0 0 1rem 0;
        font-size: 3rem;
    }

    .related-content {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .related-image {
        width: 155px;
        height: auto;
        margin-bottom: 0rem;
    }

    .price-and-button {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-left: 0;
        background-color: var(--secondary);
    }

    .price-related {
        margin: 0;
        margin-left: 10px;
    }

    .add-button {
        padding: 0.4rem 1rem;
        background-color: var(--primary);
        border: none;
        color: var(--background);
        border-radius: 0.5rem;
        cursor: pointer;
    }

    .minecart-icon {
        font-size: 1.2rem;
        color: var(--background);
    }
`;

/**
 * The component for the shopping cart webpage
 */
export class ShoppingCartComponent extends HTMLElement {
    /**
     * @remarks
     * The constructor of the ShoppingCartComponent.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();

        this.loadCartItems()
            .then(() => {
                console.log("Cart items loaded successfully");
            })
            .catch(() => {
                console.error("Error loading cart items");
            });

        this.loadRelatedGames()
            .then(() => {
                console.log("Related games loaded successfully");
            })
            .catch(() => {
                console.error("Error loading related games");
            });
    }

    /**
     * Renders the component into the shadow DOM
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        // Create empty array to hold the elements
        const elements: HTMLElement[] = [];

        // Calls on the function that loads the styles
        const stylesDiv: HTMLElement = this.callOnStyleDiv();

        // The function that loads the main part of the HTML is called
        const element: HTMLDivElement = this.mainShoppingCartHTML();

        // Load Bootstrap CSS and JS
        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        // Add elements to the array
        elements.push(...bootstrap);
        elements.push(element);
        elements.push(stylesDiv);

        // Create the shadow DOM
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(...elements);
    }

    /**
     * Loads the items currently in the shopping cart
     * Updates the displayed cart items and total summary
     */
    private async loadCartItems(): Promise<void> {
        try {
            const cart: LoadCartItemsService = new LoadCartItemsService();
            const response: CartResponse = await cart.loadItemsCart();

            const { items, totalItems, totalPrice }: CartResponse = response;

            const shadowRoot: ShadowRoot | null = this.shadowRoot;
            if (!shadowRoot) {
                throw new Error("Shadow root not found.");
            }

            const container: HTMLElement | null = shadowRoot.querySelector(".container");
            if (!container) {
                throw new Error("Container not found.");
            }

            container.innerHTML = "";

            items.forEach(item => {
                const itemDiv: HTMLDivElement = this.createAddedCartItemDivs(item);
                container.appendChild(itemDiv);
            });

            this.updateCartSummary(totalItems, totalPrice);
        }
        catch (error) {
            console.error("Error loading cart items:", error);
        }
    }

    /**
     * Updates the cart summary with the number of items and the total price
     *
     * @param totalItems - Total number of items in the cart
     * @param totalPrice - Total price of all items in the cart
     */
    private updateCartSummary(totalItems: number, totalPrice: number): void {
        const shadowRoot: ShadowRoot | null = this.shadowRoot;
        if (!shadowRoot) {
            throw new Error("Shadow root not found.");
        }

        const amountItemsElement: HTMLElement | null = shadowRoot.querySelector("#amount-items");
        const totalPriceElement: HTMLElement | null = shadowRoot.querySelector("#total-price");

        if (!amountItemsElement || !totalPriceElement) {
            throw new Error("Required elements for the cart summary not found.");
        }

        amountItemsElement.textContent = `Amount of Items: ${totalItems}`;
        totalPriceElement.textContent = `Total Price: €${totalPrice.toFixed(2)}`;
    }

    /**
     * Loads related games that can be added to the cart
     */
    private async loadRelatedGames(): Promise<void> {
        try {
            const relatedService: LoadRelatedGamesService = new LoadRelatedGamesService();
            const relatedGames: RelatedGames[] = await relatedService.relatedGames();

            this.renderRelatedGames(relatedGames);
        }

        catch (error) {
            console.error("Error loading related games:", error);
        }
    }

    /**
     * Adds an item to the cart when the add button is clicked
     *
     * @param element - The DOM element containing the button
     * @param gameId - The ID of the game to add to the cart
     */
    private additemstocart(element: HTMLElement, gameId: number): void {
        const additemtocartElement: HTMLElement | null = element.querySelector(".add-button");
        if (additemtocartElement) {
            additemtocartElement.addEventListener("click", async () => {
                const cart: AddItemsToCartService = new AddItemsToCartService();
                await cart.addItem(gameId);

                // Call your ChangedRelatedGamesService to get a new game
                const changedService: ChangedRelatedGamesService = new ChangedRelatedGamesService();

                try {
                    const newGame: RelatedGames = await changedService.changerelatedgames(gameId);
                    this.replaceRelatedGame(element, newGame);
                }
                catch (error) {
                    console.error("Error fetching new related game:", error);
                }

                await this.loadCartItems();
            });
        }
    }

    private replaceRelatedGame(oldElement: HTMLElement, newGame: RelatedGames): void {
        const newElement: HTMLDivElement = this.createGameElement(newGame);
        oldElement.replaceWith(newElement);
        this.additemstocart(newElement, newGame.gameId); // Re-attach event listener
        console.log("New game data:", newGame);
    }

    /**
     * Deletes an item from the cart when the trash button is clicked
     *
     * @param itemDiv - The DOM element containing the item to remove
     * @param gameId - The ID of the game to remove from the cart
     */
    private deleteitemsfromcart(itemDiv: HTMLElement, gameId: number): void {
        const deleteButton: HTMLElement | null = itemDiv.querySelector(".trash-button");
        if (deleteButton) {
            deleteButton.addEventListener("click", async () => {
                try {
                    const cart: DeleteItemsFromCartService = new DeleteItemsFromCartService();
                    await cart.deleteItem(gameId);
                    itemDiv.remove();
                    await this.loadCartItems();
                }

                catch (error) {
                    console.error("Error deleting item from cart:", error);
                }
            });
        }
    }

    /**
     * Renders the recommended games section with a list of related games
     *
     * @param games - An array of related games to display
     */
    private renderRelatedGames(games: RelatedGames[]): void {
        if (!this.shadowRoot) return;

        const container: Element | null = this.shadowRoot.querySelector(".related-container .d-flex");
        if (!container) return;

        container.innerHTML = "";

        games.forEach(game => {
            const gameDiv: HTMLDivElement = this.createGameElement(game);
            container.appendChild(gameDiv);

            const button: Element | null = gameDiv.querySelector(".add-button");
            if (button) {
                this.additemstocart(gameDiv, game.gameId);
            }
        });
    }

    /**
     * Creates and returns the main shopping cart HTML structure
     */
    private mainShoppingCartHTML(): HTMLDivElement {
        const mainhtml: HTMLDivElement = document.createElement("div");
        mainhtml.innerHTML = `
            <div class="container-fluid">
                <div class="row g-0 titleshopping">
                    <div class="col-12 d-flex align-items-center px-lg-1000 cart-title-wrapper">
                        <i class="bi bi-minecart minecart-icon-title"></i>
                        <h1 class="shoppingtitle">Your Shopping Cart</h1>
                    </div>
                </div>
    
                <div class="row mt-4 gx-3 align-items-start">
                    <div class="col-lg-6 col-12 d-flex justify-content-center">
                        <div class="container ml-lg-auto">
                        </div>
                    </div>
                    <div class="d-flex flex-column align-items-center" style="max-width: 400px; margin: 0 auto;">
                        <div class="w-100 d-flex justify-content-center mt-3">
                            <div class="order-summary w-100">
                                <h3 id="amount-items">Amount of Items: </h3>
                                <h3 id="total-price">Total Price: €0.00</h3>
                                <button class="order-button">Continue to Payment</button>
                            </div>
                        </div>

                        <div class="w-100 d-flex justify-content-center mt-3">
                            <div class="related-container">
                                <div class="related-title">
                                    <h1>Related Games</h1>
                                </div>
                                <div class="d-flex flex-row flex-lg-column justify-content-center align-items-center flex-wrap gap-2">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return mainhtml;
    }

    /**
     * Creates and returns the HTML for a single cart item
     *
     * @param item - The cart item data
     */
    private createAddedCartItemDivs(item: CartItem): HTMLDivElement {
        const itemDiv: HTMLDivElement = document.createElement("div");
        itemDiv.classList.add("content-box");
        itemDiv.setAttribute("data-game-id", item.gameId.toString());

        itemDiv.innerHTML = `
            <img src="${item.url}" alt="image" class="image">
            <div class="text-content">
                <h3 class="title">${item.title}</h3>
                <h3 class="price">€${item.price}</h3>
            </div>
            <button class="trash-button" aria-label="Remove item">
                <i class="bi bi-trash-fill trash-fill-icon"></i>
            </button>
            `;

        this.deleteitemsfromcart(itemDiv, item.gameId);

        return itemDiv;
    }

    /**
     * Creates and returns the HTML for a related game
     *
     * @param game - The related game data
     */
    private createGameElement(game: RelatedGames): HTMLDivElement {
        const div: HTMLDivElement = document.createElement("div");
        div.className = "related-content";
        div.innerHTML = `
            <img src="${game.url}" alt="image" class="related-image">
            <div class="price-and-button">
                <h3 class="price-related">€${game.price}</h3>
                <button class="add-button" data-game-id="${game.gameId}">
                    <i class="bi bi-minecart minecart-icon"></i>
                </button>
            </div>
        `;
        return div;
    }

    /**
     * Loads the styles for the component's CSS.
     */
    private callOnStyleDiv(): HTMLElement {
        return html`
            <style>
                ${styles}
            </style>
        `;
    }
}

window.customElements.define("webshop-shoppingcart", ShoppingCartComponent);
