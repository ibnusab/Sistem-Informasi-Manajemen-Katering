import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';
import { Order, OrderStatus } from '../../../core/models/catering.models';

@Component({
  selector: 'app-order-management',
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './order-management.html'
})
export class OrderManagementComponent {
  cateringService = inject(CateringService);

  searchQuery = signal('');
  selectedStatusFilter = signal<OrderStatus | 'Semua'>('Semua');

  selectedOrder = signal<Order | null>(null);

  filteredOrders = computed(() => {
    let list = this.cateringService.orders();
    if (this.selectedStatusFilter() !== 'Semua') {
      list = list.filter(o => o.status === this.selectedStatusFilter());
    }
    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      list = list.filter(o =>
        o.invoice.toLowerCase().includes(q) ||
        (o.user?.name && o.user.name.toLowerCase().includes(q))
      );
    }
    return list;
  });

  updateStatus(orderId: number, event: Event) {
    const status = (event.target as HTMLSelectElement).value as OrderStatus;
    this.cateringService.updateOrderStatus(orderId, status);
  }

  printInvoice(order: Order) {
    this.selectedOrder.set(order);
    setTimeout(() => window.print(), 300);
  }

  getStatusClass(status: OrderStatus): string {
    switch (status) {
      case 'Menunggu Pembayaran': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Menunggu Verifikasi': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Diproses': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Sedang Dikirim': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Selesai': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Dibatalkan': return 'bg-rose-100 text-rose-800 border-rose-300';
      default: return 'bg-slate-100 text-slate-800';
    }
  }
}
