import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ISubscription } from '../../Models/isubscription';
import { SubscriptionsService } from '../../services/subscriptions.service';
import { IPaymentRequest } from '../../Models/ipayment-request';
import { IPayment } from '../../Models/ipayment';


@Component({
  standalone: true,
  selector: 'app-payment',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  plan: ISubscription | null = null;

  card: {
    name: string;
    number: string;
    expiry: string;
    cvv: string;
  } = {
    name: '',
    number: '',
    expiry: '',
    cvv: ''
  };

  constructor(
    private router: Router,
    private subscriptionService: SubscriptionsService
  ) {
    const storedPlan = localStorage.getItem('subscriptionPlan');
    if (storedPlan) {
      this.plan = JSON.parse(storedPlan);
    } else {
      this.router.navigate(['/']);
    }
  }

  payNow(): void {
    if (!this.plan) {
      alert('يرجى اختيار خطة اشتراك صحيحة.');
      this.router.navigate(['/']);
      return;
    }

    const paymentData: IPaymentRequest = {
      planId: this.plan.id,
      paymentDetails: {
        cardNumber: this.card.number,
        expiryDate: this.card.expiry,
        cvv: this.card.cvv,
        nameOnCard: this.card.name
      }
    };

    this.subscriptionService.createSubscriptionWithPayment(paymentData).subscribe({
      next: (response: IPayment) => {
        console.log('تم الاشتراك والدفع بنجاح', response);
        localStorage.setItem('paymentStatus', 'done');
        this.router.navigate(['/thank-you']);
      },
      error: (error) => {
        console.error('فشل الدفع أو الاشتراك', error);
        alert('حدث خطأ أثناء معالجة الدفع. حاول مرة أخرى.');
      }
    });
  }
}
