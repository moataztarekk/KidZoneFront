import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IVideo } from '../Models/ivideo';

@Injectable({ providedIn: 'root' })
export class VideoService {
  private apiUrl = 'http://kidzone.runasp.net/api/Content/videos';

  constructor(private http: HttpClient) {}

  getVideos(): Observable<IVideo[]> {
    return this.http.get<IVideo[]>(this.apiUrl);
  }

  getVideoById(id: number): Observable<IVideo | undefined> {
    return this.getVideos().pipe(
      map((videos: IVideo[]) => videos.find(v => v.contentID === id))
    );
  }
}
