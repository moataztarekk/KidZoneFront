import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IStory } from '../../Models/istory';
import { FavoriteService } from '../../services/favorites.service';

@Component({
  selector: 'app-story-library',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './story-library.component.html',
  styleUrl: './story-library.component.css'
})
export class StoryLibraryComponent implements OnInit {
  selectedAgeGroup: string = '';
  stories: IStory[] = [
      {
        id: 1,
        title: 'A',
        description: 'AAAAAA',
        content: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        ageGroup: '6-9',
      imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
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
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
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
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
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
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 5,
        title: 'E',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 6,
        title: 'F',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 7,
        title: 'G',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 8,
        title: 'H',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 9,
        title: 'I',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 10,
        title: 'J',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 11,
        title: 'K',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 12,
        title: 'L',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 13,
        title: 'M',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      },
      {
        id: 14,
        title: 'N',
        description: 'DDDDD',
        content: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
        ageGroup: '6-9',
        imageUrl: 'https://pic.pnnet.dev/256x256',
        comments: [
        { user: 'احمد', text: 'Great story!' },
        { user: 'معتز', text: 'Very inspiring!' }
      ],
      isFavorite: false,
      }
    ];
  filteredStories: IStory[] = [];
  constructor(private favoriteService: FavoriteService) {}
  ngOnInit(): void {
    this.filterStories();
  }

  filterStories(): void {
    this.filteredStories = this.selectedAgeGroup
      ? this.stories.filter(s => s.ageGroup === this.selectedAgeGroup)
      : this.stories;
  }
    toggleFavorite(story: IStory): void {
    if (this.isFavorite(story.id)) {
      this.favoriteService.removeStory(story.id);
    } else {
      this.favoriteService.addStory(story);
    }
  }

  isFavorite(storyId: number): boolean {
    return this.favoriteService.getFavoriteStories().some(s => s.id === storyId);
  }
}
