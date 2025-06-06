import { Game, GamePreview, GameListResponse, DetailResponse, Review } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { GameService } from "@web/services/GameService";
import "./MarkdownComponent";
import { AddItemsToCartService } from "@web/services/AddItemsToCartService";

const styles: string = css`
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

    body {
        font-family: Arial, sans-serif;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
        color: #333;
        line-height: 1.6;
    }

    h1 {
        font-size: 2.5em;
        margin-bottom: 0;
        color: #000;
    }

    h2 {
        font-size: 1.5em;
        margin-top: 0;
        color: #666;
        font-weight: normal;
    }

    .price {
        font-size: 1.8em;
        font-weight: bold;
        margin: 20px 0;
    }

    .location {
        font-style: italic;
        margin-bottom: 30px;
    }

    .game-container {
        width: 100%;
        max-width: 800px;
        margin: 0 auto;
        font-family: Arial, sans-serif;
    }

    .game-header {
        margin-bottom: 20px;
    }

    .game-content {
        display: flex;
        gap: 30px;
        align-items: flex-start;
    }

    .game-image {
        width: 300px;
        flex-shrink: 0;
        border-radius: 5px;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    .game-description {
        flex: 1;
        height: 60vh;

        overflow-y: auto;
    }

    .purchase-info {
        display: flex;
        align-items: center;
        gap: 15px;
        margin: 20px 0;
        border-top: 1px solid #eee;
        padding-top: 15px;
    }

    .price {
        font-size: 1.8em;
        font-weight: bold;
    }

    .location {
        font-style: italic;
        color: #666;
    }

    @media (max-width: 700px) {
        .game-content {
            flex-direction: column;
        }
        .game-image {
            width: 100%;
            max-width: 400px;
            margin: 0 auto 20px;
        }
        .price-container {
            text-align: center;
        }
    }

    .cart-button {
        background-color: blue;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 8px 16px;
        font-size: 1em;
        cursor: pointer;
        transition: background-color 0.3s;
        font-style: normal;
        margin-left: 15px;
    }

    .cart-button:hover {
        background-color: yellow;
        color: black;
    }

    .section-title {
        font-weight: bold;
        margin: 30px 0 15px 0;
        font-size: 1.2em;
    }

    .price-action {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 15px;
        margin-top: 10px;
    }

    .more-button {
        background-color: #0066cc;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 6px 15px;
        font-size: 0.9em;
        cursor: pointer;
        transition: background-color 0.3s;
        text-transform: uppercase;
    }

    .more-button:hover {
        background-color: #0055aa;
    }

    .price {
        font-size: 1.3em;
        font-weight: bold;
    }

    .recommendations-section {
        text-align: center;
        margin: 40px 0;
    }

    .centered-title {
        display: inline-block;
        position: relative;
        margin-bottom: 30px;
    }

    .centered-title::after {
        content: ">";
        position: absolute;
        right: -25px;
    }

    .recommendations-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
    }

    .recommendation-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }

    .game-thumbnail {
        width: 100%;
        max-width: 200px;
        height: auto;
        border-radius: 8px;
        margin-bottom: 15px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .game-title-main {
        font-weight: bold;
        font-size: 1.1em;
        margin-bottom: 10px;
    }

    @media (max-width: 900px) {
        .recommendations-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    @media (max-width: 500px) {
        .recommendations-grid {
            grid-template-columns: 1fr;
        }
    }

    /* Review section styles */
    .reviews-section {
        margin: 40px auto;
        padding-top: 30px;
        max-width: 800px;
        padding-left: 15px;
        padding-right: 15px;
    }

    .review {
        margin-bottom: 25px;
        padding-bottom: 20px;
        border-bottom: 1px solid #f0f0f0;
    }

    .review:last-child {
        border-bottom: none;
    }

    .review-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
        align-items: center;
    }

    .review-author {
        font-weight: bold;
        font-size: 1.1em;
    }

    .review-date {
        color: #777;
        font-size: 0.9em;
    }

    .review-thumbs {
        display: flex;
        gap: 10px;
        margin: 10px 0;
    }

    .thumb-up,
    .thumb-down {
        font-size: 1.2em;
        cursor: default;
    }

    .thumb-up {
        color: #28a745;
    }

    .thumb-down {
        color: #dc3545;
    }

    .review-content {
        line-height: 1.5;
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
            opacity: 1;
        }
    }

    .thumb-up {
        color: green;
    }

    .thumb-down {
        color: red;
    }
`;

