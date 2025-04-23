/**
 * Represents a session
 */
export type SessionResponse = {
    /** ID of the session */
    sessionId: string;
};

/**
 * Represents a welcome message
 */
export type WelcomeResponse = {
    /** Contents of the welcome message */
    message: string;
};

/**
 * Represents a secret message
 */
export type SecretResponse = {
    /** ID of the session */
    sessionId: string;
    /** ID of the user */
    userId: string;
};

export interface Game {
    id: number;
    price: number;
    title: string;
    description: string;
    url: string;
    creator: string;
    cover: string;
}

export interface GameResponse {
    success: boolean;
    data: Game;
    message?: string;
}

export interface FeaturedGameResponse {
    success: boolean;
    data: Game;
    message?: string;
}
