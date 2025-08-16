import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IComment } from '../Models/icomment';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private apiBaseUrl = 'http://kidzone.runasp.net/api/Feedback';
  private staticToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtb2F0YXp6QGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiMWNlZDFkY2QtNDI1Yi00YTQ1LTg3MDEtZDE2ODgwNTg1ZmZjIiwidWlkIjoiMWNlZDFkY2QtNDI1Yi00YTQ1LTg3MDEtZDE2ODgwNTg1ZmZjIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoibW9hdGF6ekBnbWFpbC5jb20iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJQYXJlbnQiLCJleHAiOjE3NTUzNzcyNTIsImlzcyI6IktpZFpvbmVBUEkiLCJhdWQiOiJLaWRab25lVXNlciJ9.42YJxTksV_8xpQWJeOpgFqQuc9KDqQmZcubuLZYUWrA';

  constructor(private http: HttpClient) {}

  // POST JSON object with textComment and contentID
  addComment(textComment: string, contentID: number): Observable<any> {
    const payload = {
      textComment,
      contentID
    };

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.staticToken}`,
      'Content-Type': 'application/json'
    });

    return this.http.post(`${this.apiBaseUrl}/AddComment`, payload, { headers });
  }
    getComments(contentID: number): Observable<IComment[]> {
    return this.http.get<IComment[]>(`${this.apiBaseUrl}/GetComments/${contentID}`);
  }


}
