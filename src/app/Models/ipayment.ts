export interface IPayment {
  message: string;
  subscriptionId: number;
  paymentId: number;
  paymentStatus: string;
  subscriptionStatus: string;
}
