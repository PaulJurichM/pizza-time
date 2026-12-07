import { reactive, computed, ref, watch } from 'vue'

// Общее состояние приложения: корзина
export const store = reactive({
  cart: []
})

// Количество пицц в корзине (с учётом количества каждой)
export const cartCount = computed(() =>
  store.cart.reduce((sum, item) => sum + item.quantity, 0)
)

export const cartTotal = computed(() =>
  store.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

export function addToCart(pizza) {
  const existing = store.cart.find((item) => item.id === pizza.id)
  if (existing) {
    existing.quantity++
  } else {
    store.cart.push({ ...pizza, quantity: 1 })
  }
}

export function increaseQuantity(id) {
  const item = store.cart.find((item) => item.id === id)
  if (item) item.quantity++
}

export function decreaseQuantity(id) {
  const item = store.cart.find((item) => item.id === id)
  if (!item) return
  item.quantity--
  if (item.quantity === 0) removeFromCart(id)
}

export function removeFromCart(id) {
  store.cart = store.cart.filter((item) => item.id !== id)
}

export function clearCart() {
  store.cart = []
}

// Тема оформления: берём сохранённую, иначе — как в системе
function getInitialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const theme = ref(getInitialTheme())

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
    localStorage.setItem('theme', value)
  },
  { immediate: true }
)

export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
