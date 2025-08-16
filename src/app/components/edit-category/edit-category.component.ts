import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoriesService } from '../../services/categories.service';


@Component({
  selector: 'app-edit-category',
  standalone: true,
  imports: [SidebarComponent,FormsModule],
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.css'
})
export class EditCategoryComponent {

    category: any = { id: 0, name: '' };

  constructor(
    private router: Router,
    private categoryService: CategoriesService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['category']) {
      this.category = { ...navigation.extras.state['category'] };
    }
  }

  saveCategory() {
    this.categoryService.updateCategory(this.category.id, this.category.name).subscribe({
      next: () => {
        alert('✅ تم تعديل الفئة بنجاح');
        this.router.navigate(['/category']);
      },
      error: (err) => {
        console.error(err);
        alert('❌ فشل تعديل الفئة');
      }
    });
  }

  goBack() {
    this.router.navigate(['/category']);
  }
}
