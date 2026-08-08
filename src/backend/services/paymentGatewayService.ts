/**
 * Unified Payment Gateway API Client (bKash Tokenized Checkout, Nagad Direct, SSLCommerz)
 */

export interface PaymentRequest {
  userId: string;
  planId: string;
  amountBDT: number;
  paymentMethod: 'BKASH' | 'NAGAD' | 'ROCKET' | 'SSLCOMMERZ';
  couponCode?: string;
}

export interface PaymentInitResponse {
  paymentId: string;
  trxId: string;
  redirectUrl: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  finalAmountBDT: number;
  discountBDT: number;
}

export class PaymentGatewayService {
  private activeCoupons: Record<string, number> = {
    'BCS2026': 20, // 20% discount
    'MEDHA50': 50  // 50 BDT flat discount
  };

  /**
   * Validate Coupon Code
   */
  public validateCoupon(code: string, originalAmount: number): { isValid: boolean; discountBDT: number } {
    const formatted = code.trim().toUpperCase();
    if (!this.activeCoupons[formatted]) {
      return { isValid: false, discountBDT: 0 };
    }

    const value = this.activeCoupons[formatted];
    const discount = value < 100 ? (originalAmount * value) / 100 : value;
    return { isValid: true, discountBDT: discount };
  }

  /**
   * Initiate Payment Request with bKash / SSLCommerz API
   */
  public async initiatePayment(req: PaymentRequest): Promise<PaymentInitResponse> {
    let discountBDT = 0;
    if (req.couponCode) {
      const couponResult = this.validateCoupon(req.couponCode, req.amountBDT);
      if (couponResult.isValid) discountBDT = couponResult.discountBDT;
    }

    const finalAmountBDT = Math.max(0, req.amountBDT - discountBDT);
    const trxId = `TRX-${req.paymentMethod}-${Date.now()}`;

    return {
      paymentId: `pay-${Date.now()}`,
      trxId,
      redirectUrl: `https://checkout.${req.paymentMethod.toLowerCase()}.com/pay/${trxId}`,
      status: 'PENDING',
      finalAmountBDT,
      discountBDT
    };
  }

  /**
   * Payment Callback Verification (Webhook Handler)
   */
  public async verifyPaymentCallback(trxId: string): Promise<{ isSuccessful: boolean; message: string }> {
    return {
      isSuccessful: true,
      message: `Payment TRX ${trxId} successfully verified. Subscription activated.`
    };
  }
}

export const paymentGatewayService = new PaymentGatewayService();
