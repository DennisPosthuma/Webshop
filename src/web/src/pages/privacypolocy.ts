import "@web/components/NavigationComponent";
import "@web/components/PrivacyPolocyComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";

class PrivacyPolocyPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>

                <div>
                    <webshop-privacy></webshop-privacy>
                </div>

                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-privacy", PrivacyPolocyPageComponent);
