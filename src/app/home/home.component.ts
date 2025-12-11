import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';
import { RouterModule } from '@angular/router';
import { HobbyPipe } from '../pipes/hobby.pipe';
@Component({
   selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HobbyPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  students$: Observable<Student[]>;
  constructor(private svc: StudentService) {
    this.students$ = this.svc.getAll();
  }
}
