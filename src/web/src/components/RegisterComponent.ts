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
          <div class="mb-3 password-wrapper">
            <input 
              type="password" 
              class="form-control password-input" 
              name="password" 
              id="password" 
              placeholder="Create your password" 
              required 
            />
            <button 
              type="button" 
              id="toggle-password" 
              class="toggle-password"
            >
              👁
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

        const inputs: NodeListOf<HTMLInputElement> = form.querySelectorAll("input");
        inputs.forEach(input => {
            const instruction: HTMLDivElement = document.createElement("div");
            instruction.className = "instruction";
            instruction.style.display = "none";

            switch (input.name) {
                case "email":
                    instruction.textContent = "Enter a valid email address (e.g., example@domain.com).";
                    break;
                case "firstName":
                    instruction.textContent = "Enter your first name.";
                    break;
                case "lastName":
                    instruction.textContent = "Enter your last name.";
                    break;
                case "password":
                    instruction.textContent = "Password must be at least 8 characters long and contain letters and numbers.";
                    break;
                case "dob":
                    instruction.textContent = "Enter your date of birth (DD/MM/YYYY).";
                    break;
            }

            if (input.name === "password") {
                const wrapper: Element | null = input.closest(".password-wrapper");
                wrapper?.insertAdjacentElement("afterend", instruction);
            }
            else {
                input.parentElement?.appendChild(instruction);
            }

            input.addEventListener("focus", () => {
                instruction.style.display = "block";
            });

            input.addEventListener("blur", () => {
                instruction.style.display = "none";
            });
        });

        form.addEventListener("submit", async e => {
            e.preventDefault();

            const formData: FormData = new FormData(form);
            const email: string = formData.get("email") as string | null ?? "";
            const password: string = formData.get("password") as string | null ?? "";
            const firstName: string = formData.get("firstName") as string | null ?? "";
            const lastName: string = formData.get("lastName") as string | null ?? "";
            const dob: string = formData.get("dob") as string | null ?? "";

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
                }
                else {
                    const error: { message: string } = await response.json() as { message: string };
                    alert(`Error: ${error.message}`);
                }
            }
            catch (err: unknown) {
                console.error("Error submitting form:", err as Error);
                alert("An error occurred. Please try again later.");
            }
        });

        togglePasswordButton.addEventListener("click", () => {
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
