import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-payment',
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  plan: any;
  card = {
    name: '',
    number: '',
    expiry: '',
    cvv: ''
  };

  constructor(private router: Router) {
    const storedPlan = localStorage.getItem('selectedPlan');
    if (storedPlan) {
      this.plan = JSON.parse(storedPlan);
    } else {
      this.router.navigate(['/']);
    }
  }

  payNow() {
    localStorage.setItem('paymentInfo', JSON.stringify(this.card));
    localStorage.setItem('paymentStatus', 'done');
    this.router.navigate(['/thank-you']);
  }
}
