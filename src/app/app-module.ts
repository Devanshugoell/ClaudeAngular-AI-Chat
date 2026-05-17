import { ErrorHandler, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

import { App } from './app';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { WelcomeScreenComponent } from './components/welcome-screen/welcome-screen.component';
import { ChatContainerComponent } from './components/chat-container/chat-container.component';
import { MessageComponent } from './components/message/message.component';
import { ArtifactCanvasComponent } from './components/artifact-canvas/artifact-canvas.component';
import { AppErrorHandlerService } from './services/app-error-handler.service';

@NgModule({
  declarations: [
    App,
    SidebarComponent,
    WelcomeScreenComponent,
    ChatContainerComponent,
    MessageComponent,
    ArtifactCanvasComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    FormsModule,
    ButtonModule,
    TooltipModule,
    AvatarModule,
    BadgeModule,
    ProgressSpinnerModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: AppErrorHandlerService },
    providePrimeNG({
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.app-dark' },
      },
    }),
  ],
  bootstrap: [App],
})
export class AppModule {}
