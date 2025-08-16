import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLinkActive,
  RouterModule,
} from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { IVideoDetails } from '../../Models/ivideo-details';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-video-management',
  standalone: true,
  imports: [
    RouterModule,
    RouterLinkActive,
    CommonModule,
    FormsModule,
    SidebarComponent,
  ],
  templateUrl: './video-management.component.html',
  styleUrl: './video-management.component.css',
})
export class VideoManagementComponent {
  videos: IVideoDetails[] = [];
  loading = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private videoService: VideoService
  ) {}

  ngOnInit() {
    this.videoService.getAllVideos().subscribe({
      next: (data) => {
        this.videos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching videos:', err);
        this.videos = [];
        this.loading = false;
      },
    });
  }

  getYoutubeThumbnail(url: string): string {
    const videoIdMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:[&?]|$)/);
    return videoIdMatch
      ? `https://img.youtube.com/vi/${videoIdMatch[1]}/0.jpg`
      : 'assets/default-thumbnail.jpg';
  }

  deleteVideo(id: number): void {
    if (!confirm('هل أنت متأكد من حذف هذا الفيديو؟')) {
      return;
    }

    this.videoService.deleteVideo(id).subscribe({
      next: () => {
        alert('تم حذف الفيديو بنجاح');

        this.videos = this.videos.filter((video) => video.contentID !== id);
      },
      error: (err) => {
        console.error('خطأ في حذف الفيديو', err);
        alert('حدث خطأ أثناء حذف الفيديو');
      },
    });
  }

  navigateToAddVideo() {
    this.router.navigate(['/videoManage/add']);
  }
  navigateToEditVideo(videoId: number) {
    this.router.navigate(['/videoManage/edit', videoId]);
  }
}
