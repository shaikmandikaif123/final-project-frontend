import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

bootstrapApplication(AppComponent, {
  providers: [

    provideRouter(routes),

    provideHttpClient(withInterceptorsFromDi()),

    importProvidersFrom(
      BrowserModule,
      FormsModule,
      ReactiveFormsModule
    )

  ]
}).catch(err => console.error(err));