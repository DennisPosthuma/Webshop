import { Game, GameResponse } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { GameService } from "@web/services/GameService";
import "./MarkdownComponent";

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
        background-color: #ff6b00;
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
        background-color: #e05d00;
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

    /* Nieuwe review-sectie stijlen */
    .reviews-section {
        margin: 40px auto;
        padding-top: 30px;
        max-width: 800px; /* Pas dit getal aan naar wens */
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
`;

export class DetailComponent extends HTMLElement {
    private _gameService: GameService = new GameService();
    private _game: Game | null = null;

    /**
     * @remarks
     * The constructor of the DetailComponent.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        void this.getDetails();
    }

    private async getDetails(): Promise<void> {
        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const gameId: string | null = urlParams.get("id");

        if (!gameId) {
            throw new Error("Geen game ID gevonden in de URL!");
        }

        const response: GameResponse = await this._gameService.getGame(Number(gameId));
        this._game = response.data;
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
        const body: HTMLElement[] = htmlArray`<div class="game-container">
<div class="container my-5">
  <div class="row">
      <div class="col-12 text-center mb-4">
          <h1>${this._game?.title}</h1>
      </div>
  </div>

  <div class="row">
      <div class="col-md-5 mb-4">
           <img
                src="${this._game?.cover}"
                alt="Staying Alive Game Screenshot"
                class="game-image"
            />
      </div>

      <div class="col-md-7">
          <div class="game-description">
                 <markdown-viewer>
${this._game?.description}
            </markdown-viewer> </div>

          <div class="d-flex align-items-center mt-4">
              <span class="price">€19.99</span>
              <button class="btn btn-primary cart-btn">In winkelwagen</button>
          </div>
      </div>
  </div>
</div>
    </div>
    <div class="recommendations-section">
        <h2 class="section-title centered-title">You also might like</h2>

        <div class="recommendations-grid">
            <!-- Item 1 -->
            <div class="recommendation-item">
                <div class="game-titles">
                    <div class="game-title-main">The Detective</div>
                </div>
                <img src="/assets/img/detective.png" alt="detective" class="game-thumbnail" />
                <div class="price-action">
                    <span class="price">€19.99</span>
                    <button class="more-button">MORE</button>
                </div>
            </div>

            <!-- Item 2 -->
            <div class="recommendation-item">
                <div class="game-titles">
                    <div class="game-title-main">Disolve</div>
                </div>
                <img src="/assets/img/Disolve.png" alt="Disolve" class="game-thumbnail" />
                <div class="price-action">
                    <span class="price">€19.99</span>
                    <button class="more-button">MORE</button>
                </div>
            </div>

            <!-- Item 3 -->
            <div class="recommendation-item">
                <div class="game-titles">
                    <div class="game-title-main">Fever Dream</div>
                </div>
                <img src="/assets/img/fever dream.png" alt="fever dream" class="game-thumbnail" />
                <div class="price-action">
                    <span class="price">€19.99</span>
                    <button class="more-button">MORE</button>
                </div>
            </div>

            <!-- Item 4 -->
            <div class="recommendation-item">
                <div class="game-titles">
                    <div class="game-title-main">ketterse</div>
                </div>
                <img src="/assets/img/ketterse.png" alt="ketterse" class="game-thumbnail" />
                <div class="price-action">
                    <span class="price">€19.99</span>
                    <button class="more-button">MORE</button>
                </div>
            </div>
        </div>
    </div>
    <hr />

    <!-- Nieuwe review-sectie -->
    <div class="reviews-section">
        <h2 class="section-title">Customer Reviews</h2>

        <div class="review">
            <div class="review-header">
                <span class="review-author">Jan Jansen</span>
                <span class="review-date">20 april 2024</span>
            </div>
            <div class="review-thumbs">
                <i class="bi bi-hand-thumbs-up-fill thumb-up" title="Aanbevolen"></i>
            </div>
            <div class="review-content">
                <p>
                    Fantastisch spel! De spanning blijft van begin tot eind hoog. Echt een aanrader voor
                    survival-fans.
                </p>
            </div>
        </div>

        <div class="review">
            <div class="review-header">
                <span class="review-author">Piet Pieters</span>
                <span class="review-date">15 april 2024</span>
            </div>
            <div class="review-thumbs">
                <i class="bi bi-hand-thumbs-up-fill thumb-up" title="Aanbevolen"></i>
            </div>
            <div class="review-content">
                <p>Goede gameplay, maar de puzzels zijn soms te moeilijk. Grafisch wel erg mooi.</p>
            </div>
        </div>

        <div class="review">
            <div class="review-header">
                <span class="review-author">Klaas Klaassen</span>
                <span class="review-date">10 april 2024</span>
            </div>
            <div class="review-thumbs">
                <i class="bi bi-hand-thumbs-down-fill thumb-down" title="Niet aanbevolen"></i>
            </div>
            <div class="review-content">
                <p>
                    Veel bugs en crashes. Hopelijk komen er snel patches, want het concept is wel
                    interessant.
                </p>
            </div>
        </div>
    </div>`;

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
        elements.push(...body);

        // Create the shadow DOM
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);
    }
}

window.customElements.define("webshop-detail", DetailComponent);
