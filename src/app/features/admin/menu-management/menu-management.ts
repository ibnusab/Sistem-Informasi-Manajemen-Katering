import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';
import { Menu } from '../../../core/models/catering.models';

@Component({
  selector: 'app-menu-management',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MatIconModule],
  templateUrl: './menu-management.html'
})
export class MenuManagementComponent {
  cateringService = inject(CateringService);
  private fb = inject(FormBuilder);

  searchQuery = signal('');
  selectedCatId = signal<number | 'all'>('all');

  isModalOpen = signal(false);
  editingMenuId = signal<number | null>(null);

  menuForm = this.fb.group({
    name: ['', [Validators.required]],
    category_id: [1, [Validators.required]],
    price: [25000, [Validators.required, Validators.min(1000)]],
    description: ['', [Validators.required]],
    photo: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', [Validators.required]],
    status: ['tersedia' as 'tersedia' | 'habis', [Validators.required]]
  });

  filteredMenus = computed(() => {
    let list = this.cateringService.menus();
    if (this.selectedCatId() !== 'all') {
      list = list.filter(m => m.category_id === this.selectedCatId());
    }
    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      list = list.filter(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }
    return list;
  });

  getCategoryName(catId: number): string {
    const cat = this.cateringService.categories().find(c => c.id === catId);
    return cat ? cat.name : 'Kategori';
  }

  openAddModal() {
    this.editingMenuId.set(null);
    this.menuForm.reset({
      name: '',
      category_id: 1,
      price: 25000,
      description: '',
      photo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      status: 'tersedia'
    });
    this.isModalOpen.set(true);
  }

  openEditModal(menu: Menu) {
    this.editingMenuId.set(menu.id);
    this.menuForm.patchValue({
      name: menu.name,
      category_id: menu.category_id,
      price: menu.price,
      description: menu.description,
      photo: menu.photo,
      status: menu.status
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveMenu() {
    if (this.menuForm.invalid) {
      this.menuForm.markAllAsTouched();
      return;
    }
    const val = this.menuForm.value;
    this.cateringService.saveMenu({
      id: this.editingMenuId() || undefined,
      name: val.name!,
      category_id: Number(val.category_id),
      price: Number(val.price),
      description: val.description!,
      photo: val.photo!,
      status: val.status!
    });
    this.closeModal();
  }

  deleteMenu(id: number) {
    if (confirm('Apakah Anda yakin ingin menghapus menu katering ini?')) {
      this.cateringService.deleteMenu(id);
    }
  }
}
