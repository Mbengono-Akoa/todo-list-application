import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private api = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) {}

  getTasks() {
    return this.http.get(this.api, { withCredentials: true });
  }

  createTask(data: any) {
    return this.http.post(this.api, data, { withCredentials: true });
  }

  updateTask(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data, { withCredentials: true });
  }

  deleteTask(id: string) {
    return this.http.delete(`${this.api}/${id}`, { withCredentials: true });
  }
}
