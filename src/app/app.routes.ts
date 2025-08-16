import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { UsersComponent } from './components/users/users.component';
import { ReportComponent } from './components/report/report.component';
import { HeroComponent } from './components/hero/hero.component';
import { ThankYouComponent } from './components/thank-you/thank-you.component';
import { VideoDetailsComponent } from './components/video-details/video-details.component';
import { VideoLibraryComponent } from './components/video-library/video-library.component';
import { StoryLibraryComponent } from './components/story-library/story-library.component';
import { StoryDetailsComponent } from './components/story-details/story-details.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { PaymentComponent } from './components/payment/payment.component';
import { EditCategoryComponent } from './components/edit-category/edit-category.component';
import { VideoManagementComponent } from './components/video-management/video-management.component';
import { EditVideoComponent } from './components/edit-video/edit-video.component';
import { AddCategoryComponent } from './components/add-category/add-category.component';
import { AddStoryComponent } from './components/add-story/add-story.component';
import { EditStoryComponent } from './components/edit-story/edit-story.component';
import { StoryManagementComponent } from './components/story-management/story-management.component';
import { HomeComponent } from './components/home/home.component';
import { CategoryComponent } from './components/category/category.component';


export const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full' },
  {path: 'login', component: LoginComponent },
  {path: 'register', component: RegisterComponent },
  {path: 'videoManage', component: VideoManagementComponent },
  {path: 'videoManage/add', component: EditVideoComponent },
  {path: 'videoManage/edit/:id', component: EditVideoComponent },
  {path: 'storyManage', component: StoryManagementComponent },
  {path: 'storyManage/add', component: AddStoryComponent },
  {path: 'storyManage/edit/:id', component: EditStoryComponent },
  {path: 'users', component: UsersComponent },
  {path: 'category', component: CategoryComponent },
  {path: 'add-category', component: AddCategoryComponent },
  {path: 'edit-category', component: EditCategoryComponent },
  {path:'report',component:ReportComponent},
  { path: 'hero', component: HeroComponent },
  { path: 'videos', component: VideoLibraryComponent },
  { path: 'video/:id', component: VideoDetailsComponent },
  { path: 'stories', component: StoryLibraryComponent },
  { path: 'story/:contentID', component: StoryDetailsComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'home', component: HomeComponent },

  // { path: 'payment', component: PaymentComponent },

  {
    path: 'subscription',
    loadComponent: () =>
      import('./components/subscription/subscription.component').then(
        (c) => c.SubscriptionComponent
      ),
  },
  // {
  //   path: 'payment',
  //   loadComponent: () =>
  //     import('./components/payment/payment.component').then(
  //       (c) => c.PaymentComponent
  //     ),
  // },
  { path: 'thank-you', component: ThankYouComponent },
  { path: '', redirectTo: 'videoManage', pathMatch: 'full' },
  { path: '**', redirectTo: 'videoManage' },
]
