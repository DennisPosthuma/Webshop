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
            <div class="container mt-4">
                <h2>Winkelwagen</h2>
                <button id="payBtn" class="btn btn-primary">Betaal nu</button>
                <div id="message" class="message text-success"></div>
            </div>
        `;

        // Voeg eventlistener toe aan de knop
        setTimeout(() => {
            const btn: Element | null = container.querySelector("#payBtn");
            this.messageElement = container.querySelector("#message");

            btn?.addEventListener("click", () => this.createPayment());
        });

        return container;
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
