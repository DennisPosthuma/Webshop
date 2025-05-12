export class RegisterService {
    /**
     * Registreer een gebruiker via de backend
     *
     * @param email Het e-mailadres van de gebruiker
     * @param firstName De voornaam van de gebruiker
     * @param lastName De achternaam van de gebruiker
     * @param password Het wachtwoord van de gebruiker
     * @param dob De geboortedatum van de gebruiker
     * @returns Resultaat van registratie
     */
    public async registerUser(
        email: string,
        firstName: string,
        lastName: string,
        password: string,
        dob: string
    ): Promise<{ success: boolean; message: string }> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, firstName, lastName, password, dob }),
                credentials: "include",
            });

            if (response.ok) {
                return { success: true, message: "User registered successfully." };
            }

            return { success: false, message: "Registration failed. Please try again." };
        }
        catch (error) {
            console.error("Error submitting form:", error);
            return { success: false, message: "An error occurred. Please try again later." };
        }
    }
}
