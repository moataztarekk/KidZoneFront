import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IStory } from '../../Models/istory';
import { FavoriteService } from '../../services/favorites.service';


@Component({
  selector: 'app-story-details',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './story-details.component.html',
  styleUrl: './story-details.component.css'
})
export class StoryDetailsComponent implements OnInit {
  storyId: number = 0;
  story?: IStory;
  newComment: string = '';
  username: string = 'معتز';
  likes: number = 0;
  dislikes: number = 0;
  selectedLike: 'like' | 'dislike' | null = null;

  stories: IStory[] = [
      {
        id: 1,
        title: 'A',
        description: 'AAAAAA',
        content: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        ageGroup: '6-9',
      imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'مفيد' },
        { user: 'معتز', text: 'مفيد جدا' }
      ],
      isFavorite: false,
      },
      {
        id: 2,
        title: 'B',
        description: 'BBBBBB',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '10+',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'مفيد' },
        { user: 'معتز', text: 'مفيد جدا' }
      ],
      isFavorite: false,
      },
      {
        id: 3,
        title: 'C',
        description: 'CCCCCCCC',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '3-5',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'مفيد' },
        { user: 'معتز', text: 'مفيد جدا' }
      ],
      isFavorite: false,
      },
      {
        id: 4,
        title: 'D',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'مفيد' },
        { user: 'معتز', text: 'مفيد جدا' }
      ],
      isFavorite: false,
      },
    ];

  constructor(private route: ActivatedRoute,private favoriteService: FavoriteService) {}

  ngOnInit(): void {
    this.storyId = Number(this.route.snapshot.paramMap.get('id'));
    this.story = this.stories.find(s => s.id === this.storyId);

    if (this.story) {
      this.story.isFavorite = this.favoriteService.isStoryFavorite(this.story.id);
    }
  }
  addComment() {
    if (this.newComment.trim() && this.story) {
      this.story.comments.push({ user: this.username, text: this.newComment.trim() });
      this.newComment = '';
    }
  }

  toggleFavorite(): void {
    if (!this.story) return;

    if (this.favoriteService.isStoryFavorite(this.story.id)) {
      this.favoriteService.removeStory(this.story.id);
      this.story.isFavorite = false;
    } else {
      this.favoriteService.addStory(this.story);
      this.story.isFavorite = true;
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
