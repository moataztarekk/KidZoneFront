import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AddCategoryComponent } from '../add-category/add-category.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [ RouterModule,SidebarComponent,CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {
  categories = [
    { id: 1, name: 'Toys' },
    { id: 2, name: 'Books'},
    { id: 3, name: 'Clothes'},
    { id: 4, name: 'Electronics'},
    ...AddCategoryComponent.categoriesData
  ];

  constructor(private router: Router) {}

  trackById(index: number, category: any) {
    return category.id;
  }

  addCategory() {
    this.router.navigate(['/add-category']);
  }

  updateCategory(category: any) {
    this.router.navigate(['/edit-category']);
  }

  deleteCategory(category: any) {
    this.categories = this.categories.filter(c => c.id !== category.id);
        alert('Delete category: ' + category.name);
  }
}
