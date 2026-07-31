import { Injectable, signal, computed } from "@angular/core";
import {
  Category,
  Menu,
  CartItem,
  Order,
  OrderStatus,
  User,
} from "../models/catering.models";

@Injectable({
  providedIn: "root",
})
export class CateringService {
  // State Signals
  categories = signal<Category[]>([]);
  menus = signal<Menu[]>([]);
  cartItems = signal<CartItem[]>([]);
  orders = signal<Order[]>([]);
  customers = signal<User[]>([]);

  toastMessage = signal<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  constructor() {
    this.initData();
  }

  private isBrowser(): boolean {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }

  showToast(message: string, type: "success" | "error" | "info" = "success") {
    this.toastMessage.set({ message, type });
    setTimeout(() => {
      this.toastMessage.set(null);
    }, 3500);
  }

  private initData() {
    // Initial Fallback Data
    const initialCategories: Category[] = [
      { id: 1, name: "Nasi Kotak Premium" },
      { id: 2, name: "Prasmanan Enterprise" },
      { id: 3, name: "Snack Box & Coffee Break" },
      { id: 4, name: "Buffet Tumpeng Mini" },
      { id: 5, name: "Minuman Segar & Dessert" },
    ];

    const initialMenus: Menu[] = [
      {
        id: 1,
        category_id: 1,
        name: "Nasi Rendang Sapi Spesial",
        description:
          "Nasi putih wangi, rendang daging sapi empuk khas Minang, sambal hijau, telur balado, dan kerupuk.",
        price: 35000,
        photo:
          "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 4.9,
        sales_count: 340,
      },
      {
        id: 2,
        category_id: 1,
        name: "Nasi Ayam Bakar Madu",
        description:
          "Ayam kampung bakar bumbu madu, tahu tempe goreng, sambal terasi segar, dan lalapan renyah.",
        price: 28000,
        photo:
          "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 4.8,
        sales_count: 420,
      },
      {
        id: 3,
        category_id: 4,
        name: "Tumpeng Mini Nusantara",
        description:
          "Nasi kuning harum, ayam suwir, perkedel kentang, orek tempe, telur iris, dan sambal goreng ati.",
        price: 45000,
        photo:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 5.0,
        sales_count: 510,
      },
      {
        id: 4,
        category_id: 3,
        name: "Snack Box Deluxe (4 Varian)",
        description:
          "Kombinasi Risoles Mayones, Lemper Ayam, Pie Buah Segar, dan Brownies Fudgy Choco.",
        price: 18000,
        photo:
          "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 4.7,
        sales_count: 290,
      },
      {
        id: 5,
        category_id: 2,
        name: "Prasmanan Paket Sultan (Per Pax)",
        description:
          "Menu prasmanan lengkap: Nasi Goreng Seafood, Daging Sapi Lada Hitam, Sup Kimlo, Udang Mayones, Es Teler.",
        price: 85000,
        photo:
          "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 4.9,
        sales_count: 180,
      },
      {
        id: 6,
        category_id: 5,
        name: "Es Cendol Durian Segar",
        description:
          "Cendol beras pandan wangi, santan murni, gula aren asli, dan daging durian Medan pilihan.",
        price: 15000,
        photo:
          "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        status: "tersedia",
        rating: 4.8,
        sales_count: 310,
      },
    ];

    const initialCart: CartItem[] = [
      {
        id: 1,
        cart_id: 1,
        menu_id: 1,
        menu: initialMenus[0],
        qty: 10,
        price: 35000,
        subtotal: 350000,
      },
      {
        id: 2,
        cart_id: 1,
        menu_id: 4,
        menu: initialMenus[3],
        qty: 15,
        price: 18000,
        subtotal: 270000,
      },
    ];

    const initialCustomers: User[] = [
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

    const initialOrders: Order[] = [
      {
        id: 1001,
        invoice: "INV-202601-001",
        user_id: 2,
        user: initialCustomers[1],
        delivery_date: "2026-01-20",
        delivery_time: "11:00",
        address: "Gedung Wisma 46 Lt. 12, Jl. Jend. Sudirman, Jakarta Pusat",
        phone: "081234567890",
        note: "Katering Rapat Awal Tahun",
        total: 4200000,
        status: "Selesai",
        created_at: "2026-01-15 09:00",
        order_details: [
          {
            id: 101,
            order_id: 1001,
            menu_id: 1,
            menu: initialMenus[0],
            qty: 60,
            price: 35000,
            subtotal: 2100000,
          },
          {
            id: 102,
            order_id: 1001,
            menu_id: 4,
            menu: initialMenus[3],
            qty: 50,
            price: 18000,
            subtotal: 900000,
          },
          {
            id: 103,
            order_id: 1001,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 80,
            price: 15000,
            subtotal: 1200000,
          },
        ],
        payment: {
          id: 501,
          order_id: 1001,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-01-15 09:30",
        },
      },
      {
        id: 1002,
        invoice: "INV-202602-001",
        user_id: 3,
        user: initialCustomers[2],
        delivery_date: "2026-02-14",
        delivery_time: "12:00",
        address: "Komplek Kemang Asri B3, Jakarta Selatan",
        phone: "085711223344",
        note: "Acara Gathering Kantor",
        total: 6800000,
        status: "Selesai",
        created_at: "2026-02-10 10:15",
        order_details: [
          {
            id: 104,
            order_id: 1002,
            menu_id: 3,
            menu: initialMenus[2],
            qty: 80,
            price: 45000,
            subtotal: 3600000,
          },
          {
            id: 105,
            order_id: 1002,
            menu_id: 2,
            menu: initialMenus[1],
            qty: 100,
            price: 28000,
            subtotal: 2800000,
          },
          {
            id: 106,
            order_id: 1002,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 26,
            price: 15000,
            subtotal: 400000,
          },
        ],
        payment: {
          id: 502,
          order_id: 1002,
          payment_method: "Transfer Bank Mandiri",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-02-10 10:45",
        },
      },
      {
        id: 1003,
        invoice: "INV-202603-001",
        user_id: 4,
        user: initialCustomers[3],
        delivery_date: "2026-03-25",
        delivery_time: "12:30",
        address: "Ruko BSD City Blok F2, Tangerang",
        phone: "081988776655",
        note: "Paket Prasmanan Launching Produk",
        total: 8500000,
        status: "Selesai",
        created_at: "2026-03-20 14:00",
        order_details: [
          {
            id: 107,
            order_id: 1003,
            menu_id: 5,
            menu: initialMenus[4],
            qty: 100,
            price: 85000,
            subtotal: 8500000,
          },
        ],
        payment: {
          id: 503,
          order_id: 1003,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-03-20 14:20",
        },
      },
      {
        id: 1004,
        invoice: "INV-202604-001",
        user_id: 2,
        user: initialCustomers[1],
        delivery_date: "2026-04-18",
        delivery_time: "11:00",
        address: "Gedung Wisma 46 Lt. 12, Jakarta",
        phone: "081234567890",
        note: "Acara Buka Puasa Bersama Perusahaan",
        total: 10200000,
        status: "Selesai",
        created_at: "2026-04-12 11:00",
        order_details: [
          {
            id: 108,
            order_id: 1004,
            menu_id: 1,
            menu: initialMenus[0],
            qty: 120,
            price: 35000,
            subtotal: 4200000,
          },
          {
            id: 109,
            order_id: 1004,
            menu_id: 2,
            menu: initialMenus[1],
            qty: 150,
            price: 28000,
            subtotal: 4200000,
          },
          {
            id: 110,
            order_id: 1004,
            menu_id: 4,
            menu: initialMenus[3],
            qty: 100,
            price: 18000,
            subtotal: 1800000,
          },
        ],
        payment: {
          id: 504,
          order_id: 1004,
          payment_method: "Transfer Bank Mandiri",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-04-12 11:30",
        },
      },
      {
        id: 1005,
        invoice: "INV-202605-001",
        user_id: 3,
        user: initialCustomers[2],
        delivery_date: "2026-05-15",
        delivery_time: "10:00",
        address: "Komplek Kemang Asri B3, Jakarta Selatan",
        phone: "085711223344",
        note: "Acara Halal Bihalal",
        total: 12600000,
        status: "Selesai",
        created_at: "2026-05-10 08:30",
        order_details: [
          {
            id: 111,
            order_id: 1005,
            menu_id: 3,
            menu: initialMenus[2],
            qty: 180,
            price: 45000,
            subtotal: 8100000,
          },
          {
            id: 112,
            order_id: 1005,
            menu_id: 1,
            menu: initialMenus[0],
            qty: 100,
            price: 35000,
            subtotal: 3500000,
          },
          {
            id: 113,
            order_id: 1005,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 66,
            price: 15000,
            subtotal: 1000000,
          },
        ],
        payment: {
          id: 505,
          order_id: 1005,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-05-10 09:00",
        },
      },
      {
        id: 1006,
        invoice: "INV-202606-001",
        user_id: 4,
        user: initialCustomers[3],
        delivery_date: "2026-06-20",
        delivery_time: "12:00",
        address: "Ruko BSD City Blok F2, Tangerang",
        phone: "081988776655",
        note: "Seminar & Workshop Corporate",
        total: 15300000,
        status: "Selesai",
        created_at: "2026-06-15 13:00",
        order_details: [
          {
            id: 114,
            order_id: 1006,
            menu_id: 5,
            menu: initialMenus[4],
            qty: 120,
            price: 85000,
            subtotal: 10200000,
          },
          {
            id: 115,
            order_id: 1006,
            menu_id: 4,
            menu: initialMenus[3],
            qty: 200,
            price: 18000,
            subtotal: 3600000,
          },
          {
            id: 116,
            order_id: 1006,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 100,
            price: 15000,
            subtotal: 1500000,
          },
        ],
        payment: {
          id: 506,
          order_id: 1006,
          payment_method: "Transfer Bank Mandiri",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-06-15 13:30",
        },
      },
      {
        id: 1007,
        invoice: "INV-202607-001",
        user_id: 2,
        user: initialCustomers[1],
        delivery_date: "2026-08-05",
        delivery_time: "11:30",
        address: "Gedung Wisma 46 Lt. 12, Jl. Jend. Sudirman, Jakarta Pusat",
        phone: "081234567890",
        note: "Minta dipisahkan sambalnya untuk acara rapat direksi.",
        total: 1050000,
        status: "Diproses",
        created_at: "2026-07-29 09:15",
        order_details: [
          {
            id: 1,
            order_id: 1007,
            menu_id: 1,
            menu: initialMenus[0],
            qty: 20,
            price: 35000,
            subtotal: 700000,
          },
          {
            id: 2,
            order_id: 1007,
            menu_id: 2,
            menu: initialMenus[1],
            qty: 10,
            price: 28000,
            subtotal: 280000,
          },
          {
            id: 3,
            order_id: 1007,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 5,
            price: 15000,
            subtotal: 70000,
          },
        ],
        payment: {
          id: 507,
          order_id: 1007,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-07-29 09:30",
        },
      },
      {
        id: 1008,
        invoice: "INV-202607-002",
        user_id: 2,
        user: initialCustomers[1],
        delivery_date: "2026-08-10",
        delivery_time: "10:00",
        address: "Jl. Melati No. 45, Jakarta Selatan",
        phone: "081234567890",
        note: "Acara syukuran keluarga.",
        total: 675000,
        status: "Menunggu Verifikasi",
        created_at: "2026-07-30 08:20",
        order_details: [
          {
            id: 4,
            order_id: 1008,
            menu_id: 3,
            menu: initialMenus[2],
            qty: 15,
            price: 45000,
            subtotal: 675000,
          },
        ],
        payment: {
          id: 508,
          order_id: 1008,
          payment_method: "Transfer Bank Mandiri",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "pending",
          paid_at: "2026-07-30 08:45",
        },
      },
      {
        id: 1009,
        invoice: "INV-202607-003",
        user_id: 3,
        user: initialCustomers[2],
        delivery_date: "2026-07-28",
        delivery_time: "12:00",
        address: "Komplek Kemang Asri B3, Jakarta Selatan",
        phone: "085711223344",
        note: "Pemesanan Prasmanan Syukuran Perusahaan",
        total: 17000000,
        status: "Selesai",
        created_at: "2026-07-25 10:00",
        order_details: [
          {
            id: 117,
            order_id: 1009,
            menu_id: 5,
            menu: initialMenus[4],
            qty: 200,
            price: 85000,
            subtotal: 17000000,
          },
        ],
        payment: {
          id: 509,
          order_id: 1009,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-07-25 10:30",
        },
      },
      {
        id: 1010,
        invoice: "INV-202608-001",
        user_id: 2,
        user: initialCustomers[1],
        delivery_date: "2026-08-05",
        delivery_time: "11:00",
        address: "Gedung Wisma 46 Lt. 12, Jakarta",
        phone: "081234567890",
        note: "Acara Katering Agustusan",
        total: 19500000,
        status: "Diproses",
        created_at: "2026-08-01 09:00",
        order_details: [
          {
            id: 118,
            order_id: 1010,
            menu_id: 3,
            menu: initialMenus[2],
            qty: 200,
            price: 45000,
            subtotal: 9000000,
          },
          {
            id: 119,
            order_id: 1010,
            menu_id: 1,
            menu: initialMenus[0],
            qty: 200,
            price: 35000,
            subtotal: 7000000,
          },
          {
            id: 120,
            order_id: 1010,
            menu_id: 6,
            menu: initialMenus[5],
            qty: 233,
            price: 15000,
            subtotal: 3500000,
          },
        ],
        payment: {
          id: 510,
          order_id: 1010,
          payment_method: "Transfer Bank BCA",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-08-01 09:30",
        },
      },
      {
        id: 1011,
        invoice: "INV-202608-002",
        user_id: 3,
        user: initialCustomers[2],
        delivery_date: "2026-08-12",
        delivery_time: "12:00",
        address: "Komplek Kemang Asri B3, Jakarta",
        phone: "085711223344",
        note: "Paket Katering Corporate Agustus",
        total: 22100000,
        status: "Selesai",
        created_at: "2026-08-02 10:00",
        order_details: [
          {
            id: 121,
            order_id: 1011,
            menu_id: 5,
            menu: initialMenus[4],
            qty: 260,
            price: 85000,
            subtotal: 22100000,
          },
        ],
        payment: {
          id: 511,
          order_id: 1011,
          payment_method: "Transfer Bank Mandiri",
          proof_image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
          status: "verified",
          paid_at: "2026-08-02 10:15",
        },
      },
    ];

    if (!this.isBrowser()) {
      this.categories.set(initialCategories);
      this.menus.set(initialMenus);
      this.cartItems.set(initialCart);
      this.orders.set(initialOrders);
      this.customers.set(initialCustomers);
      return;
    }

    // 1. Categories
    const savedCategories = localStorage.getItem("sim_katering_categories");
    if (savedCategories) {
      try {
        this.categories.set(JSON.parse(savedCategories));
      } catch {
        this.categories.set(initialCategories);
      }
    } else {
      this.categories.set(initialCategories);
      this.saveCategories(initialCategories);
    }

    // 2. Menus
    const savedMenus = localStorage.getItem("sim_katering_menus");
    if (savedMenus) {
      try {
        this.menus.set(JSON.parse(savedMenus));
      } catch {
        this.menus.set(initialMenus);
      }
    } else {
      this.menus.set(initialMenus);
      this.saveMenus(initialMenus);
    }

    // 3. Cart Items
    const savedCart = localStorage.getItem("sim_katering_cart");
    if (savedCart) {
      try {
        this.cartItems.set(JSON.parse(savedCart));
      } catch {
        this.cartItems.set(initialCart);
      }
    } else {
      this.cartItems.set(initialCart);
      this.saveCart(initialCart);
    }

    // 4. Customers
    const savedCustomers = localStorage.getItem("sim_katering_customers");
    if (savedCustomers) {
      try {
        const parsedCust = JSON.parse(savedCustomers);
        if (Array.isArray(parsedCust) && parsedCust.length > 0) {
          this.customers.set(parsedCust);
        } else {
          this.customers.set(initialCustomers);
          this.saveCustomers(initialCustomers);
        }
      } catch {
        this.customers.set(initialCustomers);
        this.saveCustomers(initialCustomers);
      }
    } else {
      this.customers.set(initialCustomers);
      this.saveCustomers(initialCustomers);
    }

    // 5. Orders
    const savedOrders = localStorage.getItem("sim_katering_orders");
    if (savedOrders) {
      try {
        const parsed: Order[] = JSON.parse(savedOrders);
        if (Array.isArray(parsed) && parsed.length >= 1) {
          const syncedOrders = parsed.map((o) => {
            const matchCust = this.customers().find(
              (c) =>
                c.id === o.user_id ||
                (c.email &&
                  o.user?.email &&
                  c.email.toLowerCase() === o.user.email.toLowerCase()),
            );
            if (matchCust) {
              return { ...o, user_id: matchCust.id, user: matchCust };
            }
            return o;
          });
          this.orders.set(syncedOrders);
          this.saveOrders(syncedOrders);
        } else {
          this.orders.set(initialOrders);
          this.saveOrders(initialOrders);
        }
      } catch {
        this.orders.set(initialOrders);
        this.saveOrders(initialOrders);
      }
    } else {
      this.orders.set(initialOrders);
      this.saveOrders(initialOrders);
    }
  }

  saveCustomers(custs: User[]) {
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_customers", JSON.stringify(custs));
    }
  }

