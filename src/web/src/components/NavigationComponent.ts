import { css, html, htmlArray } from "@web/helpers/webComponents";

const styles: string = css`
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

    .navbar {
        background-color: var(--primary);
        height: 8vh;

        > .container {
            flex: 1;
        }

        a {
            color: var(--accent);
            text-decoration: none;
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
    }

`;

export class NavigationComponent extends HTMLElement {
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
            <nav class="navbar d-flex flex-column">
                <div class="container d-flex justify-content-between">
                    <a class="navbar-brand" href="/">
                        <img src="/assets/img/logo.png" alt="LucaStars Logo" width="19" height="24">
                        LucaStars Games
                    </a>
                    <form class="d-flex" role="search">
                        <input class="form-control" type="search" placeholder="Search" aria-label="Search">
                        <a class="search-button" href="/search">
                            <i class="bi bi-search"></i>
                        </a>
                    </form>
                </div>
            </nav>
        `;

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

window.customElements.define("webshop-navigation", NavigationComponent);
