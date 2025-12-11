import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { StudentService } from '../services/student.service';
import { RouterModule, Router } from '@angular/router';
import { Student, ClassName } from '../models/student.model';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {

  classes: ClassName[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9'];
  subjects = ['Maths', 'Science', 'English', 'History', 'Geography'];

  // declare without initializing so we don't use `this.fb` before constructor runs
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {
    // initialize the form here, after FormBuilder is injected
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      className: ['', Validators.required],
      gender: ['', Validators.required],
      hasHobby: [false],
      hobby: [''],
      favoriteSubject: ['']
    });
  }

  // return a non-null control (use '!' to assert it's present)
  get name(): AbstractControl {
    return this.form.get('name')!;
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const fv = this.form.value;

    const newStudent: Student = {
      id: 0,
      name: fv.name,
      className: fv.className as ClassName,   // cast to match union type
      gender: fv.gender,
      hasHobby: fv.hasHobby,
      hobby: fv.hasHobby ? fv.hobby : undefined,
      favoriteSubject: fv.favoriteSubject || undefined
    };

    this.studentService.add(newStudent);
    this.router.navigateByUrl('/');
  }

  cancel() {
  this.form.reset();
}
}
