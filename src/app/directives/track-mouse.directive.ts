import { Directive, ElementRef, computed, inject, signal } from '@angular/core';
import { clamp } from './helpers';

@Directive({
  selector: '[trackMouse]',
  standalone: true,
  exportAs: 'trackMouse',
  host: {
    '(mousemove)': 'onMouseMove($event)',
    '[style.--mouse-x]': 'xPx()',
    '[style.--mouse-y]': 'yPx()',
  },
})
export class TrackMouseDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly x = signal(0);
  readonly y = signal(0);

  readonly xPx = computed(() => `${this.x()}px`);
  readonly yPx = computed(() => `${this.y()}px`);

  onMouseMove(event: MouseEvent): void {
    const rect = this.host.nativeElement.getBoundingClientRect();

    const relativeX = event.clientX - rect.left;
    const relativeY = event.clientY - rect.top;

    this.x.set(clamp(relativeX, 0, rect.width));
    this.y.set(clamp(relativeY, 0, rect.height));
  }
}