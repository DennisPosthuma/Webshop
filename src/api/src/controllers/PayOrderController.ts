import { PayOrderService } from "@api/services/PaymentService";
import type { Payment, PaymentResponse } from "@api/services/PaymentService";
import { Request, Response } from "express";

export interface PaymentRequestBody {
    orderId: string;
    value: number;
    description: string;
}

export class PayOrderController {
    private payOrderService: PayOrderService;

    public constructor() {
        this.payOrderService = new PayOrderService();
    }

    public async createPayment(req: Request, res: Response): Promise<void> {
        try {
            const { orderId, value, description } = req.body as PaymentRequestBody;

            const paymentObject: Payment = this.payOrderService.createPaymentObject(orderId, value, description);
            const result: PaymentResponse = await this.payOrderService.createPayment(paymentObject);

            // Stuur ook de orderId mee met de response
            res.status(201).json({
                ...result,
                orderId: paymentObject.orderId,
            });
        }

        catch (error: unknown) {
            if (error instanceof Error) {
                console.error("Payment creation failed:", error.message);
            }

            else {
                console.error("Payment creation failed:", error);
            }

            res.status(500).json({ error: "Payment creation failed" });
        }
    }
}
