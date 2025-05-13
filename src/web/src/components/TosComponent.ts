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
    max-width: 800px;
    max-height: 85vh;
    overflow-y: auto;
  }

  .logo {
    display: block;
    height: 60px;
    margin: 0 auto 1rem auto;
  }

  h2 {
    font-weight: bold;
    text-align: center;
    margin-bottom: 1.5rem;
  }

  h3 {
    font-weight: bold;
    margin-top: 1.5rem;
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
  }

  .btn-back {
    margin-top: 2rem;
    display: block;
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

  .btn-back:hover {
    background-color: #372a8c !important;
  }
`;

export class TermsOfServiceComponent extends HTMLElement {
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
        <h2>Terms of Service</h2>

        <p>Welcome to Lens Stars! By using our website, you agree to these terms of service. Please read them carefully.</p>

        <h3>1. Use of the Website</h3>
        <p>
          You may only use our website for lawful purposes and in a way that does not infringe the rights of others or restrict or inhibit anyone else's use and enjoyment of the website.
        </p>
        <ul>
          <li>You must not misuse the website by knowingly introducing viruses or other malicious material.</li>
          <li>You agree not to attempt unauthorized access to our website, the server on which it is stored, or any server, computer, or database connected to our website.</li>
        </ul>

        <h3>2. Accounts & Security</h3>
        <p>
          You are responsible for maintaining the confidentiality of your account information and password. You agree to notify us immediately of any unauthorized use of your account.
        </p>
        <ul>
          <li>Sharing your account credentials is strictly prohibited.</li>
          <li>We reserve the right to suspend or terminate accounts that are suspected of being compromised or misused.</li>
        </ul>

        <h3>3. Privacy</h3>
        <p>
          We value your privacy. Please review our <a href="privacypolocy.html">Privacy Policy</a> to understand how we collect, use, and protect your personal information.
        </p>

        <h3>4. Intellectual Property</h3>
        <p>
          All content on this website, including text, graphics, logos, images, and software, is the property of Lens Stars or its licensors and is protected by copyright and other intellectual property laws.
        </p>
        <ul>
          <li>You may not reproduce, distribute, or create derivative works from any content without our express written permission.</li>
        </ul>

        <h3>5. Limitation of Liability</h3>
        <p>
          We are not liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our website or services.
        </p>
        <ul>
          <li>We do not guarantee that the website will always be available, secure, or free from errors or viruses.</li>
        </ul>

        <h3>6. Changes to the Terms</h3>
        <p>
          We reserve the right to modify these terms at any time. The updated version will be posted on this page. Continued use of the website after changes constitutes acceptance of the new terms.
        </p>

        <h3>7. Termination</h3>
        <p>
          We may terminate or suspend your access to the website immediately, without prior notice or liability, for any reason, including if you breach these terms.
        </p>

        <h3>8. Governing Law</h3>
        <p>
          These terms are governed by and construed in accordance with the laws of the Netherlands. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts of the Netherlands.
        </p>

        <h3>9. Contact</h3>
        <p>
          If you have any questions about these terms, please contact us at support@lucastars.com.
        </p>

        <button id="back-btn" class="btn-back">Back to Home</button>
      </div>
    `;
    }

    private addEventListeners(): void {
        const backBtn: HTMLButtonElement | null =
            this.shadowRoot ? this.shadowRoot.querySelector("#back-btn") : null;
        backBtn?.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }
}

window.customElements.define("webshop-terms", TermsOfServiceComponent);
