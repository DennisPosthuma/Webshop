import { css } from "@web/helpers/webComponents";

const styles: string = css`
  :host {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 10vh;
    min-height: 82.7vh;
    background: url("/assets/img/login_background.png") no-repeat center center;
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
  }

  .logo {
    display: block;
    height: 60px;
    margin: 0 auto 1rem auto;
  }

  h2 {
    text-align: center;
    font-weight: bold;
    margin-bottom: 2rem;
  }

  .form-control {
    border-radius: 2rem;
    padding: 1rem 1.5rem;
    font-size: 1.1rem;
  }

  .btn-login {
    width: 100%;
    border-radius: 2rem;
    background-color: #4a37b5 !important;
    color: white !important;
    font-weight: bold;
    margin-top: 0.7rem;
    padding: 1rem;
    font-size: 1.1rem;
    transition: background-color 0.2s ease;
    border: none;
  }

  .btn-login:hover {
    background-color: #372a8c !important;
  }

  .btn-login:disabled {
    background-color: #cccccc !important;
    color: #666666 !important;
    cursor: not-allowed;
  }

  .form-footer {
    text-align: center;
    margin-top: 1rem;
  }

  #make-account-btn {
    color: #000000;
    width: 100%;
    border-radius: 0.4rem;
    font-weight: bold;
    padding: 0.5rem;
    background-color: transparent;
    border: none;
    cursor: pointer;
  }

  #make-account-btn:hover {
    background-color: #372a8c !important;
    color: white;
  }

  #error-message {
    color: red;
    font-weight: 500;
    text-align: center;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .hidden {
    display: none;
  }

  .password-toggle-icon {
    width: 22px;
    height: 22px;
    stroke: #6c757d;
  }
`;

export class LoginComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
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
        <h2>Login to your account</h2>
        <form id="login-form">
          <div class="mb-3">
            <input type="email" class="form-control" name="email" placeholder="Enter your email address" required />
          </div>
          <div class="mb-3 position-relative">
            <input 
              type="password" 
              class="form-control" 
              name="password" 
              id="password" 
              placeholder="Enter your password" 
              required 
            />
            <button 
              type="button" 
              id="toggle-password" 
              class="btn btn-sm btn-outline-secondary position-absolute" 
              style="top: 50%; right: 10px; transform: translateY(-50%); padding: 0.25rem;"
              aria-label="Toggle password visibility"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                class="password-toggle-icon"
              >
                <!-- Eye open -->
                <path 
                  id="eyeOpen" 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z 
                     M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
                <!-- Eye slash -->
                <path 
                  id="eyeSlash" 
                  class="hidden"
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  d="M3 3l18 18M10.477 10.477A3 3 0 0113.5 13.5m5.104 1.621C16.98 17.863 14.624 19 12 19c-1.675 0-3.255-.507-4.59-1.385m-2.325-2.098C3.74 14.26 2.46 13.219 1.5 12c1.274-4.057 5.064-7 9.542-7 1.318 0 2.577.25 3.734.7"
                />
              </svg>
            </button>
          </div>
          <div id="error-message"></div>
          <button type="submit" class="btn btn-login" disabled>Login</button>
        </form>
        <div class="form-footer">
          <button type="button" id="make-account-btn">Don't have an account? Sign up!</button>
        </div>
      </div>
    `;

        this.addEventListeners();
    }

    private addEventListeners(): void {
        const form: HTMLFormElement = this.shadowRoot?.querySelector("#login-form") as HTMLFormElement;
        const emailInput: HTMLInputElement = this.shadowRoot?.querySelector("input[name='email']") as HTMLInputElement;
        const passwordInput: HTMLInputElement = this.shadowRoot?.querySelector("#password") as HTMLInputElement;
        const loginButton: HTMLButtonElement = this.shadowRoot?.querySelector(".btn-login") as HTMLButtonElement;
        const togglePasswordButton: HTMLButtonElement = this.shadowRoot?.querySelector("#toggle-password") as HTMLButtonElement;
        const makeNewAccount: HTMLButtonElement = this.shadowRoot?.querySelector("#make-account-btn") as HTMLButtonElement;
        const errorMessageElement: HTMLElement = this.shadowRoot?.querySelector("#error-message") as HTMLElement;

        const updateLoginButtonState: () => void = (): void => {
            const emailEmpty: boolean = !emailInput.value.trim();
            const passwordEmpty: boolean = !passwordInput.value.trim();
            loginButton.disabled = emailEmpty || passwordEmpty;
            if (!emailEmpty && !passwordEmpty) {
                errorMessageElement.textContent = "";
            }
        };

        emailInput.addEventListener("input", updateLoginButtonState);
        passwordInput.addEventListener("input", updateLoginButtonState);
        updateLoginButtonState();

        form.addEventListener("submit", async (e: Event): Promise<void> => {
            e.preventDefault();

            const formData: FormData = new FormData(form);
            interface User {
                email: FormDataEntryValue | null;
                password: FormDataEntryValue | null;
            }

            const user: User = {
                email: formData.get("email"),
                password: formData.get("password"),
            };

            try {
                const response: Response = await fetch("http://localhost:3001/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(user),
                });

                if (!response.ok) {
                    throw new Error("Invalid login credentials");
                }

                interface LoginResponse {
                    user: object;
                    token: string;
                }
                const result: LoginResponse = await response.json() as LoginResponse;
                console.log("Login successful:", result);

                // Store the user data and token in sessionStorage
                sessionStorage.setItem("user", JSON.stringify(result.user));
                sessionStorage.setItem("token", result.token);

                errorMessageElement.textContent = "";
                window.location.href = "index.html"; // Navigate to the home page after login
            }
            catch (error) {
                console.error("Login failed:", error);
                errorMessageElement.textContent = "Invalid email or password. Please try again.";
            }
        });

        togglePasswordButton.addEventListener("click", (): void => {
            const isVisible: boolean = passwordInput.type === "text";
            passwordInput.type = isVisible ? "password" : "text";

            const eyeOpen: SVGPathElement = this.shadowRoot?.querySelector("#eyeOpen") as SVGPathElement;
            const eyeSlash: SVGPathElement = this.shadowRoot?.querySelector("#eyeSlash") as SVGPathElement;

            eyeOpen.classList.toggle("hidden", !isVisible);
            eyeSlash.classList.toggle("hidden", isVisible);
        });

        makeNewAccount.addEventListener("click", (): void => {
            window.location.href = "register.html";
        });
    }
}

window.customElements.define("webshop-login", LoginComponent);
