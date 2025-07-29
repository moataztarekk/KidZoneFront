import { Routes } from '@angular/router';
import { VideoManagementComponent } from './components/video-management/video-management.component';
import { AddVideoComponent } from './components/add-video/add-video.component';
import { EditVideoComponent } from './components/edit-video/edit-video.component';
import { StoryManagementComponent } from './components/story-management/story-management.component';
import { AddStoryComponent } from './components/add-story/add-story.component';
import { EditStoryComponent } from './components/edit-story/edit-story.component';

export const routes: Routes = [
  { path: 'videoManage', component: VideoManagementComponent },
  { path: 'videoManage/add', component: AddVideoComponent },
  { path: 'videoManage/edit', component: EditVideoComponent },
  { path: 'storyManage', component: StoryManagementComponent },
  { path: 'storyManage/add', component: AddStoryComponent },
  { path: 'storyManage/edit', component: EditStoryComponent },
  { path: '', redirectTo: 'videoManage', pathMatch: 'full' },
  { path: '**', redirectTo: 'videoManage' },
];
