<template>
  <article class="card">
    <div class="card__top">
      <span class="badge">{{ statusLabel }}</span>
      <span>Приоритет: {{ item.priority }}</span>
    </div>
    <h3>{{ item.title }}</h3>
    <div class="card__actions">
      <button type="button" class="btn-secondary" @click="emit('toggle-status', item.id)">Сменить статус</button>
      <button type="button" class="btn-danger" @click="emit('remove', item.id)">Удалить</button>
    </div>
  </article>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ item: Object })
const emit = defineEmits(['remove', 'toggle-status'])
const statusLabel = computed(() => ({ new: 'Новая', doing: 'В работе', done: 'Готово' }[props.item.status] || props.item.status))
</script>
