// interfacces/ILoginService.ts
export interface ILoginService {
    loginUser(email: string, password: string): Promise<{ userId: string; isVerified: number } | null>;
}
