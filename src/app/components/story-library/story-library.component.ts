import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IStory } from '../../Models/istory';
import { StoryService } from '../../services/story.service';
import { FavoriteService } from '../../services/favorites.service';


@Component({
  selector: 'app-story-library',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './story-library.component.html',
  styleUrl: './story-library.component.css'
})
export class StoryLibraryComponent implements OnInit {
  stories: IStory[] = [];
  favoriteIds = new Set<number>();
  filteredStories: IStory[] = [];
  searchTerm: string = '';
  constructor(
    private storyService: StoryService,
    private favoriteService: FavoriteService
  ) {}

  ngOnInit(): void {
    this.loadStories();
    this.loadFavorites();
  }

  loadStories() {
    this.storyService.getAllStories().subscribe(stories => {
      this.stories = stories;
      this.markFavorites();
      this.filteredStories = [...this.stories];
    });
  }

  loadFavorites() {
    this.favoriteService.getMyFavorites().subscribe(favs => {
      this.favoriteIds = new Set(favs.map((f: { contentID: any; }) => f.contentID));
      this.markFavorites();
    });
  }

  markFavorites() {
    this.stories.forEach(story => {
      story.isFavorite = this.favoriteIds.has(story.contentID);
    });
  }

  toggleFavorite(story: IStory) {
    if (story.isFavorite) {
      this.favoriteService.removeFromFavorite(story.contentID).subscribe(() => {
        story.isFavorite = false;
        this.favoriteIds.delete(story.contentID);
      });
    } else {
      this.favoriteService.addToFavorite(story.contentID).subscribe(() => {
        story.isFavorite = true;
        this.favoriteIds.add(story.contentID);
      });
    }
  }

  filterFavorites() {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      this.filteredStories = [...this.stories];  // لو مربع البحث فاضي عرض كل القصص
    } else {
      this.filteredStories = this.stories.filter(story =>
        story.title.toLowerCase().includes(term)  // فلترة القصص حسب العنوان
      );
    }
  }
}
