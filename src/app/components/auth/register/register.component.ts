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
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fullName: string = '';
  email: string = '';
  password: string = '';
  role: string = 'Parent';
  errorMessage: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  register() {
    // ✅ تحقق مبدئي من صحة البيانات قبل الإرسال
    if (!this.fullName || !this.email || !this.password) {
      this.errorMessage = 'يرجى إدخال جميع البيانات المطلوبة';
      return;
    }

    const newUser = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.authService.register(newUser).subscribe({
      next: (res) => {
        alert('تم التسجيل بنجاح');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'حدث خطأ أثناء التسجيل';
      }
    });
  }
}
