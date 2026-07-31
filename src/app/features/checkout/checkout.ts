import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../core/services/catering.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './checkout.html'
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  cateringService = inject(CateringService);
  authService = inject(AuthService);
  private router = inject(Router);

  isSubmitting = false;

  checkoutForm = this.fb.group({
    name: [this.authService.currentUser()?.name || '', [Validators.required]],
    phone: [this.authService.currentUser()?.phone || '081234567890', [Validators.required]],
    delivery_date: ['2026-08-10', [Validators.required]],
    delivery_time: ['11:30', [Validators.required]],
    address: [this.authService.currentUser()?.address || 'Jl. Melati No. 45, Jakarta Selatan', [Validators.required]],
    note: ['Tolong persiapkan tempat kirim dan dipisah sendok garpu.']
  });

  onSubmit() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const currentUser = this.authService.currentUser();
    if (!currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.isSubmitting = true;
    setTimeout(() => {
      const val = this.checkoutForm.value;
      this.cateringService.createOrder({
        user: { ...currentUser, name: val.name!, phone: val.phone! },
        delivery_date: val.delivery_date!,
        delivery_time: val.delivery_time!,
        address: val.address!,
        phone: val.phone!,
        note: val.note || ''
      });

      this.isSubmitting = false;
      this.router.navigate(['/orders']);
    }, 700);
  }
}
