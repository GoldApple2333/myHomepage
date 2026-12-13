import { Component, ElementRef, inject, signal } from '@angular/core';

@Component({
  host: {
    '(document:pointerdown)': 'closeSocialMenuOnOutside($event)',
    '(document:keydown.escape)': 'closeSocialMenu()',
  },
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly hostElement = inject(ElementRef<HTMLElement>);
  protected readonly socialOpen = signal(false);

  protected closeSocialMenu(): void {
    this.socialOpen.set(false);
  }

  protected toggleSocialMenu(): void {
    this.socialOpen.update(isOpen => !isOpen);
  }

  protected closeSocialMenuOnOutside(event: PointerEvent): void {
    const target = event.target;
    if (target instanceof Node && !this.hostElement.nativeElement.contains(target)) {
      this.closeSocialMenu();
    }
  }

  protected onAvatarError(event: Event): void {
    (event.currentTarget as HTMLImageElement).hidden = true;
  }
}
