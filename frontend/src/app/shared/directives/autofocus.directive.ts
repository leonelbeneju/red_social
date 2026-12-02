import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
  standalone: true
})
export class AutofocusDirective implements AfterViewInit {

  constructor(private elemento: ElementRef) {}

  ngAfterViewInit(): void {
    this.elemento.nativeElement.focus();
  }
}
