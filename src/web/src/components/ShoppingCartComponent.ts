import { css, html, htmlArray } from "@web/helpers/webComponents";
import { AddItemsToCartService } from "../services/AddItemsToCartService";
import { DeleteItemsFromCartService } from "@web/services/DeleteItemsFromCartService";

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
        background-color: var(--secondary);
        padding: 0.5rem 2rem;
        color: var(--text);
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
        margin-left: 11%;
    }

    .order-summary {
        position: fixed;
        top: 20%;
        left: 75%;
        transform: translateX(-50%);
        background-color: var(--secondary);
        padding: 2rem;
        border-radius: 1rem;
        display: flex;
        flex-direction: column;
        align-items: center;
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
        width: 15vw;
        border: none;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1rem;
        transition: background-color 0.3s ease;
    }

    .order-button:hover {
        background-color: #1a0e5a; /* darker shade for hover */
    }

    .container {
    position: absolute;
    top: 20%;
    left: 50%;  /* Center horizontally */
    transform: translateX(-50%); /* Offset by 50% of the container width */
    display: flex;
    flex-direction: column;
    gap: 1rem;
    }

    .content-box {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        height: 7vw;
        width: 40vw;
        padding: 10px;
        border: 1px solid #ccc;
        box-sizing: border-box;
        background-color: var(--primary);
        border-radius: 10px;
        position: relative;
    }


    /* Image styles */
    .image {
        height: auto;
        max-height: 125px;
        max-width:200px;
    }

    /* Text content (title and price) */
    .text-content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        margin-left: 10px;
        color: var(--background)
    }

    /* Title text styles */
    .title {
        margin: 0;
        position: absolute;
        top: 10px;
        left: 220px;
    }


    /* Price text styles */
    .price {
       margin: 0;
       position: absolute;
       top: 10px;
       right: 10px;
    }

    /* Trash icon styles */
    .trash-fill-icon {
        position: absolute;
        bottom: 0px;
        right: 10px;
        font-size: 50px;
        color: var(--background);
    }

    .trash-button {
        all: unset;
        position: absolute;
        bottom: 10px;
        right: 10px;
        cursor: pointer;
    }


    .related-container {
    position: fixed;
    top: 60%;
    left: 75%;
    transform: translate(-50%, -50%);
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
        this.loadCartItems().then(() => {
            console.log("Cart items loaded successfully");
        }).catch(() => {
            console.error("Error loading cart items:");
        });
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const elements: HTMLElement[] = [];

        const stylesDiv: HTMLElement = html`
            <style>
                ${styles}
            </style>
        `;

        const element: HTMLDivElement = document.createElement("div");
        element.innerHTML = `
            <div>
                <div id="result"></div>
                <div class="titleshopping">
                    <div class="cart-title-wrapper">
                        <i class="bi bi-minecart minecart-icon-title"></i>
                        <h1 class="shoppingtitle">Your Shopping Cart</h1>
                    </div>
                </div>
                <div class="order-summary">
                    <h3 id="amount-items">Amount of Items: </h3>
                    <h3 id="total-price">Total Price: €0.00</h3>
                    <button class="order-button">Continue to order</button>
                </div>
                <div class="container">

                </div>
                <div class="related-container">
                    <div class="related-title">
                        <h1>Related Games</h1>
                    </div>
                    <div class="related-content">
                        <img src="./assets/img/image.png" alt="image" class="related-image">
                        <div class="price-and-button">
                            <h3 class="price-related">€19.99</h3>
                            <button class="add-button">
                                <i class="bi bi-minecart minecart-icon"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js" integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        this.additemstocart(element);

        elements.push(...bootstrap);
        elements.push(element);
        elements.push(stylesDiv);

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(...elements);
    }

    private async loadCartItems(): Promise<void> {
        interface CartItem {
            url: string;
            gameId: number;
            price: number;
            title: string;
            creator: string;
        }

        try {
            const response: Response = await fetch("http://localhost:3001/loadcart", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: CartItem[] = await response.json() as CartItem[];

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

            data.forEach((item: CartItem) => {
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

                container.appendChild(itemDiv);
            });
        }
        catch (error) {
            console.error("Error loading cart items:", error);
        }
    }

    private additemstocart(element: HTMLElement): void {
        const additemtocartElement: HTMLElement | null = element.querySelector(".add-button");
        if (additemtocartElement) {
            additemtocartElement.addEventListener("click", async () => {
                const cart: AddItemsToCartService = new AddItemsToCartService();
                await cart.addItem();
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
}

window.customElements.define("webshop-shoppingcart", ShoppingCartComponent);
