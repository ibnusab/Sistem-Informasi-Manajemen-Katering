import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../core/services/catering.service';
import { Menu } from '../../core/models/catering.models';

@Component({
  selector: 'app-menu-list',
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './menu-list.html'
})
export class MenuListComponent {
  cateringService = inject(CateringService);

  searchQuery = signal('');
  selectedCategoryId = signal<number | 'all'>('all');
  sortBy = signal<'popular' | 'price_low' | 'price_high'>('popular');

  selectedMenu = signal<Menu | null>(null);
  orderQty = signal(1);

  filteredMenus = computed(() => {
    let result = [...this.cateringService.menus()];

    // Category filter
    if (this.selectedCategoryId() !== 'all') {
      result = result.filter(m => m.category_id === this.selectedCategoryId());
    }

    // Search query
    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      result = result.filter(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }

    // Sorting
    if (this.sortBy() === 'price_low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy() === 'price_high') {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0));
    }

    return result;
  });

  openMenuDetail(menu: Menu) {
    this.selectedMenu.set(menu);
    this.orderQty.set(1);
  }

  closeMenuDetail() {
    this.selectedMenu.set(null);
  }

  incrementQty() {
    this.orderQty.update(q => q + 1);
  }

  decrementQty() {
    this.orderQty.update(q => (q > 1 ? q - 1 : 1));
  }

  addToCartFromList(menu: Menu, event: Event) {
    event.stopPropagation();
    this.cateringService.addToCart(menu, 1);
  }

  addToCartFromModal() {
    const menu = this.selectedMenu();
    if (menu) {
      this.cateringService.addToCart(menu, this.orderQty());
      this.closeMenuDetail();
    }
  }
}
