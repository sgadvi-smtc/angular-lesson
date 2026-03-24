import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideStore} from '@ngrx/store';
import { routes } from './app.routes';
import { counterReducer } from './counter/state/counter.reduces';

export const appConfig: ApplicationConfig = {
  providers: [
    provideStore({
      counter:counterReducer
    }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
