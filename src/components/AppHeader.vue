<template>
  <header class="header">
    <div class="container header__inner">
      <div class="logo">🍕 Pizza Time</div>
      <div class="header__actions">
        <button
          class="theme-btn"
          type="button"
          :title="theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? '☀️' : '🌙' }}
        </button>
        <button class="cart-btn" type="button" @click="$emit('open-cart')">
          🛒 Корзина
          <span class="cart-btn__count">{{ cartCount }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { cartCount, theme, toggleTheme } from '../store.js'

defineEmits(['open-cart'])
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.header__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 72px;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-btn {
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  font-size: 20px;
  cursor: pointer;
}

.theme-btn:hover {
  border-color: var(--accent);
}

.logo {
  font-size: 26px;
  font-weight: 800;
  color: var(--accent);
}

.cart-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 30px;
  background: var(--accent);
  color: #fff;
  cursor: pointer;
}

.cart-btn:hover {
  background: var(--accent-dark);
}

.cart-btn__count {
  min-width: 26px;
  padding: 2px 8px;
  border-radius: 13px;
  background: #fff;
  color: var(--accent);
  font-weight: 700;
}
</style>
