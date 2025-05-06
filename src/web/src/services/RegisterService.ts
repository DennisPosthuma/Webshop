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
        // Verstuur de registratiegegevens naar de backend via een POST-aanroep
            const response: Response = await fetch(`${VITE_API_URL}register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, firstName, lastName, password, dob }),
                credentials: "include",
            });

            // Controleer of de registratie succesvol is
            if (response.ok) {
                return { success: true, message: "User registered successfully." };
            }

            // Voeg een fallback return toe voor het geval de registratie niet succesvol is
            return { success: false, message: "Registration failed. Please try again." };
        }
        catch (error) {
        // Fout bij het uitvoeren van de fetch-aanroep
            console.error("Error submitting form:", error);
            return { success: false, message: "An error occurred. Please try again later." };
        }
    }
}
