import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  providers: [AuthService],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fullName: string = '';
  email: string = '';
  password: string = '';
  errorMessage: string = '';
    gender: string = '';  // ← هنا أضفته

  loading: boolean = false; // حالة انتظار

  constructor(private router: Router, private authService: AuthService) {}

  register() {
    this.errorMessage = '';

    if (!this.fullName || !this.email || !this.password|| !this.gender ){
      this.errorMessage = 'يرجى إدخال جميع البيانات المطلوبة';
      return;
    }

    // تحقق بسيط من صحة البريد الإلكتروني (اختياري)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
      return;
    }

    const newUser = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
            gender: this.gender,

    };

    this.loading = true;

    this.authService.register(newUser).subscribe({
      next: (res) => {
        alert('تم التسجيل بنجاح');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'حدث خطأ أثناء التسجيل';
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
