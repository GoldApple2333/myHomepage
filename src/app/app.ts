import { Component, signal } from '@angular/core';

@Component({
  host: {
    '(document:click)': 'closeSocialMenu()',
    '(document:keydown.escape)': 'closeSocialMenu()',
  },
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly socialOpen = signal(false);

  protected closeSocialMenu(): void {
    this.socialOpen.set(false);
  }

  protected toggleSocialMenu(): void {
    this.socialOpen.update(isOpen => !isOpen);
  }

  protected onAvatarError(event: Event): void {
    (event.currentTarget as HTMLImageElement).hidden = true;
  }
}
