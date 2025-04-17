import { css } from "@web/helpers/webComponents";

const styles: string = css`
  :host {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 10vh;
    min-height: 83.6vh;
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

  .btn-register {
    width: 100%;
    border-radius: 2rem;
    background-color: #4a37b5 !important;
    color: white !important;
    font-weight: bold;
    padding: 1rem;
    font-size: 1.1rem;
    transition: background-color 0.2s ease;
    border: none;
  }

  .btn-register:hover {
    background-color: #372a8c !important;
  }

  .form-footer {
    text-align: center;
    margin-top: 1rem;
  }

  .form-footer a {
    color: #4a37b5;
    text-decoration: none;
    font-weight: 500;
  }

  .form-footer a:hover {
    text-decoration: underline;
  }
`;

export class RegisterComponent extends HTMLElement {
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
        <h2>Create an account</h2>
        <form id="register-form">
          <div class="mb-3">
            <input type="email" class="form-control" name="email" placeholder="Enter your email address" required />
          </div>
          <div class="mb-3">
            <input type="text" class="form-control" name="firstName" placeholder="Enter your first name" required />
          </div>
          <div class="mb-3">
            <input type="text" class="form-control" name="lastName" placeholder="Enter your last name" required />
          </div>
          <div class="mb-3 position-relative">
            <input 
              type="password" 
              class="form-control" 
              name="password" 
              id="password" 
              placeholder="Create your password" 
              required 
            />
            <button 
              type="button" 
              id="toggle-password" 
              class="btn btn-sm btn-outline-secondary position-absolute" 
              style="top: 50%; right: 10px; transform: translateY(-50%);"
            >
              Show
            </button>
          </div>
          <div class="mb-3">
            <input 
              type="date" 
              class="form-control" 
              name="dob" 
              placeholder="DD/MM/YYYY" 
              value="" 
              required 
            />
          </div>
          <button type="submit" class="btn btn-register">Create an account</button>
        </form>
        <div class="form-footer">
          Already have an account? <a href="login.html">Login</a>
        </div>
      </div>
    `;

        this.addEventListeners();
    }

    private addEventListeners(): void {
        const form: HTMLFormElement = this.shadowRoot?.querySelector("#register-form") as HTMLFormElement;
        const passwordInput: HTMLInputElement = this.shadowRoot?.querySelector("#password") as HTMLInputElement;
        const togglePasswordButton: HTMLButtonElement = this.shadowRoot?.querySelector("#toggle-password") as HTMLButtonElement;

        form.addEventListener("submit", e => {
            e.preventDefault();

            const formData: FormData = new FormData(form);
            interface User {
                email: FormDataEntryValue | null;
                firstName: FormDataEntryValue | null;
                lastName: FormDataEntryValue | null;
                password: FormDataEntryValue | null;
                dob: FormDataEntryValue | null;
            }

            const user: User = {
                email: formData.get("email"),
                firstName: formData.get("firstName"),
                lastName: formData.get("lastName"),
                password: formData.get("password"),
                dob: formData.get("dob"),
            };

            console.log("New user:", user);

            // Hier kun je data opslaan of doorsturen
        });

        togglePasswordButton.addEventListener("click", () => {
            const isPasswordVisible: boolean = passwordInput.type === "text";
            passwordInput.type = isPasswordVisible ? "password" : "text";
            togglePasswordButton.textContent = isPasswordVisible ? "Show" : "Hide";
        });
    }
}

window.customElements.define("webshop-register", RegisterComponent);
