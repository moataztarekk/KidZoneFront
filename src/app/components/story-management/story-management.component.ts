import { Component } from '@angular/core';
import {
  ActivatedRoute,
  Router,
  RouterLinkActive,
  RouterModule,
} from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { StoryService } from '../../services/story.service';
import { IContentDetails } from '../../Models/icontent-details';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-story-management',
  standalone: true,
  imports: [
    SidebarComponent,
    RouterModule,
    RouterLinkActive,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './story-management.component.html',
  styleUrl: './story-management.component.css',
})
export class StoryManagementComponent {
  stories: IContentDetails[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private storyService: StoryService
  ) {}

  ngOnInit(): void {
    this.loadStories();
  }

  loadStories() {
    this.storyService.getAllStories().subscribe({
      next: (data) => {
        this.stories = data;
        console.log('Stories loaded:', this.stories);
      },
      error: (err) => {
        console.error('Failed to load stories:', err);
      },
    });
  }

  deleteStory(id: number): void {
    if (!confirm('هل أنت متأكد من حذف هذه القصة؟')) {
      return;
    }

    this.storyService.deleteVideo(id).subscribe({
      next: () => {
        alert('تم حذف القصة بنجاح');

        this.stories = this.stories.filter((story) => story.contentID !== id);
      },
      error: (err) => {
        console.error('خطأ في حذف القصة', err);
        alert('حدث خطأ أثناء حذف القصة');
      },
    });
  }

  navigateToAddStory() {
    this.router.navigate(['/storyManage/add']);
  }

  navigateToEditStory(storyId: number) {
    this.router.navigate(['/storyManage/edit', storyId]);
  }
}
