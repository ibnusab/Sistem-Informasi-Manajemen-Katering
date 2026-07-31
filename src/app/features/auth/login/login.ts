import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { MatIconModule } from "@angular/material/icon";
import { AuthService } from "../../../core/services/auth.service";
import { CateringService } from "../../../core/services/catering.service";

@Component({
  selector: "app-login",
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: "./login.html",
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private cateringService = inject(CateringService);
  private router = inject(Router);

  selectedRole: "admin" | "pembeli" = "pembeli";
  isLoading = false;
  showPassword = false;

  toggleShowPassword() {
    this.showPassword = !this.showPassword;
  }

  loginForm = this.fb.group({
    email: ["budi@gmail.com", [Validators.required, Validators.email]],
    password: ["password123", [Validators.required, Validators.minLength(6)]],
  });

  setPresetUser(email: string, role: "admin" | "pembeli") {
    this.selectedRole = role;
    this.loginForm.patchValue({
      email: email,
      password: role === "admin" ? "admin123" : email.split("@")[0] + "123",
    });
  }

  setPresetRole(role: "admin" | "pembeli") {
    this.selectedRole = role;
    if (role === "admin") {
      this.loginForm.patchValue({
        email: "admin@katering.com",
        password: "admin123",
      });
    } else {
      this.loginForm.patchValue({
        email: "budi@gmail.com",
        password: "budi123",
      });
    }
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    setTimeout(() => {
      const email = this.loginForm.value.email!;
      const user = this.authService.login(email, this.selectedRole);
      this.isLoading = false;
      this.cateringService.showToast(
        `Selamat datang kembali, ${user.name}!`,
        "success",
      );

      if (user.role === "admin") {
        this.router.navigate(["/admin/dashboard"]);
      } else {
        this.router.navigate(["/menu"]);
      }
    }, 600);
  }
}
