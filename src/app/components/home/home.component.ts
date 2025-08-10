import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
searchQuery = '';
  topVideos: any[] = [];
  topStories: any[] = [];
  features = [
    { title: 'آمن للأطفال', desc: 'محتوى خاضع للمراجعة بعناية لضمان الأمان العقلي والسلوكي.', icon: '../../../assets/logo.png' },
    { title: 'محتوى تعليمي', desc: 'دروس تفاعلية وقصص تعليمية تغني عقل الطفل.', icon: '../../../assets/logo.png' },
    { title: 'ترفيه هادف', desc: 'فيديوهات ممتعة ومسلية بتوجيه تربوي.', icon: '../../../assets/logo.png' },
    { title: 'راحة بال للأهالي', desc: 'تتبع تقدم الطفلة.', icon: '../../../assets/logo.png' }
  ];
  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.loadTopVideos();
    this.loadTopStories();
  }
  loadTopVideos() {
    this.http.get<any[]>('http://kidzone.runasp.net/api/Content/videos').subscribe({
      next: (data) => {
        this.topVideos = data.slice(0, 4);
      },
      error: (err) => {
        console.error('Failed to load videos', err);
        this.topVideos = [];
      }
    });
  }

  loadTopStories() {
    this.http.get<any[]>('http://kidzone.runasp.net/api/Content/stories').subscribe({
      next: (data) => {
        this.topStories = data.slice(0, 4);
      },
      error: (err) => {
        console.error('Failed to load stories', err);
        this.topStories = [];
      }
    });
  }

  goToVideoDetails(video: any) {
    this.router.navigate(['/video', video.contentID]);
  }

  goToStoryDetails(story: any) {
    this.router.navigate(['/story', story.contentID]);
  }
}














































