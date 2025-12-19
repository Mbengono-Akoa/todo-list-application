import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private API = 'http://localhost:4000/api/auth';

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }) {
  return this.http.post<any>(`${this.API}/login`, data, {
    withCredentials: true
  });
}

  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(
      `${this.API}/register`,
      data,
      { withCredentials: true }
    );
  }

  logout(): Observable<any> {
    return this.http.post(
      `${this.API}/logout`,
      {},
      { withCredentials: true }
    );
  }
}
