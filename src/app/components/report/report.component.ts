import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { SidebarComponent } from '../sidebar/sidebar.component';


@Component({
  selector: 'app-report',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './report.component.html',
  styleUrl: './report.component.css'
})
export class ReportComponent implements AfterViewInit {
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

  ngAfterViewInit(): void {
    this.renderAgeChart();
    this.renderGenderChart();
    this.renderRoleChart();
  }

  renderAgeChart() {
    const ages = this.users.map(u => u.age);
    const ageLabels = Array.from(new Set(ages)).sort((a, b) => a - b);
    const ageCounts = ageLabels.map(age => ages.filter(a => a === age).length);
    new Chart('ageChart', {
      type: 'bar',
      data: {
        labels: ageLabels,
        datasets: [{ label: 'عدد المستخدمين', data: ageCounts, backgroundColor: '#81c784' }]
      },
      options: { responsive: true }
    });
  }

  renderGenderChart() {
    const genders = this.users.map(u => u.gender);
    const genderLabels = Array.from(new Set(genders));
    const genderCounts = genderLabels.map(g => genders.filter(x => x === g).length);
    new Chart('genderChart', {
      type: 'pie',
      data: {
        labels: genderLabels,
        datasets: [{ data: genderCounts, backgroundColor: ['#64b5f6', '#ffb74d'] }]
      },
      options: { responsive: true }
    });
  }

  renderRoleChart() {
    const roles = this.users.map(u => u.role);
    const roleLabels = Array.from(new Set(roles));
    const roleCounts = roleLabels.map(r => roles.filter(x => x === r).length);
    new Chart('roleChart', {
      type: 'doughnut',
      data: {
        labels: roleLabels,
        datasets: [{ data: roleCounts, backgroundColor: ['#ffd54f', '#4db6ac', '#e57373'] }]
      },
      options: { responsive: true }
    });
  }
}
