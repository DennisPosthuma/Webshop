import { css, html, htmlArray } from "@web/helpers/webComponents";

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

        .nav-link {
            color: var(--accent);

            &.active {
                color: var(--background) !important;
            }

            &:hover {
                color: var(--background) !important;
            }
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
            <nav class="navbar navbar-expand-lg">
                <div class="container">
                    <a class="navbar-brand" href="/">
                        <img src="/assets/img/logo.png" alt="LucaStars Logo" width="19" height="24">
                        LucaStars Games
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" 
                        aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
                        <form class="d-flex" role="search">
                            <input class="form-control" type="search" placeholder="Search" aria-label="Search">
                            <a class="search-button" href="/search">
                                <i class="bi bi-search"></i>
                            </a>
                        </form>
                        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <a class="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Products</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Log in</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Register</a>
                            </li>
                        </ul>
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

window.customElements.define("webshop-navigation", NavigationComponent);
