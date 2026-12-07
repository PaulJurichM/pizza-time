<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal__window" :class="{ 'modal__window--wide': wide }">
      <button class="modal__close" type="button" @click="$emit('close')">&times;</button>
      <h2 v-if="title" class="modal__title">{{ title }}</h2>
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  title: { type: String, default: '' },
  wide: { type: Boolean, default: false }
})

const emit = defineEmits(['close'])

// Закрытие по Esc
function onKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.5);
}

.modal__window {
  position: relative;
  width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px;
  border-radius: 16px;
  background: var(--surface);
}

.modal__window--wide {
  width: 640px;
}

.modal__close {
  position: absolute;
  top: 12px;
  right: 16px;
  border: none;
  background: none;
  font-size: 32px;
  line-height: 1;
  color: var(--text-light);
  cursor: pointer;
}

.modal__close:hover {
  color: var(--text);
}

.modal__title {
  margin: 0 0 24px;
}
</style>
