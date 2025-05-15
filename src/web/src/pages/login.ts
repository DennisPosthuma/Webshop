import "@web/components/NavigationComponent";
import "@web/components/LoginComponent";
import "@web/components/FooterComponent";

import { html } from "@web/helpers/webComponents";

export class LoginPageComponent extends HTMLElement {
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
                    <webshop-login></webshop-login>
                </div>
                    <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-login", LoginPageComponent);
