import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private apiUrl = 'http://kidzone.runasp.net/api/Category';

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
  private token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJyYW5hQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiNzBjMDc3NGUtZjQyYi00Njk4LWFlYzYtYzQ0NzIwOTY3ODhlIiwidWlkIjoiNzBjMDc3NGUtZjQyYi00Njk4LWFlYzYtYzQ0NzIwOTY3ODhlIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoicmFuYUBnbWFpbC5jb20iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJBZG1pbiIsImV4cCI6MTc1NTM2NDMwMiwiaXNzIjoiS2lkWm9uZUFQSSIsImF1ZCI6IktpZFpvbmVVc2VyIn0.ywDTKYhIopyxy9G_OhwjhUuveewY1gIRXQScUZsL0PU';

private headers = new HttpHeaders({
  'Authorization': `Bearer ${this.token}`,
  'Content-Type': 'application/json'
});

createCategory(name: string): Observable<any> {
  const body = { name };
  return this.http.post<any>(`${this.apiUrl}`, body, { headers: this.headers });
}

deleteCategory(id: number): Observable<any> {
  return this.http.delete<any>(`${this.apiUrl}/${id}`, { headers: this.headers });
}
updateCategory(id: number, name: string) {
  const body = { id, name };

  return this.http.put<any>(`${this.apiUrl}/${id}`, body, { headers: this.headers });
}
}
