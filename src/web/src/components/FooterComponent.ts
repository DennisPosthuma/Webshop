import { css, html, htmlArray } from "@web/helpers/webComponents";

const styles: string = css`
    :host {
        margin: none;
    }

    footer {
        color: var(--accent);
        background-color: var(--primary) !important;

        padding: 20px;

        h3 {
            color: var(--background);
        }

        a {
            color: var(--accent);
            text-decoration: none;

            &:hover {
                color: var(--background);
            }
        }
    }
`;

export class FooterComponent extends HTMLElement {
    /**
     * @remarks
     * The constructor of the NavigationComponent.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    /**
     * @remarks
     * Renders the component.
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        // Create empty array to hold the elements
        const elements: HTMLElement[] = [];

        // Load styles
        const stylesDiv: HTMLElement = html`
            <style>
                ${styles}
            </style>
        `;

        // Create the navbar
        const footer: HTMLElement = html`
        <footer class="container-fluid">
            <div class="container">
                <div class="row">
                    <div class="col-12 col-md-6">
                        <h3>LucaStars Games</h3>
                        <hr>
                        <p>&copy; 2025</p>
                    </div>
                    <div class="col-12 col-md-6">
                        <ul>
                            <li>
                                <a href="tos.html">Terms of Service</a>
                            </li>
                            <li>
                                <a href="privacypolocy.html">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="contact.html">Contact Us</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>`;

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
        elements.push(footer);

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
    }
}

window.customElements.define("webshop-footer", FooterComponent);
