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

  .password-wrapper {
    position: relative;
    margin-bottom: 1.5rem;
  }

  .password-wrapper .invalid-feedback {
    display: block;
    height: 1.5rem;
    font-size: 0.875rem;
    color: #dc3545;
    margin-top: 0.25rem;
  }
  .password-input {
    padding-right: 3rem;
  }

  .toggle-password {
    position: absolute;
    top: 50%;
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
            <div class="invalid-feedback">Password must be at least 8 characters and include letters and numbers.</div>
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
                I agree to the terms and conditions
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
    `;

        this.addEventListeners();
    }

    private addEventListeners(): void {
        const form: HTMLFormElement | null = this.shadowRoot?.querySelector("#register-form") as HTMLFormElement;
        const passwordInput: HTMLInputElement | null = this.shadowRoot?.querySelector("#password") as HTMLInputElement;
        const togglePasswordButton: HTMLButtonElement | null = this.shadowRoot?.querySelector("#toggle-password") as HTMLButtonElement;
        const passwordFeedback: HTMLElement | null = this.shadowRoot?.querySelector(".password-wrapper .invalid-feedback") ?? null;

        form.addEventListener("submit", async (e: Event): Promise<void> => {
            e.preventDefault();

            // Validate password
            const isPasswordValid: boolean = this.validatePassword(passwordInput.value);
            if (!isPasswordValid) {
                passwordInput.classList.add("is-invalid");
                passwordInput.classList.remove("is-valid");
                if (passwordFeedback) {
                    passwordFeedback.textContent = "Password must be at least 8 characters long and contain a mix of letters and numbers.";
                }
                return;
            }
            else {
                passwordInput.classList.remove("is-invalid");
                passwordInput.classList.add("is-valid");
            }

            // Validate the form
            if (!form.checkValidity()) {
                form.classList.add("was-validated");
                return;
            }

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
                    form.reset();
                    form.classList.remove("was-validated");
                    window.location.href = "login.html";
                }
                else {
                    // eslint-disable-next-line @typescript-eslint/typedef
                    const error = await response.json() as { message: string };
                    alert(`Error: ${error.message}`);
                }
            }
            catch (err: unknown) {
                console.error("Error submitting form:", err as Error);
                alert("An error occurred. Please try again later.");
            }
        });

        togglePasswordButton.addEventListener("click", (): void => {
            const isPasswordVisible: boolean = passwordInput.type === "text";
            passwordInput.type = isPasswordVisible ? "password" : "text";
            togglePasswordButton.textContent = isPasswordVisible ? "👁" : "Hide";
        });

        // Add real-time validation for the password input
        passwordInput.addEventListener("input", (): void => {
            const isPasswordValid: boolean = this.validatePassword(passwordInput.value);
            if (isPasswordValid) {
                passwordInput.classList.remove("is-invalid");
                passwordInput.classList.add("is-valid");
                if (passwordFeedback) {
                    passwordFeedback.textContent = "";
                }
            }
            else {
                passwordInput.classList.add("is-invalid");
                passwordInput.classList.remove("is-valid");
                if (passwordFeedback) {
                    passwordFeedback.textContent = "Password must be at least 8 characters long and contain a mix of letters and numbers.";
                }
            }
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
