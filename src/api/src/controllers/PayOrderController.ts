/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/typedef */

import { PayOrderService } from "@api/services/PaymentService";
import { Request, Response } from "express";

export class PayOrderController {
    private payOrderService: PayOrderService;

    public constructor() {
        this.payOrderService = new PayOrderService();
    }

    public async createPayment(req: Request, res: Response) {
        try {
            const { orderId, value, description } = req.body;

            const paymentObject = this.payOrderService.createPaymentObject(orderId, value, description);
            const result = await this.payOrderService.createPayment(paymentObject);

            // Stuur ook de orderId mee met de response
            res.status(201).json({
                ...result,
                orderId: paymentObject.orderId,
            });
        }

        catch (error: any) {
            console.error("Payment creation failed:", error.message);
            res.status(500).json({ error: "Payment creation failed" });
        }
    }
}
