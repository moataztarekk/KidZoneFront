import { Routes } from '@angular/router';
import { VideoManagementComponent } from './components/video-management/video-management.component';
import { AddVideoComponent } from './components/add-video/add-video.component';
import { EditVideoComponent } from './components/edit-video/edit-video.component';
import { StoryManagementComponent } from './components/story-management/story-management.component';
import { AddStoryComponent } from './components/add-story/add-story.component';
import { EditStoryComponent } from './components/edit-story/edit-story.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';

import { ThankYouComponent } from './components/thank-you/thank-you.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'videoManage', component: VideoManagementComponent },
  { path: 'videoManage/add', component: AddVideoComponent },
  { path: 'videoManage/edit', component: EditVideoComponent },
  { path: 'storyManage', component: StoryManagementComponent },
  { path: 'storyManage/add', component: AddStoryComponent },
  { path: 'storyManage/edit', component: EditStoryComponent },


  {
    path: 'subscription',
    loadComponent: () =>
      import('./components/subscription/subscription.component').then(
        (c) => c.SubscriptionComponent
      ),
  },
  {
    path: 'payment',
    loadComponent: () =>
      import('./components/payment/payment.component').then(
        (c) => c.PaymentComponent
      ),
  },
  { path: 'thank-you', component: ThankYouComponent },
    { path: '', redirectTo: 'videoManage', pathMatch: 'full' },
  { path: '**', redirectTo: 'videoManage' },
];
