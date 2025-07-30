import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-category',
  standalone: true,
  imports: [SidebarComponent,FormsModule],
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.css'
})
export class EditCategoryComponent {
name = '';
  static categoriesData: any[] = [];

  constructor(private router: Router) {}

  saveCategory() {
    EditCategoryComponent.categoriesData.push({
      id: EditCategoryComponent.categoriesData.length + 1,
      name: this.name,
    });
    alert('Category added: ' + this.name );
    this.router.navigate(['/category']);
  }

  goBack() {
    this.router.navigate(['/category']);
  }
}
