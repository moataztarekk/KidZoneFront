import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginUrl = 'http://kidzone.runasp.net/api/Auth/login';
  private registerUrl = 'http://kidzone.runasp.net/api/Auth/register-parent';

  constructor(private http: HttpClient) {}

  register(userData: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<any>(this.registerUrl, userData, { headers }).pipe(
      catchError(error => {
        const errorMsg = error.error?.message || 'خطأ في التسجيل';
        return throwError(() => ({ error: { message: errorMsg } }));
      })
    );
  }

  login(credentials: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<any>(this.loginUrl, credentials, { headers }).pipe(
      tap(response => {
        if (response.user) {
          this.saveCurrentUser(response.user);
        }
      }),
      catchError(error => {
        const errorMsg = error.error?.message || 'بيانات الدخول غير صحيحة';
        return throwError(() => ({ error: { message: errorMsg } }));
      })
    );
  }

  saveCurrentUser(user: any): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  getCurrentUser(): any {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }
}
