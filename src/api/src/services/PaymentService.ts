// pay-order.service.ts
import axios from "axios";

export interface Payment {
    orderId: string;
    currency: string;
    value: number;
    description: string;
    redirectUrl: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface PaymentResponse {
    transactionId: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export class PayOrderService {
    private apiUrl = "https://psp.api.lucastars.hbo-ict.cloud/payments";

    private getApiKey(): string {
        const apiKey: string | undefined = process.env.PAYMENT_API_KEY;
        if (!apiKey) {
            throw new Error("PAYMENT_API_KEY is not set in environment variables.");
        }
        return apiKey;
    }

    public async createPayment(paymentData: Payment): Promise<PaymentResponse> {
        try {
            // eslint-disable-next-line @typescript-eslint/typedef
            const response = await axios.post<PaymentResponse>(this.apiUrl, paymentData, {
                headers: {
                    "Authorization": `Bearer ${this.getApiKey()}`,
                    "Content-Type": "application/json",
                },
            });

            return response.data;
        }
        catch (error: unknown) {
            // Foutafhandeling kan specifieker op basis van statuscode etc.
            console.error("Failed to create payment:");
            throw error;
        }
    }

    public createPaymentObject(orderId: string, value: number, description: string): Payment {
        const now: string = new Date().toISOString();

        return {
            orderId,
            currency: "EUR",
            value,
            description,
            redirectUrl: `/index.html?transactionId=${orderId}`,
            status: "pending",
            createdAt: now,
            updatedAt: now,
        };
    }
}