  saveCustomer(data: Partial<User>): User {
    const current = [...this.customers()];
    if (data.id) {
      const idx = current.findIndex((c) => c.id === data.id);
      if (idx > -1) {
        current[idx] = { ...current[idx], ...data } as User;
        this.customers.set(current);
        this.saveCustomers(current);
        this.showToast(
          `Data pengguna ${data.name} berhasil diperbarui`,
          "success",
        );
        return current[idx];
      }
    }
    const newCust: User = {
      id: Date.now(),
      name: data.name || "Pelanggan Baru",
      email: data.email || "user@gmail.com",
      password: data.password || "123456",
      role: data.role || "pembeli",
      phone: data.phone || "081234567890",
      address: data.address || "Alamat pelanggan",
      created_at: new Date().toISOString().slice(0, 10),
    };
    current.push(newCust);
    this.customers.set(current);
    this.saveCustomers(current);
    this.showToast(
      `Pengguna baru ${newCust.name} berhasil ditambahkan!`,
      "success",
    );
    return newCust;
  }

  deleteCustomer(id: number) {
    const filtered = this.customers().filter((c) => c.id !== id);
    this.customers.set(filtered);
    this.saveCustomers(filtered);
    this.showToast("Data pelanggan berhasil dihapus", "info");
  }

