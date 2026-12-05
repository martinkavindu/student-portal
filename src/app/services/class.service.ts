import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Class } from '../models/class';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ClassService {
 private http = inject(HttpClient);
  private url = `${environment.apiUrl}/class`;   
    getAll() {
      return this.http.get<Class[]>(this.url);
    }
        create(objclass: Class) {
        return this.http.post<Class>(this.url, objclass);
      }
    
      update(code: string, objclass: Class) {
        return this.http.put<Class>(`${this.url}/${code}`, objclass);
      }
  constructor() { }
}
