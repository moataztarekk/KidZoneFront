import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FavoriteService } from '../../services/favorites.service';
import { IVideo } from '../../Models/ivideo';

@Component({
  selector: 'app-video-library',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule ],
  templateUrl: './video-library.component.html',
  styleUrl: './video-library.component.css'
})

export class VideoLibraryComponent implements OnInit{
  selectedAgeGroup = '';
  filteredVideos: IVideo[] = [];
  favoriteVideoIds: number[] = [];
  videos: IVideo[] = [
    {
      id: 1,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 2,
      title: 'Science for Kids',
      url: 'https://www.w3schools.com/html/movie.mp4',
      ageGroup: '6-9',
      likes: 0,
      dislikes: 0,
      views: 500,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 3,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 4,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 5,
      title: 'Science for Kids',
      url: 'https://www.w3schools.com/html/movie.mp4',
      ageGroup: '6-9',
      likes: 0,
      dislikes: 0,
      views: 500,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 6,
      title: 'Science for Kids',
      url: 'https://www.w3schools.com/html/movie.mp4',
      ageGroup: '10+',
      likes: 0,
      dislikes: 0,
      views: 500,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 7,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 8,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 9,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 10,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    },
    {
      id: 11,
      title: 'Learn Numbers',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      ageGroup: '3-5',
      likes: 0,
      dislikes: 0,
      views: 200,
      comments: [
        { user: 'احمد', content: 'Interesting' },
        { user: 'معتز', content: 'Very helpful' }
      ]
    }
  ];
  constructor(private favoriteService: FavoriteService) {}
  ngOnInit(): void {
    this.filterVideos();
  }

  filterVideos() {
    this.filteredVideos = this.selectedAgeGroup
      ? this.videos.filter((v) => v.ageGroup === this.selectedAgeGroup)
      : this.videos;
  }

  toggleFavorite(video: IVideo) {
    if (this.isFavorite(video.id)) {
      this.favoriteService.removeVideo(video.id);
    } else {
      this.favoriteService.addVideo(video);
    }
  }

  isFavorite(videoId: number): boolean {
    return this.favoriteService.getFavoriteVideos().some((v) => v.id === videoId);
  }
}
