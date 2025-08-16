import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FormGroup, FormsModule } from '@angular/forms';
import { ICategory } from '../../Models/icategory';
import { StoryService } from '../../services/story.service';
import { ICreateStoryDto } from '../../Models/icreate-story-dto';
import { Comment } from '@angular/compiler';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-story',
  standalone: true,
  imports: [SidebarComponent, FormsModule, CommonModule],
  templateUrl: './add-story.component.html',
  styleUrl: './add-story.component.css',
})
export class AddStoryComponent {
  categories: ICategory[] = [];
  selectedCategories: number[] = [];
  StoryData: ICreateStoryDto = {
    title: '',
    description: '',
    imgUrl: '',
    text_Content: '',
    categoryIds: [],
  };
  errorMessage = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private storyService: StoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.storyService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        this.errorMessage = 'حدث خطأ أثناء تحميل الفئات.';
      },
    });
  }

  addStory(): void {
    this.StoryData.categoryIds = [1];
    this.storyService.addStory(this.StoryData).subscribe({
      next: () => {
        alert('تمت إضافة القصة بنجاح!');
        this.router.navigate(['/storyManage']);
      },
      error: (err) => console.error('Error adding video', err),
    });
  }

  goBack() {
    this.router.navigate(['/storyManage']);
  }
}
