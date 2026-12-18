import { ref, computed, onMounted } from 'vue'
import rawItems from '../data/items.json'
import edgeCases from '../data/edge_cases.json'

export function useItems() {
  const items = ref([])
  const currentFilter = ref('all')
  const loading = ref(true)
  const error = ref('')

  const filteredItems = computed(() => {
    if (currentFilter.value === 'all') return items.value
    return items.value.filter(item => item.status === currentFilter.value)
  })

  function normalizeItem(raw, idx) {
    return {
      id: raw.id ?? idx + 1,
      title: String(raw.title ?? 'Без названия'),
      status: raw.status ?? (raw.active === true ? 'done' : 'new'),
      priority: Number(raw.priority ?? 1)
    }
  }

  function loadItems(source = rawItems) {
    loading.value = false
    error.value = ''
    items.value = Array.isArray(source) ? source.map(normalizeItem) : []
  }

  function setFilter(id) { currentFilter.value = id }

  function addItem(title, status = 'new', priority = 1) {
    const nextId = items.value.length ? Math.max(...items.value.map(i => i.id)) + 1 : 1
    items.value.unshift({ id: nextId, title, status, priority })
  }

  function removeItem(id) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function toggleStatus(id) {
    const order = ['new', 'doing', 'done']
    const target = items.value.find(item => item.id === id)
    if (target) target.status = order[(order.indexOf(target.status) + 1) % order.length]
  }

  function applyEdgeCase(caseName) {
    const found = edgeCases.find(c => c.case === caseName)
    if (found) loadItems(found.items)
  }

  onMounted(() => loadItems(rawItems))

  return { items, currentFilter, loading, error, filteredItems, edgeCases, loadItems, setFilter, addItem, removeItem, toggleStatus, applyEdgeCase }
}
