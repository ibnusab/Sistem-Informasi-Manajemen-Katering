import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';
import { Category } from '../../../core/models/catering.models';

@Component({
  selector: 'app-category-management',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './category-management.html'
})
export class CategoryManagementComponent {
  cateringService = inject(CateringService);
  private fb = inject(FormBuilder);

  isModalOpen = signal(false);
  editingCatId = signal<number | null>(null);

  catForm = this.fb.group({
    name: ['', [Validators.required]]
  });

  openAddModal() {
    this.editingCatId.set(null);
    this.catForm.reset();
    this.isModalOpen.set(true);
  }

  openEditModal(cat: Category) {
    this.editingCatId.set(cat.id);
    this.catForm.patchValue({ name: cat.name });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveCategory() {
    if (this.catForm.invalid) return;
    this.cateringService.saveCategory({
      id: this.editingCatId() || undefined,
      name: this.catForm.value.name!
    });
    this.closeModal();
  }

  deleteCategory(id: number) {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
      this.cateringService.deleteCategory(id);
    }
  }
}