export class DetailComponent extends HTMLElement {
    private _gameService: GameService = new GameService();
    private _game: Game | null = null;
    private _gameList: GamePreview[] | null = null;
    private _reviews: Review[] | null = null;

    /**
     * Called when the element is added to the DOM
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.getDetails();
    }

    /**
     * Fetches game details from the API
     */
    private async getDetails(): Promise<void> {
        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const gameId: string | null = urlParams.get("id");

        if (!gameId) {
            throw new Error("Geen game ID gevonden in de URL!");
        }

        const response: DetailResponse = await this._gameService.getDetails(Number(gameId));
        this._game = response.game;

        const responseList: GameListResponse = await this._gameService.getGameList();
        this._gameList = responseList.data;
        this._reviews = response.reviews;

        this.render();
    }

    /**
     * Renders the component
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

        const gameList: HTMLElement[] = this.getGameList();

        // Create the main content
        const body: HTMLElement[] = htmlArray`
            <div class="game-container">
               F <div class="container my-5">
                    <div class="row">
                        <div class="col-12 text-center mb-4">
                            <h1>${this._game?.title}</h1>
                        </div>
                    </div>

                    <div class="row">
                        <div class="col-md-5 mb-4">
                            <img src="${this._game?.cover ?? ""}" alt="Game Image" class="img-fluid">
                        </div>

                       <div class="col-md-7">

                        <div class="d-flex align-items-center mt-4">
                                <span class="price">€${this._game?.price}</span>
                                <button class="cart-button">In winkelwagen</button>
                            </div>

                            <div class="game-description">
                                <markdown-viewer>${this._game?.description}</markdown-viewer>
                            </div>

                        </div>

                    </div>
                </div>

                <div class="row container mx-auto">
                    ${gameList}
                </div>

                <hr />

                <!-- Review section -->
                <div class="reviews-section">
                    <h2 class="section-title">Customer Reviews</h2>
                    ${this.getReviews()}
                </div>
            </div>
        `;

        // Load Bootstrap CSS and JS
        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet"
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        // Add elements to the array
        elements.push(stylesDiv);
        elements.push(...bootstrap);
        elements.push(...body);

        // Create the shadow DOM
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);

        this.loadEventListeners();
    }

    /**
     * Generates a list of recommended games
     */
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
                            <img src="${game.cover}" class="card-image" alt="${game.title}" />
                            <div class="card-cover p-2 d-flex flex-column">
                                <h5 class="card-title">${game.title}</h5>
                                <p class="card-text">&euro;${game.price}</p>
                                <a href="/detailPage.html?id=${game.id}" class="btn btn-primary mt-auto"
                                    >Read more</a
                                >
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

    /**
     * Generates the reviews section
     */
    private getReviews(): HTMLElement[] {
        const reviewDiv: HTMLElement[] = [];

        this._reviews?.forEach((review: Review) => {
            const reviewElement: HTMLElement = html`
                <div class="review">
                    <div class="review-header">
                        <span class="review-author">${review.author}</span>
                        <span class="review-date">${review.createdAt}</span>
                    </div>
                    <div class="review-thumbs">
                        ${review.recommended
                            ? html`<i class="bi bi-hand-thumbs-up-fill thumb-up" title="Aanbevolen"></i>`
                            : html`<i
                                  class="bi bi-hand-thumbs-down-fill thumb-down"
                                  title="Niet aanbevolen"
                              ></i>`}
                    </div>
                    <div class="review-content">
                        <p>${review.description}</p>
                    </div>
                </div>
            `;
            reviewDiv.push(reviewElement);
        });

        return reviewDiv;
    }

    private async addToCart(): Promise<void> {
        // use AddItemsToCartService to add the item to the cart
        const cart: AddItemsToCartService = new AddItemsToCartService();
        await cart.addItem(this._game!.id);

        // Show a success message
        const cartButton: HTMLButtonElement | null = this.shadowRoot?.querySelector(".cart-button") as HTMLButtonElement | null;
        if (cartButton) {
            cartButton.innerText = "Toegevoegd aan winkelwagentje";
            cartButton.disabled = true;
            cartButton.style.backgroundColor = "green";
        }
    }

    private loadEventListeners(): void {
        const cartButton: HTMLButtonElement | null = this.shadowRoot?.querySelector(".cart-button") as HTMLButtonElement | null;

        if (cartButton) {
            cartButton.addEventListener("click", async () => {
                await this.addToCart();
            });
        }
    }
}

window.customElements.define("webshop-detail", DetailComponent);
