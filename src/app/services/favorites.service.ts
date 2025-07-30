import { Injectable } from '@angular/core';
import { IVideo } from '../Models/ivideo';
import { IStory } from '../Models/istory';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private favoriteVideos: IVideo[] = [];
  private favoriteStories: IStory[] = [];

  addVideo(video: IVideo) {
    if (!this.favoriteVideos.some(v => v.id === video.id)) {
      this.favoriteVideos.push(video);
    }
  }

  removeVideo(videoId: number) {
    this.favoriteVideos = this.favoriteVideos.filter(v => v.id !== videoId);
  }

  getFavoriteVideos(): IVideo[] {
    return this.favoriteVideos;
  }

  addStory(story: IStory) {
    if (!this.favoriteStories.some(s => s.id === story.id)) {
      this.favoriteStories.push(story);
    }
  }

  removeStory(storyId: number) {
    this.favoriteStories = this.favoriteStories.filter(s => s.id !== storyId);
  }

  getFavoriteStories(): IStory[] {
    return this.favoriteStories;
  }
  getFavorites(): any[] {
  const videoFavorites = this.favoriteVideos.map(v => ({
    ...v,
    type: 'video'
  }));

  const storyFavorites = this.favoriteStories.map(s => ({
    ...s,
    type: 'story'
  }));

  return [...videoFavorites, ...storyFavorites];
  }
  isVideoFavorite(videoId: number): boolean {
  return this.favoriteVideos.some(v => v.id === videoId);
  }

  isStoryFavorite(storyId: number): boolean {
    return this.favoriteStories.some(s => s.id === storyId);
  }
}
