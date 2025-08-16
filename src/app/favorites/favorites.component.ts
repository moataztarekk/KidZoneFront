import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { IStory } from '../Models/istory';
import { forkJoin } from 'rxjs';
import { StoryService } from '../services/story.service';
import { FavoriteService } from '../services/favorites.service';
import { IContentDetails } from '../Models/icontent-details';
// import { FavoriteService } from '../services/favorites.service';
//----------------------
@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent implements OnInit {
  favorites: IContentDetails[] = [];

  constructor(
    private favoriteService: FavoriteService,
    private storyService: StoryService
  ) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favoriteService.getMyFavorites().subscribe(favs => {
    if (!favs || favs.length === 0) {
      this.favorites = [];
      return;
    }

    const detailsRequests = favs.map(fav => this.storyService.getVideoById(fav.contentID));

    forkJoin(detailsRequests).subscribe(storiesDetails => {
      this.favorites = storiesDetails.filter((story): story is IContentDetails => story !== undefined);
    });
  });
  }

  removeFromFavorites(contentID: number) {
    this.favoriteService.removeFromFavorite(contentID).subscribe(() => {
      this.favorites = this.favorites.filter(item => item.contentID !== contentID);
    });
  }
}
