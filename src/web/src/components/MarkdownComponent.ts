// markdown-viewer.ts
import { marked } from "marked";

/**
 * Custom element that renders Markdown content as HTML.
 * It uses the `marked` library to parse the Markdown content.
 */
export class MarkdownViewer extends HTMLElement {
    public constructor() {
        super();
        const shadow: ShadowRoot = this.attachShadow({ mode: "open" });
        const markdown: string = this.textContent || "";
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
        const html: string = marked.parse(markdown) as string;
        shadow.innerHTML = `<div>${html}</div>`;
    }
}

// Register the custom element
customElements.define("markdown-viewer", MarkdownViewer);
