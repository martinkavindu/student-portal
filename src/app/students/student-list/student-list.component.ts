import { Component, OnInit, inject } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { StudentDetailsComponent } from '../student-details/student-details.component';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatIconModule, RouterLink, MatButtonModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  private studentService = inject(StudentService);
private dialog = inject(MatDialog);
  simpleColumns = [
    { key: 'admissionNumber', label: 'Adm No' },
    { key: 'fullName',        label: 'Full Name' },
    { key: 'gender',          label: 'Gender' },
    { key: 'currentClass',    label: 'Class' },
    { key: 'stream',          label: 'Stream' },
    { key: 'phoneNumber',     label: 'Phone' },
  ];
 displayedColumns = [...this.simpleColumns.map(c => c.key), 'status', 'actions'];

  dataSource = new MatTableDataSource<Student>([]);
  totalElements = 0;
  pageIndex = 0;
  pageSize = 10;
  loading = true;
  error = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.studentService.getAll(this.pageIndex, this.pageSize).subscribe({
      next: (res) => {
        this.dataSource.data = res.content;
        this.totalElements = res.totalElements;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load students.';
        this.loading = false;
      }
    });
  }

  openDetails(student: Student) {
  this.dialog.open(StudentDetailsComponent, {
    data: student,
    width: '700px',
    maxWidth: '95vw',
    autoFocus: false
  });
}

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
  }

  applyFilter(event: Event) {

    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }
}