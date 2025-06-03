// interfaces/ILoginService.ts

export interface LoginResponse {
    statusCode: number;
    message: string;
    data?: {
        userId: string;
        isVerified: number;
        firstName: string;
        lastName: string;
    };
}

export interface ILoginService {
    loginUser(email: string, password: string): Promise<LoginResponse>;
}
