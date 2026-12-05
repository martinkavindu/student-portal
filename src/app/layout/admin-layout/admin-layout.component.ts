import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  private auth = inject(AuthService);
  collapsed = signal(false);

  menu = [
    { label: 'Dashboard', icon: 'dashboard', link: '/dashboard' },
    { label: 'Students',  icon: 'school',    link: '/students' },
    { label: 'Teachers',  icon: 'person',    link: '/teachers' },
    { label: 'Subjects', icon: 'menu_book', link: '/subjects' },
    { label: 'Classes',   icon: 'class',     link: '/classes' },
    { label: 'Fees',      icon: 'payments',  link: '/fees' },
  ];

  toggle() { this.collapsed.update(v => !v); }
  logout() { this.auth.logout(); }
}