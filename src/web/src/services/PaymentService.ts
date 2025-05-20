/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/typedef */
export interface PaymentRequest {
    orderId: string;
    value: number;
    description: string;
}

export const createPayment = async (data: PaymentRequest) => {
    const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to create payment");
    }

    return response.json();
};
