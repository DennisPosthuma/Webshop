import "@web/components/NavigationComponent";
import "@web/components/VerifyComponent";
import "@web/components/FooterComponent";
import { html } from "@web/helpers/webComponents";

class VerifyPageComponent extends HTMLElement {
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

                <div>
                    <webshop-verify></webshop-verify>
                </div>
                    <webshop-footer></webshop-footer>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-verify", VerifyPageComponent);
