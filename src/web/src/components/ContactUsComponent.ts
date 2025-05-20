import { css } from "@web/helpers/webComponents";

const styles: string = css`
  :host {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 10vh;
    min-height: 100vh;
    background: url("/assets/img/login_background.png") no-repeat center center;
    background-size: cover;
    font-family: "Segoe UI", sans-serif;
  }

  .card {
    background-color: rgba(255, 255, 255, 0.95);
    padding: 3rem;
    border-radius: 1.5rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    width: 100%;
    max-width: 700px;
  }

  .logo {
    display: block;
    height: 60px;
    margin: 0 auto 1rem auto;
  }

  h2 {
    font-weight: bold;
    text-align: center;
    margin-bottom: 2rem;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-control {
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid #ccc;
    font-size: 1rem;
  }

  .btn-submit {
    width: 100%;
    border-radius: 2rem;
    background-color: #4a37b5 !important;
    color: white !important;
    font-weight: bold;
    padding: 1rem;
    font-size: 1.1rem;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .btn-submit:hover {
    background-color: #372a8c !important;
  }

  .success-message {
    margin-top: 1rem;
    color: green;
    font-weight: bold;
    text-align: center;
  }
`;

export class ContactUsComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this.addEventListeners();
    }

    private render(): void {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = `
      <style>${styles}</style>

      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7"
        crossorigin="anonymous"
      />

      <div class="card">
        <img src="/assets/img/logo.png" alt="Lens Stars Logo" class="logo" />
        <h2>Contact Us</h2>
        <form id="contact-form">
          <div class="form-group">
            <input type="text" id="name" class="form-control" placeholder="Your Name" required />
          </div>
          <div class="form-group">
            <input type="email" id="email" class="form-control" placeholder="Your Email" required />
          </div>
          <div class="form-group">
            <input type="text" id="subject" class="form-control" placeholder="Subject" required />
          </div>
          <div class="form-group">
            <textarea id="message" class="form-control" placeholder="Your Message" rows="5" required></textarea>
          </div>
          <button type="submit" class="btn-submit">Send Message</button>
          <div class="success-message" id="success-message" style="display: none;">Thank you! We’ll get back to you soon. Make sure to check your inbox! </div>
        </form>
      </div>
    `;
    }

    private addEventListeners(): void {
        const form: HTMLFormElement = this.shadowRoot?.querySelector("#contact-form") as HTMLFormElement;
        const successMessage: HTMLDivElement = this.shadowRoot?.querySelector("#success-message") as HTMLDivElement;

        form.addEventListener("submit", e => {
            e.preventDefault();
            successMessage.style.display = "block";
            form.reset();
        });
    }
}

window.customElements.define("webshop-contact", ContactUsComponent);
