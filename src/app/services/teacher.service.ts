import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Page } from '../models/student';
import { Teacher, TeacherRequest } from '../models/teacher';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/teachers`;

  getAll(page = 0, size = 10, sort?: string) {
    let params = new HttpParams().set('page', page).set('size', size);
    if (sort) params = params.set('sort', sort);
    return this.http.get<Page<Teacher>>(this.url, { params });
  }
  getById(id: number) {
  return this.http.get<Teacher>(`${this.url}/${id}`);
}

  create(teacher: TeacherRequest) {
  return this.http.post<Teacher>(this.url, teacher);
}
update(id: number, teacher: TeacherRequest) {
  return this.http.put<Teacher>(`${this.url}/${id}`, teacher);
}

}