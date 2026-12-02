import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tiempoPublicacion',
  standalone: true
})
export class TiempoPublicacionPipe implements PipeTransform {

  transform(fecha: string | Date): string {
    if (!fecha) {
      return '';
    }

    const fechaPublicacion = new Date(fecha).getTime();

    if (isNaN(fechaPublicacion)) {
      return '';
    }

    const diferencia = Date.now() - fechaPublicacion;

    if (diferencia < 0) {
      return 'Justo ahora';
    }

    const minutos = Math.floor(diferencia / 60000);
    const horas = Math.floor(diferencia / 3600000);
    const dias = Math.floor(diferencia / 86400000);

    if (minutos < 1) {
      return 'Hace unos segundos';
    }

    if (minutos < 60) {
      return `Hace ${minutos} minutos`;
    }

    if (horas < 24) {
      return `Hace ${horas} horas`;
    }

    if (dias < 30) {
      return `Hace ${dias} días`;
    }

    const meses = Math.floor(dias / 30);

    if (meses < 12) {
      return `Hace ${meses} meses`;
    }

    const años = Math.floor(dias / 365);

    return `Hace ${años} años`;
  }
}
