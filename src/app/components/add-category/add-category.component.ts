import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';


@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [FormsModule,SidebarComponent],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {
  name = '';
  static categoriesData: any[] = [];

  constructor(private router: Router) {}

  saveCategory() {
    AddCategoryComponent.categoriesData.push({
      id: AddCategoryComponent.categoriesData.length + 1,
      name: this.name,
    });
    alert('Category added: ' + this.name );
    this.router.navigate(['/category']);
  }

  goBack() {
    this.router.navigate(['/category']);
  }
}
