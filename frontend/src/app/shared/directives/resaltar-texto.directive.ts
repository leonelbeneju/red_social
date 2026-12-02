import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appResaltarTexto]',
  standalone: true
})
export class ResaltarTextoDirective {

  constructor(
    private elemento: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  resaltar(): void {
    this.renderer.setStyle(
      this.elemento.nativeElement,
      'backgroundColor',
      '#e5f2e8'
    );

    this.renderer.setStyle(
      this.elemento.nativeElement,
      'transition',
      'background-color 0.3s ease'
    );
  }

  @HostListener('mouseleave')
  quitarResaltado(): void {
    this.renderer.removeStyle(
      this.elemento.nativeElement,
      'backgroundColor'
    );
  }
}
