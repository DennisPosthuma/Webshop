// services/RegisterService.ts
import { IRegisterService } from "../interfaces/IRegisterService";
import { DatabaseService } from "@api/services/DatabaseService";
import { PoolConnection } from "mysql2/promise";
import bcrypt from "bcryptjs";

/**
 * Service voor het registreren van een gebruiker
 */
export class RegisterService implements IRegisterService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    /**
   * Registreer een gebruiker in de database
   *
   * @param email - Het e-mailadres van de gebruiker
   * @param firstName - De voornaam van de gebruiker
   * @param lastName - De achternaam van de gebruiker
   * @param password - Het wachtwoord van de gebruiker
   * @param dob - De geboortedatum van de gebruiker
   * @returns Het gebruikers-ID als de registratie slaagt, anders null
   */
    public async registerUser(
        email: string,
        firstName: string,
        lastName: string,
        password: string,
        dob: Date
    ): Promise<string | null> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            // Controleer of de gebruiker al bestaat
            interface UserRecord {
                id: number;
            }

            const existing: UserRecord[] = await this._databaseService.query<UserRecord[]>(
                connection,
                "SELECT id FROM user WHERE emailAddress = ?",
                email
            );
            if (existing.length > 0) {
                return null;
            }

            // Wachtwoord hashen met bcryptjs
            const hashedPassword: string = await bcrypt.hash(password, 10);

            // Voeg nieuwe gebruiker toe
            interface InsertResult {
                insertId: number;
            }

            const result: InsertResult = await this._databaseService.query<InsertResult>(
                connection,
        `INSERT INTO user 
          (emailAddress, isVerified, firstName, lastName, password, isAdmin, dateOfBirth)
         VALUES (?)`,
        [email, false, firstName, lastName, hashedPassword, false, dob]
            );

            return result.insertId.toString();
        }
        catch (err) {
            console.error("Error registering user:", err);
            return null;
        }
        finally {
            connection.release();
        }
    }
}
