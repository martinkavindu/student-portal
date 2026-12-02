import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
private http = inject(HttpClient);
private router = inject(Router);
private logoutTimer?: ReturnType<typeof setTimeout>;


login(username:string, password:string){
    return this.http.post<{ token: string }>(
      `${environment.apiUrl}/auth/login`,
      { username, password }
    );
}


  logout() {
    clearTimeout(this.logoutTimer);
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  get token() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    const exp = this.getExpiry();
    return !!exp && exp > Date.now();
  }

  private getExpiry(): number | null {
    const token = this.token;
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.exp ? payload.exp * 1000 : null;
    } catch {
      return null;
    }
  }


  private scheduleAutoLogout() {
    clearTimeout(this.logoutTimer);
    const exp = this.getExpiry();
    if (!exp) return;
    const ms = exp - Date.now();
    if (ms <= 0) { this.logout(); return; }
    this.logoutTimer = setTimeout(() => this.logout(), ms);
  }
  constructor() {
 this.scheduleAutoLogout();
   }
   
}
