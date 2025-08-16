import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { IContentDetails } from '../Models/icontent-details';
import { ICreateStoryDto } from '../Models/icreate-story-dto';
import { ICategory } from '../Models/icategory';
import { IStory } from '../Models/istory';

@Injectable({
  providedIn: 'root',
})
export class StoryService {
  private baseUrl = 'http://kidzone.runasp.net/api';

  constructor(private http: HttpClient) {}

  private token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJoZWJhQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiZDUzMTEzZGYtMjI1ZC00NGJhLWFhYzItZTVmNzg4ZTdmMDNkIiwidWlkIjoiZDUzMTEzZGYtMjI1ZC00NGJhLWFhYzItZTVmNzg4ZTdmMDNkIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoiaGViYUBnbWFpbC5jb20iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJBZG1pbiIsImV4cCI6MTc1NTM5MzExNSwiaXNzIjoiS2lkWm9uZUFQSSIsImF1ZCI6IktpZFpvbmVVc2VyIn0.8l5wFQMf7hH9TmoRlnDvPcy6lZc_kyK874hEb08_Ies';

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });
  }

  getAllStories(): Observable<any[]> {
    return this.http.get<IContentDetails[]>(`${this.baseUrl}/Content/stories`);
  }

  deleteVideo(id: number) {
    return this.http.delete(`${this.baseUrl}/Content/${id}`, {
      headers: this.getHeaders(),
    });
  }

  addStory(story: ICreateStoryDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/Content/story`, story, {
      headers: this.getHeaders(),
    });
  }

  getCategories(): Observable<ICategory[]> {
    return this.http.get<ICategory[]>(`${this.baseUrl}/Category`);
  }

  getVideoById(id: number): Observable<IContentDetails> {
    return this.http.get<IContentDetails>(`${this.baseUrl}/Content/${id}`);
  }
  getStoryById(id: number): Observable<IStory> {
    return this.http.get<IStory>(`${this.baseUrl}/Content/${id}`);
  }

  updateStory(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/Content/story/${id}`, data, {
      headers: this.getHeaders(),
    });
  }
}
