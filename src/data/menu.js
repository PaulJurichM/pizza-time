// Готовые пиццы из меню
export const pizzas = [
  {
    id: 'margarita',
    name: 'Маргарита',
    description: 'Томатный соус, моцарелла, свежие томаты, базилик',
    price: 490,
    toppings: ['tomato', 'basil']
  },
  {
    id: 'pepperoni',
    name: 'Пепперони',
    description: 'Томатный соус, моцарелла, острая колбаска пепперони',
    price: 590,
    toppings: ['pepperoni']
  },
  {
    id: 'four-cheese',
    name: 'Четыре сыра',
    description: 'Сливочный соус, моцарелла, пармезан, дорблю, чеддер',
    price: 650,
    toppings: ['cheese']
  },
  {
    id: 'hawaii',
    name: 'Гавайская',
    description: 'Сливочный соус, курица, ананасы, моцарелла',
    price: 620,
    toppings: ['chicken', 'pineapple']
  },
  {
    id: 'mushroom',
    name: 'Грибная',
    description: 'Сливочный соус, шампиньоны, лук, моцарелла',
    price: 540,
    toppings: ['mushroom', 'onion']
  },
  {
    id: 'meat',
    name: 'Мясная',
    description: 'Барбекю соус, бекон, ветчина, пепперони, курица',
    price: 720,
    toppings: ['bacon', 'ham', 'pepperoni']
  },
  {
    id: 'vegetarian',
    name: 'Вегетарианская',
    description: 'Томатный соус, перец, оливки, томаты, грибы',
    price: 560,
    toppings: ['pepper', 'olive', 'tomato', 'mushroom']
  },
  {
    id: 'diablo',
    name: 'Дьябло',
    description: 'Острый соус, пепперони, халапеньо, лук',
    price: 640,
    toppings: ['pepperoni', 'jalapeno', 'onion']
  }
]

// Варианты для конструктора
export const doughs = [
  { id: 'classic', name: 'Классическое', price: 300 },
  { id: 'thin', name: 'Тонкое', price: 300 },
  { id: 'italian', name: 'Итальянское', price: 320 },
  { id: 'wholegrain', name: 'Цельнозерновое', price: 340 },
  { id: 'cheese-crust', name: 'С сырным бортом', price: 400 }
]

export const fillings = [
  { id: 'pepperoni', name: 'Пепперони', price: 90 },
  { id: 'ham', name: 'Ветчина', price: 80 },
  { id: 'bacon', name: 'Бекон', price: 90 },
  { id: 'chicken', name: 'Курица', price: 80 },
  { id: 'mushroom', name: 'Шампиньоны', price: 60 },
  { id: 'tomato', name: 'Томаты', price: 50 },
  { id: 'pepper', name: 'Болгарский перец', price: 50 },
  { id: 'olive', name: 'Оливки', price: 60 },
  { id: 'onion', name: 'Красный лук', price: 40 },
  { id: 'pineapple', name: 'Ананасы', price: 60 },
  { id: 'jalapeno', name: 'Халапеньо', price: 50 },
  { id: 'cheese', name: 'Двойной сыр', price: 90 }
]

export const sauces = [
  { id: 'tomato', name: 'Томатный', price: 0 },
  { id: 'cream', name: 'Сливочный', price: 30 },
  { id: 'bbq', name: 'Барбекю', price: 30 },
  { id: 'pesto', name: 'Песто', price: 50 }
]

// Цвета начинок для картинки пиццы
export const toppingColors = {
  pepperoni: '#c0392b',
  ham: '#f1948a',
  bacon: '#a04000',
  chicken: '#f5deb3',
  mushroom: '#bfa58a',
  tomato: '#e74c3c',
  pepper: '#27ae60',
  olive: '#2c2c2c',
  onion: '#9b59b6',
  pineapple: '#f7dc6f',
  jalapeno: '#58d68d',
  cheese: '#fff3b0',
  basil: '#1e8449'
}

export const sauceColors = {
  tomato: '#d9541e',
  cream: '#f3e5c0',
  bbq: '#7b3f1d',
  pesto: '#6b8e23'
}
