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
    price: number | null;
    title: string;
    description: string;
    url: string;
    creator: string;
    cover: string;
    images: string[] | null;
}

export interface GamePreview {
    id: number;
    price: number;
    title: string;
    cover: string;
}

export interface GameResponse {
    success: boolean;
    data: Game;
    message?: string;
}

export interface GameListResponse {
    success: boolean;
    data: GamePreview[];
    message?: string;
}

export interface RelatedGames {
    url: string;
    gameId: number;
    price: number;
}

export interface CartItem {
    url: string;
    gameId: number;
    price: number;
    title: string;
    creator: string;
}

export interface CartResponse {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}
export interface Image {
    url: string;
}

export interface Review {
    id: number;
    author: string;
    description: string;
    recommended: boolean;
    createdAt: string;
    userId: number;
}

export interface DetailResponse {
    success: boolean;
    game: Game;
    images: Image[];
    reviews: Review[];
    message?: string;
}
export interface PriceResponse {
    productId: number;
    price: number;
    currency: string | null;
    validUntil: string | null;
}

export interface User {
    id: number;
    emailAddress: string;
    firstName: string;
    lastName: string | null;
    password: string | null;
    isVerified: boolean;
    isAdmin: boolean;
    dateOfBirth: string | null;
    verificationCode: string | null;
}

export interface UserListResponse {
    success: boolean;
    users: User[];
    message?: string;
}
