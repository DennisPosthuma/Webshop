// MarkdownComponent.ts
import { marked } from "marked";

/**
 * Custom element that renders Markdown content as HTML.
 * It uses the `marked` library to parse the Markdown content.
 */
export class MarkdownViewer extends HTMLElement {
    public constructor() {
        super();
        const shadow: ShadowRoot = this.attachShadow({ mode: "open" });

        // Add basic styles to handle overflow
        shadow.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                    overflow-y: auto;
                }
                
                .markdown-content {
                    word-wrap: break-word;
                    overflow-wrap: break-word;
                }
                
                .markdown-content img {
                    max-width: 100%;
                    height: auto;
                }

                * {
                    margin: 0;
                }

                h1, h2, h3, h4, h5, h6, hr {
                    margin: 5px 0;
                }
            </style>
            <div class="markdown-content"></div>
        `;

        // Process the markdown
        const markdown: string = this.textContent?.trim() || "";
        if (markdown) {
            const html: string = marked.parse(markdown) as string;
            const content: HTMLElement | null | undefined = this.shadowRoot?.querySelector(".markdown-content");
            if (content) {
                content.innerHTML = html;
            }
        }
    }
}

// Register the custom element
customElements.define("markdown-viewer", MarkdownViewer);
