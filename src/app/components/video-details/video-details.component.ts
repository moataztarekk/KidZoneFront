import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FavoriteService } from '../../services/favorites.service';
import { IVideo } from '../../Models/ivideo';
import { VideoService } from '../../services/video.service';
import { IVideoDetails } from '../../Models/ivideo-details';
import { IContentDetails } from '../../Models/icontent-details';


@Component({
  selector: 'app-video-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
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

  constructor(private route: ActivatedRoute, private favoriteService: FavoriteService, private videoService: VideoService) {}

  ngOnInit(): void {
    this.videoId = Number(this.route.snapshot.paramMap.get('id'));
    this.videoService.getVideoById(this.videoId).subscribe((video) => {
      this.video = video;
    });
  }

  like(): void {
    if (!this.video) return;
    if (!this.video.likes) this.video.likes = 0;
    if (!this.video.dislikes) this.video.dislikes = 0;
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
    if (!this.video.likes) this.video.likes = 0;
    if (!this.video.dislikes) this.video.dislikes = 0;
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
    if (!this.video.comments) this.video.comments = [];
    this.video.comments.push({
      user: this.currentUser,
      content: this.newComment.trim()
    });
    this.newComment = '';
  }
  // المفضلة: استخدم contentID بدلاً من id
  checkFavorite(): void {
    if (this.video) {
      this.isFavorite = this.favoriteService.isVideoFavorite(this.video.contentID);
    }
  }

  toggleFavorite(): void {
    if (!this.video) return;
    if (this.isFavorite) {
      this.favoriteService.removeVideo(this.video.contentID);
    } else {
      this.favoriteService.addVideo(this.video);
    }
    this.isFavorite = !this.isFavorite;
  }
}
