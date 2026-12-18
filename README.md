# Практическая работа №13: Vue 3. Переход с Options API на Composition API

Миграция проекта с Options API (ветка `main`) на Composition API (`<script setup>`, ветка `composition-api`) с выносом логики в composable `useItems` и проверкой граничных случаев из `dataset/edge_cases.json`.

## Сравнение Options API и Composition API (по `migration_map.csv`)

| Концепция | Options API | Composition API | Пример в проекте |
| :--- | :--- | :--- | :--- |
| Состояние | `data() { return { items: [] } }` | `ref([])` / `reactive()` | `const items = ref([])` в `useItems.js` |
| Вычисления | `computed: { filteredItems() {} }` | `computed(() => ...)` | `const filteredItems = computed(...)` |
| Методы | `methods: { removeItem(id) {} }` | Функции JS | `function removeItem(id)` |
| Жизненный цикл | `mounted()` | `onMounted()` | `onMounted(() => loadItems(rawItems))` |
| Входные параметры | `props: { item: Object }` | `defineProps()` | `defineProps({ item: Object })` |
| События | `emits: ['remove']` | `defineEmits()` | `const emit = defineEmits(['remove'])` |

## Зачем нужны composables
Вынос stateful-логики в `useItems` отделяет управление данными и фильтрацией от шаблона компонента, упрощает чтение кода и позволяет переиспользовать логику без дублирования.

## Запуск
`npm install` -> `npm run dev` / `npm run build`.
