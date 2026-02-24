import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthAPI {
  private apiUrl = 'http://localhost:4000/api/auth'; // Sesuaikan dengan server Anda

  currentUser = signal<any | null>(null);

  constructor(private http: HttpClient) {
    const userData = localStorage.getItem('user');
    if(userData){
      this.currentUser.set(JSON.parse(userData));
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    const payload: LoginRequest = { email, password };
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, payload);
  }

  register(email: string, password: string, name: string): Observable<LoginResponse> {
    const payload = { email, password, name };
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, payload);
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/logout`, {});
  }
}
