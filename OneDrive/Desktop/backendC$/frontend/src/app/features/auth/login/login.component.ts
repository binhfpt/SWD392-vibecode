import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  authService: AuthService = inject(AuthService);
  router: Router = inject(Router);

  email = ''; password = ''; errorMessage = ''; isLoading = false;

  onSubmit() {
    if (!this.email || !this.password) { this.errorMessage = 'Please enter email and password'; return; }
    this.isLoading = true; this.errorMessage = '';
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => { this.isLoading = false; this.router.navigate(['/']); },
      error: (err: any) => { 
        this.isLoading = false; 
        this.errorMessage = typeof err.error === 'string' ? err.error : (err.error?.message || 'Login failed.'); 
      }
    });
  }
}
