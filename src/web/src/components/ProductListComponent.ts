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
        overflow: hidden;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease, box-shadow 0.3s ease;

        .card-image {
            aspect-ratio: 1/1;
            object-fit: cover;
            max-width: 100%;
            max-height: 100%;
            transition: transform 0.5s ease;
        }

        .card-cover {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            width: 100%;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 100%);
            color: white;
            opacity: 0;
            transition: opacity 0.4s ease;
            display: flex;
            flex-direction: column;
            padding: 1.5rem;
        }
        
        .card-title {
            transform: translateY(20px);
            opacity: 0;
            transition: transform 0.5s ease, opacity 0.5s ease;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        
        .card-text {
            transform: translateY(20px);
            opacity: 0;
            transition: transform 0.5s ease 0.05s, opacity 0.5s ease 0.05s;
            font-size: 1.2rem;
            margin-bottom: 1rem;
        }
        
        .read-more-link {
            margin-top: auto;
            align-self: flex-start;
            color: white;
            text-decoration: none;
            padding: 0.5rem 0;
            font-weight: 500;
            border-bottom: 2px solid transparent;
            transition: transform 0.5s ease 0.1s, opacity 0.5s ease 0.1s, border-color 0.3s ease;
            transform: translateY(20px);
            opacity: 0;
            display: flex;
            align-items: center;
            
            i {
                margin-left: 0.5rem;
                transition: transform 0.3s ease;
            }
        }
    }

    .game-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        
        .card-image {
            transform: scale(1.08);
        }
        
        .card-cover {
            opacity: 1;
        }
        
        .card-title, 
        .card-text,
        .read-more-link {
            transform: translateY(0);
            opacity: 1;
        }
        
        .read-more-link {
            border-color: white;
            
            &:hover {
                i {
                    transform: translateX(4px);
                }
            }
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
                        <div class="card-cover">
                            <h5 class="card-title">${game.title}</h5>
                            <p class="card-text">&euro;${game.price}</p>
                            <a href="/detailPage.html?id=${game.id}" class="read-more-link">
                                Discover
                                <i class="bi bi-arrow-right"></i>
                            </a>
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
