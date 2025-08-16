import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ISubscription } from '../../Models/isubscription';
import { SubscriptionsService } from '../../services/subscriptions.service';


@Component({
  selector: 'app-subscription',
  standalone: true,
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class SubscriptionComponent {
  plans: ISubscription[] = [];
  mySubscriptions: ISubscription[] = [];

  constructor(private router: Router,
    private subscriptionService: SubscriptionsService) {}

  ngOnInit() {
    this.subscriptionService.getPlans().subscribe((data) => {
      console.log(data);
      this.plans = data;
    });

    this.subscriptionService.getMySubscriptions().subscribe((data) => {
      console.log(data);
      this.mySubscriptions = data;
    });
  }

    choosePlan(plan: ISubscription) {
    localStorage.setItem('subscriptionPlan', JSON.stringify(plan));
    this.router.navigate(['/payment']);
  }
}
