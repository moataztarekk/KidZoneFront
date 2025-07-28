import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'kidzone_users';

  constructor() {}

  register(userData: any): Observable<any> {
    const users = this.getUsers();

    // ✅ تحقق لو الإيميل موجود بالفعل
    if (users.find((u: any) => u.email === userData.email)) {
      return throwError(() => ({ error: { message: 'هذا البريد مسجل بالفعل' } }));
    }

    userData.id = Date.now(); // ID مؤقت
    userData.createdAt = new Date();
    users.push(userData);

    localStorage.setItem(this.storageKey, JSON.stringify(users));
    return of({ message: 'تم التسجيل بنجاح' });
  }

login(credentials: any): Observable<any> {
  const users = this.getUsers();
  console.log('All Users:', users); // ✅ للتأكد من البيانات

  const user = users.find(
    (u: any) =>
      u.email.trim().toLowerCase() === credentials.email.trim().toLowerCase() &&
      u.password === credentials.password
  );

  if (!user) {
    return throwError(() => ({ error: { message: 'بيانات الدخول غير صحيحة' } }));
  }

  localStorage.setItem('currentUser', JSON.stringify(user));
  return of({ message: 'تم تسجيل الدخول بنجاح', user });
}


  getUsers(): any[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  getCurrentUser(): any {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }
}
