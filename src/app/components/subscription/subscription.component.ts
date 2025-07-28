import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-subscription',
  standalone: true,
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class SubscriptionComponent {
  plans = [
    { name: 'الخطة الشهرية', price: 100 },
    { name: 'الخطة الفصلية', price: 250 },
    { name: 'الخطة السنوية', price: 900 }
  ];

  constructor(private router: Router) {}

  choosePlan(plan: { name: string; price: number }) {
    localStorage.setItem('subscriptionPlan', JSON.stringify(plan));
    this.router.navigate(['/payment']);
  }
}
