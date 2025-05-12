import { css, html, htmlArray } from "@web/helpers/webComponents";
import "./MarkdownComponent";
import { Game, GameResponse } from "@shared/types";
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

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        void this.getState();
    }

    private async getState(): Promise<void> {
        const gameId: number = 158; // For simplicity, we're just getting the game with ID 1 as featured
        const response: GameResponse = await this._gameService.getGame(gameId);

        this._game = response.data;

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

        const hero: HTMLElement = html`
            <div class="container pt-3">
                <div class="d-flex hero justify-content-between align-items-center">
                    <i class="bi bi-chevron-left"></i>
                    ${featuredGame}
                    <i class="bi bi-chevron-right"></i>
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
                        <a class="btn btn-primary my-auto" href="#">Read more</a>
                    </div>
                </div>
            </div>
        `;
    }
}

window.customElements.define("webshop-index", IndexComponent);
