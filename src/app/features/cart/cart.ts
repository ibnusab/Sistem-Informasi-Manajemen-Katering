import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../core/services/catering.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './cart.html'
})
export class CartComponent {
  cateringService = inject(CateringService);
  private router = inject(Router);

  increaseQty(itemId: number, currentQty: number) {
    this.cateringService.updateCartQty(itemId, currentQty + 1);
  }

  decreaseQty(itemId: number, currentQty: number) {
    this.cateringService.updateCartQty(itemId, currentQty - 1);
  }

  removeItem(itemId: number) {
    this.cateringService.removeCartItem(itemId);
  }

  clearAll() {
    this.cateringService.clearCart();
  }

  proceedToCheckout() {
    if (this.cateringService.cartItems().length === 0) return;
    this.router.navigate(['/checkout']);
  }
}
