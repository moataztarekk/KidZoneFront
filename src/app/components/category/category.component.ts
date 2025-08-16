import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AddCategoryComponent } from '../add-category/add-category.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { CategoriesService } from '../../services/categories.service';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [ RouterModule,SidebarComponent,CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {
  categories: any[] = [];

  constructor(private categoryService: CategoriesService, private router: Router) {}

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error loading categories', err);
      }
    });
  }

  trackById(index: number, category: any) {
    return category.id;
  }

  addCategory() {
    this.router.navigate(['/add-category']);
  }

  updateCategory(category: any) {
    this.router.navigate(['/edit-category'],{ state: { category } });
  }

  deleteCategory(id: number) {
    const confirmDelete = window.confirm(`هل أنت متأكد من حذف الفئة: `);
    if (!confirmDelete) {
      return;
    }
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        window.alert('✅ تم حذف الفئة بنجاح');
        this.categories = this.categories.filter(c => c.id !==id);
      },
      error: (err) => {
        const errorMsg = err?.error?.message || 'حدث خطأ غير متوقع أثناء الحذف';
        window.alert(`❌ فشل في عملية الحذف: ${errorMsg}`);
      }
    });
  }

}
