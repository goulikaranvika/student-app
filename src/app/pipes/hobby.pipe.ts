import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hobby',
  standalone: true
})
export class HobbyPipe implements PipeTransform {
  transform(hasHobby: boolean, hobby?: string): string {
    if (!hasHobby) return 'No hobby';
    return hobby && hobby.trim().length ? hobby : 'No hobby';
  }
}
