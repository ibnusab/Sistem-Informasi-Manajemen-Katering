import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboardComponent {
  cateringService = inject(CateringService);
  Math = Math;

  totalMenus = computed(() => this.cateringService.menus().length);
  totalCustomers = computed(() => this.cateringService.customers().length);
  totalOrders = computed(() => this.cateringService.orders().length);
  
  totalRevenue = computed(() => {
    return this.cateringService.orders()
      .filter(o => o.status !== 'Dibatalkan' && o.status !== 'Menunggu Pembayaran')
      .reduce((acc, o) => acc + o.total, 0);
  });

  todayOrdersCount = computed(() => {
    return this.cateringService.orders()
      .filter(o => o.status === 'Menunggu Pembayaran' || o.status === 'Menunggu Verifikasi' || o.status === 'Diproses')
      .length;
  });

  recentOrders = computed(() => this.cateringService.orders().slice(0, 5));

  monthlySalesData = computed(() => {
    const months = [
      { month: 'Jan', amount: 0 },
      { month: 'Feb', amount: 0 },
      { month: 'Mar', amount: 0 },
      { month: 'Apr', amount: 0 },
      { month: 'Mei', amount: 0 },
      { month: 'Jun', amount: 0 },
      { month: 'Jul', amount: 0 },
      { month: 'Agu', amount: 0 },
      { month: 'Sep', amount: 0 },
      { month: 'Okt', amount: 0 },
      { month: 'Nov', amount: 0 },
      { month: 'Des', amount: 0 }
    ];

    const validOrders = this.cateringService.orders().filter(o => o.status !== 'Dibatalkan');

    const parseMonth = (str?: string): number => {
      if (!str) return -1;
      const s = str.trim();
      if (s.includes('-')) {
        const parts = s.split('-');
        if (parts[0].length === 4) {
          const m = parseInt(parts[1], 10);
          if (!isNaN(m) && m >= 1 && m <= 12) return m - 1;
        } else if (parts[2] && parts[2].length === 4) {
          const m = parseInt(parts[1], 10);
          if (!isNaN(m) && m >= 1 && m <= 12) return m - 1;
        }
      }
      if (s.includes('/')) {
        const parts = s.split('/');
        if (parts.length >= 2) {
          const m = parseInt(parts[1], 10);
          if (!isNaN(m) && m >= 1 && m <= 12) return m - 1;
        }
      }
      const d = new Date(s);
      if (!isNaN(d.getTime())) {
        return d.getMonth();
      }
      return -1;
    };

    validOrders.forEach(order => {
      let monthIdx = parseMonth(order.created_at);
      if (monthIdx === -1) {
        monthIdx = parseMonth(order.delivery_date);
      }
      if (monthIdx >= 0 && monthIdx < months.length) {
        months[monthIdx].amount += order.total;
      }
    });

    return months;
  });

  maxSalesAmount = computed(() => {
    const max = Math.max(...this.monthlySalesData().map(m => m.amount), 1000000);
    return max;
  });

  topSellingMenus = computed(() => {
    const menus = this.cateringService.menus();
    const validOrders = this.cateringService.orders().filter(o => o.status !== 'Dibatalkan');

    const qtyMap = new Map<number, number>();
    validOrders.forEach(o => {
      o.order_details?.forEach(d => {
        const current = qtyMap.get(d.menu_id) || 0;
        qtyMap.set(d.menu_id, current + d.qty);
      });
    });

    return menus.map(m => {
      const qtyFromOrders = qtyMap.get(m.id);
      const realSales = qtyFromOrders !== undefined ? qtyFromOrders : (m.sales_count || 0);
      return {
        ...m,
        sales_count_real: realSales
      };
    })
    .sort((a, b) => b.sales_count_real - a.sales_count_real)
    .slice(0, 5);
  });
}

