import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FavoriteService } from '../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent implements OnInit {
favorites: any[] = [];
constructor(private favoritesService: FavoriteService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favorites = this.favoritesService.getFavorites();
  }

  remove(item: any): void {
    if (item.type === 'video') {
      this.favoritesService.removeVideo(item.id);
    } else if (item.type === 'story') {
      this.favoritesService.removeStory(item.id);
    }
    this.loadFavorites();
  }
}
