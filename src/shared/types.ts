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
    images: string[];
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

export interface FeaturedGameResponse {
    success: boolean;
    data: Game;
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
/**
 * Represents a single image associated with a game.
 * @author Abdel
 */
export interface Image {
    /** The URL pointing to the image resource */
    url: string;
}

/**
 * Represents a review made by a user for a specific game.
 * * @author Abdel
 */
export interface Review {
    /** Unique identifier for the review */
    id: number;

    /** The name or identifier of the user who wrote the review */
    author: string;

    /** The textual content of the review */
    description: string;

    /** Indicates whether the reviewer recommends the game */
    recommended: boolean;

    /** ISO-formatted date string representing when the review was created */
    createdAt: string;

    /** ID of the user who posted the review */
    userId: number;
}

/**
 * Structure of the response object returned by the game detail endpoint.
 * * @author Abdel
 */
export interface DetailResponse {
    /** Indicates whether the request was successful */
    success: boolean;

    /** The game object that was retrieved */
    game: Game;

    /** List of image objects related to the game */
    images: Image[];

    /** List of user reviews for the game */
    reviews: Review[];

    /** Optional message for additional context, especially in case of failure */
    message?: string;
}
