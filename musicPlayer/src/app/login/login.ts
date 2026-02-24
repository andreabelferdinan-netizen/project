import { Component, signal } from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { AuthAPI } from '../services/auth-api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isLoggedin = signal(false);
  email: string = '';
  password: string = '';
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private authAPI: AuthAPI, private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      this.error.set('Email dan password harus diisi');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.authAPI.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Login berhasil:', response);
        // Simpan token di localStorage
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        this.authAPI.currentUser.set(response.user);
        
        this.isLoggedin.set(true);
        this.loading.set(false);
        
        // Redirect ke halaman dashboard atau home
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Login gagal:', error);
        this.error.set(error.error?.message || 'Login gagal. Periksa email dan password Anda.');
        this.loading.set(false);
      }
    });
  }
}
