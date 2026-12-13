import { Component, ElementRef, inject } from '@angular/core';

@Component({
  host: {
    '(document:pointerdown)': 'closeSocialMenuOnOutside($event)',
  },
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly hostElement = inject(ElementRef<HTMLElement>);

  protected closeSocialMenuOnOutside(event: PointerEvent): void {
    const socialMenu = this.hostElement.nativeElement.querySelector('.social-menu') as HTMLDetailsElement | null;
    const target = event.target;

    if (!socialMenu || !(target instanceof Node) || socialMenu.contains(target)) {
      return;
    }

    socialMenu.open = false;

    const focusedElement = document.activeElement;
    if (focusedElement instanceof HTMLElement && socialMenu.contains(focusedElement)) {
      focusedElement.blur();
    }
  }

  protected onAvatarError(event: Event): void {
    (event.currentTarget as HTMLImageElement).hidden = true;
  }
}
