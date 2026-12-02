import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'limitarTexto',
  standalone: true
})
export class LimitarTextoPipe implements PipeTransform {

  transform(texto: string, limite: number = 150): string {
    if (!texto) {
      return '';
    }

    if (texto.length <= limite) {
      return texto;
    }

    return texto.substring(0, limite).trimEnd() + '...';
  }
}
