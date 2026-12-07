<template>
  <div ref="root" class="multi">
    <button
      class="field__input multi__head"
      :class="{ 'multi__head--empty': modelValue.length === 0 }"
      type="button"
      @click="isOpen = !isOpen"
    >
      {{ headText }}
      <span class="multi__arrow">{{ isOpen ? '▲' : '▼' }}</span>
    </button>
    <div v-if="isOpen" class="multi__list">
      <label v-for="option in options" :key="option.id" class="multi__option">
        <input
          type="checkbox"
          :value="option.id"
          :checked="modelValue.includes(option.id)"
          @change="toggle(option.id)"
        />
        <span>{{ option.name }}</span>
        <span class="multi__price">+{{ option.price }} ₽</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// Выпадающий список с множественным выбором (v-model — массив id)
const props = defineProps({
  modelValue: { type: Array, required: true },
  options: { type: Array, required: true },
  placeholder: { type: String, default: 'Выбери' }
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const root = ref(null)

const headText = computed(() => {
  if (props.modelValue.length === 0) return props.placeholder
  return props.options
    .filter((option) => props.modelValue.includes(option.id))
    .map((option) => option.name)
    .join(', ')
})

function toggle(id) {
  if (props.modelValue.includes(id)) {
    emit('update:modelValue', props.modelValue.filter((item) => item !== id))
  } else {
    emit('update:modelValue', [...props.modelValue, id])
  }
}

// Закрываем список при клике мимо него
function onClickOutside(event) {
  if (root.value && !root.value.contains(event.target)) isOpen.value = false
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<style scoped>
.multi {
  position: relative;
}

.multi__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  background: var(--surface);
}

.multi__head--empty {
  color: var(--text-light);
}

.multi__arrow {
  font-size: 10px;
  color: var(--text-light);
}

.multi__list {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 5;
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

.multi__option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  cursor: pointer;
}

.multi__option:hover {
  background: var(--hover-bg);
}

.multi__price {
  margin-left: auto;
  color: var(--text-light);
  font-size: 14px;
}
</style>
