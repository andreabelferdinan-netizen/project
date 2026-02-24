import { Component, signal } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { AuthAPI } from '../services/auth-api';
import { RouterLink, Router } from "@angular/router";

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  email: string = '';
  password: string = '';
  name: string = '';
  error = signal<string | null>(null);
  loading = signal(false);
  success = signal(false);


  constructor(private authAPI: AuthAPI, private router: Router){}

  register(){
    if(!this.email || !this.password || !this.name){
      this.error.set("Semua kolom harus di isi");
      return;
    }
    
    this.loading.set(true);
    this.error.set(null);

    this.authAPI.register(this.email, this.password, this.name).subscribe({
      next: (response) => {
        console.log('Register berhasil:', response);
        // Simpan token di localStorage
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        this.authAPI.currentUser.set(response.user);
        

        this.success.set(true);
        this.loading.set(false);
        
        // Redirect ke dashboard setelah berhasil
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1500);
      },
      error: (error) => {
        console.error('Register gagal:', error);
        this.error.set(error.error?.message || 'Register gagal. Silakan coba lagi.');
        this.loading.set(false);
      }
    });
  }
}
