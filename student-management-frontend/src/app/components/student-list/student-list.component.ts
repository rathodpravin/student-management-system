import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  private service = inject(StudentService);

  students: Student[] = [];
  search = '';
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;
  loading = false;
  errorMessage = '';
  successMessage = '';

  private search$ = new Subject<string>();

  ngOnInit(): void {
    this.loadStudents();
    // wait 400ms after typing stops, then search (avoids a request per keystroke)
    this.search$.pipe(debounceTime(400), distinctUntilChanged()).subscribe(() => {
      this.page = 0;
      this.loadStudents();
    });
  }

  onSearchChange(): void {
    this.search$.next(this.search);
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.service.getAll(this.search, this.page, this.size).subscribe({
      next: res => {
        this.students = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load students. Is the backend running on port 8080?';
        this.loading = false;
      }
    });
  }

  goToPage(p: number): void {
    if (p < 0 || p >= this.totalPages) return;
    this.page = p;
    this.loadStudents();
  }

  onSizeChange(): void {
    this.page = 0;
    this.loadStudents();
  }

  deleteStudent(s: Student): void {
    if (!confirm(`Delete ${s.firstName} ${s.lastName}?`)) return;
    this.service.delete(s.id!).subscribe({
      next: () => {
        this.successMessage = 'Student deleted successfully';
        setTimeout(() => (this.successMessage = ''), 3000);
        // if last item on the page was deleted, go back one page
        if (this.students.length === 1 && this.page > 0) this.page--;
        this.loadStudents();
      },
      error: err => (this.errorMessage = err.error?.message ?? 'Delete failed')
    });
  }
}
