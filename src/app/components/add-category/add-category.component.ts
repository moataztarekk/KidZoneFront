import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CategoriesService } from '../../services/categories.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [FormsModule,SidebarComponent],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {
  name: string = '';

  constructor(private categoryService: CategoriesService, private router: Router) {}

  addCategory() {
    if (!this.name.trim()) {
      alert('من فضلك أدخل اسم الفئة');
      return;
    }

    this.categoryService.createCategory(this.name).subscribe({
      next: (res) => {
        alert('تم إضافة الفئة بنجاح');
        this.router.navigate(['/category']);
      },
      error: (err) => {
        console.error(err);
        alert('حدث خطأ أثناء الإضافة');
      }
    });
  }


  goBack() {
    this.router.navigate(['/category']);
  }
}
