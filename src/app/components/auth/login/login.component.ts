import { Component, OnInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
// import { HeaderComponent } from '../header/header.component'; // تم الحذف
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // تم حذف HeaderComponent
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false; // ✅ جديد
  errorMessage: string = '';

  constructor(
    private router: Router,
    private ngZone: NgZone,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // ✅ استرجاع البريد من localStorage إذا كان موجودًا

    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
      this.email = savedEmail;
      this.rememberMe = true;
    }

    // ✅ تسجيل الدخول بجوجل
    // @ts-ignore
    google.accounts.id.initialize({
      client_id: '233783262968-lnfcov8m9e4q1f228hs8objmaqd3bu75.apps.googleusercontent.com',
      callback: (response: any) => this.handleCredentialResponse(response),
    });

    // @ts-ignore
    google.accounts.id.renderButton(
      document.getElementById('googleBtn'),
      { theme: 'outline', size: 'large' }
    );
  }

  login() {
    console.log('Trying to login with:', this.email, this.password);

    // ✅ حفظ البريد إذا تم تفعيل "ذكرني"
    if (this.rememberMe) {
      localStorage.setItem('savedEmail', this.email);
    } else {
      localStorage.removeItem('savedEmail');
    }

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        console.log('Login Success:', res);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.log('Login Error:', err);
        this.errorMessage = err.error?.message || 'بيانات الدخول غير صحيحة';
      }
    });
  }

  handleCredentialResponse(response: any) {
    const userData = this.decodeToken(response.credential);
    console.log('Google User Data:', userData);

    localStorage.setItem('currentUser', JSON.stringify(userData));

    this.ngZone.run(() => {
      this.router.navigate(['/home']);
    });
  }

  decodeToken(token: string) {
    return JSON.parse(atob(token.split('.')[1]));
  }
}
