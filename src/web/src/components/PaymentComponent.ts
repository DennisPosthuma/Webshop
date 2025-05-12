import { css, htmlArray, html } from "@web/helpers/webComponents";

const styles: string = css`
    /* General Styles for Host Element */
    :host {
        color: var(--text);
        background-color: var(--background);
        margin: none;
    }
`;

/**
 * The component for the shopping cart webpage
 */
export class ShoppingCartComponent extends HTMLElement {
    /**
     * @remarks
     * The constructor of the ShoppingCartComponent.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();

    }

    /**
     * Renders the component into the shadow DOM
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        // Create empty array to hold the elements
        const elements: HTMLElement[] = [];

        // Calls on the function that loads the styles
        const stylesDiv: HTMLElement = this.callOnStyleDiv();

        // The function that loads the main part of the HTML is called
        const element: HTMLDivElement = this.mainHTML();

        // Load Bootstrap CSS and JS
        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        // Add elements to the array
        elements.push(...bootstrap);
        elements.push(element);
        elements.push(stylesDiv);

        // Create the shadow DOM
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(...elements);
    }

    private mainHTML(): HTMLDivElement {
        const mainhtml: HTMLDivElement = document.createElement("div");
        mainhtml.innerHTML = `
            <div>
            <div>
        `;
        return mainhtml;
    }

    /**
     * Loads the styles for the component's CSS.
     */
    private callOnStyleDiv(): HTMLElement {
        return html`
            <style>
                ${styles}
            </style>
        `;
    }
}

window.customElements.define("webshop-shoppingcart", ShoppingCartComponent);
