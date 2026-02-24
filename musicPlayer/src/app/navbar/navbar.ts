import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthAPI } from '../services/auth-api';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
 
  loading = signal(false);
  user = signal<any>(null);

  constructor(private authAPI: AuthAPI, private router: Router) {
    this.user = this.authAPI.currentUser;
  }

  logout() {
    this.loading.set(true);
    this.authAPI.logout().subscribe({
      next: () => {
        // Hapus data dari localStorage
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');

        this.authAPI.currentUser.set(null);
        this.loading.set(false);

        // Redirect ke login
        this.router.navigate(['/login']);
        console.log('Logout berhasil');
      },
      error: (error) => {
        console.error('Logout gagal:', error);

        // Hapus data dari localStorage juga meskipun request gagal
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');

        this.authAPI.currentUser.set(null);
        this.loading.set(false);

        // Redirect ke login
        this.router.navigate(['/login']);
      }
    });
  }
}