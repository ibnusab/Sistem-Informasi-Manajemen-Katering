import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';
import { Order } from '../../../core/models/catering.models';

@Component({
  selector: 'app-payment-management',
  imports: [CommonModule, MatIconModule],
  templateUrl: './payment-management.html'
})
export class PaymentManagementComponent {
  cateringService = inject(CateringService);

  previewPaymentOrder = signal<Order | null>(null);

  ordersWithPayment = computed(() => {
    return this.cateringService.orders().filter(o => o.payment !== undefined);
  });

  verify(orderId: number, isVerified: boolean) {
    this.cateringService.verifyPayment(orderId, isVerified);
    this.previewPaymentOrder.set(null);
  }
}
