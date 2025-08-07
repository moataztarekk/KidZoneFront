import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
searchQuery = '';

  topVideos = [
    { title: 'Prophet Stories', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'Science for Kids', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'Legends & Myths', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'Legends & Myhs', thumbnail: 'https://pic.pnnet.dev/256x256' }
  ];

  topStories = [
    { title: 'Bedtime Hero', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'Kindness Counts', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'The Brave Child', thumbnail: 'https://pic.pnnet.dev/256x256' },
    { title: 'The Brave Chid', thumbnail: 'https://pic.pnnet.dev/256x256' }
  ];

  features = [
  { title: 'آمن للأطفال', desc: 'محتوى خاضع للمراجعة بعناية لضمان الأمان العقلي والسلوكي.', icon: '../../../assets/logo.png' },
  { title: 'محتوى تعليمي', desc: 'دروس تفاعلية وقصص تعليمية تغني عقل الطفل.', icon: '../../../assets/logo.png' },
  { title: 'ترفيه هادف', desc: 'فيديوهات ممتعة ومسلية بتوجيه تربوي.', icon: '../../../assets/logo.png' },
  { title: 'راحة بال للأهالي', desc: 'تتبع تقدم الطفلة.', icon: '../../../assets/logo.png' }
];

  filter(category: string): void {
    console.log('الفئة المختارة:', category);
  }
}
