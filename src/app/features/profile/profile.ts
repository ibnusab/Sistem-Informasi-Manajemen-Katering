import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { CateringService } from '../../core/services/catering.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './profile.html'
})
export class ProfileComponent {
  authService = inject(AuthService);
  cateringService = inject(CateringService);
  private fb = inject(FormBuilder);

  profileForm = this.fb.group({
    name: [this.authService.currentUser()?.name || '', [Validators.required]],
    email: [this.authService.currentUser()?.email || '', [Validators.required, Validators.email]],
    phone: [this.authService.currentUser()?.phone || '', [Validators.required]],
    address: [this.authService.currentUser()?.address || '', [Validators.required]]
  });

  passwordForm = this.fb.group({
    oldPassword: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  saveProfile() {
    this.updateProfile();
  }

  updateProfile() {
    if (this.profileForm.invalid) return;
    this.authService.updateProfile({
      name: this.profileForm.value.name!,
      email: this.profileForm.value.email!,
      phone: this.profileForm.value.phone!,
      address: this.profileForm.value.address!
    });
    this.cateringService.showToast('Profil pengguna berhasil diperbarui!', 'success');
  }

  changePassword() {
    if (this.passwordForm.invalid) return;
    this.passwordForm.reset();
    this.cateringService.showToast('Password berhasil diubah!', 'success');
  }
}
