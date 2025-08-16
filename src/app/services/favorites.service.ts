import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Injectable } from '@angular/core';
import { IVideo } from '../Models/ivideo';
import { BehaviorSubject, Observable } from 'rxjs';
import { IStory } from '../Models/istory';
import { IVideoDetails } from '../Models/ivideo-details';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
    private token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtb2F0YXp6QGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiMWNlZDFkY2QtNDI1Yi00YTQ1LTg3MDEtZDE2ODgwNTg1ZmZjIiwidWlkIjoiMWNlZDFkY2QtNDI1Yi00YTQ1LTg3MDEtZDE2ODgwNTg1ZmZjIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoibW9hdGF6ekBnbWFpbC5jb20iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJQYXJlbnQiLCJleHAiOjE3NTUzNzcyNTIsImlzcyI6IktpZFpvbmVBUEkiLCJhdWQiOiJLaWRab25lVXNlciJ9.42YJxTksV_8xpQWJeOpgFqQuc9KDqQmZcubuLZYUWrA';

  private headers = new HttpHeaders({
    'Authorization': `Bearer ${this.token}`
  });
  private favoriteVideos: IVideo[] = [];
  private favoriteStories: IStory[] = [];
  constructor(private http: HttpClient) {}

  addVideo(video: IVideo) {
    if (!this.favoriteVideos.some(v => v.contentID === video.contentID)) {
      this.favoriteVideos.push(video);
    }
  }

  removeVideo(videoId: number) {
    this.favoriteVideos = this.favoriteVideos.filter(v => v.contentID !== videoId);
  }

  getFavoriteVideos(): IVideo[] {
    return this.favoriteVideos;
  }

  addStory(story: IStory) {
    if (!this.favoriteStories.some(s => s.contentID === story.contentID)) {
      this.favoriteStories.push(story);
    }
  }

  removeStory(storyId: number) {
    this.favoriteStories = this.favoriteStories.filter(s => s.contentID !== storyId);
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
  return this.favoriteVideos.some(v => v.contentID === videoId);
  }

  isStoryFavorite(storyId: number): boolean {
    return this.favoriteStories.some(s => s.contentID === storyId);
  }



  addToFavorite(storyId: number): Observable<any> {
    return this.http.post('http://kidzone.runasp.net/api/Favorite/add', { contentID: storyId }, { headers: this.headers });
  }

  removeFromFavorite(storyId: number): Observable<any> {
    return this.http.delete(`http://kidzone.runasp.net/api/Favorite/remove/${storyId}`, { headers: this.headers });
  }

  getMyFavorites(): Observable<IStory[]> {
    return this.http.get<IStory[]>('http://kidzone.runasp.net/api/Favorite/my-favorites', { headers: this.headers });
  }
}
