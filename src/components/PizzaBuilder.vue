<template>
  <form @submit.prevent="addPizza">
    <div class="builder__preview">
      <PizzaImage :toppings="filling" :sauce="sauce || 'tomato'" />
    </div>

    <div class="field">
      <label class="field__label" for="dough">Тесто *</label>
      <select id="dough" v-model="dough" class="field__input">
        <option value="" disabled>— выбери тесто —</option>
        <option v-for="item in doughs" :key="item.id" :value="item.id">
          {{ item.name }} ({{ item.price }} ₽)
        </option>
      </select>
    </div>

    <div class="field">
      <span class="field__label">Начинка * (можно несколько)</span>
      <MultiSelect v-model="filling" :options="fillings" placeholder="— выбери начинку —" />
    </div>

    <div class="field">
      <label class="field__label" for="sauce">Соус *</label>
      <select id="sauce" v-model="sauce" class="field__input">
        <option value="" disabled>— выбери соус —</option>
        <option v-for="item in sauces" :key="item.id" :value="item.id">
          {{ item.name }} (+{{ item.price }} ₽)
        </option>
      </select>
    </div>

    <p class="builder__price">Цена: <b>{{ price }} ₽</b></p>
    <p v-if="!isValid" class="builder__hint">Заполни все обязательные поля, отмеченные *</p>

    <button class="btn btn--wide" type="submit" :disabled="!isValid">
      Добавить в корзину
    </button>
  </form>
</template>

<script setup>
import { ref, computed } from 'vue'
import MultiSelect from './MultiSelect.vue'
import PizzaImage from './PizzaImage.vue'
import { doughs, fillings, sauces } from '../data/menu.js'
import { addToCart } from '../store.js'

const emit = defineEmits(['added'])

const dough = ref('')
const filling = ref([])
const sauce = ref('')

const isValid = computed(() => dough.value !== '' && filling.value.length > 0 && sauce.value !== '')

function findById(list, id) {
  return list.find((item) => item.id === id)
}

const price = computed(() => {
  let sum = 0
  if (dough.value) sum += findById(doughs, dough.value).price
  if (sauce.value) sum += findById(sauces, sauce.value).price
  filling.value.forEach((id) => (sum += findById(fillings, id).price))
  return sum
})

function addPizza() {
  if (!isValid.value) return

  // Сортируем начинку, чтобы одинаковые пиццы попадали в одну строку корзины
  const sortedFilling = [...filling.value].sort()
  const fillingNames = sortedFilling.map((id) => findById(fillings, id).name.toLowerCase())

  addToCart({
    id: `custom-${dough.value}-${sauce.value}-${sortedFilling.join('-')}`,
    name: 'Своя пицца',
    description: `Тесто: ${findById(doughs, dough.value).name.toLowerCase()}, соус: ${findById(sauces, sauce.value).name.toLowerCase()}, начинка: ${fillingNames.join(', ')}`,
    price: price.value,
    toppings: sortedFilling,
    sauce: sauce.value
  })

  emit('added')
}
</script>

<style scoped>
.builder__preview {
  width: 110px;
  margin: -8px auto 12px;
}

.builder__price {
  margin: 8px 0;
  font-size: 18px;
}

.builder__hint {
  margin: 0 0 12px;
  color: var(--text-light);
  font-size: 14px;
}
</style>
