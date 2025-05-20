import { CartResponse } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { LoadCartItemsService } from "@web/services/LoadCartItemsService";

const styles: string = css`
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

    .navbar {
        background-color: var(--primary) !important;

        a {
            color: var(--accent);
            text-decoration: none;
            transition-duration: 0.2s;
        }

        .navbar-brand {
            color: var(--background);
        }

        .navbar-brand:hover {
            color: var(--accent);
        }

        input {
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
            border-top-left-radius: 25px;
            border-bottom-left-radius: 25px;
        }

        .search-button {
            margin-left: 0;
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
            border-top-right-radius: 25px;
            border-bottom-right-radius: 25px;

            display: flex;
            justify-content: center;
            align-items: center;
            padding: 8px 16px;
            border: 1px solid var(--accent);
            transition-duration: 0.2s;
        }

        .search-button:hover {
            background-color: var(--accent);
            color: var(--background);
        }

        .nav-item {
            display: flex;
            justify-content: center;
            flex-direction: column;
        }

        .nav-link {
            display: flex;
            justify-content: left;
            align-items: center;
            gap: 8px;

            color: var(--accent);

            &.active {
                color: var(--background) !important;
            }

            &:hover {
                color: var(--background) !important;
            }

            &:focus {
                color: var(--background) !important;
            }

            > i {
                font-size: 24px;
            }
        }

        .navbar-toggler {
            color: var(--accent) !important;
            border: none;
        }

        .profile-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid var(--accent);
        }
    }
`;

export class NavigationComponent extends HTMLElement {
    /**
     * @remarks
     * The constructor of the NavigationComponent.
     */
    public async connectedCallback(): Promise<void> {
        this.attachShadow({ mode: "open" });

        this.render();

        await this.loadCartItems();

        window.addEventListener("cart-updated", async () => {
            await this.loadCartItems();
        });
    }

