import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customUppercase'
})
export class CustomUppercasePipe implements PipeTransform {

  transform(value: string, addPrefix?: boolean): string {
    if (!value) {
      return '';
    }
    const uppercased = value.toUpperCase();
    return addPrefix ? `>>> ${uppercased} <<<` : uppercased;
  }

}
