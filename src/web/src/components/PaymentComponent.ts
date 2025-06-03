import { css, htmlArray, html } from "@web/helpers/webComponents";

const styles: string = css`
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }

    .btn-primary {
        margin-top: 1rem;
    }

    .message {
        margin-top: 1rem;
        font-weight: bold;
    }

        .shoppingtitle {
        margin-left: 0;
    }

    .titleshopping {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        width: 100%;
        margin-left: 0;
        margin-right: 0;
        background-color: var(--secondary);
        padding: 0.5rem 2rem;
        color: var(--text);
    }

    .minecart-icon-title {
        font-size: 3rem;
        color: var(--text);
    }

    @media (min-width: 992px) {
        .cart-title-wrapper {
            margin-left: 10vw;
        }
    }

    .container-fluid {
        width: 100%;
        padding-left: 0;
        padding-right: 0;
        overflow-x: hidden;
    }

    .container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    @media (min-width: 992px) {
    .shift-right-25 {
        margin-left: 10vw;
    }}

    .content-box {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        width: 100%;
        max-width: 600px;
        padding: 1.5rem;
        border-radius: 10px;
        background-color: var(--secondary);
        box-sizing: border-box;
        margin: 0 auto;
    }

    .btn-open {
        background-color: var(--primary);
        color: var(--background);
        width: 8rem;
    }

    .btn-paid {
        background-color: var(--primary);
        color: var(--background);
        width: 8rem;
    }

    .btn-canceled {
        background-color: var(--primary);
        color: var(--background);
        width: 8rem;
    }

    .btn-open:hover {
        background-color: #1a0e5a;
        color: var(--background);
    }

    .btn-paid:hover {
        background-color: #1a0e5a;
        color: var(--background);
    }

    .btn-canceled:hover {
        background-color: #1a0e5a;
        color: var(--background);
    }
`;

export interface PaymentResult {
    orderId: string;
    transactionId: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export class ShoppingCartComponent extends HTMLElement {
    private messageElement: HTMLElement | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const elements: HTMLElement[] = [];
        const stylesDiv: HTMLElement = this.callOnStyleDiv();
        const element: HTMLDivElement = this.mainHTML();

        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        elements.push(...bootstrap, element, stylesDiv);

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(...elements);
    }

    private mainHTML(): HTMLDivElement {
        const container: HTMLDivElement = document.createElement("div");

        container.innerHTML = `
        <div class="container-fluid"> 
            <div class="row g-0 titleshopping">
                <div class="col-12 d-flex align-items-center px-lg-1000 cart-title-wrapper">
                    <h1 class="shoppingtitle">Payment Page</h1>
                </div>
            </div>
        
            <div class="row mt-4 gx-3 align-items-start">
                <div class="col-lg-6 col-12 d-flex justify-content-center shift-right-25">
                    <div class="container ml-lg-auto">
                        <div class="content-box">
                            <button id="openBtn" class="btn btn-open">Open</button>
                            <button id="paidBtn" class="btn btn-paid">Paid</button>
                            <button id="canceledBtn" class="btn btn-canceled">Canceled</button>
                        <div>
                    </div>
                </div>
            </div>

            <button id="payBtn" class="btn btn-primary">Betaal nu</button>
                <div id="message" class="message text-success"></div>
        </div>
        `;

        // Voeg eventlistener toe aan de knop
        setTimeout(() => {
            const btn: Element | null = container.querySelector("#payBtn");
            this.messageElement = container.querySelector("#message");

            btn?.addEventListener("click", () => this.sendPaymentStatus(element));
        });

        return container;
    }

    private sendPaymentStatus(element: HTMLElement): void {
        const additemtocartElement: HTMLElement | null = element.querySelector(".add-button");
        if (additemtocartElement) {
            additemtocartElement.addEventListener("click", async () => {
                await this.createPayment();
                window.dispatchEvent(new CustomEvent("cart-updated"));
            });
        }
    }

    private async createPayment(): Promise<void> {
        try {
            const response: Response = await fetch("http://localhost:3001/payments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    orderId: "order-123", // Dit zou normaal dynamisch moeten zijn
                    value: 50.0,
                    description: "Bestelling uit winkelwagen",
                }),
            });

            if (!response.ok) {
                throw new Error("Fout bij aanroepen backend");
            }

            const result: PaymentResult = await response.json() as PaymentResult;

            // We laten nu zowel de orderId als de transactionId zien
            this.updateMessage(`Betaling aangemaakt voor order: ${result.orderId}, Transactie ID: ${result.transactionId}`, true);
        }
        catch (error: unknown) {
            let errorMessage: string = "Onbekende fout bij aanmaken betaling";

            if (error instanceof Error) {
                errorMessage = error.message;
            }

            this.updateMessage("Fout bij aanmaken betaling: " + errorMessage, false);
        }
    }

    private updateMessage(msg: string, success: boolean): void {
        if (this.messageElement) {
            this.messageElement.textContent = msg;
            this.messageElement.className = `message ${success ? "text-success" : "text-danger"}`;
        }
    }

    private callOnStyleDiv(): HTMLElement {
        return html`
            <style>
                ${styles}
            </style>
        `;
    }
}

window.customElements.define("webshop-shoppingcart", ShoppingCartComponent);
