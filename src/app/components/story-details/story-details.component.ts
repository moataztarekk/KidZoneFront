import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IStory } from '../../Models/istory';
import { StoryService } from '../../services/story.service';
import { IComment } from '../../Models/icomment';
import { HttpClient } from '@angular/common/http';
import { FeedbackService } from '../../services/feedback.service';
import { FavoriteService } from '../../services/favorites.service';


@Component({
  selector: 'app-story-details',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './story-details.component.html',
  styleUrl: './story-details.component.css'
})

export class StoryDetailsComponent implements OnInit {
  story?: IStory;
  isFav: boolean = false;
  favoriteIds = new Set<number>();
  stories: IStory[] = [];
  comments: IComment[] = [];
  commentText: string = '';
  isSubmitting: boolean = false;
  errorMessage: string = '';
  likes: number = 0;
  dislikes: number = 0;
  selectedLike: 'like' | 'dislike' | null = null;
  private apiBaseUrl = 'http://kidzone.runasp.net/api/Feedback';
// --------------------------
  constructor(
    private route: ActivatedRoute,
    private storyService: StoryService,
    private favoriteService: FavoriteService,
    private feedbackService: FeedbackService
  ) {}

  ngOnInit(): void {
    const contentID = Number(this.route.snapshot.paramMap.get('contentID'));

    this.loadFavorites();

    this.loadStory(contentID);
  }

  loadFavorites() {
    this.favoriteService.getMyFavorites().subscribe(favs => {
      this.favoriteIds = new Set(favs.map(f => f.contentID));
      this.updateStoryFavoriteStatus();
    });
  }

  loadStory(id: number) {
    this.storyService.getStoryById(id).subscribe(data => {
      this.story = data;
      this.updateStoryFavoriteStatus();
      // this.loadComments(id);
    });
  }

  updateStoryFavoriteStatus() {
    if (this.story) {
      this.story.isFavorite = this.favoriteIds.has(this.story.contentID);
      this.isFav = this.story.isFavorite;
    }
  }

  toggleFavorite(story: IStory) {
    if (story.isFavorite) {
      this.favoriteService.removeFromFavorite(story.contentID).subscribe(() => {
        story.isFavorite = false;
        this.favoriteIds.delete(story.contentID);
        this.isFav = false;
      });
    } else {
      this.favoriteService.addToFavorite(story.contentID).subscribe(() => {
        story.isFavorite = true;
        this.favoriteIds.add(story.contentID);
        this.isFav = true;
      });
    }
  }
  like() {
  if (this.selectedLike === 'like') {
    this.likes--;
    this.selectedLike = null;
  } else {
    if (this.selectedLike === 'dislike') this.dislikes--;
    this.likes++;
    this.selectedLike = 'like';
  }
}

dislike() {
  if (this.selectedLike === 'dislike') {
    this.dislikes--;
    this.selectedLike = null;
  } else {
    if (this.selectedLike === 'like') this.likes--;
    this.dislikes++;
    this.selectedLike = 'dislike';
  }
  }
}
