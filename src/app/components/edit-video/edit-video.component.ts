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
import { ICategory } from '../../Models/icategory';
import { VideoService } from '../../services/video.service';
import { IVideoDetails } from '../../Models/ivideo-details';
import { CommonModule } from '@angular/common';
import { IContentDetails } from '../../Models/icontent-details';
import { IVideo } from '../../Models/ivideo';

@Component({
  selector: 'app-edit-video',
  standalone: true,
  imports: [SidebarComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit-video.component.html',
  styleUrl: './edit-video.component.css',
})
export class EditVideoComponent implements OnInit {
  videoForm: FormGroup;
  videoId: number = 0;
  categories: ICategory[] = [];
  isLoading = true;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private videoService: VideoService
  ) {
    this.videoForm = this.fb.group({
      title: [''],
      description: [''],
      url: [''],
      duration: [''],
      selectedCategories: [[]],
    });
  }
  ngOnInit(): void {
    this.videoId = +this.route.snapshot.paramMap.get('id')!;

    // جلب بيانات الفيديو الحالية
    this.videoService.getVideoById(this.videoId).subscribe({
      next: (video: IVideo) => {
        this.videoForm.patchValue({
          title: video.title,
          description: video.description,
          url: video.url,
          duration: video.duration,
        });

        this.videoService.getCategories().subscribe({
          next: (categories: ICategory[]) => {
            this.categories = categories;

            const selectedCategoryIds = categories
              .filter((cat) => video.categories?.includes(cat.name))
              .map((cat) => cat.categoryID);

            this.videoForm
              .get('selectedCategories')
              ?.setValue(selectedCategoryIds);
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Error fetching categories:', error);
            this.isLoading = false;
          },
        });
      },
      error: (error) => {
        console.error('Error fetching video:', error);
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    console.log(this.videoForm.value);
    if (this.videoForm.invalid) {
      console.log('Form is invalid!');
      return;
    }

    const formData = this.videoForm.value;
    const updateData = {
      title: formData.title,
      description: formData.description,
      url: formData.url,
      duration: formData.duration,
      categoryIds: [1],
    };

    this.videoService.updateVideo(this.videoId, updateData).subscribe({
      next: () => {
        alert('تم تحديث الفيديو بنجاح');
        this.router.navigate(['/videoManage']);
      },
      error: (error) => {
        console.error('Error updating video:', error);
        alert('حدث خطأ أثناء تحديث الفيديو');
      },
    });
  }

  onCategoryChange(event: any, categoryId: number): void {
    const selectedCategories = this.videoForm.get('selectedCategories')
      ?.value as number[];

    if (event.target.checked) {
      this.videoForm
        .get('selectedCategories')
        ?.setValue([...selectedCategories, categoryId]);
    } else {
      this.videoForm
        .get('selectedCategories')
        ?.setValue(selectedCategories.filter((id) => id !== categoryId));
    }
  }
  goBack() {
    this.router.navigate(['/videoManage']);
  }
}
