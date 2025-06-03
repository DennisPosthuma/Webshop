import { css, html, htmlArray } from "@web/helpers/webComponents";
import "./MarkdownComponent";
import { Game, GameListResponse, GamePreview, GameResponse } from "@shared/types";
import { GameService } from "@web/services/GameService";

const styles: string = css`
    :host {
        display: block;
    }

    .hero {
        height: 80vh;

        > .hero-game {
            display: flex;

            > img {
                max-width: 50vw;
                max-height: 50vh;
                margin: 20px -20px;
                z-index: 3;
            }

            > .hero-game-info {
                background-color: var(--secondary);
                padding: 20px 40px;
                height: 60vh;
                max-width: 30vw;
                display: flex;
                flex-direction: column;
            }
            
            /* Make markdown-viewer flex and scroll */
            > .hero-game-info markdown-viewer {
                flex: 1;
                overflow-y: auto;
                min-height: 0; /* Important for Firefox */
            }
        }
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
    }

    /* width */
    ::-webkit-scrollbar {
        width: 10px;
    }

    /* Track */
    ::-webkit-scrollbar-track {
        box-shadow: inset 0 0 1px gray; 
        border-radius: 5px;
    }
    
    /* Handle */
    ::-webkit-scrollbar-thumb {
        background: var(--accent); 
        border-radius: 5px;
    }

    /* Handle on hover */
    ::-webkit-scrollbar-thumb:hover {
        background: var(--accent); 
    }
`;

/**
 * This component demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class IndexComponent extends HTMLElement {
    private _gameService: GameService = new GameService();
    private _game: Game | null = null;
    private _gameList: GamePreview[] | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        void this.getState();
    }

    private async getState(): Promise<void> {
        const gameId: number = 158; // For simplicity, we're just getting the game with this ID as the featured game.
        const response: GameResponse = await this._gameService.getGame(gameId);
        const responseList: GameListResponse = await this._gameService.getGameList();

        this._game = response.data;
        this._gameList = responseList.data;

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

        const featuredGame: HTMLElement = this.getFeaturedGame();
        const gameList: HTMLElement[] = this.getGameList();

        const hero: HTMLElement = html`
            <div class="container pt-3">
                <div class="d-flex hero justify-content-between align-items-center">
                    <i class="bi bi-chevron-left"></i>
                    ${featuredGame}
                    <i class="bi bi-chevron-right"></i>
                </div>
                <hr>
                <div>
                    <div class="d-flex justify-content-between align-items-center">
                        <h2>More Games</h2>
                        <a class="btn btn-primary" href="/products.html">See all</a>
                    </div>
                    <div class="row">
                        ${gameList}
                    </div>
                </div>
            </div>
        `;

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        elements.push(stylesDiv);
        elements.push(hero);
        elements.push(...bootstrap);

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);
    }

    private getFeaturedGame(): HTMLElement {
        if (!this._game) {
            return html`<p>Game not found</p>`;
        }

        return html`
            <div class="hero-game d-flex">
                <img src="${this._game.cover}" alt="Game Image" class="img-fluid">
                <div class="hero-game-info">
                    <h2>${this._game.title}</h2>
                    <hr>
                    <p class="small fst-italic">Created by: ${this._game.creator}</p>
                    <markdown-viewer>
${this._game.description}
                    </markdown-viewer>
                    <div class="d-flex justify-content-between pt-3">
                        <p class="fs-4">&euro;${this._game.price}</p>
                        <a class="btn btn-primary my-auto" href="/detailPage.html?id=${this._game.id}">Read more</a>
                    </div>
                </div>
            </div>
        `;
    }

    private getGameList(): HTMLElement[] {
        const gameDiv: HTMLElement[] = [];
        const usedIds: number[] = [];
        const gameCount: number = 4;

        for (let i: number = 0; i < gameCount; i++) {
            const number: number = Math.floor(Math.random() * this._gameList!.length);

            if (!usedIds.includes(number)) {
                usedIds.push(number);
                const game: GamePreview = this._gameList![number];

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
            }
            else {
                i--;
            }
        }

        return gameDiv;
    }
}

window.customElements.define("webshop-index", IndexComponent);
