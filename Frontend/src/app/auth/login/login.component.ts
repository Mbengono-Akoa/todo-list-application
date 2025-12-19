import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  login(): void {
  this.error = '';

  if (!this.email || !this.password) {
    this.error = 'Email and password are required';
    return;
  }

  if (!this.isValidEmail(this.email)) {
    this.error = 'Please enter a valid email address';
    return;
  }

  this.loading = true;

  this.authService.login({
    email: this.email,
    password: this.password
  }).subscribe({
    next: (res) => {
      this.loading = false;
      localStorage.setItem('token', res.token);
      this.router.navigate(['/tasks']);
    },
    error: (err) => {
      this.loading = false;
      this.error = err?.error?.message || 'Invalid email or password';
      this.cdr.detectChanges();
    }
  });
}

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
