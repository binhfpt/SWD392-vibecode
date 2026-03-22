import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  authService: AuthService = inject(AuthService);
  router: Router = inject(Router);

  name = ''; email = ''; password = ''; errorMessage = ''; isLoading = false;

  onSubmit() {
    if (!this.name || !this.email || !this.password) { this.errorMessage = 'Please fill out all fields'; return; }
    this.isLoading = true; this.errorMessage = '';
    this.authService.register({ name: this.name, email: this.email, password: this.password }).subscribe({
      next: () => {
        this.authService.login({ email: this.email, password: this.password }).subscribe(() => {
          this.isLoading = false; this.router.navigate(['/']);
        });
      },
      error: (err: { error?: string }) => { this.isLoading = false; this.errorMessage = err.error || 'Registration failed.'; }
    });
  }
}
