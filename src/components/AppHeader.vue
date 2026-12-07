<template>
  <header class="header">
    <div class="container header__inner">
      <div class="logo">🍕 Pizza Time</div>
      <button class="cart-btn" type="button" @click="$emit('open-cart')">
        🛒 Корзина
        <span class="cart-btn__count">{{ cartCount }}</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { cartCount } from '../store.js'

defineEmits(['open-cart'])
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.header__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 72px;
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
