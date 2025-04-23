import { PoolConnection } from "mysql2/promise";

@Interface
export abstract class IImportService {
    public abstract importData(
        price: string,
        title: string,
        description: string,
        url: string,
        creator: string[],
        cover: string,
        images: string[] | null,
        reviews: { author: string; description: string; recommended: boolean; createdAt: string }[] | null,
        connection: PoolConnection
    ): Promise<string | null>;
}
