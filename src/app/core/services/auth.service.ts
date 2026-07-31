import { Injectable, signal, computed } from "@angular/core";
import { User } from "../models/catering.models";

const DEFAULT_CUSTOMERS: User[] = [
  {
    id: 1,
    name: "Administrator Utama",
    email: "admin@katering.com",
    password: "admin123",
    role: "admin",
    phone: "081199887766",
    address: "Kantor Pusat SIM Katering, Jakarta",
    created_at: "2025-12-01",
  },
  {
    id: 2,
    name: "Budi Santoso",
    email: "budi@gmail.com",
    password: "budi123",
    role: "pembeli",
    phone: "081234567890",
    address: "Jl. Melati No. 45, Jakarta Selatan",
    created_at: "2026-01-15",
  },
  {
    id: 3,
    name: "Siti Rahmawati",
    email: "siti@gmail.com",
    password: "siti123",
    role: "pembeli",
    phone: "085711223344",
    address: "Komplek Kemang Asri B3, Jakarta Selatan",
    created_at: "2026-02-10",
  },
  {
    id: 4,
    name: "Hendra Wijaya",
    email: "hendra@gmail.com",
    password: "hendra123",
    role: "pembeli",
    phone: "081988776655",
    address: "Ruko BSD City Blok F2, Tangerang",
    created_at: "2026-03-01",
  },
];

@Injectable({
  providedIn: "root",
})
export class AuthService {
  currentUser = signal<User | null>(null);

  constructor() {
    this.loadInitialUser();
  }

  private isBrowser(): boolean {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }

  getRegisteredCustomers(): User[] {
    if (!this.isBrowser()) return DEFAULT_CUSTOMERS;
    const saved = localStorage.getItem("sim_katering_customers");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // Fallback
      }
    }
    return DEFAULT_CUSTOMERS;
  }

  private loadInitialUser() {
    const defaultUser = DEFAULT_CUSTOMERS[1]; // Budi Santoso

    if (!this.isBrowser()) {
      this.currentUser.set(defaultUser);
      return;
    }

    const saved = localStorage.getItem("sim_katering_user");
    if (saved) {
      try {
        const parsedUser: User = JSON.parse(saved);
        // Self-heal session: find actual customer record matching saved user's email
        const allCustomers = this.getRegisteredCustomers();
        const matched = allCustomers.find(
          (c) => c.email.toLowerCase() === parsedUser.email?.toLowerCase(),
        );
        if (matched) {
          this.currentUser.set(matched);
          localStorage.setItem("sim_katering_user", JSON.stringify(matched));
          return;
        }
        this.currentUser.set(parsedUser);
        return;
      } catch (e) {
        console.error("Error parsing stored user", e);
      }
    }

    this.currentUser.set(defaultUser);
    localStorage.setItem("sim_katering_user", JSON.stringify(defaultUser));
  }

  isLoggedIn = computed(() => this.currentUser() !== null);
  isAdmin = computed(() => this.currentUser()?.role === "admin");
  isPembeli = computed(() => this.currentUser()?.role === "pembeli");

  login(email: string, role: "admin" | "pembeli"): User {
    const cleanEmail = (email || "").trim().toLowerCase();
    const allCustomers = this.getRegisteredCustomers();

    // 1. Try to find exact match by email
    let user = allCustomers.find((c) => c.email.toLowerCase() === cleanEmail);

    if (!user) {
      // 2. If not found by email, find by role or create
      if (role === "admin" || cleanEmail.includes("admin")) {
        user =
          allCustomers.find((c) => c.role === "admin") || DEFAULT_CUSTOMERS[0];
      } else {
        const nameFromEmail = cleanEmail.split("@")[0];
        const capitalized =
          nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
        user = {
          id: Date.now(),
          name: capitalized || "Pelanggan Katering",
          email: cleanEmail || "pembeli@gmail.com",
          password: "123456",
          role: "pembeli",
          phone: "081234567890",
          address: "Alamat Pengiriman",
          created_at: new Date().toISOString().slice(0, 10),
        };
        // Save new customer to storage
        const updatedList = [...allCustomers, user];
        if (this.isBrowser()) {
          localStorage.setItem(
            "sim_katering_customers",
            JSON.stringify(updatedList),
          );
        }
      }
    }

    this.currentUser.set(user);
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_user", JSON.stringify(user));
    }
    return user;
  }

  loginWithUser(user: User) {
    this.currentUser.set(user);
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_user", JSON.stringify(user));
    }
  }

  logout() {
    this.currentUser.set(null);
    if (this.isBrowser()) {
      localStorage.removeItem("sim_katering_user");
    }
  }

  updateProfile(data: Partial<User>) {
    const current = this.currentUser();
    if (current) {
      const updated = { ...current, ...data };
      this.currentUser.set(updated);
      if (this.isBrowser()) {
        localStorage.setItem("sim_katering_user", JSON.stringify(updated));
        // Update customer in sim_katering_customers as well
        const all = this.getRegisteredCustomers();
        const idx = all.findIndex(
          (c) =>
            c.id === current.id ||
            c.email.toLowerCase() === current.email.toLowerCase(),
        );
        if (idx > -1) {
          all[idx] = { ...all[idx], ...updated };
          localStorage.setItem("sim_katering_customers", JSON.stringify(all));
        }
      }
    }
  }
}
