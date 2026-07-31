import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-docs',
  imports: [CommonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './docs.html'
})
export class DocsComponent {
  activeTab = signal<'analysis' | 'usecase' | 'activity' | 'erd' | 'flowchart' | 'mysql' | 'laravel' | 'testing'>('analysis');

  sqlCode = `
-- ===================================================
-- DATABASE MYSQL: SIM KATERING (PERFECT SCHEMA)
-- ===================================================

CREATE DATABASE IF NOT EXISTS \`db_katering\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`db_katering\`;

-- 1. TABEL USERS
CREATE TABLE \`users\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`name\` VARCHAR(255) NOT NULL,
  \`email\` VARCHAR(255) NOT NULL UNIQUE,
  \`password\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('admin', 'pembeli') NOT NULL DEFAULT 'pembeli',
  \`phone\` VARCHAR(20) NULL,
  \`address\` TEXT NULL,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. TABEL CATEGORIES
CREATE TABLE \`categories\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`name\` VARCHAR(255) NOT NULL,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. TABEL MENUS
CREATE TABLE \`menus\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`category_id\` BIGINT UNSIGNED NOT NULL,
  \`name\` VARCHAR(255) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`price\` DECIMAL(12,2) NOT NULL,
  \`photo\` VARCHAR(255) NOT NULL,
  \`status\` ENUM('tersedia', 'habis') NOT NULL DEFAULT 'tersedia',
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_menus_category\` FOREIGN KEY (\`category_id\`) REFERENCES \`categories\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. TABEL CARTS
CREATE TABLE \`carts\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`user_id\` BIGINT UNSIGNED NOT NULL UNIQUE,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_carts_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. TABEL CART_ITEMS
CREATE TABLE \`cart_items\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`cart_id\` BIGINT UNSIGNED NOT NULL,
  \`menu_id\` BIGINT UNSIGNED NOT NULL,
  \`qty\` INT UNSIGNED NOT NULL DEFAULT 1,
  \`price\` DECIMAL(12,2) NOT NULL,
  \`subtotal\` DECIMAL(12,2) NOT NULL,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_cart_items_cart\` FOREIGN KEY (\`cart_id\`) REFERENCES \`carts\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_cart_items_menu\` FOREIGN KEY (\`menu_id\`) REFERENCES \`menus\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. TABEL ORDERS
CREATE TABLE \`orders\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`invoice\` VARCHAR(100) NOT NULL UNIQUE,
  \`user_id\` BIGINT UNSIGNED NOT NULL,
  \`delivery_date\` DATE NOT NULL,
  \`delivery_time\` TIME NOT NULL,
  \`address\` TEXT NOT NULL,
  \`phone\` VARCHAR(20) NOT NULL,
  \`note\` TEXT NULL,
  \`total\` DECIMAL(12,2) NOT NULL,
  \`status\` ENUM('Menunggu Pembayaran', 'Menunggu Verifikasi', 'Diproses', 'Sedang Dikirim', 'Selesai', 'Dibatalkan') NOT NULL DEFAULT 'Menunggu Pembayaran',
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_orders_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. TABEL ORDER_DETAILS
CREATE TABLE \`order_details\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`order_id\` BIGINT UNSIGNED NOT NULL,
  \`menu_id\` BIGINT UNSIGNED NOT NULL,
  \`qty\` INT UNSIGNED NOT NULL,
  \`price\` DECIMAL(12,2) NOT NULL,
  \`subtotal\` DECIMAL(12,2) NOT NULL,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_order_details_order\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_order_details_menu\` FOREIGN KEY (\`menu_id\`) REFERENCES \`menus\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. TABEL PAYMENTS
CREATE TABLE \`payments\` (
  \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`order_id\` BIGINT UNSIGNED NOT NULL UNIQUE,
  \`payment_method\` VARCHAR(100) NOT NULL,
  \`proof_image\` VARCHAR(255) NULL,
  \`status\` ENUM('pending', 'verified', 'rejected') NOT NULL DEFAULT 'pending',
  \`paid_at\` TIMESTAMP NULL,
  \`created_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_payments_order\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;

  copiedSql = signal(false);

  copySql() {
    navigator.clipboard.writeText(this.sqlCode);
    this.copiedSql.set(true);
    setTimeout(() => this.copiedSql.set(false), 2000);
  }
}
