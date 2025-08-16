import { Component, OnInit } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { StoryService } from '../../services/story.service';
import { ICategory } from '../../Models/icategory';
import { IContentDetails } from '../../Models/icontent-details';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-story',
  standalone: true,
  imports: [SidebarComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit-story.component.html',
  styleUrl: './edit-story.component.css',
})
export class EditStoryComponent implements OnInit {
  storyForm: FormGroup;
  storyId: number = 0;
  categories: ICategory[] = [];
  isLoading = true;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private storyService: StoryService
  ) {
    this.storyForm = this.fb.group({
      title: [''],
      description: [''],
      imageUrl: [''],
      content: [''],
      selectedCategories: [[]],
      isFree: [false],
    });
  }

  ngOnInit(): void {
    this.storyId = +this.route.snapshot.paramMap.get('id')!;

    this.storyService.getVideoById(this.storyId).subscribe({
      next: (story: IContentDetails) => {
        this.storyForm.patchValue({
          title: story.title,
          description: story.description,
          imageUrl: story.imgUrl,
          content: story.text_Content,
        });

        this.storyService.getCategories().subscribe({
          next: (categories: ICategory[]) => {
            this.categories = categories;

            const selectedCategoryIds = categories
              .filter((cat) => story.categories?.includes(cat.name))
              .map((cat) => cat.categoryID);

            this.storyForm
              .get('selectedCategories')
              ?.setValue(selectedCategoryIds);
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error fetching categories:', err);
            this.isLoading = false;
          },
        });
      },
      error: (err) => {
        console.error('Error fetching story:', err);
        this.isLoading = false;
      },
    });
  }

  onCategoryChange(event: any, categoryId: number): void {
    const selectedCategories = this.storyForm.get('selectedCategories')
      ?.value as number[];

    if (event.target.checked) {
      this.storyForm
        .get('selectedCategories')
        ?.setValue([...selectedCategories, categoryId]);
    } else {
      this.storyForm
        .get('selectedCategories')
        ?.setValue(selectedCategories.filter((id) => id !== categoryId));
    }
  }

  onSubmit(): void {
    if (this.storyForm.invalid) {
      alert('من فضلك اكمل جميع الحقول المطلوبة');
      return;
    }

    const formData = this.storyForm.value;
    const updateData = {
      title: formData.title,
      description: formData.description,
      imageUrl: formData.imageUrl,
      content: formData.content,
      categoryIds: [1],
    };

    this.storyService.updateStory(this.storyId, updateData).subscribe({
      next: () => {
        alert('تم تحديث القصة بنجاح');
        this.router.navigate(['/storyManage']);
      },
      error: (err) => {
        console.error('Error updating story:', err);
        alert('حدث خطأ أثناء تحديث القصة');
      },
    });
  }

  goBack() {
    this.router.navigate(['/storyManage']);
  }
}
