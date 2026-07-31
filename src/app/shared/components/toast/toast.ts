import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CateringService } from '../../../core/services/catering.service';

@Component({
  selector: 'app-toast',
  imports: [CommonModule, MatIconModule],
  template: `
    @if (cateringService.toastMessage(); as toast) {
      <div class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl border backdrop-blur-md transition-all duration-300 transform translate-y-0"
        [ngClass]="{
          'bg-emerald-900/90 border-emerald-700 text-white': toast.type === 'success',
          'bg-rose-900/90 border-rose-700 text-white': toast.type === 'error',
          'bg-slate-900/90 border-slate-700 text-white': toast.type === 'info'
        }">
        <mat-icon [ngClass]="{
          'text-emerald-400': toast.type === 'success',
          'text-rose-400': toast.type === 'error',
          'text-amber-400': toast.type === 'info'
        }">
          {{ toast.type === 'success' ? 'check_circle' : (toast.type === 'error' ? 'error' : 'info') }}
        </mat-icon>
        <span class="text-sm font-semibold tracking-wide">{{ toast.message }}</span>
      </div>
    }
  `
})
export class ToastComponent {
  cateringService = inject(CateringService);
}
