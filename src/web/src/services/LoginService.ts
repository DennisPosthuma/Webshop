export interface LoginResult {
    success: boolean;
    message: string;
}

export class LoginService {
    /**
     * Log a user in via the backend
     *
     * @param email - User's email address
     * @param password - User's password
     * @returns Result of the login attempt
     */
    public async loginUser(email: string, password: string): Promise<LoginResult> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
                credentials: "include",
            });

            interface LoginResponse {
                message: string;
            }
            const data: LoginResponse = await response.json() as LoginResponse;

            if (response.ok) {
                return { success: true, message: "User logged in successfully." };
            }

            if (response.status === 403 && data.message.includes("not yet verified")) {
                return {
                    success: false,
                    message: "Your account is not verified. Please check your inbox for the verification email.",
                };
            }

            if (response.status === 401 && data.message.includes("Invalid email or password")) {
                return {
                    success: false,
                    message: "Invalid email or password.",
                };
            }

            return {
                success: false,
                message: data.message || "Login failed. Please try again.",
            };
        }
        catch (error: unknown) {
            console.error("Error submitting login request:", error);
            return {
                success: false,
                message: "A network error occurred. Please try again later.",
            };
        }
    }
}
