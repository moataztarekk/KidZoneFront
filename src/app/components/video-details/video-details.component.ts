import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FavoriteService } from '../../services/favorites.service';
import { IVideo } from '../../Models/ivideo';


@Component({
  selector: 'app-video-details',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './video-details.component.html',
  styleUrl: './video-details.component.css'
})

export class VideoDetailsComponent implements OnInit {
  videoId: number = 0;
  video?: IVideo;
  selectedLike: 'like' | 'dislike' | null = null;
  newComment: string = '';
  currentUser: string = 'معتز';
  isFavorite: boolean = false;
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
    }
  ];

  constructor(private route: ActivatedRoute,private favoriteService: FavoriteService) {}

  ngOnInit(): void {
    this.videoId = Number(this.route.snapshot.paramMap.get('id'));
    this.video = this.videos.find((v) => v.id === this.videoId);
    this.checkFavorite();
  }
  checkFavorite(): void {
    if (this.video) {
      this.isFavorite = this.favoriteService.isVideoFavorite(this.video.id);
    }
  }

  toggleFavorite(): void {
    if (!this.video) return;

    if (this.isFavorite) {
      this.favoriteService.removeVideo(this.video.id);
    } else {
      this.favoriteService.addVideo(this.video);
    }

    this.isFavorite = !this.isFavorite;
  }
  like(): void {
    if (!this.video) return;
    if (this.selectedLike === 'like') {
      this.video.likes--;
      this.selectedLike = null;
    } else {
      if (this.selectedLike === 'dislike') {
        this.video.dislikes--;
      }
      this.video.likes++;
      this.selectedLike = 'like';
    }
  }

  dislike(): void {
    if (!this.video) return;
    if (this.selectedLike === 'dislike') {
      this.video.dislikes--;
      this.selectedLike = null;
    } else {
      if (this.selectedLike === 'like') {
        this.video.likes--;
      }
      this.video.dislikes++;
      this.selectedLike = 'dislike';
    }
  }

  addComment(): void {
    if (!this.newComment.trim() || !this.video) return;
    this.video.comments.push({
      user: this.currentUser,
      content: this.newComment.trim()
    });
    this.newComment = '';
  }
}
