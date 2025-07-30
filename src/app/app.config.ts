import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { VideoLibraryComponent } from './components/video-library/video-library.component';
import { VideoDetailsComponent } from './components/video-details/video-details.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};
