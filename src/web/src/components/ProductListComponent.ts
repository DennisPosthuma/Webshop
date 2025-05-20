import { GamePreview, GameListResponse } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { GameService } from "@web/services/GameService";

const styles: string = css`
    :host {
        display: block;
    }

    .game-card {
        position: relative;
        aspect-ratio: 1/1;

        .card-image {
            aspect-ratio: 1/1;
            object-fit: cover;
            max-width: 100%;
            max-height: 100%;
        }

        .card-cover {
            position: absolute;
            top: 0;
            left: 0;
            background-color: rgba(0, 0, 0, 0.5);
            color: white;
            height: 100%;
            width: 100%;
            opacity: 0;
            transition-duration: 0.3s;
        }
    }

    .game-card:hover {
        .card-cover {
            opacity: 1.0;
        }
    }`;

export class ProductListComponent extends HTMLElement {
    private _gameService: GameService = new GameService();
    private _games: GamePreview[] = [];

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.getData();
    }

    private async getData(): Promise<void> {
        const responseList: GameListResponse = await this._gameService.getGameList();

        this._games = responseList.data;

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const games: HTMLElement[] = this.getGames();

        const elements: HTMLElement[] = [];

        const stylesDiv: HTMLElement = html`
            <style>
                ${styles}
            </style>
        `;

        const container: HTMLElement = html`
            <div class="container pt-3">
                <div>
                    <h2>All Games</h2>
                    <hr>
                    <div class="row">
                        ${games}
                    </div>
                </div>
            </div>`;

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        elements.push(stylesDiv);
        elements.push(container);
        elements.push(...bootstrap);

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);
    }

    private getGames(): HTMLElement[] {
        const gameDiv: HTMLElement[] = [];

        this._games.forEach((game: GamePreview) => {
            const gameElement: HTMLElement = html`
                <div class="col-6 col-md-3 p-2">
                    <div class="game-card">
                        <img src="${game.cover}" class="card-image" alt="${game.title}">
                        <div class="card-cover p-2 d-flex flex-column">
                            <h5 class="card-title">${game.title}</h5>
                            <p class="card-text">&euro;${game.price}</p>
                            <a href="/detailPage.html?id=${game.id}" class="btn btn-primary mt-auto">Read more</a>
                        </div>
                    </div>
                </div>
            `;

            gameDiv.push(gameElement);
        });

        return gameDiv;
    }
}

window.customElements.define("webshop-products", ProductListComponent);