  private saveCategories(cats: Category[]) {
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_categories", JSON.stringify(cats));
    }
  }

  private saveMenus(m: Menu[]) {
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_menus", JSON.stringify(m));
    }
  }

  private saveCart(c: CartItem[]) {
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_cart", JSON.stringify(c));
    }
  }

  private saveOrders(o: Order[]) {
    if (this.isBrowser()) {
      localStorage.setItem("sim_katering_orders", JSON.stringify(o));
    }
  }

  // Cart Computed
  cartTotal = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.subtotal, 0);
  });

  cartCount = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.qty, 0);
  });

  // Cart Actions
  addToCart(menu: Menu, qty = 1) {
    const currentCart = [...this.cartItems()];
    const existingIndex = currentCart.findIndex(
      (item) => item.menu_id === menu.id,
    );

    if (existingIndex > -1) {
      const existing = currentCart[existingIndex];
      const newQty = existing.qty + qty;
      currentCart[existingIndex] = {
        ...existing,
        qty: newQty,
        subtotal: newQty * existing.price,
      };
    } else {
      const newItem: CartItem = {
        id: Date.now(),
        cart_id: 1,
        menu_id: menu.id,
        menu: menu,
        qty: qty,
        price: menu.price,
        subtotal: menu.price * qty,
      };
      currentCart.push(newItem);
    }

    this.cartItems.set(currentCart);
    this.saveCart(currentCart);
    this.showToast(
      `Berhasil menambahkan ${menu.name} ke keranjang!`,
      "success",
    );
  }

  updateCartQty(itemId: number, newQty: number) {
    if (newQty <= 0) {
      this.removeCartItem(itemId);
      return;
    }
    const updated = this.cartItems().map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          qty: newQty,
          subtotal: newQty * item.price,
        };
      }
      return item;
    });
    this.cartItems.set(updated);
    this.saveCart(updated);
  }

  removeCartItem(itemId: number) {
    const filtered = this.cartItems().filter((item) => item.id !== itemId);
    this.cartItems.set(filtered);
    this.saveCart(filtered);
    this.showToast("Item berhasil dihapus dari keranjang", "info");
  }

  clearCart() {
    this.cartItems.set([]);
    if (this.isBrowser()) {
      localStorage.removeItem("sim_katering_cart");
    }
  }

  // Checkout & Order Actions
  createOrder(data: {
    user: User;
    delivery_date: string;
    delivery_time: string;
    address: string;
    phone: string;
    note?: string;
  }): Order {
    const items = this.cartItems();
    if (items.length === 0) {
      throw new Error("Keranjang belanja kosong");
    }

    const orderId = Math.floor(1000 + Math.random() * 9000);
    const invoiceNum = `INV-${new Date().toISOString().slice(0, 7).replace("-", "")}-${orderId}`;
    const now = new Date();
    const formattedCreatedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const newOrder: Order = {
      id: orderId,
      invoice: invoiceNum,
      user_id: data.user.id,
      user: data.user,
      delivery_date: data.delivery_date,
      delivery_time: data.delivery_time,
      address: data.address,
      phone: data.phone,
      note: data.note,
      total: this.cartTotal(),
      status: "Menunggu Pembayaran",
      created_at: formattedCreatedAt,
      order_details: items.map((item, idx) => ({
        id: idx + 1,
        order_id: orderId,
        menu_id: item.menu_id,
        menu: item.menu,
        qty: item.qty,
        price: item.price,
        subtotal: item.subtotal,
      })),
    };

    const currentOrders = [newOrder, ...this.orders()];
    this.orders.set(currentOrders);
    this.saveOrders(currentOrders);

    this.clearCart();
    this.showToast(`Pesanan ${invoiceNum} berhasil dibuat!`, "success");
    return newOrder;
  }

  uploadPaymentProof(orderId: number, paymentMethod: string, proofUrl: string) {
    const currentOrders = [...this.orders()];
    const index = currentOrders.findIndex((o) => o.id === orderId);
    if (index > -1) {
      const order = currentOrders[index];
      const now = new Date();
      const formattedPaidAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      order.status = "Menunggu Verifikasi";
      order.payment = {
        id: Date.now(),
        order_id: orderId,
        payment_method: paymentMethod,
        proof_image: proofUrl,
        status: "pending",
        paid_at: formattedPaidAt,
      };
      this.orders.set(currentOrders);
      this.saveOrders(currentOrders);
      this.showToast(
        "Bukti transfer berhasil diunggah. Menunggu verifikasi admin.",
        "success",
      );
    }
  }

  // Admin Actions
  updateOrderStatus(orderId: number, status: OrderStatus) {
    const currentOrders = [...this.orders()];
    const index = currentOrders.findIndex((o) => o.id === orderId);
    if (index > -1) {
      currentOrders[index].status = status;
      this.orders.set(currentOrders);
      this.saveOrders(currentOrders);
      this.showToast(
        `Status pesanan #${orderId} diubah menjadi: ${status}`,
        "info",
      );
    }
  }

  verifyPayment(orderId: number, isVerified: boolean) {
    const currentOrders = [...this.orders()];
    const index = currentOrders.findIndex((o) => o.id === orderId);
    if (index > -1) {
      const order = currentOrders[index];
      if (order.payment) {
        order.payment.status = isVerified ? "verified" : "rejected";
        order.status = isVerified ? "Diproses" : "Menunggu Pembayaran";
        this.orders.set(currentOrders);
        this.saveOrders(currentOrders);
        this.showToast(
          isVerified
            ? "Pembayaran terverifikasi! Pesanan diproses."
            : "Pembayaran ditolak.",
          isVerified ? "success" : "error",
        );
      }
    }
  }

  // Menu CRUD
  saveMenu(menuData: Partial<Menu>): Menu {
    const current = [...this.menus()];
    if (menuData.id) {
      const idx = current.findIndex((m) => m.id === menuData.id);
      if (idx > -1) {
        current[idx] = { ...current[idx], ...menuData } as Menu;
        this.menus.set(current);
        this.saveMenus(current);
        this.showToast("Data menu berhasil diperbarui", "success");
        return current[idx];
      }
    }
    const newMenu: Menu = {
      id: Date.now(),
      category_id: menuData.category_id || 1,
      name: menuData.name || "Menu Baru",
      description: menuData.description || "",
      price: menuData.price || 20000,
      photo:
        menuData.photo ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
      status: menuData.status || "tersedia",
      rating: 5.0,
      sales_count: 0,
    };
    current.push(newMenu);
    this.menus.set(current);
    this.saveMenus(current);
    this.showToast("Menu baru berhasil ditambahkan", "success");
    return newMenu;
  }

  deleteMenu(id: number) {
    const filtered = this.menus().filter((m) => m.id !== id);
    this.menus.set(filtered);
    this.saveMenus(filtered);
    this.showToast("Menu berhasil dihapus", "info");
  }

  // Category CRUD
  saveCategory(catData: Partial<Category>): Category {
    const current = [...this.categories()];
    if (catData.id) {
      const idx = current.findIndex((c) => c.id === catData.id);
      if (idx > -1) {
        current[idx] = { ...current[idx], ...catData } as Category;
        this.categories.set(current);
        this.saveCategories(current);
        this.showToast("Kategori berhasil diperbarui", "success");
        return current[idx];
      }
    }
    const newCat: Category = {
      id: Date.now(),
      name: catData.name || "Kategori Baru",
    };
    current.push(newCat);
    this.categories.set(current);
    this.saveCategories(current);
    this.showToast("Kategori baru ditambahkan", "success");
    return newCat;
  }

  deleteCategory(id: number) {
    const filtered = this.categories().filter((c) => c.id !== id);
    this.categories.set(filtered);
    this.saveCategories(filtered);
    this.showToast("Kategori berhasil dihapus", "info");
  }
}
