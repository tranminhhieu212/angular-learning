import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterArray'
})
export class FilterArrayPipe implements PipeTransform {

  transform<T>(items: T[], searchText: string, property?: keyof T): T[] {
    if (!items || !items.length) {
      return [];
    }
    if (!searchText) {
      return items;
    }

    searchText = searchText.toLowerCase();

    return items.filter(item => {
      if (property) {
        const value = item[property];
        return String(value).toLowerCase().includes(searchText);
      }
      return String(item).toLowerCase().includes(searchText);
    });
  }

}
