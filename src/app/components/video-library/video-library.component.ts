import { IVideoDetails } from './../../Models/ivideo-details';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FavoriteService } from '../../services/favorites.service';
import { IVideo } from '../../Models/ivideo';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-video-library',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule ],
  templateUrl: './video-library.component.html',
  styleUrl: './video-library.component.css'
})

export class VideoLibraryComponent implements OnInit{
  selectedCategory = '';
  filteredVideos: IVideoDetails[] = [];
  favoriteVideoIds: number[] = [];
  videos: IVideoDetails[] = [];
  categories: string[] = [];

  constructor(private favoriteService: FavoriteService, private videoService: VideoService) {}

  ngOnInit(): void {
    this.videoService.getAllVideos().subscribe((data) => {
      this.videos = data;
      // جمع كل التصنيفات من جميع الفيديوهات بدون تكرار
      const allCategories = this.videos.flatMap(v => v.categories || []);
      this.categories = Array.from(new Set(allCategories)).filter(Boolean);
      this.filterVideos();
    });
  }

  filterVideos() {
    this.filteredVideos = this.selectedCategory
      ? this.videos.filter((v) => v.categories && v.categories.includes(this.selectedCategory))
      : this.videos;
  }

  toggleFavorite(video: IVideo) {
    if (this.isFavorite(video.contentID)) {
      this.favoriteService.removeVideo(video.contentID);
    } else {
      this.favoriteService.addVideo(video);
    }
  }

  isFavorite(videoId: number): boolean {
    return this.favoriteService.getFavoriteVideos().some((v) => v.contentID === videoId);
  }
}
