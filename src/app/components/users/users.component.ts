import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';


@Component({
  selector: 'app-users',
  standalone: true,
  imports: [SidebarComponent,CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  users = [
    { id: 1, firstName: 'Ahmed', lastName: 'Ali', email: 'ahmed.ali@email.com', gender: 'Male', role: 'Admin', age: 32 },
    { id: 2, firstName: 'Sara', lastName: 'Youssef', email: 'sara.youssef@email.com', gender: 'Female', role: 'User', age: 27 },
    { id: 3, firstName: 'Mohamed', lastName: 'Hassan', email: 'mohamed.hassan@email.com', gender: 'Male', role: 'Moderator', age: 40 },
    { id: 4, firstName: 'Mona', lastName: 'Ibrahim', email: 'mona.ibrahim@email.com', gender: 'Female', role: 'User', age: 22 },
    { id: 5, firstName: 'Yasser', lastName: 'Khaled', email: 'yasser.khaled@email.com', gender: 'Male', role: 'User', age: 29 },
    { id: 6, firstName: 'Laila', lastName: 'Samir', email: 'laila.samir@email.com', gender: 'Female', role: 'Admin', age: 35 },
    { id: 7, firstName: 'Omar', lastName: 'Fathy', email: 'omar.fathy@email.com', gender: 'Male', role: 'Moderator', age: 24 },
    { id: 8, firstName: 'Nour', lastName: 'Hany', email: 'nour.hany@email.com', gender: 'Female', role: 'User', age: 31 }
  ];

  trackById(index: number, user: any) {
    return user.id;
  }

  updateUser(user: any) {
    alert('Update user: ' + user.firstName + ' ' + user.lastName);
  }

  deleteUser(user: any) {
    if (confirm('Are you sure you want to delete ' + user.firstName + ' ' + user.lastName + '?')) {
      this.users = this.users.filter(u => u.id !== user.id);
    }
  }
}
