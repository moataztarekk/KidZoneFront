
import { Injectable } from '@angular/core';
import{ HttpClient  ,HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';
import { ISubscription } from '../Models/isubscription';
import { IPaymentRequest } from '../Models/ipayment-request';
import { IPayment } from '../Models/ipayment';
@Injectable({
  providedIn: 'root'
})
export class SubscriptionsService {

  private baseUrl = 'http://kidzone.runasp.net/api';
  private getHeaders(): HttpHeaders {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJyYW5hQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiNzBjMDc3NGUtZjQyYi00Njk4LWFlYzYtYzQ0NzIwOTY3ODhlIiwidWlkIjoiNzBjMDc3NGUtZjQyYi00Njk4LWFlYzYtYzQ0NzIwOTY3ODhlIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoicmFuYUBnbWFpbC5jb20iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJBZG1pbiIsImV4cCI6MTc1NTM2NDMwMiwiaXNzIjoiS2lkWm9uZUFQSSIsImF1ZCI6IktpZFpvbmVVc2VyIn0.ywDTKYhIopyxy9G_OhwjhUuveewY1gIRXQScUZsL0PU'
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization:`Bearer ${token}`,
    });
  }

  constructor(private http: HttpClient) { }
  getPlans(): Observable<ISubscription[]> {
  return this.http.get<ISubscription[]>(
    `${this.baseUrl}/Subscription/plans`,
    { headers: this.getHeaders() }
  );
}
getMySubscriptions(): Observable<ISubscription[]> {
  return this.http.get<ISubscription[]>(`${this.baseUrl}/Subscription/MySubscriptions`, { headers: this.getHeaders() });
}
createSubscriptionWithPayment(data: IPaymentRequest): Observable<IPayment> {
    return this.http.post<IPayment>(
      '${this.baseUrl}/Subscription/create-SubScriptionWithPayment',
      data,
      { headers: this.getHeaders() }
    );
  }

}
