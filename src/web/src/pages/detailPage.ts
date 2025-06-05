import "@web/components/NavigationComponent";
import "@web/components/DetailComponent";
import "@web/components/FooterComponent";
import { WebshopEvent } from "@web/enums/WebshopEvent";
import { html } from "@web/helpers/webComponents";
import { WebshopEventService } from "@web/services/WebshopEventService";

/**
 * Custom element representing the detail page of the webshop.
 *
 * @author Abdel
 * This component sets up a shadow DOM and renders the navigation, detail,
 * and footer components. It also listens for webshop-specific events.
 */
export class DetailPageComponent extends HTMLElement {
    /** Service to manage and listen to webshop-related events */
    private _webshopEventService: WebshopEventService = new WebshopEventService();

    /**
     * Lifecycle method called when the element is inserted into the DOM.
     * Initializes the shadow DOM, subscribes to example events, and triggers rendering.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        // NOTE: This is just an example event, remove it!
        this._webshopEventService.addEventListener<string>(WebshopEvent.Welcome, message => {
            console.log(`Welcome event triggered: ${message}`);
        });

        this.render();
    }

    /**
     * Renders the component structure into the shadow DOM.
     * Appends navigation, detail, and footer components.
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>
                <webshop-detail></webshop-detail>
                <webshop-footer></webshop-footer>
            </div>
        `;

        this.shadowRoot.firstChild?.remove(); // Clear any existing content
        this.shadowRoot.append(element); // Add new content
    }
}

// Registers the custom element with the browser
window.customElements.define("webshop-detail-page", DetailPageComponent);
