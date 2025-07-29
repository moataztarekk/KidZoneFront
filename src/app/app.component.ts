import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoManagementComponent } from './components/video-management/video-management.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AddVideoComponent } from './components/add-video/add-video.component';
import { EditVideoComponent } from './components/edit-video/edit-video.component';
import { StoryManagementComponent } from './components/story-management/story-management.component';
import { AddStoryComponent } from './components/add-story/add-story.component';
import { EditStoryComponent } from './components/edit-story/edit-story.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    VideoManagementComponent,
    SidebarComponent,
    AddVideoComponent,
    EditVideoComponent,
    StoryManagementComponent,
    AddStoryComponent,
    EditStoryComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'KidZone';
}
