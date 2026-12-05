import { Component, OnInit, inject } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { Teacher } from '../../models/teacher';

@Component({
  selector: 'app-teacher-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule,
            MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './teacher-list.component.html',
  styleUrl: './teacher-list.component.css'
})
export class TeacherListComponent implements OnInit {
  private teacherService = inject(TeacherService);

  simpleColumns = [
    { key: 'staffNumber',    label: 'Staff No' },
    { key: 'fullName',       label: 'Full Name' },
    { key: 'gender',         label: 'Gender' },
    { key: 'designation',    label: 'Designation' },
    { key: 'department',     label: 'Department' },
    { key: 'employmentType', label: 'Employment' },
    { key: 'phoneNumber',    label: 'Phone' },
  ];
  displayedColumns = [...this.simpleColumns.map(c => c.key), 'subjects', 'status', 'actions'];

  dataSource = new MatTableDataSource<Teacher>([]);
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
    this.teacherService.getAll(this.pageIndex, this.pageSize).subscribe({
      next: (res) => {
        this.dataSource.data = res.content;
        this.totalElements = res.totalElements;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load teachers.';
        this.loading = false;
      }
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