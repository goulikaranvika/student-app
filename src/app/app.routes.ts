import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddStudentComponent } from './add-student/add-student.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add', component: AddStudentComponent },
  { path: '**', redirectTo: '' }
];
