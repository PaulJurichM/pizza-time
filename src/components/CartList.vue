<template>
  <div v-if="store.cart.length === 0" class="cart-empty">
    <p>Корзина пока пустая 😔</p>
    <p>Добавь пиццу из меню или собери свою.</p>
  </div>

  <div v-else>
    <ul class="cart-list">
      <li v-for="item in store.cart" :key="item.id" class="cart-item">
        <div class="cart-item__image">
          <PizzaImage :toppings="item.toppings" :sauce="item.sauce" />
        </div>
        <div class="cart-item__info">
          <div class="cart-item__name">{{ item.name }}</div>
          <div class="cart-item__desc">{{ item.description }}</div>
          <div class="cart-item__price">{{ item.price }} ₽ / шт.</div>
        </div>
        <div class="counter">
          <button class="counter__btn" type="button" @click="decreaseQuantity(item.id)">−</button>
          <span class="counter__value">{{ item.quantity }}</span>
          <button class="counter__btn" type="button" @click="increaseQuantity(item.id)">+</button>
        </div>
        <div class="cart-item__sum">{{ item.price * item.quantity }} ₽</div>
        <button class="cart-item__remove" type="button" title="Удалить" @click="removeFromCart(item.id)">
          🗑
        </button>
      </li>
    </ul>

    <div class="cart-total">
      <span>Итого: <b>{{ cartTotal }} ₽</b></span>
      <button class="btn" type="button" @click="$emit('checkout')">Оформить заказ</button>
    </div>
  </div>
</template>

<script setup>
import PizzaImage from './PizzaImage.vue'
import { store, cartTotal, increaseQuantity, decreaseQuantity, removeFromCart } from '../store.js'

defineEmits(['checkout'])
</script>

<style scoped>
.cart-empty {
  padding: 20px 0;
  text-align: center;
  color: var(--text-light);
}

.cart-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}

.cart-item__image {
  flex-shrink: 0;
  width: 56px;
}

.cart-item__info {
  flex-grow: 1;
}

.cart-item__name {
  font-weight: 700;
}

.cart-item__desc {
  margin: 4px 0;
  font-size: 13px;
  color: var(--text-light);
}

.cart-item__price {
  font-size: 13px;
}

.cart-item__sum {
  width: 80px;
  text-align: right;
  font-weight: 700;
}

.cart-item__remove {
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
  opacity: 0.6;
}

.cart-item__remove:hover {
  opacity: 1;
}

.counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter__btn {
  width: 30px;
  height: 30px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  font-size: 18px;
  cursor: pointer;
}

.counter__btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.counter__value {
  min-width: 20px;
  text-align: center;
  font-weight: 600;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  font-size: 20px;
}
</style>
