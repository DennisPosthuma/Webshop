import { css } from "@web/helpers/webComponents";
import { RegisterService } from "../services/RegisterService";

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

  .password-wrapper {
    position: relative;
  }

  .password-wrapper .invalid-feedback {
    display: none;
    height: 1.5rem;
    font-size: 0.875rem;
    color: #dc3545;
    position: absolute;
    margin-top: 0.25rem;
  }

  .password-input.is-invalid + .invalid-feedback {
    display: block;
  }

  .password-input {
    padding-right: 3rem;
  }

  .toggle-password {
    position: absolute;
    top: 71%;
    right: 1rem;
    transform: translateY(-50%);
    border: none;
    background: none;
    font-size: 1.1rem;
    cursor: pointer;
    padding: 0;
    z-index: 2;
  }

  .instruction {
    font-size: 0.9rem;
    color: #6c757d;
  }

  .popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .popup.hidden {
    display: none;
  }

  .popup-content {
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    text-align: center;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }

  .popup-content p {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
  }

  .popup-content .btn {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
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

        <form class="row g-3 needs-validation" id="register-form" novalidate>
          <div class="col-md-12">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" name="email" required />
            <div class="invalid-feedback">Please enter a valid email address.</div>
          </div>

          <div class="col-md-6">
            <label class="form-label">First Name</label>
            <input type="text" class="form-control" name="firstName" required />
            <div class="invalid-feedback">Please enter your first name.</div>
          </div>

          <div class="col-md-6">
            <label class="form-label">Last Name</label>
            <input type="text" class="form-control" name="lastName" required />
            <div class="invalid-feedback">Please enter your last name.</div>
          </div>

          <div class="col-md-12 password-wrapper">
            <label class="form-label">Password</label>
            <input type="password" class="form-control password-input" name="password" id="password" required />
            <button type="button" id="toggle-password" class="toggle-password">👁</button>
            <div class="invalid-feedback">Password must be at least 8 characters and include letters, a special character, and numbers.</div>
          </div>

          <div class="col-md-12">
            <label class="form-label">Date of Birth</label>
            <input type="date" class="form-control" name="dob" required />
            <div class="invalid-feedback">Please enter your birth date.</div>
          </div>

          <div class="col-12">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="terms" required />
              <label class="form-check-label" for="terms">
                I agree to the <a href="/tos.html" target="_blank" rel="noopener noreferrer">terms and conditions</a>
              </label>
              <div class="invalid-feedback">You must agree before submitting.</div>
            </div>
          </div>

          <div class="col-12">
            <button class="btn btn-register" type="submit">Create an account</button>
          </div>
        </form>

        <div class="form-footer">
          Already have an account? <a href="login.html">Login</a>
        </div>
      </div>

       <!-- Pop-Up -->
      <div id="popup" class="popup hidden">
        <div class="popup-content">
          <p>Thank you for registering! Please check your email for verification instructions.</p>
          <button id="close-popup" class="btn btn-register">Close</button>
        </div>
      </div>
    `;

        this.addEventListeners();
    }

    private addEventListeners(): void {
        const form: HTMLFormElement | null = this.shadowRoot?.querySelector("#register-form") as HTMLFormElement;
        const togglePasswordButton: HTMLButtonElement | null = this.shadowRoot?.querySelector("#toggle-password") as HTMLButtonElement;

        form.addEventListener("submit", async (e: Event): Promise<void> => {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
                form.classList.add("was-validated");
                return;
            }

            e.preventDefault();

            const formData: FormData = new FormData(form);
            const email: string = formData.get("email") as string;
            const firstName: string = formData.get("firstName") as string;
            const lastName: string = formData.get("lastName") as string;
            const password: string = formData.get("password") as string;
            const dob: string = formData.get("dob") as string;

            if (!this.validateEmail(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            if (!this.validatePassword(password)) {
                alert("Password must be at least 8 characters long and contain a mix of letters and numbers.");
                return;
            }

            try {
                const response: Response = await fetch("http://localhost:3001/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email,
                        firstName,
                        lastName,
                        password,
                        dob,
                    }),
                    credentials: "include",
                });

                if (response.ok) {
                    alert("Registration successful!");
                    form.reset();
                    form.classList.remove("was-validated");
                }
                else {
                    const error: { message: string } = await response.json();
                    alert(`Error: ${error.message}`);
                }
            }

            const registerService: RegisterService = new RegisterService();
            const result: { success: boolean; message: string } = await registerService.registerUser(email, firstName, lastName, password, dob);

            if (result.success) {
                form.reset();
                form.classList.remove("was-validated");
                popup.classList.remove("hidden");
            }
            else {
                alert(`Error: ${result.message}`);
            }
        });

        togglePasswordButton.addEventListener("click", (): void => {
            const isPasswordVisible: boolean = passwordInput.type === "text";
            passwordInput.type = isPasswordVisible ? "password" : "text";
            togglePasswordButton.textContent = isPasswordVisible ? "👁" : "Hide";
        });
    }

    private validateEmail(email: string): boolean {
        const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    private validatePassword(password: string): boolean {
        return password.length >= 8 && /\d/.test(password) && /[a-zA-Z]/.test(password);
    }
}

window.customElements.define("webshop-register", RegisterComponent);
