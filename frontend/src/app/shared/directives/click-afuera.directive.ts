import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Output
} from '@angular/core';

@Directive({
  selector: '[appClickAfuera]',
  standalone: true
})
export class ClickAfueraDirective {

  @Output() appClickAfuera = new EventEmitter<void>();

  constructor(private elemento: ElementRef) {}

  @HostListener('document:click', ['$event'])
  detectarClick(evento: MouseEvent): void {
    if (!this.elemento.nativeElement.contains(evento.target)) {
      this.appClickAfuera.emit();
    }
  }
}