    /**
     * @remarks
     * Renders the component.
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const elements: HTMLElement[] = [];

        const pageTitle: string = this.currentPage();

        const stylesDiv: HTMLElement = html`
            <style>
                ${styles}
            </style>
        `;

        interface User {
            firstName: string;
            lastName: string;
            userId: number;
        }

        const sessionStorageUser: User | null = JSON.parse(sessionStorage.getItem("user") ?? "null") as User | null;
        console.log(sessionStorageUser);

        // Create the logged in div
        const loggedInDiv: HTMLElement[] = htmlArray`
            <li class="nav-item">
                <a class="nav-link${["cart", "cart.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="cart.html">
                    <i class="bi bi-minecart"></i>
                    <span id="amount-items" class="badge bg-primary ms-1" style="display: none;"></span>
                    <span class="d-lg-none">Shopping Cart</span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link${["profile", "profile.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="profile.html">
                    <img class="profile-avatar my-auto" src="/assets/img/defaultUserImage.png" alt="Profile Image">
                    <span>${sessionStorageUser?.firstName}</span>
                </a>
            </li>
        `;

        // If the user is not logged in, show the login and register buttons
        const loggedOutDiv: HTMLElement[] = htmlArray`
            <li class="nav-item">
                <a class="nav-link${["login", "login.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="login.html">Log in</a>
            </li>
            <li class="nav-item">
                <a class="nav-link${["register", "register.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="register.html">Register</a>
            </li>
            <li class="nav-item">
                <a class="nav-link d-lg-none p-0 me-2" href="login.html">
                <img class="profile-avatar" src="/assets/img/defaultUserImage.png" alt="User Avatar">
                </a>
            </li>
        `;

        const isLoggedIn: boolean = Boolean(sessionStorage.getItem("user"));

        const activeDiv: HTMLElement[] = isLoggedIn ? loggedInDiv : loggedOutDiv;

        // Create the navbar
        const navbar: HTMLElement = html`
            <nav class="navbar navbar-expand-lg collapsed">
                <div class="container">
                    <a class="navbar-brand" href="/">
                        <img src="/assets/img/logo.png" alt="LucaStars Logo" width="19" height="24">
                        LucaStars Games
                    </a>
                        <div class="d-flex align-items-center">
                            <a class="nav-link d-lg-none p-0 me-2" href="${isLoggedIn ? "profile.html" : "login.html"}">
                            <img class="profile-avatar" src="/assets/img/defaultUserImage.png" alt="User Avatar">
                            </a>
                            <button class="navbar-toggler" type="button">
                            <i class="bi bi-list"></i>
                            </button>
                        </div>
                    <div class="collapse navbar-collapse mt-3 mt-lg-0" id="nav">
                        <form class="d-flex" role="search">
                            <input class="form-control" type="search" placeholder="Search" aria-label="Search">
                            <a class="search-button" href="/search">
                                <i class="bi bi-search"></i>
                            </a>
                        </form>
                        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <a class="nav-link${["", "index", "index.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="index.html">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link${["products", "products.html"].includes(pageTitle) ? " active\" aria-current=\"page" : ""}" href="products.html">Products</a>
                            </li>
                            <li class="nav-item"></li>
                                <button class="nav-link btn btn-link" id="logout-button" type="button">Log out</button>
                            </li>
                            ${activeDiv.map(element => element.outerHTML).join("")}
                        </ul>
                    </div>
                </div>
            </nav>`;

        // Load Bootstrap CSS and JS
        const bootstrap: HTMLElement[] = htmlArray`
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet"
integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js" integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
`;

        // Add elements to the array
        elements.push(stylesDiv);
        elements.push(...bootstrap);
        elements.push(navbar);

        // Create the shadow DOM
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);

        // Add the event listeners
        this.registerEventListeners();
    }

    /**
 * @remarks
 * Toggles the navbar on mobile.
*/
    private toggleNavbar(): void {
        const navbar: HTMLElement | null = this.shadowRoot!.querySelector(".navbar-collapse");
        const navbarContainer: HTMLElement | null = this.shadowRoot!.querySelector(".navbar");

        if (navbar && navbarContainer) {
            navbar.classList.toggle("collapse");
            navbarContainer.classList.toggle("collapsed");
        }
    }

    /**
     * @remarks
     * Registers the event listeners.
     */
    private registerEventListeners(): void {
        const toggleButton: HTMLElement | null = this.shadowRoot!.querySelector(".navbar-toggler");

        if (toggleButton) {
            toggleButton.addEventListener("click", () => this.toggleNavbar());
        }
        const logoutButton: HTMLElement | null = this.shadowRoot!.querySelector("#logout-button");

        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                sessionStorage.clear();
                document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                window.location.href = "login.html";
            });
        }
    }

    /**
     * @returns {string}
     * @remarks
     * Returns the current page title.
     */
    private currentPage(): string {
        const path: string = window.location.pathname;
        const page: string = path.split("/").pop() || "";

        return page;
    }

    private async loadCartItems(): Promise<void> {
        try {
            const cart: LoadCartItemsService = new LoadCartItemsService();
            const response: CartResponse = await cart.loadItemsCart();

            const { totalItems }: CartResponse = response;

            const shadowRoot: ShadowRoot | null = this.shadowRoot;
            if (!shadowRoot) {
                throw new Error("Shadow root not found.");
            }

            this.updateCartSummary(totalItems);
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
    private updateCartSummary(totalItems: number): void {
        const shadowRoot: ShadowRoot | null = this.shadowRoot;
        if (!shadowRoot) {
            throw new Error("Shadow root not found.");
        }

        const amountItemsElement: HTMLElement | null = shadowRoot.querySelector("#amount-items");

        if (!amountItemsElement) {
            return;
        }

        if (totalItems > 0) {
            amountItemsElement.textContent = `${totalItems}`;
            amountItemsElement.style.display = "inline-block"; // <- Make it visible
        }

        else {
            amountItemsElement.style.display = "none";
        }
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
