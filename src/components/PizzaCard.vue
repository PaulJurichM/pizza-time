<template>
  <article class="card">
    <div class="card__image">
      <PizzaImage :toppings="pizza.toppings" />
    </div>
    <h3 class="card__title">{{ pizza.name }}</h3>
    <p class="card__text">{{ pizza.description }}</p>
    <div class="card__bottom">
      <span class="card__price">{{ pizza.price }} ₽</span>
      <button class="btn" type="button" @click="onAdd">
        {{ added ? 'Добавлено ✓' : 'В корзину' }}
      </button>
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import PizzaImage from './PizzaImage.vue'

defineProps({
  pizza: { type: Object, required: true }
})

const emit = defineEmits(['add'])

// Небольшая подсказка, что пицца добавилась
const added = ref(false)

function onAdd() {
  emit('add')
  added.value = true
  setTimeout(() => (added.value = false), 1000)
}
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.card__image {
  width: 80%;
  margin: 0 auto 16px;
}

.card__title {
  margin: 0 0 8px;
  font-size: 20px;
}

.card__text {
  flex-grow: 1;
  margin: 0 0 16px;
  color: var(--text-light);
  font-size: 14px;
  line-height: 1.4;
}

.card__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card__price {
  font-size: 20px;
  font-weight: 700;
}
</style>
