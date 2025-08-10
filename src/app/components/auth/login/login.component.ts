declare const google: any;

import { Component, OnInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  errorMessage: string = '';
  loading: boolean = false; // حالة التحميل

  constructor(
    private router: Router,
    private ngZone: NgZone,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
      this.email = savedEmail;
      this.rememberMe = true;
    }

    // تأكد من وجود google identity قبل التهيئة
    if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
      google.accounts.id.initialize({
        client_id: '233783262968-lnfcov8m9e4q1f228hs8objmaqd3bu75.apps.googleusercontent.com',
        callback: (response: any) => this.handleCredentialResponse(response),
      });

      google.accounts.id.renderButton(
        document.getElementById('googleBtn'),
        { theme: 'outline', size: 'large' }
      );
    }
  }

  // تحقق بسيط من صحة الإدخال
  validateInputs(): boolean {
    if (!this.email || !this.password) {
      this.errorMessage = 'يرجى إدخال البريد الإلكتروني وكلمة المرور';
      return false;
    }
    // يمكن إضافة تحقق من صحة البريد باستخدام regex لو تحب
    return true;
  }

  login() {
    this.errorMessage = '';
    if (!this.validateInputs()) {
      return;
    }

    this.loading = true;

    if (this.rememberMe) {
      localStorage.setItem('savedEmail', this.email);
    } else {
      localStorage.removeItem('savedEmail');
    }

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        // استخدم بيانات الدور من استجابة الـ API مباشرة
        const user = res && res.user ? res.user : null;
        if (user && user.role) {
          if (user.role === 'parent') {
            this.router.navigate(['/home']);
          } else if (user.role === 'Admin' || user.role === 'manager') {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/home']); // افتراضي
          }
        } else {
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'بيانات الدخول غير صحيحة';
      }
    });
  }

  handleCredentialResponse(response: any) {
    try {
      const userData = this.decodeToken(response.credential);
      localStorage.setItem('currentUser', JSON.stringify(userData));
      this.ngZone.run(() => {
        this.router.navigate(['/home']);
      });
    } catch (error) {
      this.errorMessage = 'حدث خطأ أثناء تسجيل الدخول عبر جوجل';
      console.error('Google Login Error:', error);
    }
  }

  decodeToken(token: string) {
    return JSON.parse(atob(token.split('.')[1]));
  }
}
