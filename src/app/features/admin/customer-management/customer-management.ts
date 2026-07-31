import { Component, inject, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { CateringService } from "../../../core/services/catering.service";
import { User, Order } from "../../../core/models/catering.models";

@Component({
  selector: "app-customer-management",
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatIconModule],
  templateUrl: "./customer-management.html",
})
export class CustomerManagementComponent {
  cateringService = inject(CateringService);
  private fb = inject(FormBuilder);

  searchQuery = signal("");
  selectedCustomer = signal<User | null>(null);
  showUserModal = signal(false);
  editingUser = signal<User | null>(null);

  showPasswordMap = signal<Record<number, boolean>>({});
  showModalPassword = signal(false);

  userForm = this.fb.group({
    name: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    password: ["123456", [Validators.required, Validators.minLength(4)]],
    role: ["pembeli" as "admin" | "pembeli", [Validators.required]],
    phone: ["", [Validators.required]],
    address: ["", [Validators.required]],
  });

  togglePasswordVisibility(userId: number) {
    const current = { ...this.showPasswordMap() };
    current[userId] = !current[userId];
    this.showPasswordMap.set(current);
  }

  isPasswordVisible(userId: number): boolean {
    return !!this.showPasswordMap()[userId];
  }

  filteredCustomers = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.cateringService.customers();
    return this.cateringService
      .customers()
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          (c.phone && c.phone.includes(q)),
      );
  });

  getCustomerOrders(userId: number): Order[] {
    const cust = this.selectedCustomer();
    return this.cateringService
      .orders()
      .filter(
        (o) =>
          o.user_id === userId ||
          o.user?.id === userId ||
          (cust && o.user?.email === cust.email),
      );
  }

  openAddModal() {
    this.editingUser.set(null);
    this.userForm.reset({
      name: "",
      email: "",
      password: "123456",
      role: "pembeli",
      phone: "",
      address: "",
    });
    this.showUserModal.set(true);
  }

  openEditModal(user: User) {
    this.editingUser.set(user);
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      password: user.password || "123456",
      role: user.role,
      phone: user.phone || "",
      address: user.address || "",
    });
    this.showUserModal.set(true);
  }

  saveUser() {
    if (this.userForm.invalid) return;
    const val = this.userForm.value;
    const currentEdit = this.editingUser();

    this.cateringService.saveCustomer({
      id: currentEdit ? currentEdit.id : undefined,
      name: val.name!,
      email: val.email!,
      password: val.password!,
      role: val.role as "admin" | "pembeli",
      phone: val.phone!,
      address: val.address!,
    });

    this.showUserModal.set(false);
  }

  deleteUser(user: User) {
    if (
      confirm(`Apakah Anda yakin ingin menghapus data pengguna "${user.name}"?`)
    ) {
      this.cateringService.deleteCustomer(user.id);
      if (this.selectedCustomer()?.id === user.id) {
        this.selectedCustomer.set(null);
      }
    }
  }
}
