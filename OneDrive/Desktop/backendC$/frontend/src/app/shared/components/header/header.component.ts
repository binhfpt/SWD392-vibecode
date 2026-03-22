import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { CartService } from '@core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  authService: AuthService = inject(AuthService);
  cartService: CartService = inject(CartService);
  router: Router = inject(Router);

  logout() { this.authService.logout(); this.router.navigate(['/login']); }
}
