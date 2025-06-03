import { css, html, htmlArray } from "@web/helpers/webComponents";

const styles: string = css`
    :host {
        display: block;
        width: 100%;
        height: 100%;
        background-color: var(--background-color);
        color: var(--text-color);
        font-family: var(--font-family);
        font-size: var(--font-size);
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }
    .navbar {
        background-color: var(--navbar-background-color);
        padding: 1rem;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .navbar a {
        color: var(--navbar-link-color);
        text-decoration: none;
        margin-right: 1rem;
    }
    .navbar a:hover {
        color: var(--navbar-link-hover-color);
        text-decoration: underline;
    }
`;

export class AdminNavigationComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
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

        const navbar: HTMLElement = html`
            <nav class="navbar p-3">
                <div class="container-fluid">
                    <p class="fs-4 my-auto">Admin Panel</p>
                    <div class="d-flex">
                        <a class="my-auto">Admin Index</a>
                        <a class="my-auto">Users</a>
                        <a class="my-auto">Orders</a>
                    </div>
                </div>
            </nav>`;

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        elements.push(stylesDiv);
        elements.push(navbar);
        elements.push(...bootstrap);

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);
    }
}

window.customElements.define("admin-navigation", AdminNavigationComponent);
