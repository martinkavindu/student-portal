import { Component, OnInit, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student';

interface StatBox {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  link?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule, NgClass, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private studentService = inject(StudentService);

  loading = true;
  error = '';

  stats: StatBox[] = [
    { title: 'Students',     value: '—', icon: 'school',   color: 'info',    link: '/students' },
    { title: 'Teachers',     value: '—', icon: 'person',   color: 'success' },
    { title: 'Classes',      value: '—', icon: 'class',    color: 'warning' },
    { title: 'Fees Pending', value: '—', icon: 'payments', color: 'danger' },
  ];

  recentStudents: Student[] = [];

  ngOnInit() {
    this.studentService.getAll(0, 5, 'createdAt,desc').subscribe({
      next: (res) => {
        this.stats[0].value = res.totalElements;
        this.recentStudents = res.content;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load dashboard data.';
        this.loading = false;
      }
    });
  }
}