import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  studentId: number | null = null;
  isEdit = false;
  saving = false;
  errorMessage = '';
  serverFieldErrors: Record<string, string> = {};

  courses = ['B.Tech', 'M.Tech', 'B.Sc', 'M.Sc', 'BCA', 'MCA', 'MBA', 'B.Com'];

  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[0-9]{10,15}$/)]],
    dateOfBirth: [''],
    course: ['', Validators.required],
    department: [''],
    address: ['', Validators.maxLength(255)]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.studentId = +id;
      this.service.getById(this.studentId).subscribe({
        next: s => this.form.patchValue(s as any),
        error: () => (this.errorMessage = 'Student not found')
      });
    }
  }

  isInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.serverFieldErrors = {};

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: Student = {
      firstName: raw.firstName!,
      lastName: raw.lastName!,
      email: raw.email!,
      phone: raw.phone || undefined,
      dateOfBirth: raw.dateOfBirth || undefined,   // empty string -> omit (Java LocalDate can't parse "")
      course: raw.course!,
      department: raw.department || undefined,
      address: raw.address || undefined
    };

    this.saving = true;
    const request$ = this.isEdit
      ? this.service.update(this.studentId!, payload)
      : this.service.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/students']),
      error: err => {
        this.saving = false;
        this.errorMessage = err.error?.message ?? 'Could not save student';
        this.serverFieldErrors = err.error?.fieldErrors ?? {};
      }
    });
  }
}
