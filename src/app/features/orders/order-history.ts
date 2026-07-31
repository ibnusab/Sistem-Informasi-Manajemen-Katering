import { Component, inject, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { CateringService } from "../../core/services/catering.service";
import { AuthService } from "../../core/services/auth.service";
import { Order, OrderStatus } from "../../core/models/catering.models";

@Component({
  selector: "app-order-history",
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: "./order-history.html",
})
export class OrderHistoryComponent {
  cateringService = inject(CateringService);
  authService = inject(AuthService);

  activeStatusFilter = signal<OrderStatus | "Semua">("Semua");

  selectedOrderForDetail = signal<Order | null>(null);
  selectedOrderForPayment = signal<Order | null>(null);
  selectedOrderForInvoice = signal<Order | null>(null);

  // Upload Payment Form
  paymentMethod = "Transfer Bank BCA";
  proofUrl =
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80";

  userOrders = computed(() => {
    const current = this.authService.currentUser();
    let list = this.cateringService.orders();

    if (!current) {
      return [];
    }

    if (current.role === "pembeli") {
      list = list.filter((o) => {
        const matchesId = o.user_id === current.id || o.user?.id === current.id;
        const matchesEmail = Boolean(
          o.user?.email &&
          current.email &&
          o.user.email.toLowerCase() === current.email.toLowerCase(),
        );
        return matchesId || matchesEmail;
      });
    }

    if (this.activeStatusFilter() !== "Semua") {
      list = list.filter((o) => o.status === this.activeStatusFilter());
    }

    return list;
  });

  openPaymentModal(order: Order) {
    this.selectedOrderForPayment.set(order);
  }

  closePaymentModal() {
    this.selectedOrderForPayment.set(null);
  }

  submitPayment() {
    const order = this.selectedOrderForPayment();
    if (order) {
      this.cateringService.uploadPaymentProof(
        order.id,
        this.paymentMethod,
        this.proofUrl,
      );
      this.closePaymentModal();
    }
  }

  openInvoiceModal(order: Order) {
    this.selectedOrderForInvoice.set(order);
  }

  closeInvoiceModal() {
    this.selectedOrderForInvoice.set(null);
  }

  printInvoice() {
    window.print();
  }

  getStatusClass(status: OrderStatus): string {
    switch (status) {
      case "Menunggu Pembayaran":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "Menunggu Verifikasi":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Diproses":
        return "bg-purple-100 text-purple-800 border-purple-300";
      case "Sedang Dikirim":
        return "bg-orange-100 text-orange-800 border-orange-300";
      case "Selesai":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "Dibatalkan":
        return "bg-rose-100 text-rose-800 border-rose-300";
      default:
        return "bg-slate-100 text-slate-800";
    }
  }
}
