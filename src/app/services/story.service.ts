
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { IStory } from '../Models/istory';

@Injectable({
  providedIn: 'root'
})
export class StoryService {

  private apiUrl = 'http://kidzone.runasp.net/api/Content/stories';
  private apiUrl2 = 'http://kidzone.runasp.net/api/Content';
  constructor(private http: HttpClient) { }

  getStories(): Observable<IStory[]> {
    return this.http.get<IStory[]>(this.apiUrl);
  }

  getStoryById(id: number): Observable<IStory | undefined> {
    return this.http.get<IStory>(`${this.apiUrl2}/${id}`);
  }
}
