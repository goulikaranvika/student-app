import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students$ = new BehaviorSubject<Student[]>([
    // two initial students as required
    { id: 1, name: 'Anvika', className: 'Class 6', gender: 'Female', hasHobby: true, hobby: 'Drawing', favoriteSubject: 'Science' },
    { id: 2, name: 'Shyli', className: 'Class 9', gender: 'Male', hasHobby: false, favoriteSubject: 'Maths' }
  ]);

  getAll(): Observable<Student[]> {
    return this.students$.asObservable();
  }

  add(student: Student) {
    const list = this.students$.getValue();
    student.id = list.length ? Math.max(...list.map(s => s.id)) + 1 : 1;
    this.students$.next([...list, student]);
  }
}

