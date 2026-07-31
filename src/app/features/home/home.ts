import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../core/services/catering.service';
import { Menu } from '../../core/models/catering.models';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  cateringService = inject(CateringService);

  categories = computed(() => this.cateringService.categories());
  popularMenus = computed(() => this.cateringService.menus().slice(0, 4));

  addToCart(menu: Menu) {
    this.cateringService.addToCart(menu, 1);
  }
}

