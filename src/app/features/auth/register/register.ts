import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { MatIconModule } from "@angular/material/icon";
import { AuthService } from "../../../core/services/auth.service";
import { CateringService } from "../../../core/services/catering.service";

@Component({
  selector: "app-register",
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: "./register.html",
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private cateringService = inject(CateringService);
  private router = inject(Router);

  isLoading = false;
  showPassword = false;

  toggleShowPassword() {
    this.showPassword = !this.showPassword;
  }

  registerForm = this.fb.group({
    name: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.required]],
    address: ["", [Validators.required]],
    password: ["", [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    setTimeout(() => {
      const val = this.registerForm.value;
      const newUser = this.cateringService.saveCustomer({
        name: val.name!,
        email: val.email!,
        password: val.password!,
        phone: val.phone!,
        address: val.address!,
        role: "pembeli",
      });
      this.authService.loginWithUser(newUser);
      this.isLoading = false;
      this.cateringService.showToast(
        "Registrasi berhasil! Selamat berbelanja katering.",
        "success",
      );
      this.router.navigate(["/menu"]);
    }, 600);
  }
}
