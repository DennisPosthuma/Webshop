import "@web/components/NavigationComponent";
import "@web/components/ShoppingCartComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";

/**
* A custom HTML tag for the shopping page
*
* It shows the navigation bar and shopping cart inside a shadow DOM
*
* @element webshop-page-shoppingcart
*/
export class ShoppingComponent extends HTMLElement {
    /**
    * Runs when the element is added to the page
    * It creates a shadow DOM and adds the content
    */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    /**
    * Adds the navigation and shopping cart components to the shadow DOM
    */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <div>
                    <webshop-shoppingcart></webshop-shoppingcart>
                </div>
                     <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

// Makes <webshop-page-shoppingcart> usable as an HTML tag
window.customElements.define("webshop-page-shoppingcart", ShoppingComponent);
