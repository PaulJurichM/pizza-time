<template>
  <AppHeader @open-cart="openModal('cart')" />

  <main class="container">
    <section class="hero">
      <div>
        <h1 class="hero__title">Горячая пицца за 30 минут</h1>
        <p class="hero__text">Выбери готовую пиццу из меню или собери свою из любимых ингредиентов.</p>
      </div>
      <button class="btn btn--big" type="button" @click="openModal('builder')">
        Собрать свою пиццу
      </button>
    </section>

    <section>
      <h2 class="section-title">Наше меню</h2>
      <div class="menu">
        <PizzaCard
          v-for="pizza in pizzas"
          :key="pizza.id"
          :pizza="pizza"
          @add="addToCart(pizza)"
        />
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">© 2026 Pizza Time. Учебный проект на Vue.</div>
  </footer>

  <BaseModal v-if="activeModal === 'builder'" title="Собери свою пиццу" @close="closeModal">
    <PizzaBuilder @added="closeModal" />
  </BaseModal>

  <BaseModal v-if="activeModal === 'cart'" title="Корзина" wide @close="closeModal">
    <CartList @checkout="openModal('checkout')" />
  </BaseModal>

  <BaseModal v-if="activeModal === 'checkout'" title="Оформление заказа" @close="closeModal">
    <CheckoutForm @done="closeModal" />
  </BaseModal>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import PizzaCard from './components/PizzaCard.vue'
import BaseModal from './components/BaseModal.vue'
import PizzaBuilder from './components/PizzaBuilder.vue'
import CartList from './components/CartList.vue'
import CheckoutForm from './components/CheckoutForm.vue'
import { pizzas } from './data/menu.js'
import { addToCart } from './store.js'

// Какая модалка открыта: 'builder' | 'cart' | 'checkout' | null
// Одновременно открыта только одна, поэтому при переходе к оформлению
// корзина закрывается сама
const activeModal = ref(null)

function openModal(name) {
  activeModal.value = name
}

function closeModal() {
  activeModal.value = null
}
</script>
