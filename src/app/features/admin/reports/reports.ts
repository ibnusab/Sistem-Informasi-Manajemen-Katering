import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './reports.html'
})
export class ReportsComponent {
  cateringService = inject(CateringService);

  reportType = signal<'sales' | 'revenue' | 'orders'>('sales');
  startDate = signal('2026-07-01');
  endDate = signal('2026-07-31');

  allOrders = computed(() => this.cateringService.orders());

  filteredOrdersForReport = computed(() => {
    return this.allOrders().filter(o => o.status !== 'Dibatalkan');
  });

  totalRevenueReport = computed(() => {
    return this.filteredOrdersForReport().reduce((acc, o) => acc + o.total, 0);
  });

  totalPortionsSold = computed(() => {
    let sum = 0;
    this.filteredOrdersForReport().forEach(o => {
      o.order_details?.forEach(d => sum += d.qty);
    });
    return sum;
  });

  exportPDF() {
    this.cateringService.showToast('Memproses ekspor Laporan Penjualan ke format PDF...', 'success');
    setTimeout(() => {
      window.print();
    }, 500);
  }

  exportExcel() {
    const csvRows = [];
    csvRows.push(['Invoice', 'Pemesan', 'Tanggal Kirim', 'Total Tagihan', 'Status']);

    this.filteredOrdersForReport().forEach(o => {
      csvRows.push([
        o.invoice,
        `"${o.user?.name || 'Customer'}"`,
        o.delivery_date,
        o.total,
        o.status
      ]);
    });

    const csvString = csvRows.map(e => e.join(',')).join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Laporan_Katering_${this.reportType()}_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    this.cateringService.showToast('Laporan Excel (CSV) berhasil diunduh!', 'success');
  }
}
