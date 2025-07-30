import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { RouterModule, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { VideoLibraryComponent } from "./video-library/video-library.component";
import { VideoDetailsComponent } from "./video-details/video-details.component";
import { StoryLibraryComponent } from "./story-library/story-library.component";
import { StoryDetailsComponent } from './story-details/story-details.component';
import { FavoritesComponent } from './favorites/favorites.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule,
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    VideoLibraryComponent,
    VideoDetailsComponent,
    StoryLibraryComponent,
    StoryDetailsComponent,
    FavoritesComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'KidZone';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
  }
}
