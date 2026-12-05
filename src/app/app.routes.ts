import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { authGuard } from './login/authGuard';
import { StudentListComponent } from './students/student-list/student-list.component';
import { StudentFormComponent } from './students/student-form/student-form.component';
import { TeacherListComponent } from './teachers/teacher-list/teacher-list.component';
import { TeacherFormComponent } from './teachers/teacher-form/teacher-form.component';
import { SubjectListComponent } from './subjects/subject-list/subject-list.component';
import { ClassesListComponent } from './subjects/classes-list/classes-list.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'students',
        component: StudentListComponent,
      },

      { path: 'students/new', component: StudentFormComponent },
      { path: 'students/:id/edit', component: StudentFormComponent },
      { path: 'teachers', component: TeacherListComponent },
      { path: 'teachers', component: TeacherListComponent },
      { path: 'teachers/new', component: TeacherFormComponent },
      { path: 'teachers/:id/edit', component: TeacherFormComponent },
      { path: 'subjects', component: SubjectListComponent },
      { path: 'classes', component: ClassesListComponent },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
