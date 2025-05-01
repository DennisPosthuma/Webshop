import { css, html, htmlArray } from "@web/helpers/webComponents";
import { AddItemsToCartService } from "../services/AddItemsToCartService";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";
import { LoadCartItemsService, CartItem } from "@web/services/LoadCartItemsService";
import { LoadRelatedGamesService, RelatedGames } from "@web/services/RelatedGamesService";

const styles: string = css`
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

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

    .container-fluid {
    width: 100%;
    padding-left: 0;
    padding-right: 0;
    overflow-x: hidden;
    }


    .minecart-icon-title {
    font-size: 3rem; /* Big icon in the title */
    color: var(--text);
    }

    .minecart-icon {
        font-size: 2.5rem;
        color: var(--text);
    }

    .cart-title-wrapper {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0;
    }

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
        background-color: #1a0e5a; /* darker shade for hover */
    }

    .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    }

    .content-box {
    display: flex;
    flex-direction: row; /* Ensure title and price are side by side */
    justify-content: space-between; /* Space between image, title, and price */
    align-items: flex-start; /* Align title and price at the top */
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
    flex-direction: row; /* Align title and price horizontally */
    justify-content: space-between; /* Ensure space between title and price */
    align-items: flex-start; /* Align items to the top */
    color: var(--background);
    margin-left: 10px;
    flex-grow: 1; /* Allow text content to grow and take up available space */
    position: relative;
}

.title {
    margin: 0;
    font-size: 1.2rem;
    font-weight: bold;
    flex-grow: 1; /* Allow title to take up space and not overlap with price */
    word-wrap: break-word; /* Allow the title to wrap if needed */
}

.price {
    margin: 0;
    font-size: 1.2rem;
    color: var(--background);
    white-space: nowrap; /* Prevent price from breaking into multiple lines */
    flex-shrink: 0; /* Prevent price from shrinking */
}

.trash-button {
    all: unset;
    cursor: pointer;
    font-size: 2rem;
    color: var(--background);
    position: absolute;
    bottom: 0.1rem; /* Position trash can at the bottom */
    right: 0; /* Align trash can to the bottom-right */
    margin-right: 0.5rem;
}

.trash-fill-icon {
    font-size: 2.5rem;
    color: var(--background);
}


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
        background-color: var(--secondary) 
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
 * This component demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class ShoppingCartComponent extends HTMLElement {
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

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const elements: HTMLElement[] = [];

        const stylesDiv: HTMLElement = this.callOnStyleDiv();

        const element: HTMLDivElement = this.mainShoppingCartHTML();

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        elements.push(...bootstrap);
        elements.push(element);
        elements.push(stylesDiv);

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(...elements);
    }

    private async loadCartItems(): Promise<void> {
        try {
            const cart: LoadCartItemsService = new LoadCartItemsService();
            const data: CartItem[] = await cart.loadItemsCart();

            // Ensure shadowRoot is not null before querying it
            const shadowRoot: ShadowRoot | null = this.shadowRoot;
            if (!shadowRoot) {
                throw new Error("Shadow root not found.");
            }

            const container: HTMLElement | null = shadowRoot.querySelector(".container");
            const amountItemsElement: HTMLElement | null = shadowRoot.querySelector("#amount-items");
            const totalPriceElement: HTMLElement | null = shadowRoot.querySelector("#total-price");

            if (!container || !amountItemsElement || !totalPriceElement) {
                throw new Error("Required elements not found.");
            }

            container.innerHTML = "";

            data.forEach(item => {
                const itemDiv: HTMLDivElement = this.createAddedCartItemDivs(item);
                container.appendChild(itemDiv);
            });
        }
        catch (error) {
            console.error("Error loading cart items:", error);
        }
    }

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

    private additemstocart(element: HTMLElement, gameId: number): void {
        const additemtocartElement: HTMLElement | null = element.querySelector(".add-button");
        if (additemtocartElement) {
            additemtocartElement.addEventListener("click", async () => {
                const cart: AddItemsToCartService = new AddItemsToCartService();
                await cart.addItem(gameId);
                await this.loadCartItems();
            });
        }
    }

    private deleteitemsfromcart(itemDiv: HTMLElement, gameId: number): void {
        const deleteButton: HTMLElement | null = itemDiv.querySelector(".trash-button");
        if (deleteButton) {
            deleteButton.addEventListener("click", async () => {
                const cart: DeleteItemsFromCartService = new DeleteItemsFromCartService();
                await cart.deleteItem(gameId);
                itemDiv.remove();
            });
        }
    }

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
                        <div class="container">
                            <!-- JS appends content-boxes here -->
                        </div>
                    </div>
                    <div class="col-lg-3 col-12 d-flex justify-content-center mt-3 mt-lg-0">
                        <div class="order-summary w-100">
                            <h3 id="amount-items">Amount of Items: </h3>
                            <h3 id="total-price">Total Price: €0.00</h3>
                            <button class="order-button">Continue to order</button>
                        </div>
                    </div>
                    <div class="col-lg-3 col-12 d-flex justify-content-center mt-3 mt-lg-0">
                        <div class="related-container">
                            <div class="related-title">
                                <h1>Related Games</h1>
                            </div>
                            <div class="d-flex flex-row flex-lg-column justify-content-center align-items-center flex-wrap gap-2">
                                <!-- JS dynamically inserts related games here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return mainhtml;
    }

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

    private renderRelatedGames(games: RelatedGames[]): void {
        if (!this.shadowRoot) return;

        const container: Element | null = this.shadowRoot.querySelector(".related-container .d-flex");
        if (!container) return;

        container.innerHTML = ""; // Clear existing

        games.forEach(game => {
            const gameDiv: HTMLDivElement = document.createElement("div");
            gameDiv.className = "related-content";
            gameDiv.innerHTML = `
                <img src="${game.url}" alt="image" class="related-image">
                <div class="price-and-button">
                    <h3 class="price-related">€${game.price}</h3>
                    <button class="add-button" data-game-id="${game.gameId}">
                        <i class="bi bi-minecart minecart-icon"></i>
                    </button>
                </div>
            `;
            container.appendChild(gameDiv);

            const button: Element | null = gameDiv.querySelector(".add-button");
            if (button) {
                this.additemstocart(gameDiv, game.gameId);
            }
        });
    }

    private callOnStyleDiv(): HTMLElement {
        return html`
            <style>
                ${styles}
            </style>
        `;
    }
}

window.customElements.define("webshop-shoppingcart", ShoppingCartComponent);
