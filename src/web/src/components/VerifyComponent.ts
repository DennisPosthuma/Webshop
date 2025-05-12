import { css } from "@web/helpers/webComponents";

const styles: string = css`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 94vh;
    background: url("/assets/img/register_background.png") no-repeat center center;
    background-size: cover;
    font-family: "Segoe UI", sans-serif;
  }

  .card {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 3rem;
    border-radius: 1.5rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    width: 100%;
    max-width: 500px;
    text-align: center;
  }

  .logo {
    display: block;
    height: 60px;
    margin: 0 auto 1rem auto;
  }

  h2 {
    font-weight: bold;
    margin-bottom: 2rem;
  }

  p {
    font-size: 1.1rem;
  }

  .btn-home {
    margin-top: 2rem;
    border-radius: 2rem;
    background-color: #4a37b5 !important;
    color: white !important;
    font-weight: bold;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .btn-home:hover {
    background-color: #372a8c !important;
  }

  #message {
    margin-top: 1rem;
    font-weight: 500;
  }

  .error {
    color: red;
  }

  .success {
    color: green;
  }
`;

/**
 * Component responsible for verifying a user's email address.
 *
 * @remarks
 * This component fetches the email verification status from the server and displays the result.
 * If the verification is successful, the user is prompted to navigate to the login page.
 */
export class VerifyComponent extends HTMLElement {
    /**
     * Lifecycle method called when the component is added to the DOM.
     *
     * @remarks
     * This method initializes the Shadow DOM, renders the component, and starts the email verification process.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.verifyEmail();
    }

    /**
     * Renders the HTML structure of the component.
     *
     * @remarks
     * This method sets up the basic layout, including a message area and a button to navigate to the login page.
     */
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
        <h2>E-mail Verification</h2>
        <p id="message">Verifying e-mail...</p>
        <button id="home-btn" class="btn-home" style="display:none;">Go to login!</button>
      </div>
    `;
    }

    /**
     * Verifies the user's email address by sending a request to the server.
     *
     * @remarks
     * This method extracts the email address from the URL query parameters and sends a verification request to the server.
     * It updates the UI based on the server's response.
     *
     * @throws Will display an error message if the email is missing, the server request fails, or the verification is unsuccessful.
     */
    private async verifyEmail(): Promise<void> {
        const messageElement: HTMLElement | null = this.shadowRoot?.querySelector("#message") ?? null;
        const homeButton: HTMLButtonElement | null = this.shadowRoot?.querySelector("#home-btn") ?? null;

        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const code: string | null = urlParams.get("code");

        if (!code) {
            messageElement!.textContent = "No e-mail address has been given.";
            messageElement!.classList.add("error");
            return;
        }

        try {
            const response: Response = await fetch(`https://dev-zeegiibuuqii94-pb4sef2425.hbo-ict.cloud/verify.html?code=${encodeURIComponent(code)}`);
            interface VerifyResponse {
                message: string;
            }
            const data: VerifyResponse = await response.json() as VerifyResponse;

            if (response.ok) {
                messageElement!.textContent = data.message;
                messageElement!.classList.add("success");
            }
            else {
                messageElement!.textContent = data.message;
                messageElement!.classList.add("error");
            }

            homeButton!.style.display = "inline-block";
            homeButton!.addEventListener("click", () => {
                window.location.href = "login.html";
            });
        }
        catch (error) {
            console.error("Error during verification:", error);
            messageElement!.textContent = "An error occurred during verification.";
            messageElement!.classList.add("error");
            homeButton!.style.display = "inline-block";
        }
    }
}

window.customElements.define("webshop-verify", VerifyComponent);
