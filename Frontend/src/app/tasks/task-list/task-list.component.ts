import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

import { TaskService } from '../task.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];

  title = '';
  description = '';
  priority = 'medium';
  formError = '';

  isEditModalOpen = false;
  selectedTask: any = null;

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (res: any) => {
        this.tasks = [...res.data];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load tasks:', err);
        if (err.status === 401) {
          this.router.navigate(['/login']);
        }
      }
    });
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }

  addTask(): void {
    this.formError = '';

    if (!this.title.trim()) {
      this.formError = 'Task title is required';
      return;
    }

    this.taskService.createTask({
      title: this.title,
      description: this.description,
      priority: this.priority
    }).subscribe((res: any) => {

      this.title = '';
      this.description = '';
      this.priority = 'medium';

      this.loadTasks();
    });
  }

  deleteTask(id: string): void {
    this.taskService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t._id !== id);
      this.cdr.detectChanges();
    });
  }

  openEditModal(task: any): void {
    this.selectedTask = { ...task };
    this.isEditModalOpen = true;
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.selectedTask = null;
  }

  updateTask(): void {
    if (!this.selectedTask.title.trim()) return;

    this.taskService.updateTask(this.selectedTask._id, {
      title: this.selectedTask.title,
      description: this.selectedTask.description,
      priority: this.selectedTask.priority
    }).subscribe(() => {
      this.closeEditModal();
      this.loadTasks();
    });
  }

  toggleStatus(task: any): void {
    const newStatus =
      task.status === 'pending' ? 'completed' : 'pending';

    this.tasks = this.tasks.map(t => 
      t._id === task._id ? { ...t, status: newStatus } : t
    );

    this.taskService.updateTask(task._id, {
      status: newStatus
    }).subscribe();
  }

  trackById(index: number, task: any) {
    return task._id;
  }
}