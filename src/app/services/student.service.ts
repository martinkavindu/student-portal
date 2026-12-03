import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Page, Student,CreateStudentRequest } from '../models/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/students`;

  // getAll(page = 0, size = 10) {
  //   const params = new HttpParams().set('page', page).set('size', size);
  //   return this.http.get<Page<Student>>(this.url, { params });
  // }
  getAll(page = 0, size = 10, sort?: string) {
  let params = new HttpParams().set('page', page).set('size', size);
  if (sort) params = params.set('sort', sort);
  return this.http.get<Page<Student>>(this.url, { params });
}
  create(student:CreateStudentRequest){
    return this.http.post<Student>(this.url, student);
  }
  getById(id: number) {
  return this.http.get<Student>(`${this.url}/${id}`);
  }

  update(id: number, student: CreateStudentRequest) {
  return this.http.put<Student>(`${this.url}/${id}`, student);
}



}