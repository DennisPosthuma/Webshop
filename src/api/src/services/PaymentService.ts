export class PayOrderService {
    private createPaymentPayload(orderId: number, amount: number): any {
    return {
        orderId: orderId,
        amount: amount,
        currency: 'EUR',
        returnUrl: `https://example.com/payment-success?orderId=${orderId}`,
        cancelUrl: 'https://example.com/payment-cancelled'
    };
}

}
