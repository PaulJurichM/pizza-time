<template>
  <svg class="pizza-img" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <!-- корж -->
    <circle cx="100" cy="100" r="92" fill="#e0a85a" />
    <!-- соус -->
    <circle cx="100" cy="100" r="80" :fill="sauceColor" />
    <!-- сыр -->
    <circle cx="100" cy="100" r="74" fill="#f9d976" opacity="0.85" />
    <!-- начинка -->
    <circle
      v-for="(dot, index) in dots"
      :key="index"
      :cx="dot.x"
      :cy="dot.y"
      :r="dot.r"
      :fill="dot.color"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { toppingColors, sauceColors } from '../data/menu.js'

const props = defineProps({
  toppings: { type: Array, default: () => [] },
  sauce: { type: String, default: 'tomato' }
})

const sauceColor = computed(() => sauceColors[props.sauce] || sauceColors.tomato)

// Раскладываем кружочки начинки по пицце.
// Позиции считаем по формуле, чтобы картинка не прыгала при каждом рендере
const dots = computed(() => {
  const result = []
  props.toppings.forEach((topping, t) => {
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2 + t * 0.9
      const distance = 22 + ((i * 17 + t * 23) % 42)
      result.push({
        x: 100 + Math.cos(angle) * distance,
        y: 100 + Math.sin(angle) * distance,
        r: 7,
        color: toppingColors[topping] || '#999'
      })
    }
  })
  return result
})
</script>

<style scoped>
.pizza-img {
  display: block;
  width: 100%;
  height: auto;
}
</style>
