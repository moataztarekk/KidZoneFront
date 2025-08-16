import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IVideoDetails } from '../Models/ivideo-details';
import { Observable } from 'rxjs';
import { IcreateVideoDto } from '../Models/icreate-video-dto';
import { ICategory } from '../Models/icategory';
import { IVideo } from '../Models/ivideo';
import { IContentDetails } from '../Models/icontent-details';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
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

  getAllVideos(): Observable<IVideoDetails[]> {
    return this.http.get<IVideoDetails[]>(`${this.baseUrl}/Content/videos`);
  }

  addVideo(video: IcreateVideoDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/Content/video`, video, {
      headers: this.getHeaders(),
    });
  }

  getCategories(): Observable<ICategory[]> {
    return this.http.get<ICategory[]>(`${this.baseUrl}/Category`);
  }

  deleteVideo(id: number) {
    return this.http.delete(`${this.baseUrl}/Content/${id}`, {
      headers: this.getHeaders(),
    });
  }

  getVideoById(id: number): Observable<IVideo> {
    return this.http.get<IVideo>(`${this.baseUrl}/Content/${id}`);
  }

  updateVideo(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/Content/video/${id}`, data, {
      headers: this.getHeaders(),
    });
  }
}
