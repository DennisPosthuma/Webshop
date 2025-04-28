// interfaces/IRegisterService.ts
export interface IRegisterService {
    registerUser(email: string, firstName: string, lastName: string, password: string, dob: Date): Promise<string | null>;
}
