import { css } from "@web/helpers/webComponents";

const styles: string = css`
  :host {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 10vh;
    min-height: 100vh;
    background: url("/assets/img/register_background.png") no-repeat center center;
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

  p, li {
    font-size: 1rem;
    line-height: 1.6;
  }

  ul {
    padding-left: 1.2rem;
    margin-bottom: 1rem;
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

export class PrivacyPolicyComponent extends HTMLElement {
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
        <h2>Privacy Policy</h2>
        <p>
          At LucaStars, we are committed to protecting your privacy and ensuring transparency about how we collect, use, and safeguard your personal information. By using our website, you agree to the terms of this Privacy Policy.
        </p>

        <h3>1. Information We Collect</h3>
        <ul>
          <li><strong>Account Information:</strong> When you register, we collect your name, email address, date of birth, and password.</li>
          <li><strong>Usage Data:</strong> We collect information about how you use our website, such as pages visited, actions taken, and device/browser information.</li>
          <li><strong>Cookies:</strong> We use cookies and similar technologies to enhance your experience and analyze site usage.</li>
        </ul>

        <h3>2. How We Use Your Information</h3>
        <ul>
          <li>To provide and maintain our services.</li>
          <li>To communicate with you about your account, updates, or important notices.</li>
          <li>To improve our website and user experience.</li>
          <li>To comply with legal obligations.</li>
        </ul>

        <h3>3. Sharing Your Information</h3>
        <ul>
          <li>We do <strong>not</strong> sell your personal information to third parties.</li>
          <li>We may share information with trusted service providers who assist us in operating our website, as long as they agree to keep your information confidential.</li>
          <li>We may disclose information if required by law or to protect our rights and safety.</li>
        </ul>

        <h3>4. Data Security</h3>
        <p>
          We implement appropriate security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h3>5. Your Rights</h3>
        <ul>
          <li>You have the right to access, correct, or delete your personal information.</li>
          <li>You may request a copy of your data or ask us to restrict processing.</li>
          <li>To exercise your rights, please contact us at support@lucastars.com.</li>
        </ul>

        <h3>6. Data Retention</h3>
        <p>
          We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy or as required by law.
        </p>

        <h3>7. Children's Privacy</h3>
        <p>
          Our website is not intended for children under 16. We do not knowingly collect personal information from children under 16.
        </p>

        <h3>8. Changes to This Policy</h3>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page, and your continued use of the website constitutes acceptance of the updated policy.
        </p>

        <h3>9. Contact Us</h3>
        <p>
          If you have any questions or concerns about this Privacy Policy, please contact us at support@lucastars.com.
        </p>

        <button id="back-btn" class="btn-back">Terug naar home</button>
      </div>
    `;
    }

    private addEventListeners(): void {
        let backBtn: HTMLButtonElement | null = null;
        if (this.shadowRoot) {
            backBtn = this.shadowRoot.querySelector("#back-btn");
        }
        backBtn?.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }
}

window.customElements.define("webshop-privacy", PrivacyPolicyComponent);
