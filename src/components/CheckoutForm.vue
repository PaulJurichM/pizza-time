<template>
  <div v-if="isSent" class="success">
    <div class="success__icon">✅</div>
    <h3>Спасибо за заказ!</h3>
    <p>Ваши данные отправлены. Заказ уже готовится, скоро курьер будет у вас.</p>
    <button class="btn" type="button" @click="$emit('done')">Хорошо</button>
  </div>

  <form v-else novalidate @submit.prevent="submit">
    <div class="field">
      <label class="field__label" for="address">Адрес *</label>
      <input
        id="address"
        v-model.trim="form.address"
        class="field__input"
        :class="{ 'field__input--error': errors.address }"
        type="text"
        placeholder="Улица, дом, квартира"
      />
      <span class="field__error">{{ errors.address }}</span>
    </div>

    <div class="field">
      <label class="field__label" for="fullname">ФИО *</label>
      <input
        id="fullname"
        v-model.trim="form.fullName"
        class="field__input"
        :class="{ 'field__input--error': errors.fullName }"
        type="text"
        placeholder="Иванов Иван Иванович"
      />
      <span class="field__error">{{ errors.fullName }}</span>
    </div>

    <div class="field">
      <label class="field__label" for="phone">Телефон *</label>
      <input
        id="phone"
        v-model.trim="form.phone"
        class="field__input"
        :class="{ 'field__input--error': errors.phone }"
        type="tel"
        placeholder="+7 900 123-45-67"
      />
      <span class="field__error">{{ errors.phone }}</span>
    </div>

    <div class="field">
      <label class="field__label" for="email">Email *</label>
      <input
        id="email"
        v-model.trim="form.email"
        class="field__input"
        :class="{ 'field__input--error': errors.email }"
        type="email"
        placeholder="mail@example.com"
      />
      <span class="field__error">{{ errors.email }}</span>
    </div>

    <p class="checkout__total">К оплате: <b>{{ cartTotal }} ₽</b></p>

    <button class="btn btn--wide" type="submit">Отправить</button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { cartTotal, clearCart, store } from '../store.js'

defineEmits(['done'])

const form = reactive({
  address: '',
  fullName: '',
  phone: '',
  email: ''
})

const errors = reactive({
  address: '',
  fullName: '',
  phone: '',
  email: ''
})

const isSent = ref(false)

function validate() {
  errors.address = form.address.length < 5 ? 'Укажи адрес доставки' : ''

  errors.fullName = form.fullName.split(' ').filter(Boolean).length < 2
    ? 'Укажи фамилию и имя'
    : ''

  const digits = form.phone.replace(/\D/g, '')
  errors.phone = digits.length < 10 || digits.length > 12 ? 'Неверный номер телефона' : ''

  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Неверный email'

  return !errors.address && !errors.fullName && !errors.phone && !errors.email
}

function submit() {
  if (!validate()) return

  // Сервера у нас нет, поэтому просто выводим заказ в консоль
  console.log('Новый заказ:', { customer: { ...form }, items: store.cart, total: cartTotal.value })

  clearCart()
  isSent.value = true
}
</script>

<style scoped>
.checkout__total {
  font-size: 18px;
}

.success {
  text-align: center;
}

.success__icon {
  font-size: 56px;
}

.success h3 {
  margin: 10px 0;
  font-size: 22px;
}

.success p {
  margin: 0 0 24px;
  color: var(--text-light);
  line-height: 1.5;
}
</style>
