import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule, NgClass],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  stats = [
    { title: 'Students', value: 1250, icon: 'school',   color: 'info' },
    { title: 'Teachers', value: 64,   icon: 'person',   color: 'success' },
    { title: 'Classes',  value: 32,   icon: 'class',    color: 'warning' },
    { title: 'Fees Pending', value: 'KES 480K', icon: 'payments', color: 'danger' },
  ];

  recentStudents = [
    { adm: 'ADM001', name: 'John Kamau',   class: 'Form 3', status: 'Active' },
    { adm: 'ADM002', name: 'Mary Wanjiku', class: 'Form 2', status: 'Active' },
    { adm: 'ADM003', name: 'Peter Otieno', class: 'Form 4', status: 'Inactive' },
  ];
}