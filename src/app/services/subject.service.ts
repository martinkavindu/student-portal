import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Subject } from '../models/subject';

@Injectable({ providedIn: 'root' })
export class SubjectService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/subject`;   

  getAll() {
    return this.http.get<Subject[]>(this.url);
  }

  create(subject: Subject) {
    return this.http.post<Subject>(this.url, subject);
  }

  update(code: string, subject: Subject) {
    return this.http.put<Subject>(`${this.url}/${code}`, subject);
  }
}