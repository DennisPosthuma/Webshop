export class LoginService {
    /**
     * Log een gebruiker in via de backend
     *
     * @param email Het e-mailadres van de gebruiker
     * @param password Het wachtwoord van de gebruiker
     * @returns Resultaat van registratie
     */
    public async loginUser(
        email: string,
        password: string
    ): Promise<{ success: boolean; message: string }> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
                credentials: "include",
            });

            if (response.ok) {
                return { success: true, message: "User logged in successfully." };
            }

            return { success: false, message: "Login failed. Please try again." };
        }
        catch (error) {
            console.error("Error submitting form:", error);
            return { success: false, message: "An error occurred. Please try again later." };
        }
    }
}
